/* ==========================================================
   JS/HOME.JS - EXIBE OS 6 ANIMAIS NA PÁGINA INICIAL
   ========================================================== */
document.addEventListener('DOMContentLoaded', async () => {
    const grade = document.getElementById('grade-animais-home');
    if (!grade) return;

    await TecAdoptAPI.carregarDados();
    const seisPrimeiros = TecAdoptAPI.obterAnimais().slice(0, 6);

    grade.innerHTML = '';
    seisPrimeiros.forEach(animal => {
        grade.appendChild(TecAdoptPopup.criarElementoCardAnimal(animal));
    });

    window.atualizarIcones();
});