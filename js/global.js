/* ==========================================================
   JS/GLOBAL.JS - MENU LATERAL, BUSCA GLOBAL E ÍCONES LUCIDE
   ========================================================== */
window.atualizarIcones = function () {
    if (window.lucide) {
        window.lucide.createIcons();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const btnAbrir = document.getElementById('abrir-menu');
    const btnFechar = document.getElementById('fechar-menu');
    const menu = document.getElementById('menu-navegacao');
    const fundo = document.getElementById('fundo-escuro');

    if (btnAbrir && menu && fundo) {
        const abrirMenu = () => {
            menu.classList.add('aberto');
            fundo.classList.add('visivel');
        };

        const fecharMenu = () => {
            menu.classList.remove('aberto');
            fundo.classList.remove('visivel');
        };

        btnAbrir.addEventListener('click', abrirMenu);
        if (btnFechar) btnFechar.addEventListener('click', fecharMenu);
        fundo.addEventListener('click', fecharMenu);
    }

    const formBusca = document.getElementById('form-busca-global');
    const inputBusca = document.getElementById('input-busca-global');

    if (formBusca && inputBusca) {
        formBusca.addEventListener('submit', (e) => {
            e.preventDefault();
            const termo = inputBusca.value.trim();
            window.location.href = `pesquisa.html?busca=${encodeURIComponent(termo)}`;
        });
    }

    window.atualizarIcones();
});