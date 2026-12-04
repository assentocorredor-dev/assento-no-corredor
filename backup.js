// =====================================================================
// BACKUP: baixar todos os dados num arquivo .json, ou restaurar de um
// =====================================================================


// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// Junta tudo que está guardado num objeto só e baixa como arquivo
function baixarBackup() {
    const copia = {
        app: "Assento no Corredor",
        versao: 1,
        feitoEm: new Date().toISOString(),
        dados: {}
    };
    for (const chave of CHAVES_DO_BACKUP) {
        const valor = localStorage.getItem(chave);
        if (valor !== null) {
            copia.dados[chave] = JSON.parse(valor);
        }
    }

    // O objeto vira texto, o texto vira um "arquivo" na memória e um link baixa ele
    const texto = JSON.stringify(copia, null, 2);
    const arquivo = new Blob([texto], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(arquivo);
    link.download = `assento-no-corredor-backup-${copia.feitoEm.slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);

    mensagemBackup.textContent = "Backup baixado! Guarde o arquivo num lugar seguro (o OneDrive, por exemplo).";
}

// Lê um arquivo de backup e põe tudo de volta (depois de confirmar)
function restaurarBackup() {
    const arquivo = arquivoBackup.files[0];
    if (arquivo === undefined) {
        return;
    }

    const leitor = new FileReader();
    leitor.addEventListener("load", function () {
        let copia;
        try {
            copia = JSON.parse(leitor.result);
        } catch (erro) {
            mensagemBackup.textContent = "Esse arquivo não é um backup válido.";
            return;
        }
        if (copia.app !== "Assento no Corredor" || copia.dados === undefined) {
            mensagemBackup.textContent = "Esse arquivo não é um backup do Assento no Corredor.";
            return;
        }

        const quando = new Date(copia.feitoEm).toLocaleString("pt-BR");
        const certeza = confirm(`Restaurar o backup de ${quando}? O que está guardado agora vai ser trocado pelo que está no arquivo.`);
        if (!certeza) {
            arquivoBackup.value = "";
            return;
        }

        for (const chave of CHAVES_DO_BACKUP) {
            if (copia.dados[chave] !== undefined) {
                localStorage.setItem(chave, JSON.stringify(copia.dados[chave]));
            }
        }
        // Recarrega a página pra mostrar os dados restaurados
        location.reload();
    });
    leitor.readAsText(arquivo);
}


// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

// Tudo que o site guarda no navegador (rascunhos de passagem ficam de fora)
const CHAVES_DO_BACKUP = ["agenda", "criticas", "roles", "mesesFechados", "estudioEscolhas"];

const botaoBaixarBackup = document.querySelector("#baixarBackup");
const arquivoBackup = document.querySelector("#arquivoBackup");
const mensagemBackup = document.querySelector("#mensagemBackup");

botaoBaixarBackup.addEventListener("click", baixarBackup);
arquivoBackup.addEventListener("change", restaurarBackup);
