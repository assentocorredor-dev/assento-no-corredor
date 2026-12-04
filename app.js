// =====================================================================
// APP: liga o "service worker" (o ajudante que faz o app abrir sem internet)
// =====================================================================

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function (erro) {
        console.warn("App: não consegui ligar o modo offline", erro);
    });
}
