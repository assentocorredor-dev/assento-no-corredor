// =====================================================================
// 1. DADOS
// =====================================================================

// Os templates (layouts) do Estúdio. Cada um vira um item na lista da esquerda.
// - previa: a miniatura da lista
// - x, y, largura, altura: onde o layout fica no post (em pixels do post)
// - recursos: quais seções de controles esse template mostra
// - campos: as caixas de texto do painel que pertencem a esse template
// - imagens: as imagens trocáveis (id no SVG, nome no painel e a moldura delas)
const layouts = [
    {
        id: "capa-resenha",
        nome: "Capa",
        categoria: "Resenha",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/capa-resenha.svg",
        previa: "templates/universais/previas/capa-resenha.jpg",
        x: 0, y: 60, largura: 1080, altura: 1290,
        recursos: ["textos-capa", "poster", "icones", "icones-arrastar", "cores"],
        iconesDeArquivo: true,               // os ícones vêm da aba Ícones (um arquivo por cor)
        campos: ["campoTitulo", "campoSelo"],
        imagens: [
            { id: "poster-imagem", rotulo: "Pôster", moldura: { x: 63, y: 344, largura: 361, altura: 474 } }
        ]
    },
    {
        id: "ficha-tecnica",
        nome: "Ficha técnica",
        categoria: "Resenha",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/ficha-tecnica.svg",
        previa: "templates/universais/previas/ficha-tecnica.jpg",
        x: 0, y: 57, largura: 1062, altura: 1137,
        recursos: ["info-principal", "info-secundaria", "poster", "assento", "icones", "icones-arrastar", "cores"],
        grupoIcones: "icones-ficha",         // o grupo de ícones que se arrasta junto
        campos: ["campoDirecao", "campoGenero", "campoElenco", "campoLocal", "campoAno", "campoDuracao", "campoClassificacao"],
        imagens: [
            { id: "poster-imagem", rotulo: "Imagem", moldura: { x: 804, y: 0, largura: 241, altura: 400 } }
        ]
    },
    {
        id: "top-3",
        nome: "Top 3",
        categoria: "Top",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/top-3.svg",
        previa: "templates/universais/previas/top-3.jpg",
        x: 0, y: 0, largura: 1080, altura: 1350,
        recursos: ["textos-top", "filmes-top", "poster", "cores"],
        campos: ["campoTituloTop", "campoSubtituloTop", "campoNome1", "campoInfo1", "campoNome2", "campoInfo2", "campoNome3", "campoInfo3"],
        imagens: [
            { id: "poster-imagem-1", rotulo: "1º", moldura: { x: 320, y: 355, largura: 140, altura: 185 } },
            { id: "poster-imagem-2", rotulo: "2º", moldura: { x: 320, y: 625, largura: 140, altura: 185 } },
            { id: "poster-imagem-3", rotulo: "3º", moldura: { x: 320, y: 895, largura: 140, altura: 185 } }
        ]
    },
    {
        id: "resenha-linha-lateral",
        nome: "Texto com linha",
        categoria: "Resenha",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/resenha-linha-lateral.svg",
        previa: "templates/universais/previas/resenha-linha-lateral.jpg",
        x: 63, y: 74, largura: 955, altura: 1077,          // centralizado: (1080 − 955) ÷ 2 e (1225 − 1077) ÷ 2
        recursos: ["textos-lateral", "slides", "poster", "icones", "icones-arrastar", "cores"],
        grupoIcones: "setas",
        campos: ["campoTextoCima", "campoTextoBaixo", "campoSlides", "campoSlideAtual"],
        imagens: [
            { id: "poster-imagem", rotulo: "Imagem", moldura: { x: 64, y: 328, largura: 890, altura: 260 } }
        ],
        // Blocos de texto justificado: onde ficam, a fonte e até onde podem ir
        blocos: [
            { grupo: "texto-cima",  campo: "campoTextoCima",  margem: 64, largura: 890, peso: 500, tamanho: 32, primeiraLinha: 35.2,  limite: 300,  destaque: 1 },
            { grupo: "texto-baixo", campo: "campoTextoBaixo", margem: 64, largura: 890, peso: 500, tamanho: 32, primeiraLinha: 663.2, limite: 1000, destaque: 1 }
        ]
    },
    {
        id: "resenha-quote",
        nome: "Quote",
        categoria: "Resenha",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/resenha-quote.svg",
        previa: "templates/universais/previas/resenha-quote.jpg",
        x: 71, y: 72, largura: 938, altura: 1081,          // centralizado
        recursos: ["frase", "textos-quote", "poster", "icones", "icones-arrastar", "cores"],
        grupoIcones: "setas",
        campos: ["campoMostrarFrase", "campoFrase", "campoTamanhoFrase", "campoQuoteCima", "campoQuoteBaixo"],
        imagens: [
            { id: "poster-imagem", rotulo: "Imagem", moldura: { x: 3, y: 450, largura: 919, altura: 230 } }
        ],
        blocos: [
            { grupo: "texto-cima",  campo: "campoQuoteCima",  margem: 3, largura: 919, peso: 500, tamanho: 30, primeiraLinha: 181, limite: 410,  destaque: 1.2 },
            { grupo: "texto-baixo", campo: "campoQuoteBaixo", margem: 3, largura: 919, peso: 500, tamanho: 30, primeiraLinha: 738, limite: 1010, destaque: 1.2 }
        ]
    },
    {
        id: "resenha-rolo-filme",
        nome: "Rolo de filme",
        categoria: "Resenha",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/resenha-rolo-filme.svg",
        previa: "templates/universais/previas/resenha-rolo-filme.jpg",
        x: 60, y: 38, largura: 961, altura: 1149,          // centralizado
        recursos: ["texto-rolo", "poster", "icones", "icones-arrastar", "cores"],
        grupoIcones: "setas",
        campos: ["campoRolo"],
        imagens: [
            { id: "poster-imagem-1", rotulo: "Cima",  moldura: { x: 766, y: 26,  largura: 148, altura: 320 } },
            { id: "poster-imagem-2", rotulo: "Meio",  moldura: { x: 766, y: 374, largura: 148, altura: 320 } },
            { id: "poster-imagem-3", rotulo: "Baixo", moldura: { x: 766, y: 722, largura: 148, altura: 320 } }
        ],
        blocos: [
            { grupo: "texto-rolo", campo: "campoRolo", margem: 0, largura: 700, peso: 400, tamanho: 30, primeiraLinha: 59, limite: 1060, destaque: 1.2 }
        ]
    },
    {
        id: "resenha-curta",
        nome: "Resenha curta",
        categoria: "Resenha",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/resenha-curta.svg",
        previa: "templates/universais/previas/resenha-curta.jpg",
        x: 0, y: 0, largura: 1080, altura: 1178,           // a foto encosta no topo do post (como no Top 3)
        recursos: ["textos-capa", "texto-curta", "nota", "poster", "icones", "icones-arrastar", "ocultar-setas", "cores"],
        grupoIcones: ["setas", "nota"],                     // dois grupos que se arrastam (cada um por si)
        campos: ["campoTitulo", "campoSelo", "campoFichaCurta", "campoCurta", "campoNota", "campoMostrarSetas"],
        imagens: [
            { id: "poster-imagem", rotulo: "Foto", moldura: { x: 0, y: 0, largura: 1080, altura: 700 } }
        ],
        // O texto para antes das poltronas da nota (que começam no 1120)
        blocos: [
            { grupo: "texto-curta", campo: "campoCurta", margem: 70, largura: 940, peso: 400, tamanho: 25, primeiraLinha: 781.75, limite: 1090, destaque: 1.2 }
        ]
    },
    {
        id: "chamada-substack",
        nome: "Substack",
        categoria: "Chamada",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/chamada.svg",
        previa: "templates/universais/previas/chamada-substack.jpg",
        x: 0, y: 0, largura: 1080, altura: 1137,
        recursos: ["textos-chamada-substack", "icones", "cores"],
        // De qual caixa vem cada texto (null = esse modelo não tem essa linha)
        chamada: { titulo: "campoChamadaS", linha1: "campoLinha1S", obra: "campoObraS", linha2: "campoLinha2S", botao: "campoBotaoS" },
        campos: ["campoChamadaS", "campoLinha1S", "campoObraS", "campoLinha2S", "campoBotaoS"],
        imagens: []                                         // sem foto: no topo é só uma cor com transparência
    },
    {
        id: "chamada-instagram",
        nome: "Instagram",
        categoria: "Chamada",
        formato: "Feed 1080 × 1350",
        arquivo: "templates/universais/chamada.svg",       // o mesmo SVG, com outros textos
        previa: "templates/universais/previas/chamada-instagram.jpg",
        x: 0, y: 0, largura: 1080, altura: 1137,
        recursos: ["textos-chamada-instagram", "icones", "cores"],
        // No Instagram não tem obra nem botão (não existe "link na bio" pra mandar)
        chamada: { titulo: "campoChamadaI", linha1: "campoLinha1I", obra: null, linha2: "campoLinha2I", botao: null },
        campos: ["campoChamadaI", "campoLinha1I", "campoLinha2I"],
        imagens: []
    }
];

// Cada imagem de cada template guarda o próprio estado: o arquivo escolhido,
// o tamanho real, o zoom e o deslocamento. Fica só na memória: some quando
// a página fecha (não vai pro localStorage).
for (const layout of layouts) {
    layout.imagemAtiva = 0;                  // qual imagem o painel está controlando
    for (const imagem of layout.imagens) {
        imagem.estado = { endereco: null, nome: null, larguraReal: 1, alturaReal: 1, zoom: 1, dx: 0, dy: 0 };
    }
}

// As peças fixas do post, de baixo pra cima. O template escolhido entra
// entre o fundo e a faixa (peça "layout").
// A logo fica dentro da faixa no Figma, então a posição dela é a soma:
// faixa (-1, 1225) + frame da logo (338, -9) + a própria peça.
const pecasDeBaixo = [
    { id: "fundo",         arquivo: "templates/universais/fundo.svg",         x: 0,   y: 0,    largura: 1080, altura: 1350 }
];
const pecasDeCima = [
    { id: "faixa",         arquivo: "templates/universais/faixa.svg",         x: 0,   y: 1225, largura: 1080, altura: 125 },
    { id: "logo-assento",  arquivo: "templates/universais/logo-assento.svg",  x: 368, y: 1246, largura: 343,  altura: 80 },
    { id: "logo-corredor", arquivo: "templates/universais/logo-corredor.svg", x: 393, y: 1264, largura: 294,  altura: 44 }
];

// O que pode mudar de cor. Cada camada diz ONDE pintar ("alvos"):
// qual parte do SVG (seletor) e qual atributo (fill, stop-color...).
// - layouts: em quais templates ela aparece (sem essa lista = em todos)
// - secao: em qual seção de controles ela fica (sem = "Cores de cada peça")
const camadasDeCor = [
    { id: "fundo", nome: "Fundo", cor: "#161B2E", alvos: [
        { seletor: "#peca-fundo .cor",          atributo: "fill" },
        { seletor: "#peca-layout .cor-degrade", atributo: "stop-color" },  // o degradê da capa acompanha o fundo
        { seletor: "#peca-layout .cor-fundo-ponto", atributo: "fill" },    // o "buraco" do slide atual, na linha lateral
        { seletor: "#peca-layout .cor-fundo-furo", atributo: "fill" }      // os furinhos do rolo de filme
    ] },
    { id: "padrao", nome: "Pattern", cor: "#7B0000", layouts: ["capa-resenha", "top-3"], alvos: [
        { seletor: "#peca-layout .cor-padrao",  atributo: "fill" }
    ] },
    { id: "selo", nome: "Selo", cor: "#FF0000", layouts: ["capa-resenha", "resenha-curta"], alvos: [
        { seletor: "#peca-layout .cor-selo",    atributo: "fill" }
    ] },
    { id: "titulo-top", nome: "Título", cor: "#FF0000", layouts: ["top-3"], alvos: [
        { seletor: "#peca-layout .cor-titulo-top", atributo: "fill" }
    ] },
    { id: "linha", nome: "Linha lateral", cor: "#FF0000", layouts: ["resenha-linha-lateral"], alvos: [
        { seletor: "#peca-layout .cor-linha-traco",    atributo: "stroke" },
        { seletor: "#peca-layout .cor-linha-ponto",    atributo: "fill" },
        { seletor: "#peca-layout .cor-linha-contorno", atributo: "stroke" }
    ] },
    { id: "destaque", nome: "Cor do destaque", cor: "#FFBF00", layouts: ["resenha-linha-lateral", "resenha-quote", "resenha-rolo-filme", "resenha-curta"], secao: "texto", alvos: [
        { seletor: "#peca-layout .cor-destaque", atributo: "fill" }
    ] },
    { id: "frase", nome: "Cor da frase", cor: "#FFBF00", layouts: ["resenha-quote"], secao: "frase", alvos: [
        { seletor: "#peca-layout .cor-frase", atributo: "fill" }
    ] },
    { id: "faixa-titulo", nome: "Faixa do título", cor: "#4A5580", layouts: ["ficha-tecnica"], alvos: [
        { seletor: "#peca-layout .cor-faixa-titulo", atributo: "fill" }
    ] },
    { id: "assento-circulo", nome: "Círculo", cor: "#FF0000", layouts: ["ficha-tecnica"], secao: "assento", alvos: [
        { seletor: "#peca-layout .cor-assento-circulo", atributo: "fill" }
    ] },
    { id: "assento-poltrona", nome: "Poltrona", cor: "#260000", layouts: ["ficha-tecnica"], secao: "assento", alvos: [
        { seletor: "#peca-layout .cor-assento-poltrona", atributo: "fill" }
    ] },
    { id: "traco", nome: "Traço do título", cor: "#FF0000", layouts: ["resenha-curta"], alvos: [
        { seletor: "#peca-layout .cor-traco", atributo: "fill" }
    ] },
    // A poltrona da nota é uma imagem: quem pinta é o filtro (flood-color)
    { id: "nota", nome: "Poltrona da nota", cor: "#FF0000", layouts: ["resenha-curta"], secao: "nota", alvos: [
        { seletor: "#peca-layout .cor-nota-filtro", atributo: "flood-color" }
    ] },
    { id: "faixa-chamada", nome: "Faixa de cima (50%)", cor: "#4A5580", layouts: ["chamada-substack", "chamada-instagram"], alvos: [
        { seletor: "#peca-layout .cor-faixa-chamada", atributo: "fill" }
    ] },
    { id: "chamada", nome: "Chamada", cor: "#FF0000", layouts: ["chamada-substack", "chamada-instagram"], alvos: [
        { seletor: "#peca-layout .cor-chamada", atributo: "fill" }
    ] },
    { id: "poltrona-chamada", nome: "Poltrona", cor: "#FF0000", layouts: ["chamada-substack", "chamada-instagram"], alvos: [
        { seletor: "#peca-layout .cor-poltrona-filtro", atributo: "flood-color" }
    ] },
    { id: "botao", nome: "Botão", cor: "#FF0000", layouts: ["chamada-substack"], alvos: [
        { seletor: "#peca-layout .cor-botao", atributo: "fill" }
    ] },
    { id: "faixa", nome: "Faixa da assinatura", cor: "#2A3252", alvos: [
        { seletor: "#peca-faixa .cor",          atributo: "fill" }
    ] },
    { id: "logo-assento", nome: "Logo · ASSENTO", cor: "#FF0000", alvos: [
        { seletor: "#peca-logo-assento .cor",   atributo: "fill" }
    ] },
    { id: "logo-corredor", nome: "Logo · NO CORREDOR", cor: "#260000", alvos: [
        { seletor: "#peca-logo-corredor .cor",  atributo: "fill" }
    ] }
];

// Os ícones da capa, por tema, na ordem dos 3 lugares (slots) do layout
const conjuntosIcones = {
    cinema: ["ingresso", "pipoca", "claquete"],
    teatro: ["ingresso", "holofote", "mascaras"]
};

// As máscaras só existem nestas cores (as outras não têm arquivo)
const coresDasMascaras = ["cortina", "holofote", "veludo", "camarote", "letreiro"];

// Cada tema: as cores das camadas, a cor dos ícones e o texto do selo da capa
const temas = {
    cinema: {
        cores: { selo: "#FF0000", padrao: "#7B0000", "logo-assento": "#FF0000", "assento-circulo": "#FF0000", "titulo-top": "#FF0000", linha: "#FF0000",
                 traco: "#FF0000", nota: "#FF0000", chamada: "#FF0000", "poltrona-chamada": "#FF0000", botao: "#FF0000" },
        corIcones: "cortina",
        selo: "CINEMA"
    },
    teatro: {
        cores: { selo: "#FFBF00", padrao: "#6C2CCF", "logo-assento": "#FFBF00", "assento-circulo": "#FFBF00", "titulo-top": "#FFBF00", linha: "#FFBF00",
                 traco: "#FFBF00", nota: "#FFBF00", chamada: "#FFBF00", "poltrona-chamada": "#FFBF00", botao: "#FFBF00" },
        corIcones: "holofote",
        selo: "TEATRO"
    }
};

// Classificação indicativa: o texto e a cor oficial de cada uma
const classificacoes = {
    "L":  "#0C9B48",
    "10": "#00A0DF",
    "12": "#F4BB13",
    "14": "#F28C1E",
    "16": "#E3242B",
    "18": "#070707"
};

// As fontes que vão junto dentro do PNG (o navegador não empresta as da página)
const fontesDoPost = [
    { familia: "New Genuine",  peso: "500", estilo: "normal", arquivo: "fontes/NewGenuine-Medium.ttf" },
    { familia: "New Genuine",  peso: "700", estilo: "normal", arquivo: "fontes/NewGenuine-Bold.ttf" },
    { familia: "Poppins Post", peso: "400", estilo: "normal", arquivo: "fontes/Poppins-Regular.ttf" },
    { familia: "Poppins Post", peso: "400", estilo: "italic", arquivo: "fontes/Poppins-Italic.ttf" },
    { familia: "Poppins Post", peso: "500", estilo: "normal", arquivo: "fontes/Poppins-Medium.ttf" },
    { familia: "Poppins Post", peso: "500", estilo: "italic", arquivo: "fontes/Poppins-MediumItalic.ttf" },
    { familia: "Poppins Post", peso: "700", estilo: "normal", arquivo: "fontes/Poppins-Bold.ttf" },
    { familia: "Grunges",      peso: "400", estilo: "normal", arquivo: "fontes/Grunges.ttf" }
];

// O que está escolhido agora
let layoutAtual = layouts[0];
let temaAtual = "cinema";            // qual conjunto de ícones da capa (cinema ou teatro)
let temaMarcado = "cinema";          // qual botão de tema está aceso (null = mexeu na mão)
let corIconesAtual = "cortina";
let prontoParaSalvar = false;        // só salva depois de montar o post (senão salvaria o padrão por cima)

// Quanto os ícones de cada template foram arrastados (andam sempre juntos).
// Cada template guarda o seu: { "capa-resenha": { dx, dy }, ... }
let deslocamentos = {};

function deslocamentoAtual() {
    if (deslocamentos[layoutAtual.id] === undefined) {
        deslocamentos[layoutAtual.id] = { dx: 0, dy: 0 };
    }
    return deslocamentos[layoutAtual.id];
}

// O assento escolhido na ficha técnica (coluna 0 a 13, fileira 0 a 3)
const assentoEscolhido = { coluna: 13, fileira: 2 };

// A chave onde as escolhas ficam guardadas no localStorage
const CHAVE_ESCOLHAS = "estudioEscolhas";

const SVG = "http://www.w3.org/2000/svg";


// =====================================================================
// 2. FUNÇÕES
// =====================================================================

// ---------- Lista de templates ----------

// Desenha a lista da esquerda: um grupo por categoria, um item por template
function desenharListaTemplates() {
    // 1. Junta as categorias, sem repetir, na ordem em que aparecem
    const categorias = [];
    for (const layout of layouts) {
        if (!categorias.includes(layout.categoria)) {
            categorias.push(layout.categoria);
        }
    }

    // 2. Para cada categoria: um título e os templates dela
    for (const categoria of categorias) {
        const titulo = document.createElement("p");
        titulo.classList.add("grupo-templates");
        titulo.textContent = categoria;
        listaTemplates.appendChild(titulo);

        const daCategoria = layouts.filter(function (layout) {
            return layout.categoria === categoria;
        });

        for (const layout of daCategoria) {
            const item = document.createElement("button");
            item.type = "button";
            item.classList.add("item-template");
            item.dataset.layout = layout.id;

            const miniatura = document.createElement("img");
            miniatura.src = layout.previa;
            miniatura.alt = "";
            item.appendChild(miniatura);

            const nome = document.createElement("span");
            nome.textContent = layout.nome;
            item.appendChild(nome);

            item.addEventListener("click", function () {
                escolherLayout(layout);
            });
            listaTemplates.appendChild(item);
        }
    }
}

// Marca o template na lista, mostra o nome embaixo do post
// e mostra só as seções de controles que esse template usa
function marcarLayout(layout) {
    for (const item of listaTemplates.querySelectorAll(".item-template")) {
        item.classList.toggle("escolhido", item.dataset.layout === layout.id);
    }
    legendaPalco.textContent = `${layout.categoria} · ${layout.nome} · ${layout.formato}`;

    // Seções e pedaços de seção marcados com data-recurso
    for (const elemento of document.querySelectorAll("[data-recurso]")) {
        elemento.hidden = !layout.recursos.includes(elemento.dataset.recurso);
    }

    // Linhas de cor que só existem em alguns templates
    for (const linha of document.querySelectorAll("[data-camada]")) {
        const camada = camadasDeCor.find(function (c) {
            return c.id === linha.dataset.camada;
        });
        linha.hidden = camada.layouts !== undefined && !camada.layouts.includes(layout.id);
    }

    // Abre a primeira seção visível (e fecha as outras)
    const primeira = document.querySelector("details.secao:not([hidden])");
    if (primeira !== null) {
        primeira.open = true;
    }
}

// Troca o template do post
async function escolherLayout(layout) {
    if (layout === layoutAtual) {
        return;
    }
    layoutAtual = layout;
    marcarLayout(layout);

    await recarregarLayout();
    salvarEscolhas();
}

// Carrega o SVG do template atual de novo e põe no lugar do que está no palco
async function recarregarLayout() {
    const antigo = palco.querySelector("#peca-layout");
    const novo = await carregarPeca({ ...layoutAtual, id: "layout" });
    antigo.replaceWith(novo);
    await prepararLayout();
}

// ---------- Carregar SVGs ----------

// Busca um arquivo SVG e devolve o elemento <svg> dele
async function buscarSvg(caminho) {
    // "no-cache": confere com o servidor se o arquivo mudou, em vez de usar
    // uma cópia velha (ou pela metade) guardada pelo navegador
    const resposta = await fetch(caminho, { cache: "no-cache" });   // por isso precisa do Live Server
    if (!resposta.ok) {
        console.error(`Estúdio: não achei o arquivo ${caminho} (erro ${resposta.status})`);
    }
    const texto = await resposta.text();           // o SVG chega como texto
    const documento = new DOMParser().parseFromString(texto, "image/svg+xml");

    // Se o arquivo estiver quebrado, o navegador põe um <parsererror> dentro
    // em vez de dar erro. Aqui a gente avisa no Console pra não ficar no escuro.
    if (documento.querySelector("parsererror") !== null) {
        console.error(`Estúdio: o arquivo ${caminho} está quebrado ou incompleto`);
    }
    return documento.documentElement;              // o elemento <svg> de verdade
}

// Carrega uma peça e devolve o <svg> dela, já na posição certa
async function carregarPeca(peca) {
    const svgPeca = await buscarSvg(peca.arquivo);

    // Um <svg> dentro de outro aceita x, y, width e height: é assim que ele vai pro lugar
    svgPeca.setAttribute("id", "peca-" + peca.id);
    svgPeca.setAttribute("x", peca.x);
    svgPeca.setAttribute("y", peca.y);
    svgPeca.setAttribute("width", peca.largura);
    svgPeca.setAttribute("height", peca.altura);
    return svgPeca;
}

// Deixa o template recém-carregado com tudo que está escolhido:
// cores, textos, imagem, ícones e assento
async function prepararLayout() {
    for (const camada of camadasDeCor) {
        pintarCamada(camada, camada.cor);
    }
    atualizarTitulo();
    atualizarSelo();
    mostrarCamposDoTema();
    atualizarInfoPrincipal();
    atualizarInfoSecundaria();
    atualizarTop();
    desenharPontos();
    atualizarFrase();
    atualizarBlocos();
    atualizarTituloCurta();
    atualizarFichaCurta();
    atualizarNota();
    atualizarSetas();
    atualizarChamada();
    await prepararImagens();
    escolherCorIcones(corIconesAtual);
    ativarAssentos();
    ativarArrasteGrupoIcones();
}

// ---------- Ícones ----------

// Os ícones vêm com um <style> dentro (".cls-1 { fill: red }"). Num SVG só,
// os estilos de um ícone pintariam os outros. Então a cor de cada classe
// vira um atributo fill na própria forma, e o <style> sai.
function estilosParaAtributos(svgIcone) {
    const estilo = svgIcone.querySelector("style");
    if (estilo === null) {
        return;
    }

    const regras = estilo.textContent.matchAll(/\.([\w-]+)\s*\{[^}]*fill:\s*([^;}\s]+)/g);
    for (const regra of regras) {
        const classe = regra[1];
        const cor = regra[2];
        for (const forma of svgIcone.querySelectorAll("." + classe)) {
            forma.setAttribute("fill", cor);
            forma.removeAttribute("class");
        }
    }
    estilo.remove();
}

// Os ícones são só contorno: clicar no "meio vazio" passaria direto pra camada de trás.
// Um retângulo transparente do tamanho do ícone vira uma área de pegar invisível.
function adicionarAreaDePegar(svgIcone) {
    const caixa = svgIcone.getAttribute("viewBox").split(/[\s,]+/);   // "0 0 979.78 872" → x, y, largura, altura
    const area = document.createElementNS(SVG, "rect");
    area.setAttribute("x", caixa[0]);
    area.setAttribute("y", caixa[1]);
    area.setAttribute("width", caixa[2]);
    area.setAttribute("height", caixa[3]);
    area.setAttribute("fill", "transparent");
    svgIcone.prepend(area);
}

// Capa: coloca os 3 ícones do tema nos lugares (slots) que o layout marcou
async function desenharIcones() {
    const layout = palco.querySelector("#peca-layout");
    const slots = layout.querySelectorAll('[id^="slot-icone-"]');   // só os slots (id começa com "slot-icone-")
    if (slots.length === 0) {
        return;                                                      // esse template não tem slots
    }
    const nomes = conjuntosIcones[temaAtual];

    for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const svgIcone = await buscarSvg(`imagens/icones/${nomes[i]}-${corIconesAtual}.svg`);
        estilosParaAtributos(svgIcone);
        adicionarAreaDePegar(svgIcone);

        // O ícone tem o mesmo tamanho do slot (e fica centralizado nele)
        svgIcone.setAttribute("width", slot.getAttribute("width"));
        svgIcone.setAttribute("height", slot.getAttribute("height"));

        // Troca o ícone antigo desse lugar pelo novo
        const antigo = layout.querySelector("#icone-" + (i + 1));
        if (antigo !== null) {
            antigo.remove();
        }
        svgIcone.setAttribute("id", "icone-" + (i + 1));
        svgIcone.classList.add("icone-arrastavel");
        slot.after(svgIcone);

        // Arrastar qualquer um dos ícones move o grupo todo
        tornarArrastavel(svgIcone, function (moverX, moverY) {
            deslocamentoAtual().dx += moverX;
            deslocamentoAtual().dy += moverY;
            posicionarIcones();
        });
    }
    posicionarIcones();
}

// Capa: coloca os ícones no lugar: posição de cada slot + o deslocamento do grupo
function posicionarIcones() {
    const layout = palco.querySelector("#peca-layout");
    const slots = layout.querySelectorAll('[id^="slot-icone-"]');
    if (slots.length === 0) {
        return;
    }

    // 1. A "caixa" que envolve os 3 slots juntos
    let esquerda = Infinity, topo = Infinity, direita = -Infinity, base = -Infinity;
    for (const slot of slots) {
        const x = Number(slot.getAttribute("x"));
        const y = Number(slot.getAttribute("y"));
        esquerda = Math.min(esquerda, x);
        topo = Math.min(topo, y);
        direita = Math.max(direita, x + Number(slot.getAttribute("width")));
        base = Math.max(base, y + Number(slot.getAttribute("height")));
    }

    // 2. Não deixa o grupo sair do layout
    const d = deslocamentoAtual();
    d.dx = Math.max(-esquerda, Math.min(layoutAtual.largura - direita, d.dx));
    d.dy = Math.max(-topo, Math.min(layoutAtual.altura - base, d.dy));

    // 3. Cada ícone = seu slot + o mesmo deslocamento
    for (let i = 0; i < slots.length; i++) {
        const icone = layout.querySelector("#icone-" + (i + 1));
        if (icone !== null) {
            icone.setAttribute("x", Number(slots[i].getAttribute("x")) + d.dx);
            icone.setAttribute("y", Number(slots[i].getAttribute("y")) + d.dy);
        }
    }
    salvarEscolhas();
}

// Devolve os ícones (e todos os grupos arrastáveis) ao lugar original do layout
function voltarIcones() {
    zerarDeslocamentos();
    posicionarIcones();
    posicionarGrupoIcones();
}

// Apaga os deslocamentos de todos os grupos do template atual
function zerarDeslocamentos() {
    deslocamentos[layoutAtual.id] = { dx: 0, dy: 0 };
    for (const nome of gruposDoLayout()) {
        delete deslocamentos[layoutAtual.id + "/" + nome];
    }
}

// Os grupos arrastáveis do template. grupoIcones pode ser um nome ("setas")
// ou uma lista de nomes (["setas", "nota"]): aqui vira sempre uma lista.
function gruposDoLayout() {
    if (layoutAtual.grupoIcones === undefined) {
        return [];
    }
    return [].concat(layoutAtual.grupoIcones);
}

// Cada grupo guarda o próprio deslocamento. O primeiro usa a chave antiga
// (o id do template), pra não perder o que já estava salvo.
function deslocamentoDoGrupo(nome) {
    if (nome === gruposDoLayout()[0]) {
        return deslocamentoAtual();
    }
    const chave = layoutAtual.id + "/" + nome;
    if (deslocamentos[chave] === undefined) {
        deslocamentos[chave] = { dx: 0, dy: 0 };
    }
    return deslocamentos[chave];
}

// Nos outros templates de resenha, os ícones (setas, Curta, Compartilhe) ficam
// num grupo do SVG. O grupo inteiro anda junto: um transform="translate(...)".
function posicionarGrupoIcones() {
    for (const nome of gruposDoLayout()) {
        const grupo = palco.querySelector("#peca-layout #" + nome);
        if (grupo === null) {
            continue;
        }
        // getBBox: a caixa do grupo SEM o deslocamento (a posição original dele)
        const caixa = grupo.getBBox();
        const d = deslocamentoDoGrupo(nome);

        // Não deixa sair do post (nem entrar na assinatura, que começa no 1225)
        d.dx = Math.max(-layoutAtual.x - caixa.x, Math.min(1080 - layoutAtual.x - caixa.x - caixa.width, d.dx));
        d.dy = Math.max(-layoutAtual.y - caixa.y, Math.min(1225 - layoutAtual.y - caixa.y - caixa.height, d.dy));
        grupo.setAttribute("transform", `translate(${d.dx} ${d.dy})`);
    }
    salvarEscolhas();
}

function ativarArrasteGrupoIcones() {
    for (const nome of gruposDoLayout()) {
        const grupo = palco.querySelector("#peca-layout #" + nome);
        if (grupo === null) {
            continue;
        }
        // Um retângulo transparente por baixo cobre os espaços entre os ícones:
        // dá pra pegar o grupo em qualquer ponto dele
        const caixa = grupo.getBBox();
        const area = document.createElementNS(SVG, "rect");
        area.setAttribute("x", caixa.x);
        area.setAttribute("y", caixa.y);
        area.setAttribute("width", caixa.width);
        area.setAttribute("height", caixa.height);
        area.setAttribute("fill", "transparent");
        grupo.prepend(area);

        grupo.classList.add("icone-arrastavel");
        tornarArrastavel(grupo, function (moverX, moverY) {
            deslocamentoDoGrupo(nome).dx += moverX;
            deslocamentoDoGrupo(nome).dy += moverY;
            posicionarGrupoIcones();
        });
    }
    posicionarGrupoIcones();
}

// Ficha técnica: os ícones (Curta, Compartilhe, setas) mudam de cor direto
function pintarIconesDoLayout(hex) {
    for (const forma of palco.querySelectorAll("#peca-layout .cor-icones")) {
        forma.setAttribute("fill", hex);
    }
    // As imagens são pintadas por um filtro SVG: a cor fica no flood-color dele
    for (const filtro of palco.querySelectorAll("#peca-layout .cor-icones-filtro")) {
        filtro.setAttribute("flood-color", hex);
    }
}

// ---------- Cores ----------

// true = cor escura (texto claro por cima). A mesma conta da aba Ícones.
function ehEscura(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brilho = (r * 299 + g * 587 + b * 114) / 1000 / 2.55;   // de 0 a 100
    return brilho < 60;
}

// Pinta uma camada em todos os seus alvos
function pintarCamada(camada, hex) {
    camada.cor = hex;

    for (const alvo of camada.alvos) {
        for (const parte of palco.querySelectorAll(alvo.seletor)) {
            parte.setAttribute(alvo.atributo, hex);
        }
    }

    // O texto do selo (e o do botão da chamada) fica claro ou escuro, conforme a cor de trás
    const textoPorCima = { selo: "#selo-texto", botao: "#botao-texto" };
    if (textoPorCima[camada.id] !== undefined) {
        const texto = palco.querySelector(textoPorCima[camada.id]);
        if (texto !== null) {
            texto.setAttribute("fill", ehEscura(hex) ? "#FFFFFF" : "#260000");
        }
    }

    marcarBolinha(`[data-camada="${camada.id}"]`, hex);
    salvarEscolhas();
}

// Acende só a bolinha da cor escolhida dentro de um grupo
function marcarBolinha(grupo, hex) {
    for (const bolinha of document.querySelectorAll(grupo + " .bolinha")) {
        bolinha.classList.toggle("escolhida", bolinha.dataset.hex === hex);
    }
}

// Cria uma bolinha de cor (um botão redondo)
function criarBolinha(cor) {
    const bolinha = document.createElement("button");
    bolinha.type = "button";
    bolinha.classList.add("bolinha");
    bolinha.style.backgroundColor = cor.hex;
    bolinha.title = `${cor.nome} · ${cor.hex}`;
    bolinha.dataset.hex = cor.hex;
    return bolinha;
}

// Cria a linha de controles de UMA camada: nome + bolinhas da paleta
function desenharControleCamada(camada) {
    const linha = document.createElement("div");
    linha.classList.add("linha-peca");
    linha.dataset.camada = camada.id;

    const nome = document.createElement("p");
    nome.textContent = camada.nome;
    linha.appendChild(nome);

    const bolinhas = document.createElement("div");
    bolinhas.classList.add("bolinhas");

    for (const cor of paleta) {
        const bolinha = criarBolinha(cor);
        bolinha.addEventListener("click", function () {
            pintarCamada(camada, cor.hex);
            marcarTema(null);              // mexeu na mão: nenhum tema fica marcado
        });
        bolinhas.appendChild(bolinha);
    }

    linha.appendChild(bolinhas);
    return linha;
}

// Põe a linha de cada camada na seção certa. A cor do destaque aparece
// em toda seção de texto (cada template de resenha tem a sua).
function desenharControlesDeCor() {
    for (const camada of camadasDeCor) {
        if (camada.secao === "assento") {
            coresAssento.appendChild(desenharControleCamada(camada));
        } else if (camada.secao === "frase") {
            coresFrase.appendChild(desenharControleCamada(camada));
        } else if (camada.secao === "nota") {
            coresNota.appendChild(desenharControleCamada(camada));
        } else if (camada.secao === "texto") {
            for (const caixa of document.querySelectorAll(".cores-texto")) {
                caixa.appendChild(desenharControleCamada(camada));
            }
        } else {
            listaCamadas.appendChild(desenharControleCamada(camada));
        }
    }
}

// Bolinhas da cor dos ícones: só as cores que têm arquivo de ícone
function desenharCoresIcones() {
    for (const cor of paleta) {
        if (cor.arquivo === undefined) {
            continue;                      // cor sem ícones: pula
        }
        const bolinha = criarBolinha(cor);
        bolinha.dataset.arquivo = cor.arquivo;
        bolinha.addEventListener("click", function () {
            escolherCorIcones(cor.arquivo);
            marcarTema(null);
        });
        coresIcones.appendChild(bolinha);
    }
}

function escolherCorIcones(arquivo) {
    corIconesAtual = arquivo;

    // Na capa de teatro tem máscaras, que não existem em todas as cores
    const temMascaras = layoutAtual.iconesDeArquivo === true &&
                        conjuntosIcones[temaAtual].includes("mascaras");
    for (const bolinha of coresIcones.querySelectorAll(".bolinha")) {
        bolinha.classList.toggle("escolhida", bolinha.dataset.arquivo === arquivo);
        bolinha.disabled = temMascaras && !coresDasMascaras.includes(bolinha.dataset.arquivo);
    }

    const cor = paleta.find(function (c) {
        return c.arquivo === arquivo;
    });
    desenharIcones();                      // capa (arquivos de ícone)
    pintarIconesDoLayout(cor.hex);         // ficha (ícones que mudam de cor direto)
    salvarEscolhas();
}

// ---------- Temas ----------

function aplicarTema(nomeTema) {
    const tema = temas[nomeTema];
    temaAtual = nomeTema;

    for (const camada of camadasDeCor) {
        if (tema.cores[camada.id] !== undefined) {
            pintarCamada(camada, tema.cores[camada.id]);
        }
    }

    campoSelo.value = tema.selo;
    atualizarSelo();
    mostrarCamposDoTema();
    atualizarInfoPrincipal();             // ficha: cinema e teatro têm linhas diferentes
    escolherCorIcones(tema.corIcones);     // também redesenha os ícones do tema
    marcarTema(nomeTema);
}

// Deixa aceso só o botão do tema escolhido (null = nenhum)
function marcarTema(nomeTema) {
    temaMarcado = nomeTema;
    salvarEscolhas();
    for (const botao of botoesTema) {
        botao.classList.toggle("ativo", botao.dataset.tema === nomeTema);
    }
}

// ---------- Textos da capa ----------

// Reescreve o título: cada linha do campo vira um <tspan> no SVG.
// O tamanho da fonte se ajusta: título curto fica maior, comprido fica menor.
function atualizarTitulo() {
    const titulo = palco.querySelector("#titulo");
    if (titulo === null) {
        return;                              // esse template não tem título
    }
    const linhas = campoTitulo.value.toUpperCase().split("\n").filter(function (linha) {
        return linha.trim() !== "";
    });

    // A "caixa" do título no layout: começa em x 454, tem 590 px de largura,
    // e o meio dela fica na altura 568 (o meio do título original do Figma)
    const larguraMaxima = 590;
    const alturaMaxima = 330;
    const meio = 568;
    const tamanhoMaximo = 190;               // nem o título mais curto passa disso
    const entreLinhasPorTamanho = 148 / 115; // no Figma: fonte 115, uma linha a cada 148 px

    titulo.replaceChildren();                // apaga as linhas antigas
    for (const texto of linhas) {
        const tspan = document.createElementNS(SVG, "tspan");
        tspan.setAttribute("x", 454);
        tspan.textContent = texto;
        titulo.appendChild(tspan);
    }
    const tspans = titulo.children;
    if (tspans.length === 0) {
        salvarEscolhas();
        return;
    }

    // 1. Mede a linha mais larga num tamanho de teste (100)
    titulo.setAttribute("font-size", 100);
    let maisLarga = 0;
    for (const tspan of tspans) {
        maisLarga = Math.max(maisLarga, tspan.getComputedTextLength());
    }

    // 2. O tamanho que faz a linha mais larga ocupar a largura toda...
    let tamanho = 100 * larguraMaxima / maisLarga;

    // 3. ...mas sem passar da altura da caixa (contando as linhas) nem do máximo
    const alturaPorTamanho = (tspans.length - 1) * entreLinhasPorTamanho + 0.75;
    tamanho = Math.min(tamanho, alturaMaxima / alturaPorTamanho, tamanhoMaximo);
    titulo.setAttribute("font-size", tamanho);

    // 4. Distribui as linhas em volta do meio da caixa
    const entreLinhas = entreLinhasPorTamanho * tamanho;
    const alturaDoBloco = (tspans.length - 1) * entreLinhas + 0.75 * tamanho;
    const primeiraLinha = meio - alturaDoBloco / 2 + 0.75 * tamanho;
    for (let i = 0; i < tspans.length; i++) {
        tspans[i].setAttribute("y", primeiraLinha + i * entreLinhas);
    }
    salvarEscolhas();
}

function atualizarSelo() {
    const tspan = palco.querySelector("#selo-texto tspan");
    if (tspan !== null) {
        tspan.textContent = campoSelo.value.toUpperCase();
    }
    salvarEscolhas();
}

// ---------- Textos da ficha técnica ----------

// Um <canvas> invisível só pra medir a largura dos textos
const medidor = document.createElement("canvas").getContext("2d");

function larguraDoTexto(texto, tamanho, italico) {
    medidor.font = `${italico ? "italic " : ""}400 ${tamanho}px "Poppins Post"`;
    return medidor.measureText(texto).width;
}

// Quebra "RÓTULO: valor" em linhas que caibam na largura.
// A primeira linha começa depois do rótulo; as outras, na margem.
// Um Enter no campo força uma linha nova.
function quebrarEmLinhas(campo, tamanho, larguraMaxima) {
    let valor = campo.entrada.value.trim();
    if (campo.maiusculas) {
        valor = valor.toUpperCase();
    }
    const linhas = [];
    let espaco = larguraMaxima;
    if (campo.rotulo !== "") {
        espaco = larguraMaxima - larguraDoTexto(campo.rotulo + " ", tamanho, false);
    }

    for (const paragrafo of valor.split("\n")) {
        let linha = "";
        for (const palavra of paragrafo.trim().split(/\s+/)) {
            const tentativa = linha === "" ? palavra : linha + " " + palavra;
            if (larguraDoTexto(tentativa, tamanho, campo.italico) <= espaco || linha === "") {
                linha = tentativa;
            } else {
                linhas.push(linha);          // não coube: fecha a linha e começa outra
                linha = palavra;
                espaco = larguraMaxima;      // da segunda linha em diante, a linha inteira
            }
        }
        linhas.push(linha);
        espaco = larguraMaxima;
    }
    return linhas;
}

// Os campos que aparecem no tema atual (cinema tem Gênero; teatro tem Local)
function camposDoTema() {
    return camposPrincipais.filter(function (campo) {
        return campo.temas.includes(temaAtual);
    });
}

// Mostra no painel só as caixas de texto do tema atual
function mostrarCamposDoTema() {
    for (const caixa of document.querySelectorAll("[data-so-tema]")) {
        caixa.hidden = caixa.dataset.soTema !== temaAtual;
    }
}

// Reescreve as informações principais (as do tema atual), uma embaixo da outra.
// Se não couber até os assentos, a letra diminui um pouco.
function atualizarInfoPrincipal() {
    const grupo = palco.querySelector("#info-principal");
    if (grupo === null) {
        return;                              // esse template não tem essas informações
    }

    const campos = camposDoTema().filter(function (campo) {
        return campo.entrada.value.trim() !== "";   // campo vazio não aparece
    });

    // Medidas do Figma: fonte 38.9, margem x 27, primeira linha em y 262,
    // uma linha a cada 58 px, um campo a cada ~97 px, e o texto vai até x 785.
    // Tudo tem que terminar antes dos assentos (y 600).
    const margem = 27;
    const larguraMaxima = 785 - margem;
    const limite = 600;
    let tamanho = 38.9;
    let blocos;

    while (true) {
        blocos = campos.map(function (campo) {
            return quebrarEmLinhas(campo, tamanho, larguraMaxima);
        });
        const escala = tamanho / 38.9;
        const totalLinhas = blocos.reduce(function (soma, linhas) { return soma + linhas.length; }, 0);
        const ultimaLinha = 262.6 + (totalLinhas - blocos.length) * 58 * escala +
                            (blocos.length - 1) * 97 * escala;
        if (ultimaLinha <= limite || tamanho < 24) {
            break;
        }
        tamanho = tamanho * 0.94;            // não coube: 6% menor e tenta de novo
    }

    // Desenha
    const escala = tamanho / 38.9;
    let y = 262.6;
    grupo.replaceChildren();
    for (let i = 0; i < campos.length; i++) {
        const texto = document.createElementNS(SVG, "text");
        texto.setAttribute("fill", "white");
        texto.setAttribute("font-family", "Poppins Post");
        texto.setAttribute("font-size", tamanho);
        texto.setAttribute("xml:space", "preserve");

        // Primeira linha: o rótulo (normal), se tiver, e o começo do valor
        const temRotulo = campos[i].rotulo !== "";
        if (temRotulo) {
            const rotulo = document.createElementNS(SVG, "tspan");
            rotulo.setAttribute("x", margem);
            rotulo.setAttribute("y", y);
            rotulo.textContent = campos[i].rotulo + " ";
            texto.appendChild(rotulo);
        }

        blocos[i].forEach(function (linha, n) {
            const tspan = document.createElementNS(SVG, "tspan");
            if (campos[i].italico) {
                tspan.setAttribute("font-style", "italic");
            }
            if (n > 0) {                     // da segunda linha em diante: volta pra margem
                y = y + 58 * escala;
            }
            if (n > 0 || !temRotulo) {       // sem rótulo, a primeira linha também começa na margem
                tspan.setAttribute("x", margem);
                tspan.setAttribute("y", y);
            }
            tspan.textContent = linha;
            texto.appendChild(tspan);
        });

        grupo.appendChild(texto);
        y = y + 97 * escala;
    }
    salvarEscolhas();
}

// Ano, duração e classificação indicativa (com a cor oficial)
function atualizarInfoSecundaria() {
    const ano = palco.querySelector("#info-ano tspan");
    if (ano === null) {
        return;
    }
    ano.textContent = campoAno.value;
    palco.querySelector("#info-duracao tspan").textContent =
        campoDuracao.value === "" ? "" : campoDuracao.value + " minutos";

    const idade = campoClassificacao.value;
    palco.querySelector("#classificacao-texto tspan").textContent = idade;
    palco.querySelector("#classificacao-selo").setAttribute("fill", classificacoes[idade]);
    salvarEscolhas();
}

// ---------- Textos do Top 3 ----------

// Escreve um texto de uma linha só. Se passar da largura, a letra diminui.
function escreverEmUmaLinha(elemento, texto, tamanho, larguraMaxima) {
    const tspan = elemento.querySelector("tspan");
    tspan.textContent = texto;
    elemento.setAttribute("font-size", tamanho);
    const largura = tspan.getComputedTextLength();
    if (largura > larguraMaxima) {
        elemento.setAttribute("font-size", tamanho * larguraMaxima / largura);
    }
}

function atualizarTop() {
    const titulo = palco.querySelector("#titulo-top");
    if (titulo === null) {
        return;                              // esse template não é o Top 3
    }
    // Título e subtítulo: centralizados, cabem em 1000 px
    escreverEmUmaLinha(titulo, campoTituloTop.value.toUpperCase(), 150, 1000);
    escreverEmUmaLinha(palco.querySelector("#subtitulo-top"), campoSubtituloTop.value, 40, 1000);

    // Os 3 filmes: nome e info cabem em 460 px (do lado do pôster até a borda do ingresso)
    for (let n = 1; n <= 3; n++) {
        escreverEmUmaLinha(palco.querySelector("#nome-" + n), document.getElementById("campoNome" + n).value, 40, 460);
        escreverEmUmaLinha(palco.querySelector("#info-" + n), document.getElementById("campoInfo" + n).value, 23, 460);
    }
    salvarEscolhas();
}

// ---------- Resenha com linha lateral ----------

// A cor atual de uma camada (pelo id)
function corDaCamada(id) {
    return camadasDeCor.find(function (c) { return c.id === id; }).cor;
}

// Desenha um ponto por slide na linha lateral. O slide atual fica "vazado".
function desenharPontos() {
    const grupo = palco.querySelector("#pontos");
    if (grupo === null) {
        return;
    }
    // Os números ficam sempre dentro do possível: 1 a 12 slides, atual entre 1 e o total
    const total = Math.max(1, Math.min(12, Number(campoSlides.value) || 1));
    const atual = Math.max(1, Math.min(total, Number(campoSlideAtual.value) || 1));
    campoSlideAtual.max = total;

    // Os pontos se espalham por igual entre o topo (21) e o pé (1010) da linha
    grupo.replaceChildren();
    for (let i = 0; i < total; i++) {
        const y = total === 1 ? 21 : 21 + i * (1010 - 21) / (total - 1);
        const ponto = document.createElementNS(SVG, "circle");
        ponto.setAttribute("cx", 14);
        ponto.setAttribute("cy", y);
        ponto.setAttribute("r", 12);
        if (i === atual - 1) {
            ponto.setAttribute("class", "cor-fundo-ponto cor-linha-contorno");
            ponto.setAttribute("fill", corDaCamada("fundo"));
            ponto.setAttribute("stroke", corDaCamada("linha"));
            ponto.setAttribute("stroke-width", 4);
        } else {
            ponto.setAttribute("class", "cor-linha-ponto");
            ponto.setAttribute("fill", corDaCamada("linha"));
        }
        grupo.appendChild(ponto);
    }
    salvarEscolhas();
}

// Lê o texto com as marcações e separa em parágrafos → palavras → pedaços.
// *assim* vira itálico; [assim] vira destaque (Grunges, na cor de destaque).
// Uma linha em branco entre parágrafos vira um espaço a mais no post.
function lerMarcacoes(texto) {
    const paragrafos = [];
    let estilo = { italico: false, destaque: false };
    let palavra = [];
    let pedaco = "";
    let linhaEmBranco = false;

    function fecharPedaco() {
        if (pedaco !== "") {
            const tipo = estilo.destaque ? "destaque" : (estilo.italico ? "italico" : "normal");
            palavra.push({ texto: pedaco, estilo: tipo });
            pedaco = "";
        }
    }
    function fecharPalavra() {
        fecharPedaco();
        if (palavra.length > 0) {
            paragrafos[paragrafos.length - 1].palavras.push(palavra);
            palavra = [];
        }
    }

    for (const linha of texto.split("\n")) {
        if (linha.trim() === "") {
            linhaEmBranco = paragrafos.length > 0;   // só conta se já tem parágrafo antes
            continue;
        }
        paragrafos.push({ palavras: [], espacoAntes: linhaEmBranco });
        linhaEmBranco = false;
        for (const letra of linha) {
            if (letra === "*") {
                fecharPedaco();
                estilo.italico = !estilo.italico;
            } else if (letra === "[" || letra === "]") {
                fecharPedaco();
                estilo.destaque = letra === "[";
            } else if (letra === " ") {
                fecharPalavra();
            } else {
                pedaco += letra;
            }
        }
        fecharPalavra();
    }
    return paragrafos;
}

// A fonte de cada estilo, pra medir e pra desenhar
function fonteDoEstilo(estilo, tamanho, bloco) {
    if (estilo === "destaque") {
        return `${tamanho * bloco.destaque}px Grunges`;
    }
    return `${estilo === "italico" ? "italic " : ""}${bloco.peso} ${tamanho}px "Poppins Post"`;
}

function larguraDoPedaco(pedaco, tamanho, bloco) {
    medidor.font = fonteDoEstilo(pedaco.estilo, tamanho, bloco);
    return medidor.measureText(pedaco.texto).width;
}

// Quebra os parágrafos em linhas que caibam na largura do bloco
function montarLinhas(paragrafos, tamanho, bloco) {
    medidor.font = fonteDoEstilo("normal", tamanho, bloco);
    const espaco = medidor.measureText(" ").width;
    const linhas = [];

    for (const paragrafo of paragrafos) {
        let linha = [];
        let usada = 0;
        let primeira = true;
        for (const palavra of paragrafo.palavras) {
            const larguraPalavra = palavra.reduce(function (soma, pedaco) {
                return soma + larguraDoPedaco(pedaco, tamanho, bloco);
            }, 0);
            const precisa = linha.length === 0 ? larguraPalavra : usada + espaco + larguraPalavra;
            if (precisa > bloco.largura && linha.length > 0) {
                linhas.push({ palavras: linha, ultima: false, espacoAntes: primeira && paragrafo.espacoAntes });
                primeira = false;
                linha = [];
                usada = 0;
            }
            linha.push({ pedacos: palavra, largura: larguraPalavra });
            usada = linha.length === 1 ? larguraPalavra : usada + espaco + larguraPalavra;
        }
        if (linha.length > 0) {
            // última linha do parágrafo: sem justificar
            linhas.push({ palavras: linha, ultima: true, espacoAntes: primeira && paragrafo.espacoAntes });
        }
    }
    return { linhas: linhas, espaco: espaco };
}

// A altura (y) de cada linha: uma a cada 1,5 × o tamanho, mais uma linha
// inteira de espaço antes dos parágrafos que vieram depois de uma linha em branco
function alturasDasLinhas(linhas, tamanho, bloco) {
    let y = bloco.primeiraLinha - 1.1 * bloco.tamanho + 1.1 * tamanho;
    return linhas.map(function (linha, n) {
        if (n > 0) {
            y = y + 1.5 * tamanho * (linha.espacoAntes ? 2 : 1);
        }
        return y;
    });
}

// Escreve um bloco de texto justificado, palavra por palavra (como o Figma faz)
function desenharBloco(bloco) {
    const grupo = palco.querySelector("#" + bloco.grupo);
    if (grupo === null) {
        return;
    }
    grupo.replaceChildren();
    const paragrafos = lerMarcacoes(document.getElementById(bloco.campo).value);
    if (paragrafos.length === 0) {
        return;
    }

    // Começa no tamanho do Figma. Se passar do limite, a letra diminui 5% e tenta de novo.
    let tamanho = bloco.tamanho;
    let resultado, alturas;
    while (true) {
        resultado = montarLinhas(paragrafos, tamanho, bloco);
        alturas = alturasDasLinhas(resultado.linhas, tamanho, bloco);
        if (alturas[alturas.length - 1] <= bloco.limite || tamanho < 18) {
            break;
        }
        tamanho = tamanho * 0.95;
    }

    const texto = document.createElementNS(SVG, "text");
    texto.setAttribute("fill", "white");
    texto.setAttribute("font-family", "Poppins Post");
    texto.setAttribute("font-weight", bloco.peso);
    texto.setAttribute("font-size", tamanho);

    resultado.linhas.forEach(function (linha, n) {
        const y = alturas[n];
        const ocupado = linha.palavras.reduce(function (soma, p) { return soma + p.largura; }, 0);

        // Justificar: o espaço que sobra é dividido entre as palavras
        let entre = resultado.espaco;
        if (!linha.ultima && linha.palavras.length > 1) {
            entre = (bloco.largura - ocupado) / (linha.palavras.length - 1);
        }

        let x = bloco.margem;
        for (const palavra of linha.palavras) {
            for (const pedaco of palavra.pedacos) {
                const tspan = document.createElementNS(SVG, "tspan");
                tspan.setAttribute("x", x);
                tspan.setAttribute("y", y);
                if (pedaco.estilo === "italico") {
                    tspan.setAttribute("font-style", "italic");
                }
                if (pedaco.estilo === "destaque") {
                    tspan.setAttribute("font-family", "Grunges");
                    tspan.setAttribute("font-weight", "400");
                    tspan.setAttribute("font-size", tamanho * bloco.destaque);
                    tspan.setAttribute("class", "cor-destaque");
                    tspan.setAttribute("fill", corDaCamada("destaque"));
                }
                tspan.textContent = pedaco.texto;
                texto.appendChild(tspan);
                x = x + larguraDoPedaco(pedaco, tamanho, bloco);
            }
            x = x + entre;
        }
    });
    grupo.appendChild(texto);
}

// Todos os blocos de texto do template atual
function atualizarBlocos() {
    for (const bloco of layoutAtual.blocos || []) {
        desenharBloco(bloco);
    }
    salvarEscolhas();
}

// ---------- Quote: a frase em destaque ----------

// Escreve a frase (quebrando em até 3 linhas), estica a barra e empurra o resto do
// conteúdo pra baixo ou pra cima. Escondida, o texto sobe pro lugar dela.
function atualizarFrase() {
    const grupo = palco.querySelector("#frase");
    if (grupo === null) {
        return;
    }
    const conteudo = palco.querySelector("#conteudo");
    const texto = palco.querySelector("#frase-texto");
    let deslocamento;

    if (!campoMostrarFrase.checked || campoFrase.value.trim() === "") {
        grupo.setAttribute("visibility", "hidden");
        deslocamento = -148;                 // o 1º parágrafo sobe até o topo (181 → 33)
    } else {
        grupo.removeAttribute("visibility");
        // Quebra a frase em linhas de até 900 px, no tamanho escolhido
        // (no Figma: Grunges 66, uma linha a cada 72 px)
        let tamanho = Number(campoTamanhoFrase.value);
        valorTamanhoFrase.textContent = campoTamanhoFrase.value;
        let linhas;
        while (true) {
            medidor.font = `${tamanho}px Grunges`;
            linhas = [];
            let linha = "";
            for (const palavra of campoFrase.value.trim().split(/\s+/)) {
                const tentativa = linha === "" ? palavra : linha + " " + palavra;
                if (medidor.measureText(tentativa).width <= 900 || linha === "") {
                    linha = tentativa;
                } else {
                    linhas.push(linha);
                    linha = palavra;
                }
            }
            linhas.push(linha);
            if (linhas.length <= 3 || tamanho < 30) {      // mais de 3 linhas: diminui um pouco
                break;
            }
            tamanho = tamanho * 0.9;
        }

        const entreLinhas = 72 * tamanho / 66;
        texto.setAttribute("font-size", tamanho);
        texto.replaceChildren();
        linhas.forEach(function (linha, n) {
            const tspan = document.createElementNS(SVG, "tspan");
            tspan.setAttribute("x", 34);
            tspan.setAttribute("y", 61.3 * tamanho / 66 + n * entreLinhas);
            tspan.textContent = linha;
            texto.appendChild(tspan);
        });
        const altura = 84 * tamanho / 66 + (linhas.length - 1) * entreLinhas;
        palco.querySelector("#frase-barra").setAttribute("height", altura);
        deslocamento = altura - 84;          // cada linha a mais empurra o texto pra baixo
    }

    // Move o conteúdo e recentraliza o template no post
    conteudo.setAttribute("transform", `translate(0 ${deslocamento})`);
    palco.querySelector("#peca-layout").setAttribute("y", layoutAtual.y - deslocamento / 2);
    salvarEscolhas();
}

// ---------- Resenha curta ----------

// O título usa a mesma caixa "Título" da capa (é o mesmo filme).
// Cada linha do campo vira uma linha; o bloco cresce pra CIMA a partir do traço,
// e a letra diminui pra caber em 940 px de largura.
function atualizarTituloCurta() {
    const titulo = palco.querySelector("#titulo-curta");
    if (titulo === null) {
        return;
    }
    const linhas = campoTitulo.value.toUpperCase().split("\n").filter(function (linha) {
        return linha.trim() !== "";
    });

    const larguraMaxima = 940;
    const tamanhoMaximo = 110;               // o tamanho do Figma
    const base = 615.76;                      // a última linha fica sempre aqui (logo acima do traço)

    titulo.replaceChildren();
    for (const texto of linhas) {
        const tspan = document.createElementNS(SVG, "tspan");
        tspan.setAttribute("x", 70);
        tspan.textContent = texto;
        titulo.appendChild(tspan);
    }
    if (linhas.length === 0) {
        return;
    }

    // Mede no tamanho máximo; se alguma linha passar da largura, diminui
    titulo.setAttribute("font-size", tamanhoMaximo);
    let maisLarga = 0;
    for (const tspan of titulo.children) {
        maisLarga = Math.max(maisLarga, tspan.getComputedTextLength());
    }
    const tamanho = Math.min(tamanhoMaximo, tamanhoMaximo * larguraMaxima / maisLarga);
    titulo.setAttribute("font-size", tamanho);

    // Da última linha pra cima, uma linha a cada 1,05 × o tamanho
    const total = titulo.children.length;
    for (let i = 0; i < total; i++) {
        titulo.children[i].setAttribute("y", base - (total - 1 - i) * tamanho * 1.05);
    }
}

// A linha da ficha ("Direção: ... · 2026"): uma linha só, diminui se não couber
function atualizarFichaCurta() {
    const ficha = palco.querySelector("#ficha-curta");
    if (ficha === null) {
        return;
    }
    escreverEmUmaLinha(ficha, campoFichaCurta.value, 28, 940);
    salvarEscolhas();
}

// A nota: a poltrona colorida vai pra cima da poltrona número N
function atualizarNota() {
    const escolhida = palco.querySelector("#nota-escolhida");
    if (escolhida === null) {
        return;
    }
    const nota = Number(campoNota.value);
    escolhida.setAttribute("x", 68 + (nota - 1) * 66);    // uma poltrona a cada 66 px
    salvarEscolhas();
}

// Mostrar ou esconder as setas (só neste template: post de um slide só)
function atualizarSetas() {
    const setas = palco.querySelector("#peca-layout #setas");
    if (setas === null) {
        return;
    }
    const pode = layoutAtual.recursos.includes("ocultar-setas");
    if (pode && !campoMostrarSetas.checked) {
        setas.setAttribute("visibility", "hidden");
    } else {
        setas.removeAttribute("visibility");
    }
    salvarEscolhas();
}

// ---------- Chamada ----------

// Quebra um texto em Grunges em linhas que caibam na largura.
// Enter no campo = linha nova; linha comprida demais quebra sozinha.
// Mais de 3 linhas: a letra diminui um pouco e tenta de novo.
function quebrarChamada(texto, tamanho, larguraMaxima) {
    texto = texto.replace(/\r/g, "");
    let linhas;
    while (true) {
        medidor.font = `${tamanho}px Grunges`;
        linhas = [];
        for (const pedaco of texto.split("\n")) {
            if (pedaco.trim() === "") {
                continue;
            }
            let linha = "";
            for (const palavra of pedaco.trim().split(/\s+/)) {
                const tentativa = linha === "" ? palavra : linha + " " + palavra;
                if (medidor.measureText(tentativa).width <= larguraMaxima || linha === "") {
                    linha = tentativa;
                } else {
                    linhas.push(linha);
                    linha = palavra;
                }
            }
            linhas.push(linha);
        }
        // Também diminui se uma palavra sozinha não couber na largura
        const maisLarga = Math.max(0, ...linhas.map(function (l) { return medidor.measureText(l).width; }));
        if ((linhas.length <= 3 && maisLarga <= larguraMaxima) || tamanho < 50) {
            break;
        }
        tamanho = tamanho * 0.9;
    }
    return { linhas: linhas, tamanho: tamanho };
}

// Escreve os textos da chamada. A chamada fica logo abaixo da poltrona e pode
// ter até 3 linhas. Linha vazia some, e o que vem embaixo sobe pra ocupar o lugar.
function atualizarChamada() {
    const campos = layoutAtual.chamada;
    if (campos === undefined) {
        return;
    }

    // O texto de uma caixa (ou "" se esse modelo não tem essa linha)
    function textoDe(id) {
        return id === null ? "" : document.getElementById(id).value.trim();
    }

    // As linhas do meio, na ordem, com o tipo (pra saber a distância entre elas)
    const itens = [
        { elemento: palco.querySelector("#chamada-linha1"), texto: textoDe(campos.linha1), tipo: "linha", tamanho: 40 },
        { elemento: palco.querySelector("#chamada-obra"),   texto: textoDe(campos.obra).toUpperCase(), tipo: "obra", tamanho: 58 },
        { elemento: palco.querySelector("#chamada-linha2"), texto: textoDe(campos.linha2), tipo: "linha", tamanho: 40 }
    ];
    const presentes = itens.filter(function (item) { return item.texto !== ""; });
    const temBotao = textoDe(campos.botao) !== "";

    // Distância entre as linhas de base (medidas no Figma)
    const distancia = {
        "linha-obra": 77.8,
        "obra-linha": 59.2,
        "linha-linha": 60,
        "obra-obra": 70
    };

    // Onde cada linha do meio fica, contando a partir do fim da chamada.
    // "espaco" = da última linha da chamada até a primeira linha de baixo
    // (no Figma: 126,5 com a chamada em 110; diminui junto com a letra).
    function posicoes(espaco) {
        const ys = [];
        let y = null;
        let tipoAnterior = null;
        for (const item of presentes) {
            y = y === null ? espaco + (item.tipo === "obra" ? 18 : 0) : y + distancia[tipoAnterior + "-" + item.tipo];
            ys.push(y);
            tipoAnterior = item.tipo;
        }
        const topoBotao = y === null ? espaco * 0.6 : y + 69;
        const fim = temBotao ? topoBotao + 80 : (y === null ? 0 : y);
        return { ys: ys, topoBotao: topoBotao, fim: fim };
    }

    // 1. A chamada: começa logo abaixo da poltrona (o topo das letras no 507).
    // Se tudo junto passar dos ícones (1074), a letra da chamada diminui,
    // mas as quebras de linha continuam as mesmas.
    const titulo = palco.querySelector("#chamada-titulo");
    const textoChamada = textoDe(campos.titulo).toUpperCase();
    const quebra110 = quebrarChamada(textoChamada, 110, 1000);
    let tamanho = quebra110.tamanho;
    let primeiraLinha, fimDaChamada, lugares;
    while (true) {
        primeiraLinha = 507 + 0.75 * tamanho;
        fimDaChamada = quebra110.linhas.length === 0
            ? 507
            : primeiraLinha + (quebra110.linhas.length - 1) * tamanho * 1.05;
        lugares = posicoes(40 + 0.79 * tamanho);
        if (fimDaChamada + lugares.fim <= 1050 || tamanho < 40) {
            break;
        }
        tamanho = tamanho * 0.95;
    }

    titulo.setAttribute("font-size", tamanho);
    titulo.replaceChildren();
    quebra110.linhas.forEach(function (texto, n) {
        const tspan = document.createElementNS(SVG, "tspan");
        tspan.setAttribute("x", 540);
        tspan.setAttribute("y", primeiraLinha + n * tamanho * 1.05);
        tspan.textContent = texto;
        titulo.appendChild(tspan);
    });

    // 2. As linhas do meio: as vazias somem, as outras vão pro lugar calculado
    for (const item of itens) {
        if (item.texto === "") {
            item.elemento.setAttribute("visibility", "hidden");
            continue;
        }
        item.elemento.removeAttribute("visibility");
        escreverEmUmaLinha(item.elemento, item.texto, item.tamanho, 1000);
        const y = fimDaChamada + lugares.ys[presentes.indexOf(item)];
        item.elemento.querySelector("tspan").setAttribute("y", y);
    }

    // O botão: largura acompanha o texto (no mínimo a do Figma, 420)
    const botao = palco.querySelector("#chamada-botao");
    const textoBotao = palco.querySelector("#botao-texto");
    const fundoBotao = palco.querySelector("#botao-fundo");
    const topoBotao = fimDaChamada + lugares.topoBotao;

    if (!temBotao) {
        botao.setAttribute("visibility", "hidden");
    } else {
        botao.removeAttribute("visibility");
        escreverEmUmaLinha(textoBotao, textoDe(campos.botao).toUpperCase(), 30, 800);
        const largura = Math.max(420, textoBotao.querySelector("tspan").getComputedTextLength() + 120);
        fundoBotao.setAttribute("x", 540 - largura / 2);
        fundoBotao.setAttribute("width", largura);
        fundoBotao.setAttribute("y", topoBotao);
        textoBotao.querySelector("tspan").setAttribute("y", topoBotao + 53.8);
    }

    salvarEscolhas();
}

// ---------- Assento da ficha técnica ----------

// Põe o assento escolhido em cima do círculo certo
function posicionarAssento() {
    const circulo = palco.querySelector(
        `#peca-layout .assento[data-coluna="${assentoEscolhido.coluna}"][data-fileira="${assentoEscolhido.fileira}"]`
    );
    const escolhido = palco.querySelector("#assento-escolhido");
    if (circulo === null || escolhido === null) {
        return;
    }
    escolhido.setAttribute("transform", `translate(${circulo.getAttribute("cx")} ${circulo.getAttribute("cy")})`);
}

// Clicar num círculo do post escolhe aquele assento
function ativarAssentos() {
    for (const circulo of palco.querySelectorAll("#peca-layout .assento")) {
        circulo.addEventListener("click", function () {
            assentoEscolhido.coluna = Number(circulo.dataset.coluna);
            assentoEscolhido.fileira = Number(circulo.dataset.fileira);
            posicionarAssento();
            salvarEscolhas();
        });
    }
    posicionarAssento();
}

// ---------- Imagens (pôsteres) ----------

// A imagem que o painel está controlando agora
function imagemAtiva() {
    return layoutAtual.imagens[layoutAtual.imagemAtiva];
}

// Descobre o tamanho real de uma imagem (largura e altura em pixels)
function medirImagem(endereco) {
    return new Promise(function (resolver) {
        const imagem = new Image();
        imagem.addEventListener("load", function () {
            resolver({ largura: imagem.naturalWidth, altura: imagem.naturalHeight });
        });
        imagem.src = endereco;
    });
}

// Posiciona uma imagem dentro da moldura dela, com o zoom e o deslocamento escolhidos
function desenharImagem(imagem) {
    const elemento = palco.querySelector("#" + imagem.id);
    if (elemento === null) {
        return;
    }
    const m = imagem.moldura;
    const estado = imagem.estado;

    // Escala que faz a imagem cobrir a moldura inteira (sem sobrar espaço), vezes o zoom
    const cobrir = Math.max(m.largura / estado.larguraReal, m.altura / estado.alturaReal);
    const largura = estado.larguraReal * cobrir * estado.zoom;
    const altura = estado.alturaReal * cobrir * estado.zoom;

    // O deslocamento não pode deixar aparecer buraco na moldura
    const sobraX = (largura - m.largura) / 2;
    const sobraY = (altura - m.altura) / 2;
    estado.dx = Math.max(-sobraX, Math.min(sobraX, estado.dx));
    estado.dy = Math.max(-sobraY, Math.min(sobraY, estado.dy));

    elemento.setAttribute("width", largura);
    elemento.setAttribute("height", altura);
    elemento.setAttribute("x", m.x - sobraX + estado.dx);
    elemento.setAttribute("y", m.y - sobraY + estado.dy);
}

// Prepara UMA imagem: usa o arquivo escolhido (se tiver), mede, recorta e posiciona
async function prepararImagem(imagem) {
    const elemento = palco.querySelector("#" + imagem.id);
    if (elemento === null) {
        return;
    }
    const estado = imagem.estado;
    if (estado.endereco !== null) {
        elemento.setAttribute("href", estado.endereco);
    }

    const tamanho = await medirImagem(elemento.getAttribute("href"));
    estado.larguraReal = tamanho.largura;
    estado.alturaReal = tamanho.altura;

    // Recorte: se o layout não trouxe um, cria um retângulo do tamanho da moldura
    if (elemento.getAttribute("clip-path") === null) {
        const layout = palco.querySelector("#peca-layout");
        const recorte = document.createElementNS(SVG, "clipPath");
        recorte.setAttribute("id", "recorte-" + imagem.id);
        const retangulo = document.createElementNS(SVG, "rect");
        const m = imagem.moldura;
        retangulo.setAttribute("x", m.x);
        retangulo.setAttribute("y", m.y);
        retangulo.setAttribute("width", m.largura);
        retangulo.setAttribute("height", m.altura);
        recorte.appendChild(retangulo);
        layout.querySelector("defs").appendChild(recorte);
        elemento.setAttribute("clip-path", `url(#recorte-${imagem.id})`);
    }

    // A imagem passa a ter o tamanho calculado por nós (e não mais "cobrir" automático)
    elemento.setAttribute("preserveAspectRatio", "none");
    desenharImagem(imagem);

    // Arrastar a imagem mexe nela e já deixa ela escolhida no painel
    tornarArrastavel(elemento, function (moverX, moverY) {
        escolherImagemAtiva(layoutAtual.imagens.indexOf(imagem));
        estado.dx += moverX;
        estado.dy += moverY;
        desenharImagem(imagem);
    });
}

// Prepara todas as imagens do template e monta os botões "qual imagem"
async function prepararImagens() {
    for (const imagem of layoutAtual.imagens) {
        await prepararImagem(imagem);
    }
    desenharBotoesImagem();
    escolherImagemAtiva(layoutAtual.imagemAtiva);
}

// Com mais de uma imagem (Top 3), aparecem botões pra escolher qual o painel controla
function desenharBotoesImagem() {
    escolhaImagem.replaceChildren();
    escolhaImagem.hidden = layoutAtual.imagens.length < 2;
    layoutAtual.imagens.forEach(function (imagem, indice) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.classList.add("chip-imagem");
        botao.textContent = imagem.rotulo;
        botao.addEventListener("click", function () {
            escolherImagemAtiva(indice);
        });
        escolhaImagem.appendChild(botao);
    });
}

// Muda a imagem que o painel controla e mostra o zoom e o nome dela
function escolherImagemAtiva(indice) {
    layoutAtual.imagemAtiva = indice;
    if (imagemAtiva() === undefined) {
        return;                              // template sem imagem (a Chamada)
    }
    const estado = imagemAtiva().estado;
    escolhaImagem.querySelectorAll(".chip-imagem").forEach(function (botao, i) {
        botao.classList.toggle("ativo", i === indice);
    });
    zoomPoster.value = Math.round(estado.zoom * 100);
    valorZoom.textContent = zoomPoster.value + "%";
    nomePoster.textContent = estado.nome === null ? "Usando a imagem de exemplo" : estado.nome;
}

function centralizarImagem() {
    const imagem = imagemAtiva();
    imagem.estado.zoom = 1;
    imagem.estado.dx = 0;
    imagem.estado.dy = 0;
    zoomPoster.value = 100;
    valorZoom.textContent = "100%";
    desenharImagem(imagem);
}

// Lê o arquivo escolhido e coloca no lugar da imagem ativa
function trocarImagem() {
    const arquivo = campoPoster.files[0];
    if (arquivo === undefined) {
        return;
    }

    const leitor = new FileReader();
    leitor.addEventListener("load", async function () {
        // leitor.result é a imagem inteira em texto ("data:image/jpeg;base64,...")
        const imagem = imagemAtiva();
        imagem.estado.endereco = leitor.result;
        imagem.estado.nome = arquivo.name;
        imagem.estado.zoom = 1;
        imagem.estado.dx = 0;
        imagem.estado.dy = 0;

        const elemento = palco.querySelector("#" + imagem.id);
        elemento.setAttribute("href", leitor.result);
        const tamanho = await medirImagem(leitor.result);
        imagem.estado.larguraReal = tamanho.largura;
        imagem.estado.alturaReal = tamanho.altura;
        desenharImagem(imagem);
        escolherImagemAtiva(layoutAtual.imagemAtiva);
        campoPoster.value = "";              // deixa escolher o mesmo arquivo de novo depois
    });
    leitor.readAsDataURL(arquivo);
}

// Deixa qualquer elemento do post arrastável com o mouse (ou o dedo).
// "aoArrastar" recebe quanto o mouse andou, já em pixels do post.
// As imagens e os ícones usam essa mesma função.
function tornarArrastavel(elemento, aoArrastar) {
    let arrastando = false;

    elemento.addEventListener("pointerdown", function (evento) {
        arrastando = true;
        elemento.setPointerCapture(evento.pointerId);   // continua "segurando" mesmo se o mouse sair
        evento.preventDefault();
    });

    elemento.addEventListener("pointermove", function (evento) {
        if (!arrastando) {
            return;
        }
        // O post aparece pequeno na tela: 1 pixel da tela vale mais pixels do post
        const escala = 1080 / palco.clientWidth;
        aoArrastar(evento.movementX * escala, evento.movementY * escala);
    });

    elemento.addEventListener("pointerup", function () {
        arrastando = false;
    });
    elemento.addEventListener("pointercancel", function () {
        arrastando = false;
    });
}

// ---------- PNG ----------

// Transforma um arquivo (Blob) em texto "data:..." (pra embutir dentro do SVG)
function arquivoParaTexto(blob) {
    return new Promise(function (resolver) {
        const leitor = new FileReader();
        leitor.addEventListener("load", function () {
            resolver(leitor.result);
        });
        leitor.readAsDataURL(blob);
    });
}

// Monta o <style> com as fontes embutidas
async function estiloComFontes() {
    let css = "";
    for (const fonte of fontesDoPost) {
        const resposta = await fetch(fonte.arquivo);
        const dados = await arquivoParaTexto(await resposta.blob());
        css += `@font-face { font-family: "${fonte.familia}"; font-weight: ${fonte.peso}; font-style: ${fonte.estilo}; src: url(${dados}); }\n`;
    }
    const estilo = document.createElementNS(SVG, "style");
    estilo.textContent = css;
    return estilo;
}

// Baixa o post como PNG, no tamanho real (1080 × 1350)
async function baixarPNG() {
    botaoBaixarPng.textContent = "Gerando...";

    // 1. Uma cópia do palco, com as fontes embutidas (a imagem não enxerga as da página)
    const copia = palco.cloneNode(true);
    copia.prepend(await estiloComFontes());

    // 2. A cópia vira texto, e o texto vira um "arquivo" temporário na memória
    const textoSvg = new XMLSerializer().serializeToString(copia);
    const arquivoSvg = new Blob([textoSvg], { type: "image/svg+xml" });
    const enderecoSvg = URL.createObjectURL(arquivoSvg);

    // 3. Abre esse arquivo como uma imagem comum
    const imagem = new Image();
    imagem.addEventListener("load", function () {
        // 4. Pinta a imagem num canvas do tamanho real do post
        const canvas = document.createElement("canvas");
        canvas.width = 1080;
        canvas.height = 1350;
        canvas.getContext("2d").drawImage(imagem, 0, 0, 1080, 1350);
        URL.revokeObjectURL(enderecoSvg);          // joga fora o arquivo temporário

        // 5. Transforma o canvas em PNG e "clica" num link de download
        canvas.toBlob(function (png) {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(png);
            link.download = layoutAtual.id + ".png";
            link.click();
            URL.revokeObjectURL(link.href);
            botaoBaixarPng.textContent = "Baixar PNG";
        }, "image/png");
    });
    imagem.src = enderecoSvg;
}

// ---------- Lembrar as escolhas ----------

// Os campos de texto que ficam guardados (o id de cada um no HTML)
const camposGuardados = ["campoTitulo", "campoSelo", "campoDirecao", "campoGenero",
                         "campoElenco", "campoLocal", "campoAno", "campoDuracao", "campoClassificacao",
                         "campoTituloTop", "campoSubtituloTop", "campoNome1", "campoInfo1",
                         "campoNome2", "campoInfo2", "campoNome3", "campoInfo3",
                         "campoTextoCima", "campoTextoBaixo", "campoSlides", "campoSlideAtual",
                         "campoMostrarFrase", "campoFrase", "campoTamanhoFrase", "campoQuoteCima", "campoQuoteBaixo", "campoRolo",
                         "campoFichaCurta", "campoCurta", "campoNota", "campoMostrarSetas",
                         "campoChamadaS", "campoLinha1S", "campoObraS", "campoLinha2S", "campoBotaoS",
                         "campoChamadaI", "campoLinha1I", "campoLinha2I"];

// Uma caixinha de marcar guarda "marcada ou não" (checked); as outras guardam o texto (value)
function lerCampo(id) {
    const campo = document.getElementById(id);
    return campo.type === "checkbox" ? campo.checked : campo.value;
}
function escreverCampo(id, valor) {
    const campo = document.getElementById(id);
    if (campo.type === "checkbox") {
        campo.checked = valor;
    } else {
        campo.value = valor;
    }
}

// Guarda tudo, menos as imagens (pesadas demais pro localStorage,
// e depois do download elas não fazem mais falta)
function salvarEscolhas() {
    if (!prontoParaSalvar) {
        return;
    }

    const cores = {};
    for (const camada of camadasDeCor) {
        cores[camada.id] = camada.cor;
    }
    const textos = {};
    for (const id of camposGuardados) {
        textos[id] = lerCampo(id);
    }

    const escolhas = {
        layout: layoutAtual.id,
        temaAtual: temaAtual,
        temaMarcado: temaMarcado,
        textos: textos,
        cores: cores,
        corIcones: corIconesAtual,
        deslocamentos: deslocamentos,
        assento: assentoEscolhido
    };
    localStorage.setItem(CHAVE_ESCOLHAS, JSON.stringify(escolhas));
}

// Lê o que foi guardado e coloca nos lugares (ainda sem desenhar).
// Devolve as escolhas, ou null se não tinha nada guardado.
function lerEscolhas() {
    const texto = localStorage.getItem(CHAVE_ESCOLHAS);
    if (texto === null) {
        return null;
    }
    const escolhas = JSON.parse(texto);

    const layout = layouts.find(function (l) {
        return l.id === escolhas.layout;
    });
    if (layout !== undefined) {
        layoutAtual = layout;
    }
    temaAtual = escolhas.temaAtual;
    corIconesAtual = escolhas.corIcones;
    for (const camada of camadasDeCor) {
        if (escolhas.cores[camada.id] !== undefined) {
            camada.cor = escolhas.cores[camada.id];
        }
    }
    // Versões antigas guardavam só título e selo
    const textos = escolhas.textos || { campoTitulo: escolhas.titulo, campoSelo: escolhas.selo };
    for (const id of camposGuardados) {
        if (textos[id] !== undefined) {
            escreverCampo(id, textos[id]);
        }
    }
    if (escolhas.deslocamentos !== undefined) {
        deslocamentos = escolhas.deslocamentos;
    } else if (escolhas.deslocamentoIcones !== undefined) {
        deslocamentos = { "capa-resenha": escolhas.deslocamentoIcones };   // versão antiga: só a capa
    }
    if (escolhas.assento !== undefined) {
        assentoEscolhido.coluna = escolhas.assento.coluna;
        assentoEscolhido.fileira = escolhas.assento.fileira;
    }
    return escolhas;
}

// Guarda o valor original de cada caixa de texto (o que está escrito no HTML)
function valorOriginal(id) {
    const campo = document.getElementById(id);
    if (campo.type === "checkbox") {
        return campo.defaultChecked;
    }
    if (campo.tagName === "SELECT") {
        const opcao = [...campo.options].find(function (o) { return o.defaultSelected; });
        return opcao === undefined ? campo.options[0].value : opcao.value;
    }
    return campo.defaultValue;               // o "value" (ou o texto do textarea) do HTML
}

// Recomeça SÓ o post que está aberto: textos, imagens e posições desse template.
// O template, o tema e as cores continuam como estão.
async function recomecarPost() {
    for (const id of layoutAtual.campos) {
        escreverCampo(id, valorOriginal(id));
    }
    // O selo da capa segue o tema que está escolhido
    if (layoutAtual.campos.includes("campoSelo")) {
        campoSelo.value = temas[temaAtual].selo;
    }

    for (const imagem of layoutAtual.imagens) {
        imagem.estado = { endereco: null, nome: null, larguraReal: 1, alturaReal: 1, zoom: 1, dx: 0, dy: 0 };
    }
    layoutAtual.imagemAtiva = 0;

    zerarDeslocamentos();
    if (layoutAtual.recursos.includes("assento")) {
        assentoEscolhido.coluna = 13;
        assentoEscolhido.fileira = 2;
    }

    await recarregarLayout();                // o SVG volta com as imagens de exemplo
    salvarEscolhas();
}

// ---------- Montagem ----------

async function montarPost() {
    // Espera as fontes, senão as medidas dos textos saem erradas
    await document.fonts.load('bold 115px "New Genuine"');
    await document.fonts.load('500 150px "New Genuine"');
    await document.fonts.load('bold 40px "Poppins Post"');
    await document.fonts.load('500 32px "Poppins Post"');
    await document.fonts.load('italic 500 32px "Poppins Post"');
    await document.fonts.load('32px Grunges');
    await document.fonts.load('400 30px "Poppins Post"');
    await document.fonts.load('italic 400 30px "Poppins Post"');
    await document.fonts.load('400 38px "Poppins Post"');
    await document.fonts.load('italic 400 38px "Poppins Post"');

    const escolhas = lerEscolhas();
    marcarLayout(layoutAtual);

    // Fundo, template e assinatura, nessa ordem (de baixo pra cima)
    for (const peca of pecasDeBaixo) {
        palco.appendChild(await carregarPeca(peca));
    }
    palco.appendChild(await carregarPeca({ ...layoutAtual, id: "layout" }));
    for (const peca of pecasDeCima) {
        palco.appendChild(await carregarPeca(peca));
    }

    await prepararLayout();

    // Se tinha escolhas guardadas, acende o tema delas. Se não, começa no Cinema.
    if (escolhas !== null) {
        marcarTema(escolhas.temaMarcado);
    } else {
        aplicarTema("cinema");
    }
    prontoParaSalvar = true;
    salvarEscolhas();
}


// =====================================================================
// 3. ELEMENTOS DA PÁGINA
// =====================================================================

const palco = document.querySelector("#palco");
const listaTemplates = document.querySelector("#listaTemplates");
const legendaPalco = document.querySelector("#legendaPalco");
const listaCamadas = document.querySelector("#listaCamadas");
const coresAssento = document.querySelector("#coresAssento");
const coresFrase = document.querySelector("#coresFrase");
const campoMostrarFrase = document.querySelector("#campoMostrarFrase");
const campoFrase = document.querySelector("#campoFrase");
const campoTamanhoFrase = document.querySelector("#campoTamanhoFrase");
const valorTamanhoFrase = document.querySelector("#valorTamanhoFrase");
const coresIcones = document.querySelector("#coresIcones");
const botoesTema = document.querySelectorAll(".tema");
const botaoBaixarPng = document.querySelector("#baixarPng");
const campoTitulo = document.querySelector("#campoTitulo");
const campoSelo = document.querySelector("#campoSelo");
const campoDirecao = document.querySelector("#campoDirecao");
const campoGenero = document.querySelector("#campoGenero");
const campoElenco = document.querySelector("#campoElenco");
const campoLocal = document.querySelector("#campoLocal");
const campoAno = document.querySelector("#campoAno");
const campoDuracao = document.querySelector("#campoDuracao");
const campoClassificacao = document.querySelector("#campoClassificacao");
const campoPoster = document.querySelector("#campoPoster");
const escolhaImagem = document.querySelector("#escolhaImagem");
const campoTituloTop = document.querySelector("#campoTituloTop");
const campoSubtituloTop = document.querySelector("#campoSubtituloTop");
const campoSlides = document.querySelector("#campoSlides");
const campoSlideAtual = document.querySelector("#campoSlideAtual");
const nomePoster = document.querySelector("#nomePoster");
const zoomPoster = document.querySelector("#zoomPoster");
const valorZoom = document.querySelector("#valorZoom");
const botaoCentralizar = document.querySelector("#centralizarPoster");
const botaoVoltarIcones = document.querySelector("#voltarIcones");
const botaoRecomecar = document.querySelector("#recomecarPost");
const campoFichaCurta = document.querySelector("#campoFichaCurta");
const campoNota = document.querySelector("#campoNota");
const campoMostrarSetas = document.querySelector("#campoMostrarSetas");
const coresNota = document.querySelector("#coresNota");

// Os campos da ficha técnica, na ordem em que aparecem no post:
// rótulo ("" = sem rótulo), de qual caixa vem o valor, se é itálico,
// se vira maiúsculas e em quais temas a linha aparece
const camposPrincipais = [
    { rotulo: "DIREÇÃO:", entrada: campoDirecao, italico: true,  temas: ["cinema", "teatro"] },
    { rotulo: "GÊNERO:",  entrada: campoGenero,  italico: false, temas: ["cinema"] },
    { rotulo: "ELENCO:",  entrada: campoElenco,  italico: true,  temas: ["cinema", "teatro"] },
    { rotulo: "",         entrada: campoLocal,   italico: false, temas: ["teatro"], maiusculas: true }
];


// =====================================================================
// 4. COMEÇO
// =====================================================================

for (const botao of botoesTema) {
    botao.addEventListener("click", function () {
        aplicarTema(botao.dataset.tema);
    });
}

desenharListaTemplates();
desenharControlesDeCor();
desenharCoresIcones();

campoTitulo.addEventListener("input", atualizarTitulo);
campoTitulo.addEventListener("input", atualizarTituloCurta);     // a resenha curta usa o mesmo título
campoFichaCurta.addEventListener("input", atualizarFichaCurta);
campoNota.addEventListener("change", atualizarNota);
campoMostrarSetas.addEventListener("change", atualizarSetas);
for (const campo of document.querySelectorAll(".campo-chamada")) {
    campo.addEventListener("input", atualizarChamada);
}
campoSelo.addEventListener("input", atualizarSelo);
campoDirecao.addEventListener("input", atualizarInfoPrincipal);
campoGenero.addEventListener("input", atualizarInfoPrincipal);
campoElenco.addEventListener("input", atualizarInfoPrincipal);
campoLocal.addEventListener("input", atualizarInfoPrincipal);
campoAno.addEventListener("input", atualizarInfoSecundaria);
campoDuracao.addEventListener("input", atualizarInfoSecundaria);
campoClassificacao.addEventListener("change", atualizarInfoSecundaria);
campoPoster.addEventListener("change", trocarImagem);
botaoCentralizar.addEventListener("click", centralizarImagem);
for (const campo of document.querySelectorAll(".campo-top")) {
    campo.addEventListener("input", atualizarTop);
}
for (const campo of document.querySelectorAll(".campo-bloco")) {
    campo.addEventListener("input", atualizarBlocos);
}
campoMostrarFrase.addEventListener("change", atualizarFrase);
campoFrase.addEventListener("input", atualizarFrase);
campoTamanhoFrase.addEventListener("input", atualizarFrase);
campoSlides.addEventListener("input", desenharPontos);
campoSlideAtual.addEventListener("input", desenharPontos);
botaoVoltarIcones.addEventListener("click", voltarIcones);
botaoRecomecar.addEventListener("click", recomecarPost);
zoomPoster.addEventListener("input", function () {
    imagemAtiva().estado.zoom = zoomPoster.value / 100;
    valorZoom.textContent = zoomPoster.value + "%";
    desenharImagem(imagemAtiva());
});
botaoBaixarPng.addEventListener("click", baixarPNG);

montarPost();
