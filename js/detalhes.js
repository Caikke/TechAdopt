/* ==========================================================
   JS/DETALHES.JS - PÁGINA DEDICADA DE DETALHES DO ANIMAL
   ========================================================== */
document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('ficha-animal-detalhes');
    if (!container) return;

    await TecAdoptAPI.carregarDados();

    const animais = TecAdoptAPI.obterAnimais();
    if (animais.length === 0) {
        container.innerHTML = `
            <div style="padding: 32px; text-align: center;">
                <h2>Não foi possível carregar os dados do animal</h2>
                <p style="margin-top: 8px;">Verifique se o projeto está aberto pelo <strong>Live Server</strong> e se o arquivo <code>dados/banco.json</code> existe.</p>
            </div>
        `;
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const idSolicitado = params.get('id');
    const animal = idSolicitado
        ? (TecAdoptAPI.obterAnimalPorId(idSolicitado) || animais[0])
        : animais[0];

    container.innerHTML = TecAdoptPopup.gerarHtmlFichaCompleta(animal, false);
    TecAdoptPopup.vincularBotaoAdotar(container, animal);
    window.atualizarIcones();
});