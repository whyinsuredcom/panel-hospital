import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function localApiPlugin(): Plugin {
  return {
    name: 'panel-hospital-local-api',
    configureServer(server) {
      server.middlewares.use('/api/health', async (req, res) => {
        const mod = await server.ssrLoadModule('/api/health.ts');
        await mod.default(req, res);
      });
      server.middlewares.use('/api/enquiry', async (req, res) => {
        const mod = await server.ssrLoadModule('/api/enquiry.ts');
        await mod.default(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
