import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function portraitUploadPlugin(): Plugin {
  return {
    name: 'portrait-upload-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith('/api/upload-portrait')) {
          if (req.method === 'POST') {
            const chunks: Buffer[] = [];
            req.on('data', (chunk: Buffer) => chunks.push(chunk));
            req.on('end', () => {
              try {
                const raw = Buffer.concat(chunks).toString('utf-8');
                const parsed = JSON.parse(raw);
                let base64Data: string = parsed.image || '';
                const filename = parsed.filename || 'SS209775.jpg';

                const matches = base64Data.match(/^data:image\/[a-zA-Z0-9.+]+;base64,(.+)$/);
                if (matches) {
                  base64Data = matches[1];
                }

                const fileBuffer = Buffer.from(base64Data, 'base64');
                const targetDir = path.resolve(process.cwd(), 'public/images');
                if (!fs.existsSync(targetDir)) {
                  fs.mkdirSync(targetDir, { recursive: true });
                }

                const targetFile = path.resolve(targetDir, filename);
                fs.writeFileSync(targetFile, fileBuffer);

                const defaultFile = path.resolve(targetDir, 'SS209775.jpg');
                if (targetFile !== defaultFile) {
                  fs.writeFileSync(defaultFile, fileBuffer);
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, path: `/images/${filename}` }));
              } catch (err: any) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: err.message }));
              }
            });
            return;
          }
          res.writeHead(405).end();
          return;
        }

        // Intercept missing images to return 404 instead of index.html
        if (req.url && /^\/images\/.+\.(jpe?g|png|webp|gif|svg)(\?.*)?$/i.test(req.url)) {
          const cleanPath = req.url.split('?')[0];
          const localFilePath = path.resolve(process.cwd(), 'public', cleanPath.replace(/^\//, ''));
          if (!fs.existsSync(localFilePath)) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Image not found');
            return;
          }
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), portraitUploadPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
