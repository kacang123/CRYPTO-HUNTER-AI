// Crypto Hunter AI - prototipe awal, belum terhubung ke data pasar.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
