// =====================================================================
// DIGITAL: ativar a entrada com a digital neste aparelho (botão no Início)
// =====================================================================

async function ativarDigital() {
    mensagemBackup.textContent = "Confirme com a digital…";
    const { error } = await nuvem.auth.registerPasskey();

    if (error) {
        if (error.code === "webauthn_credential_exists") {
            // Já estava cadastrada (por exemplo, numa tentativa anterior)
            localStorage.setItem("digitalAtiva", "sim");
            mensagemBackup.textContent = "A digital já estava ativada neste aparelho. ✓";
            botaoAtivarDigital.hidden = true;
            return;
        }
        console.warn("Digital: não consegui ativar", error.message);
        mensagemBackup.textContent = "Não consegui ativar a digital: " + error.message;
        return;
    }

    localStorage.setItem("digitalAtiva", "sim");
    localStorage.setItem("digitalPerguntada", "sim");
    localStorage.setItem("ultimoUso", Date.now());        // acabou de usar: não trava agora
    mensagemBackup.textContent = "Digital ativada! Da próxima vez que abrir o app, é só encostar o dedo. ☝";
    botaoAtivarDigital.hidden = true;
}

const botaoAtivarDigital = document.querySelector("#ativarDigital");

if (window.PublicKeyCredential !== undefined && localStorage.getItem("digitalAtiva") !== "sim") {
    botaoAtivarDigital.hidden = false;
}
botaoAtivarDigital.addEventListener("click", ativarDigital);
