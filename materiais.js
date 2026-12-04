// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// Abre a aba clicada: destaca o botão e mostra só a seção dele
function abrirAba(botaoClicado) {
    for (const botao of botoesAba) {
        botao.classList.remove("ativa");
    }
    botaoClicado.classList.add("ativa");

    for (const painel of paineis) {
        painel.classList.add("escondido");
    }

    const painelCerto = document.querySelector("#" + botaoClicado.dataset.aba);
    painelCerto.classList.remove("escondido");

    localStorage.setItem("ultimaAba", botaoClicado.dataset.aba);
}

// Transforma "#FFBF00" em "255 · 191 · 0"
function hexParaRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r} · ${g} · ${b}`;
}

// Copia o código da cor e avisa no próprio botão por 1,5 segundo
function copiarCor(hex, botao) {
    navigator.clipboard.writeText(hex);

    botao.textContent = "Copiado ✓";
    botao.classList.add("copiado");

    setTimeout(function () {
        botao.textContent = "Copiar";
        botao.classList.remove("copiado");
    }, 1500);
}

// Desenha UM cartão de cor
function desenharCor(cor) {
    const cartao = document.createElement("div");
    cartao.classList.add("cartao-cor");

    // Parte de cima: a amostra da cor, com o botão no canto
    const amostra = document.createElement("div");
    amostra.classList.add("amostra");
    amostra.style.backgroundColor = cor.hex;

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Copiar";
    botao.addEventListener("click", function () {
        copiarCor(cor.hex, botao);
    });
    amostra.appendChild(botao);
    cartao.appendChild(amostra);

    // Parte de baixo: nome e códigos
    const info = document.createElement("div");
    info.classList.add("info");

    const nome = document.createElement("strong");
    nome.textContent = cor.nome;
    info.appendChild(nome);

    const codigoHex = document.createElement("code");
    codigoHex.textContent = "HEX " + cor.hex;
    info.appendChild(codigoHex);

    const codigoRgb = document.createElement("code");
    codigoRgb.textContent = "RGB " + hexParaRgb(cor.hex);
    info.appendChild(codigoRgb);

    cartao.appendChild(info);
    listaCores.appendChild(cartao);
}

// Desenha todos os cartões de cor
function desenharCores() {
    for (const cor of cores.concat(coresTemplate)) {
        desenharCor(cor);
    }
}

// Testador de fontes: escreve a frase em todas as amostras e ajusta o tamanho
function atualizarTestador() {
    let frase = textoTeste.value;
    if (frase.trim() === "") {
        frase = "Escreva alguma coisa";
    }

    const escala = Number(tamanhoTeste.value) / 100;   // 100% vira 1; 150% vira 1.5

    for (const amostra of amostrasFonte) {
        amostra.textContent = frase;
        const tamanhoBase = Number(amostra.dataset.tamanho);
        amostra.style.fontSize = (tamanhoBase * escala) + "px";
    }

    valorTamanho.textContent = tamanhoTeste.value + "%";
}


// Desenha as miniaturas de todas as logos
function desenharLogos() {
    for (const logo of logos) {
        const miniatura = document.createElement("button");
        miniatura.type = "button";
        miniatura.classList.add("miniatura");
        miniatura.dataset.arquivo = logo.arquivo;   // etiqueta pra achar essa miniatura depois

        const imagem = document.createElement("img");
        imagem.src = "imagens/" + logo.arquivo;
        imagem.alt = logo.versao + " " + logo.cor;
        miniatura.appendChild(imagem);

        const legenda = document.createElement("span");
        legenda.textContent = `${logo.versao} · ${logo.detalhe}`;
        miniatura.appendChild(legenda);

        miniatura.addEventListener("click", function () {
            escolherLogo(logo);
        });

        listaLogos.appendChild(miniatura);
    }
}

// Mostra a logo na vitrine e prepara o botão de baixar
function escolherLogo(logo) {
    logoVitrine.src = "imagens/" + logo.arquivo;
    baixarLogo.href = "imagens/" + logo.arquivo;
    nomeLogo.textContent = `${logo.versao} · ${logo.cor} · ${logo.detalhe}`;

    // Destaca só a miniatura dessa logo
    const miniaturas = document.querySelectorAll(".miniatura");
    for (const miniatura of miniaturas) {
        miniatura.classList.toggle("escolhida", miniatura.dataset.arquivo === logo.arquivo);
    }
}

// Desenha uma bolinha pra cada cor de fundo
function desenharFundos() {
    for (const fundo of fundos) {
        const bolinha = document.createElement("button");
        bolinha.type = "button";
        bolinha.classList.add("bolinha");
        bolinha.style.backgroundColor = fundo.hex;
        bolinha.title = fundo.nome;                 // aparece ao parar o mouse em cima
        bolinha.dataset.hex = fundo.hex;

        bolinha.addEventListener("click", function () {
            escolherFundo(fundo);
        });

        listaFundos.appendChild(bolinha);
    }
}

// Pinta a vitrine e as miniaturas com a cor de fundo escolhida
function escolherFundo(fundo) {
    vitrine.style.backgroundColor = fundo.hex;
    listaLogos.style.backgroundColor = fundo.hex;

    const bolinhas = document.querySelectorAll(".bolinha");
    for (const bolinha of bolinhas) {
        bolinha.classList.toggle("escolhida", bolinha.dataset.hex === fundo.hex);
    }
}

// Monta o caminho de um arquivo de ícone. Ex.: "imagens/icones/pipoca-holofote.svg"
function caminhoIcone(icone, cor, formato) {
    return `imagens/icones/${icone.arquivo}-${cor.arquivo}.${formato}`;
}

// Diz se uma cor é escura (pra dar fundo claro a ela)
function ehEscura(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brilho = r * 0.299 + g * 0.587 + b * 0.114;   // o olho humano vê o verde mais claro
    return brilho < 60;
}

// As cores em que um ícone existe (as máscaras só têm 4)
function coresDoIcone(icone) {
    if (icone.cores === undefined) {
        return cores;   // sem lista própria = existe em todas as cores
    }
    return cores.filter(function (cor) {
        return icone.cores.includes(cor.nome);
    });
}

// Desenha a lista de ícones do lado esquerdo
function desenharListaIcones() {
    for (const icone of icones) {
        const item = document.createElement("button");
        item.type = "button";
        item.classList.add("item-icone");
        item.dataset.arquivo = icone.arquivo;

        // A miniatura da lista é em Holofote (ou na 1ª cor que existir)
        const disponiveis = coresDoIcone(icone);
        const corMini = disponiveis.includes(cores[1]) ? cores[1] : disponiveis[0];

        const imagem = document.createElement("img");
        imagem.src = caminhoIcone(icone, corMini, "png");
        imagem.alt = "";
        item.appendChild(imagem);

        const nome = document.createElement("span");
        nome.textContent = icone.nome;
        item.appendChild(nome);

        item.addEventListener("click", function () {
            escolherIcone(icone);
        });

        listaIcones.appendChild(item);
    }
}

// Desenha as bolinhas de cor e as de fundo
function desenharBolinhasIcone() {
    for (const cor of cores) {
        const bolinha = document.createElement("button");
        bolinha.type = "button";
        bolinha.classList.add("bolinha", "bolinha-cor-icone");
        bolinha.style.backgroundColor = cor.hex;
        bolinha.title = cor.nome;
        bolinha.dataset.nome = cor.nome;
        bolinha.addEventListener("click", function () {
            escolherCorIcone(cor);
        });
        coresIcone.appendChild(bolinha);
    }

    for (const fundo of fundosIcone) {
        const bolinha = document.createElement("button");
        bolinha.type = "button";
        bolinha.classList.add("bolinha", "bolinha-fundo-icone");
        bolinha.style.backgroundColor = fundo.hex;
        bolinha.title = fundo.nome;
        bolinha.dataset.hex = fundo.hex;
        bolinha.addEventListener("click", function () {
            fundoIconeEscolhido = fundo;
            atualizarVitrineIcone();
        });
        fundoIcone.appendChild(bolinha);
    }
}

function escolherIcone(icone) {
    iconeEscolhido = icone;

    // Se a cor atual não existe pra esse ícone, pega a primeira que existe
    const disponiveis = coresDoIcone(icone);
    if (!disponiveis.includes(corIconeEscolhida)) {
        corIconeEscolhida = disponiveis[0];
    }

    desenharTodasCores();
    atualizarVitrineIcone();
}

function escolherCorIcone(cor) {
    corIconeEscolhida = cor;
    atualizarVitrineIcone();
}

// Desenha "esse ícone em todas as cores"
function desenharTodasCores() {
    todasCoresIcone.innerHTML = "";
    for (const cor of coresDoIcone(iconeEscolhido)) {
        const quadrado = document.createElement("button");
        quadrado.type = "button";
        quadrado.classList.add("quadrado-icone");
        quadrado.dataset.nome = cor.nome;
        if (ehEscura(cor.hex)) {
            quadrado.classList.add("fundo-claro");
        }

        const imagem = document.createElement("img");
        imagem.src = caminhoIcone(iconeEscolhido, cor, "png");
        imagem.alt = iconeEscolhido.nome + " " + cor.nome;
        quadrado.appendChild(imagem);

        quadrado.addEventListener("click", function () {
            escolherCorIcone(cor);
        });

        todasCoresIcone.appendChild(quadrado);
    }
}

// Atualiza tudo que depende do que está escolhido
function atualizarVitrineIcone() {
    const temSvg = iconeEscolhido.svg !== false;
    const formatoVitrine = temSvg ? "svg" : "png";   // "se tem SVG, usa SVG; senão, PNG"

    imagemIcone.src = caminhoIcone(iconeEscolhido, corIconeEscolhida, formatoVitrine);
    nomeIcone.textContent = `${iconeEscolhido.nome} · ${corIconeEscolhida.nome}`;
    vitrineIcone.style.backgroundColor = fundoIconeEscolhido.hex;
    vitrineIcone.classList.toggle("fundo-claro", !ehEscura(fundoIconeEscolhido.hex));

    baixarIconePng.href = caminhoIcone(iconeEscolhido, corIconeEscolhida, "png");
    baixarIconeSvg.href = caminhoIcone(iconeEscolhido, corIconeEscolhida, "svg");
    baixarIconeSvg.classList.toggle("escondido", !temSvg);

    // Destaques
    for (const item of document.querySelectorAll(".item-icone")) {
        item.classList.toggle("escolhido", item.dataset.arquivo === iconeEscolhido.arquivo);
    }

    const disponiveis = coresDoIcone(iconeEscolhido);
    for (const bolinha of document.querySelectorAll(".bolinha-cor-icone")) {
        bolinha.classList.toggle("escolhida", bolinha.dataset.nome === corIconeEscolhida.nome);
        const existe = disponiveis.some(function (cor) {
            return cor.nome === bolinha.dataset.nome;
        });
        bolinha.disabled = !existe;   // cor que não existe pra esse ícone fica desativada
    }

    for (const bolinha of document.querySelectorAll(".bolinha-fundo-icone")) {
        bolinha.classList.toggle("escolhida", bolinha.dataset.hex === fundoIconeEscolhido.hex);
    }

    for (const quadrado of document.querySelectorAll(".quadrado-icone")) {
        quadrado.classList.toggle("escolhida", quadrado.dataset.nome === corIconeEscolhida.nome);
    }
}

// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

const botoesAba = document.querySelectorAll(".abas button");
const paineis = document.querySelectorAll(".painel");

// A paleta oficial da marca (BrandBook)
const cores = [
    { nome: "Curtain Call",        arquivo: "cortina",    hex: "#FF0000" },
    { nome: "Spotlight",         arquivo: "holofote",   hex: "#FFBF00" },
    { nome: "Velvet", arquivo: "veludo",     hex: "#7B0000" },
    { nome: "Box Office",           arquivo: "bilheteria", hex: "#260000" },
    { nome: "VIP Box",  arquivo: "camarote",   hex: "#B58802" },
    { nome: "Blackout",           arquivo: "blecaute",   hex: "#070707" },
    { nome: "Neon Sign",            arquivo: "letreiro",   hex: "#6C2CCF" },
    { nome: "Night",     arquivo: "noite",      hex: "#1D0A41" }
];

// Cores de apoio dos templates (não existem ícones nelas)
const coresTemplate = [
    { nome: "Background post", hex: "#161B2E" },
    { nome: "Signature post",      hex: "#2A3252" }
];

const listaCores = document.querySelector("#listaCores");

for (const botao of botoesAba) {
    botao.addEventListener("click", function () {
        abrirAba(botao);
    });
}

// Testador de fontes
const textoTeste = document.querySelector("#textoTeste");
const tamanhoTeste = document.querySelector("#tamanhoTeste");
const valorTamanho = document.querySelector("#valorTamanho");
const amostrasFonte = document.querySelectorAll(".amostra-fonte");

textoTeste.addEventListener("input", atualizarTestador);
tamanhoTeste.addEventListener("input", atualizarTestador);


// Logos: "tom sobre tom" = detalhe num tom mais escuro da mesma cor;
// "com preto" = detalhe em preto
const logos = [
    { versao: "Terciária",  cor: "Spotlight", detalhe: "Tom sobre tom", arquivo: "logoTerciarioAmarelo2.png" },
    { versao: "Terciária",  cor: "Spotlight", detalhe: "Com preto",     arquivo: "logoTerciarioAmarelo1.png" },
    { versao: "Terciária",  cor: "Curtain Call",  detalhe: "Tom sobre tom", arquivo: "logoTerciarioVermelho2.png" },
    { versao: "Terciária",  cor: "Curtain Call",  detalhe: "Com preto",     arquivo: "logoTerciarioVermelho1.png" },
    { versao: "Terciária",  cor: "Neon Sign", detalhe: "Com preto",     arquivo: "logoTerciarioRoxo.png" },
    { versao: "Secundária", cor: "Spotlight", detalhe: "Tom sobre tom", arquivo: "logoSecundarioAmarelo2.png" },
    { versao: "Secundária", cor: "Spotlight", detalhe: "Com preto",     arquivo: "logoSecundarioAmarelo1.png" },
    { versao: "Secundária", cor: "Curtain Call",  detalhe: "Tom sobre tom", arquivo: "logoSecundarioVermelho2.png" },
    { versao: "Secundária", cor: "Curtain Call",  detalhe: "Com preto",     arquivo: "logoSecundarioVermelho1.png" },
    { versao: "Secundária", cor: "Neon Sign", detalhe: "Tom sobre tom", arquivo: "logoSecundarioRoxo.png" }
];

// Fundos pra testar: as cores da marca + o branco
const fundos = cores.concat(coresTemplate, [{ nome: "Branco", hex: "#FFFFFF" }]);

const vitrine = document.querySelector("#vitrine");
const logoVitrine = document.querySelector("#logoVitrine");
const nomeLogo = document.querySelector("#nomeLogo");
const baixarLogo = document.querySelector("#baixarLogo");
const listaLogos = document.querySelector("#listaLogos");
const listaFundos = document.querySelector("#listaFundos");
const mostrarRespiro = document.querySelector("#mostrarRespiro");

mostrarRespiro.addEventListener("change", function () {
    vitrine.classList.toggle("com-respiro", mostrarRespiro.checked);
});

// Ícones: "arquivo" é o começo do nome do arquivo em imagens/icones
const icones = [
    { nome: "Poltrona",  arquivo: "poltrona" },
    { nome: "Holofote",  arquivo: "holofote" },
    { nome: "Claquete",  arquivo: "claquete" },
    { nome: "Pipoca",    arquivo: "pipoca" },
    { nome: "Ingresso",  arquivo: "ingresso" },
    { nome: "Microfone", arquivo: "microfone" },
    { nome: "Headset",   arquivo: "headset" },
    { nome: "Máscaras",  arquivo: "mascaras", cores: ["Curtain Call", "Spotlight", "Velvet", "VIP Box", "Neon Sign"] }
];

const fundosIcone = [
    { nome: "Escuro", hex: "#260000" },
    { nome: "Claro",  hex: "#F6F3FB" }
];

// O que está escolhido agora (muda a cada clique, por isso "let")
let iconeEscolhido = icones[0];
let corIconeEscolhida = cores[1];        // Holofote
let fundoIconeEscolhido = fundosIcone[0];

const listaIcones = document.querySelector("#listaIcones");
const vitrineIcone = document.querySelector("#vitrineIcone");
const imagemIcone = document.querySelector("#imagemIcone");
const nomeIcone = document.querySelector("#nomeIcone");
const coresIcone = document.querySelector("#coresIcone");
const fundoIcone = document.querySelector("#fundoIcone");
const baixarIconeSvg = document.querySelector("#baixarIconeSvg");
const baixarIconePng = document.querySelector("#baixarIconePng");
const todasCoresIcone = document.querySelector("#todasCoresIcone");

// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

console.log("Olá, Assento no Corredor: Materiais");
desenharCores();
desenharLogos();
desenharFundos();
escolherLogo(logos[0]);      // começa com a primeira logo da lista
escolherFundo(fundos[7]);    // e com o 8º fundo (Noite); a contagem começa no 0
desenharListaIcones();
desenharBolinhasIcone();
escolherIcone(iconeEscolhido);

const ultimaAba = localStorage.getItem("ultimaAba");
if (ultimaAba !== null) {
    const botaoSalvo = document.querySelector(`.abas button[data-aba="${ultimaAba}"]`);
    if (botaoSalvo !== null) {      // a aba guardada pode não existir mais (ex.: a antiga "poltrona")
        abrirAba(botaoSalvo);
    }
}

atualizarTestador();
