// =====================================================================
// SERVICE WORKER: o "ajudante" que fica entre o app e a internet
//
// Regra simples: SEMPRE tenta buscar a versão nova na internet primeiro
// (assim toda atualização que você manda pro GitHub aparece na hora).
// Se não tiver internet, usa a última cópia guardada: o app abre mesmo
// offline, e o nuvem.js guarda as mudanças pra subir depois.
// =====================================================================

const NOME_DO_CACHE = "assento-no-corredor";

// O básico pra abrir sem internet (o resto entra no cache conforme é usado)
const ESSENCIAIS = [
    "./",
    "./index.html",
    "./agenda.html",
    "./criticas.html",
    "./gastos.html",
    "./entrar.html",
    "./style.css",
    "./app.js",
    "./nuvem.js",
    "./config-nuvem.js",
    "./entrar.js",
    "./backup.js",
    "./inicio.js",
    "./agenda.js",
    "./criticas.js",
    "./script.js",
    "./gastos-painel.js",
    "./imagens/logoTerciarioAmarelo2.png"
];

// Instalação: guarda o básico
self.addEventListener("install", function (evento) {
    evento.waitUntil(
        caches.open(NOME_DO_CACHE).then(function (cache) {
            return cache.addAll(ESSENCIAIS);
        })
    );
    self.skipWaiting();                       // a versão nova já assume
});

self.addEventListener("activate", function (evento) {
    evento.waitUntil(self.clients.claim());
});

// Cada pedido: internet primeiro, cópia guardada se der errado
self.addEventListener("fetch", function (evento) {
    const pedido = evento.request;
    const endereco = new URL(pedido.url);

    // Só cuida de leituras (GET). E os dados do Supabase NUNCA passam
    // pelo cache: eles são do nuvem.js, que tem o próprio jeito offline.
    if (pedido.method !== "GET" || endereco.hostname.endsWith("supabase.co")) {
        return;
    }

    evento.respondWith(
        fetch(pedido)
            .then(function (resposta) {
                // Deu certo: guarda uma cópia pra quando estiver sem internet
                if (resposta.ok || resposta.type === "opaque") {
                    const copia = resposta.clone();
                    caches.open(NOME_DO_CACHE).then(function (cache) {
                        cache.put(pedido, copia);
                    });
                }
                return resposta;
            })
            .catch(function () {
                // Sem internet: a cópia guardada (ignorando o "#..." do endereço)
                return caches.match(pedido, { ignoreSearch: false });
            })
    );
});
