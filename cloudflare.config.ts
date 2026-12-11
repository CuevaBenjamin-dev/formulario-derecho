import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'formulario-derecho',
    entrypoint: './worker/index.js',
    compatibilityDate: '2026-12-11',
    domains: ['derecho.valana.tech'],
    workersDev: false,
    previewUrls: false,
    assets: { runWorkerFirst: ['/api/*'] },
    env: {
      ASSETS: bindings.assets(),
      APPS_SCRIPT_URL: bindings.secret(),
      API_SECRET: bindings.secret(),
    },
  },
});
