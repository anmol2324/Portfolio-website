import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import contactHandler from './api/contact.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        const wrappedRes = {
          statusCode: 200,
          setHeader(key, val) {
            res.setHeader(key, val);
          },
          status(code) {
            this.statusCode = code;
            res.statusCode = code;
            return this;
          },
          json(payload) {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(payload));
          },
        };
        await contactHandler(req, wrappedRes);
      });
    },
  };
}

export default defineConfig({
  plugins: [localContactApiPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        projects: resolve(__dirname, 'projects.html'),
        resume: resolve(__dirname, 'resume.html'),
        saved: resolve(__dirname, 'saved.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
