// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// --- Ajudantes ---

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

// Responde: "esta ficha tem o id que está no campo?"
function temIdDigitado(ficha) {
    return ficha.id === campoId.value;
}

// Devolve a posição da ficha com o id digitado (ou -1 se não existir)
function posicaoDoIdDigitado() {
    return memoria.findIndex(temIdDigitado);
}

// --- Principais ---

// Desenha UMA linha na tabela a partir de uma ficha
function desenharLinha(ficha) {
    const linha = document.createElement("tr");

    const celulaId = document.createElement("td");
    celulaId.textContent = ficha.id;
    linha.appendChild(celulaId);

    const celulaFilme = document.createElement("td");
    celulaFilme.textContent = ficha.filme;
    linha.appendChild(celulaFilme);

    const celulaLocal = document.createElement("td");
    celulaLocal.textContent = ficha.local;
    linha.appendChild(celulaLocal);

    // A data vem como "aaaa-mm-dd"; vira "dd/mm/aaaa" só pra exibir
    const celulaData = document.createElement("td");
    celulaData.textContent = ficha.data.split("-").reverse().join("/");
    linha.appendChild(celulaData);

    const celulaIngresso = document.createElement("td");
    celulaIngresso.textContent = ficha.ingresso.toFixed(2);
    linha.appendChild(celulaIngresso);

    const celulaEstacionamento = document.createElement("td");
    celulaEstacionamento.textContent = ficha.estacionamento.toFixed(2);
    linha.appendChild(celulaEstacionamento);

    const celulaExtras = document.createElement("td");
    celulaExtras.textContent = ficha.extras.toFixed(2);
    linha.appendChild(celulaExtras);

    const celulaTotal = document.createElement("td");
    celulaTotal.textContent = ficha.gasto.toFixed(2);
    linha.appendChild(celulaTotal);

    corpoTabela.appendChild(linha);
}

// Roda a cada envio do formulário: monta a ficha, guarda, desenha e soma
function adicionarRole(evento) {
    evento.preventDefault();

    const totalRole = Number(campoIngresso.value) + Number(campoExtras.value) + Number(campoEstacionamento.value);

    const roles = {
        id: gerarId(),
        filme: campoFilme.value,
        local: campoLocal.value,
        data: campoData.value,
        ingresso: Number(campoIngresso.value),
        estacionamento: Number(campoEstacionamento.value),
        extras: Number(campoExtras.value),
        gasto: totalRole
    };

    if (posicaoEmEdicao === -1) {
        memoria.push(roles);
    } else {
        // modo EDITAR: a ficha nova SUBSTITUI a antiga, na mesma posicao
        roles.id = memoria[posicaoEmEdicao].id;
        memoria[posicaoEmEdicao] = roles;
    }
    
    localStorage.setItem("roles", JSON.stringify(memoria));
    redesenharTudo();

    // Por último: se viesse antes, a ficha seria montada com os campos vazios
    formulario.reset();
    sairDoModoEdicao();
}

// Roda no clique do botão Remover: tira a ficha da memória e salva
function removerRole() {
    const posicao = posicaoDoIdDigitado();

    if (posicao === -1) {
        mensagemId.textContent = "ID não encontrado!";
        return;
    }

    memoria.splice(posicao, 1);
    localStorage.setItem("roles", JSON.stringify(memoria));
    redesenharTudo();

    campoId.value = "";
    limparMensagemId();

}

function redesenharTudo() {
    // Redesenha cada rolê guardado e soma nos cofrinhos
    corpoTabela.textContent = "";
    cofrinhoGeral = 0;
    cofrinhoIngresso = 0;
    cofrinhoEstacionamento = 0;
    cofrinhoExtras = 0;
    
    for (const item of memoria) {
        desenharLinha(item);
        cofrinhoGeral += item.gasto;
        cofrinhoIngresso += item.ingresso;
        cofrinhoEstacionamento += item.estacionamento;
        cofrinhoExtras += item.extras;
    }

    // Mostra os totais no rodapé (uma vez só, depois de somar tudo)
    celulaTotalGeral.textContent = cofrinhoGeral.toFixed(2);
    celulaTotalIngresso.textContent = cofrinhoIngresso.toFixed(2);
    celulaTotalEstacionamento.textContent = cofrinhoEstacionamento.toFixed(2);
    celulaTotalExtras.textContent = cofrinhoExtras.toFixed(2);
}

function limparMensagemId() {
    mensagemId.textContent = "";
}

function editarRole() {
    const posicao = posicaoDoIdDigitado();

    if (posicao === -1) {
        mensagemId.textContent = "ID não encontrado!";
        return;
    }
    
    const ficha = memoria[posicao];
    campoFilme.value = ficha.filme;
    campoLocal.value = ficha.local;
    campoData.value = ficha.data;
    campoIngresso.value = ficha.ingresso;
    campoEstacionamento.value = ficha.estacionamento;
    campoExtras.value = ficha.extras;

    posicaoEmEdicao = posicao;

    addBtn.textContent = "Salvar alteração";

}

function sairDoModoEdicao() {
    posicaoEmEdicao = -1;
    addBtn.textContent = "Adicionar";
    campoId.value = "";
}

//Se veio um bilhete da Agenda, preenche o formulário com ele
function preencherComRascunho() {
    const rascunho = JSON.parse(localStorage.getItem("rascunhoGasto"));

    if (rascunho === null) {
        return;
    }

    campoFilme.value = rascunho.filme;
    campoLocal.value = rascunho.local;
    campoData.value = rascunho.data;

    localStorage.removeItem("rascunhoGasto");
    campoIngresso.focus();
}


// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

// Formulário e campos (ELEMENTOS; o que foi digitado se lê com .value)
const formulario = document.querySelector("#formRole");
const campoFilme = document.querySelector("#movie");
const campoLocal = document.querySelector("#theater");
const campoData = document.querySelector("#date");
const campoIngresso = document.querySelector("#ticket");
const campoEstacionamento = document.querySelector("#parking");
const campoExtras = document.querySelector("#spent");
const addBtn = document.querySelector("#addBtn");

// Área de ações (remover/editar)
const campoId = document.querySelector("#campoId");
const removeBtn = document.querySelector("#removeBtn");
const editBtn = document.querySelector("#editBtn");
const mensagemId = document.querySelector("#mensagemId");

// Tabela: o "varal" e as células do rodapé
const corpoTabela = document.querySelector("#output_table");
const celulaTotalGeral = document.querySelector("#total_spent");
const celulaTotalIngresso = document.querySelector("#total_ingresso");
const celulaTotalEstacionamento = document.querySelector("#total_estacionamento");
const celulaTotalExtras = document.querySelector("#total_extras");

// Cofrinhos (NÚMEROS que acumulam; ficam fora das funções pra não zerar)
let cofrinhoGeral = 0;
let cofrinhoIngresso = 0;
let cofrinhoEstacionamento = 0;
let cofrinhoExtras = 0;

// A memória: a lista de fichas, lida do caderninho (ou vazia na 1ª visita)
const memoria = JSON.parse(localStorage.getItem("roles")) || [];

// Eventos (sem parênteses: entregamos a receita, não executamos agora)
formulario.addEventListener("submit", adicionarRole);
removeBtn.addEventListener("click", removerRole);
campoId.addEventListener("input",limparMensagemId);
editBtn.addEventListener("click",editarRole);

// variável memorizadora
let posicaoEmEdicao = -1;


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

console.log("Olá, Assento no Corredor!");
redesenharTudo();
preencherComRascunho();
