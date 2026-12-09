import type { IncomingMessage } from 'node:http';
import Busboy from 'busboy';
import { MAX_DOCUMENT_BYTES, type UploadedFilePayload } from './validation.js';

export interface ParsedEnquiryPayload {
  fields: Record<string, string>;
  file: UploadedFilePayload | null;
}

const MAX_JSON_BYTES = 100 * 1024; // 100 KB

export async function parseEnquiryRequest(
  req: IncomingMessage
): Promise<ParsedEnquiryPayload> {
  const contentType = (req.headers['content-type'] ?? '').toLowerCase();

  if (contentType.includes('application/json')) {
    const body = await readJsonBody(req);
    const fields: Record<string, string> = {};
    for (const [key, value] of Object.entries(body)) {
      if (typeof value === 'string') {
        fields[key] = value;
      } else if (typeof value === 'boolean' || typeof value === 'number') {
        fields[key] = String(value);
      }
    }
    return { fields, file: null };
  }

  if (contentType.includes('multipart/form-data')) {
    return parseMultipartBody(req);
  }

  throw new PayloadError(
    415,
    'Unsupported content type. Use application/json or multipart/form-data.'
  );
}

export class PayloadError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_JSON_BYTES) {
        req.destroy();
        reject(new PayloadError(413, 'Request body is too large.'));
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        const parsed = raw ? (JSON.parse(raw) as unknown) : {};
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(new PayloadError(400, 'Invalid JSON request body.'));
          return;
        }
        resolve(parsed as Record<string, unknown>);
      } catch {
        reject(new PayloadError(400, 'Malformed JSON payload.'));
      }
    });

    req.on('error', () => {
      reject(new PayloadError(400, 'Failed to read request body.'));
    });
  });
}

function parseMultipartBody(req: IncomingMessage): Promise<ParsedEnquiryPayload> {
  return new Promise((resolve, reject) => {
    const fields: Record<string, string> = {};
    let uploadedFile: UploadedFilePayload | null = null;
    let fileLimitExceeded = false;
    let settled = false;

    const fail = (err: PayloadError) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    };

    const busboy = Busboy({
      headers: req.headers,
      limits: {
        files: 1,
        fields: 20,
        fieldSize: 16 * 1024,
        fileSize: MAX_DOCUMENT_BYTES,
      },
    });

    busboy.on('field', (name, value) => {
      fields[name] = value;
    });

    busboy.on('file', (fieldName, stream, info) => {
      if (fieldName !== 'document') {
        stream.resume();
        return;
      }
      const chunks: Buffer[] = [];
      let totalSize = 0;

      stream.on('limit', () => {
        fileLimitExceeded = true;
        stream.resume();
      });

      stream.on('data', (chunk: Buffer) => {
        if (!fileLimitExceeded) {
          totalSize += chunk.length;
          chunks.push(chunk);
        }
      });

      stream.on('end', () => {
        if (fileLimitExceeded) return;
        if (totalSize > 0 || info.filename) {
          uploadedFile = {
            originalName: info.filename || 'document',
            mimeType: info.mimeType || 'application/octet-stream',
            size: totalSize,
            buffer: Buffer.concat(chunks),
          };
        }
      });
    });

    busboy.on('filesLimit', () => {
      fail(new PayloadError(400, 'Only one document can be uploaded per enquiry.'));
    });

    busboy.on('error', () => {
      fail(new PayloadError(400, 'Invalid multipart form data.'));
    });

    busboy.on('finish', () => {
      if (settled) return;
      if (fileLimitExceeded) {
        fail(
          new PayloadError(
            413,
            'Uploaded document exceeds the maximum allowed size of 5 MB.'
          )
        );
        return;
      }
      settled = true;
      resolve({ fields, file: uploadedFile });
    });

    req.pipe(busboy);
  });
}
