import express from 'express';
import enquiryHandler from '../api/enquiry.js';
import healthHandler from '../api/health.js';

const app = express();
const port = Number(process.env.PORT || '3001');

app.disable('x-powered-by');

app.all('/api/health', (req, res) => {
  void healthHandler(req, res);
});

app.all('/api/enquiry', (req, res) => {
  void enquiryHandler(req, res);
});

app.listen(port, () => {
  console.log(`Panel Hospital API server listening on http://localhost:${port}`);
});
