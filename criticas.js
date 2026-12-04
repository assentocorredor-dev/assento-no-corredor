// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// Responde true/false: "este id já está em alguma ficha?"
function idExistente(id) {
    for (const ficha of memoria) {
        if (ficha.id === id) {
            return true;
        }
    }
    return false;
}

// Gera um id curto que ainda não está em uso
function gerarId() {
    let novoId = Math.random().toString(36).slice(2, 6);

    while (idExistente(novoId)) {
        novoId = Math.random().toString(36).slice(2, 6);
    }

    return novoId;
}

// Abre ou fecha a área de escrita
function alternarEscrita() {
    formCritica.classList.toggle("escondido");

    if (formCritica.classList.contains("escondido")) {
        btnEscrever.textContent = "+ Nova crítica";

        // Fechou no meio de uma edição: cancela a edição e limpa o formulário
        if (idEmEdicao !== null) {
            formCritica.reset();
            notaAtual = 0;
            desenharPoltronas();
            atualizarContador();
            sairDoModoEdicao();
        }
    } else {
        btnEscrever.textContent = "− Fechar escrita";
        tituloCritica.focus();
    }
}

// Desenha as 5 poltronas, acendendo as que fazem parte da nota
function desenharPoltronas() {
    notaPoltronas.textContent = "";

    for (let i = 1; i <= 5; i++) {
        const poltrona = document.createElement("img");
        poltrona.src = "imagens/poltronaAmarelo.png";
        poltrona.alt = `${i} de 5`;

        if (i > notaAtual) {
            poltrona.classList.add("vazia");
        }

        poltrona.addEventListener("click", function () {
            notaAtual = i;
            desenharPoltronas();
        });

        notaPoltronas.appendChild(poltrona);
    }
}

// Roda ao publicar: monta a ficha, guarda e limpa o formulário
function publicarCritica(evento) {
    evento.preventDefault();

    if (notaAtual === 0) {
        alert("Escolha uma nota clicando nas poltronas.");
        return;
    }

    if (dataCritica.value > hojeEmTexto()) {
        alert("Essa data ainda não chegou! Uma crítica precisa ser de algo que você já assistiu.");
        return;
    }

    const ficha = {
        id: gerarId(),
        titulo: tituloCritica.value,
        tipo: tipo.value,
        data: dataCritica.value,
        nota: notaAtual,
        texto: texto.value
    };

    if (idEmEdicao === null) {
        memoria.push(ficha);
    } else {
        ficha.id = idEmEdicao;
        memoria[posicaoDoId(idEmEdicao)] = ficha;
    }

    localStorage.setItem("criticas", JSON.stringify(memoria));
    redesenharCriticas();

    formCritica.reset();
    atualizarContador();
    notaAtual = 0;
    desenharPoltronas();
    sairDoModoEdicao();
    alternarEscrita();
}

// Desenha UM cartão de crítica
function desenharCritica(ficha) {
    const cartao = document.createElement("article");
    cartao.classList.add("critica");

    // Etiqueta: "Filme · 02/11/2026"
    const tag = document.createElement("span");
    tag.classList.add("tag");
    let nomeTipo = "Filme";
    if (ficha.tipo === "peca") {
        nomeTipo = "Peça";
    }
    tag.textContent = `${nomeTipo} · ${ficha.data.split("-").reverse().join("/")}`;
    cartao.appendChild(tag);

    // Título
    const titulo = document.createElement("h2");
    titulo.textContent = ficha.titulo;
    cartao.appendChild(titulo);

    // Poltronas da nota
    const nota = document.createElement("div");
    nota.classList.add("nota");
    for (let i = 1; i <= 5; i++) {
        const poltrona = document.createElement("img");
        poltrona.src = "imagens/poltronaAmarelo.png";
        poltrona.alt = "";
        if (i > ficha.nota) {
            poltrona.classList.add("vazia");
        }
        nota.appendChild(poltrona);
    }
    nota.title = `Nota ${ficha.nota} de 5`;
    cartao.appendChild(nota);

    // Texto (começa recolhido)
    const corpo = document.createElement("p");
    corpo.classList.add("texto", "recolhido");
    corpo.textContent = ficha.texto;
    cartao.appendChild(corpo);

    // Botão que abre a janela de leitura
    const botaoLer = document.createElement("button");
    botaoLer.type = "button";
    botaoLer.classList.add("ler");
    botaoLer.textContent = "Ler crítica completa →";
    botaoLer.addEventListener("click", function () {
        abrirLeitura(ficha);
    });
    cartao.appendChild(botaoLer);

    // Botões Editar e Excluir
    const acoes = document.createElement("span");
    acoes.classList.add("acoes-critica");

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.textContent = "Editar";
    botaoEditar.addEventListener("click", function () {
        editarCritica(ficha);
    });
    acoes.appendChild(botaoEditar);

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.addEventListener("click", function () {
        excluirCritica(ficha);
    });
    acoes.appendChild(botaoExcluir);

    cartao.appendChild(acoes);

    listaCriticas.appendChild(cartao);
}

// Apaga a lista e desenha todas as críticas, da mais recente pra mais antiga
function redesenharCriticas() {
    listaCriticas.textContent = "";
    memoria.sort(function (a, b) {
        return b.data.localeCompare(a.data);
    });
    
    for (const ficha of memoria) {
        if (filtroAtual === "todas" || ficha.tipo === filtroAtual) {
            desenharCritica(ficha);
        }
    }
}

// Abre a janela de leitura com a crítica completa
function abrirLeitura(ficha) {
    let nomeTipo = "Filme";
    if (ficha.tipo === "peca") {
        nomeTipo = "Peça";
    }
    leituraTag.textContent = `${nomeTipo} · ${ficha.data.split("-").reverse().join("/")}`;
    leituraTitulo.textContent = ficha.titulo;
    leituraTexto.textContent = ficha.texto;

    leituraNota.textContent = "";
    for (let i = 1; i <= 5; i++) {
        const poltrona = document.createElement("img");
        poltrona.src = "imagens/poltronaAmarelo.png";
        poltrona.alt = "";
        if (i > ficha.nota) {
            poltrona.classList.add("vazia");
        }
        leituraNota.appendChild(poltrona);
    }
    leituraNota.title = `Nota ${ficha.nota} de 5`;

    janelaLeitura.showModal();
}

// Conta as palavras da crítica e estima o tempo de leitura
function atualizarContador() {
    const palavras = texto.value.trim().split(/\s+/).filter(function (p) {
        return p !== "";
    });
    const total = palavras.length;
    const minutos = Math.max(1, Math.round(total / 200));

    if (total === 0) {
        contador.textContent = "0 palavras";
    } else {
        contador.textContent = `${total} palavras · cerca de ${minutos} min de leitura`;
    }
}

// Troca o filtro: destaca o botão clicado e redesenha a lista
function escolherFiltro(botaoClicado) {
    filtroAtual = botaoClicado.dataset.filtro;

    for (const botao of botoesFiltro) {
        botao.classList.remove("ativo");
    }
    botaoClicado.classList.add("ativo");

    redesenharCriticas();
}

// Devolve a posição da crítica com este id na memória (ou -1)
function posicaoDoId(id) {
    return memoria.findIndex(function (ficha) {
        return ficha.id === id;
    });
}

// Apaga uma crítica, depois de confirmar
function excluirCritica(ficha) {
    const certeza = confirm(`Excluir a crítica de "${ficha.titulo}"?`);
    if (!certeza) {
        return;
    }

    memoria.splice(posicaoDoId(ficha.id), 1);
    localStorage.setItem("criticas", JSON.stringify(memoria));
    redesenharCriticas();
}

// Abre a área de escrita preenchida com uma crítica
function editarCritica(ficha) {
    idEmEdicao = ficha.id;

    tituloCritica.value = ficha.titulo;
    tipo.value = ficha.tipo;
    dataCritica.value = ficha.data;
    texto.value = ficha.texto;
    notaAtual = ficha.nota;
    desenharPoltronas();
    atualizarContador();

    btnPublicar.textContent = "Salvar alterações";
    if (formCritica.classList.contains("escondido")) {
        alternarEscrita();
    }
    formCritica.scrollIntoView({ behavior: "smooth" });
}

// Volta o formulário pro modo "nova crítica"
function sairDoModoEdicao() {
    idEmEdicao = null;
    btnPublicar.textContent = "Publicar crítica";
}

// Devolve a data de hoje no formato "2026-12-01"
function hojeEmTexto() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
}

// Se a Agenda deixou um bilhete, abre a escrita já com título e data
function preencherComRascunho() {
    const rascunho = JSON.parse(localStorage.getItem("rascunhoCritica"));
    if (rascunho === null) {
        return;
    }

    tituloCritica.value = rascunho.filme;
    dataCritica.value = rascunho.data;
    localStorage.removeItem("rascunhoCritica");

    alternarEscrita();
    texto.focus();
}

// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

const btnEscrever = document.querySelector("#btnEscrever");
const formCritica = document.querySelector("#formCritica");
const tituloCritica = document.querySelector("#tituloCritica");

const notaPoltronas = document.querySelector("#notaPoltronas");
let notaAtual = 0;

const tipo = document.querySelector("#tipo");
const dataCritica = document.querySelector("#dataCritica");
const texto = document.querySelector("#texto");

const memoria = JSON.parse(localStorage.getItem("criticas")) || [];

const listaCriticas = document.querySelector("#listaCriticas");
const contador = document.querySelector("#contador");

// Janela de leitura
const janelaLeitura = document.querySelector("#janelaLeitura");
const btnFechar = document.querySelector("#btnFechar");
const leituraTag = document.querySelector("#leituraTag");
const leituraTitulo = document.querySelector("#leituraTitulo");
const leituraNota = document.querySelector("#leituraNota");
const leituraTexto = document.querySelector("#leituraTexto");

const botoesFiltro = document.querySelectorAll(".filtros button");
let filtroAtual = "todas";

// Modo edição: o id da crítica sendo editada (null = nenhuma)
const btnPublicar = document.querySelector("#btnPublicar");
let idEmEdicao = null;

btnEscrever.addEventListener("click", alternarEscrita);
formCritica.addEventListener("submit", publicarCritica);
texto.addEventListener("input", atualizarContador);
btnFechar.addEventListener("click", function () {
    janelaLeitura.close();
});

for (const botao of botoesFiltro) {
    botao.addEventListener("click", function () {
        escolherFiltro(botao);
    });
}

dataCritica.addEventListener("click", function () {
    dataCritica.showPicker();
});


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

console.log("Olá, Assento no Corredor: Críticas");
desenharPoltronas();
redesenharCriticas();
dataCritica.max = hojeEmTexto();
preencherComRascunho();