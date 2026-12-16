import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { renderToString } from 'react-dom/server';
import { createElement } from 'react';
import { rename, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Build-time rendering only. Nothing in this file is served on the VPS.
await build({ configFile: false, plugins: [react()], build: {
  ssr: 'src/components/portfolio.tsx', outDir: 'dist-ssr', emptyOutDir: true,
  rollupOptions: { output: { entryFileNames: 'portfolio.js' } },
} });
const { Portfolio } = await import(pathToFileURL(resolve('dist-ssr/portfolio.js')).href);
const markup = renderToString(createElement(Portfolio));
await build({ configFile: false, plugins: [react(), tailwindcss(), {
  name: 'portfolio-static-html',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--portfolio-->', markup) },
}], build: { outDir: 'dist', emptyOutDir: true, rollupOptions: { input: 'static.html' } } });
await rename('dist/static.html', 'dist/index.html');
await rm('dist-ssr', { recursive: true, force: true });
console.log('Portfólio estático pronto em dist/. Sem servidor, autenticação ou banco.');
