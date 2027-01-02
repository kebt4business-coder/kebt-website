import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/* رقم البيلد: بيتحط في الصفحة وفي /build.txt في نفس البيلد، والصفحة بتقارن
   الرقمين وتعمل ريفريش واحد لو النسخة اللي على الجهاز قديمة */
const BUILD_ID = String(Date.now());

const buildIdPlugin = (): Plugin => ({
  name: 'kb-build-id',
  transformIndexHtml(html) {
    return html.replace(/__BUILD_ID__/g, BUILD_ID);
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'build.txt', source: BUILD_ID });
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), buildIdPlugin()],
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
