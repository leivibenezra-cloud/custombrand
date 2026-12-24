// Publicación en Cloudflare: node armar.mjs --publicar && cf deploy ./publicar
export default {
  accountId: "6a2c8ba104e3814c4cc80e5bb893add5",
  worker: {
    name: "custombrand",
    compatibilityDate: "2026-12-01",
    assets: { notFoundHandling: "404-page" },
    workersDev: true,
  },
};
