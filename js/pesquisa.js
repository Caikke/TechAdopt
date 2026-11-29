/* ==========================================================
   JS/PESQUISA.JS - FILTROS E LISTAGEM DE ANIMAIS DO BANCO
   ========================================================== */
document.addEventListener('DOMContentLoaded', async () => {
    const grade = document.getElementById('grade-animais-pesquisa');
    if (!grade) return;

    await TecAdoptAPI.carregarDados();

    const inputBusca = document.getElementById('input-busca-pesquisa');
    const selLocal = document.getElementById('filtro-localizacao');
    const selEspecie = document.getElementById('filtro-especie');
    const selOng = document.getElementById('filtro-ong');
    const btnLimpar = document.getElementById('limpar-filtros');
    const contador = document.getElementById('contador-resultados');

    const ongs = TecAdoptAPI.obterOngs();
    const animais = TecAdoptAPI.obterAnimais();

    const cidades = [...new Set(ongs.map(o => o.cidade))];
    const especies = [...new Set(animais.map(a => a.especie))];

    cidades.forEach(cidade => {
        selLocal?.insertAdjacentHTML('beforeend', `<option value="${cidade}">${cidade}</option>`);
    });

    especies.forEach(esp => {
        selEspecie?.insertAdjacentHTML('beforeend', `<option value="${esp}">${esp}</option>`);
    });

    ongs.forEach(ong => {
        selOng?.insertAdjacentHTML('beforeend', `<option value="${ong.id}">${ong.nome}</option>`);
    });

    const params = new URLSearchParams(window.location.search);
    if (inputBusca && params.get('busca')) {
        inputBusca.value = params.get('busca');
    }

    function aplicarFiltros() {
        const termo = (inputBusca?.value || '').toLowerCase().trim();
        const local = selLocal?.value || '';
        const especie = selEspecie?.value || '';
        const ongId = selOng?.value || '';

        const filtrados = TecAdoptAPI.obterAnimais().filter(animal => {
            const ong = TecAdoptAPI.obterOngPorId(animal.ongId);
            const bateTexto = !termo ||
                animal.nome.toLowerCase().includes(termo) ||
                animal.raca.toLowerCase().includes(termo) ||
                animal.especie.toLowerCase().includes(termo) ||
                ong.nome.toLowerCase().includes(termo) ||
                ong.cidade.toLowerCase().includes(termo);

            const bateLocal = !local || ong.cidade === local;
            const bateEspecie = !especie || animal.especie === especie;
            const bateOng = !ongId || animal.ongId === ongId;

            return bateTexto && bateLocal && bateEspecie && bateOng;
        });

        grade.innerHTML = '';

        if (contador) {
            contador.textContent = `${filtrados.length} ${filtrados.length === 1 ? 'animal encontrado' : 'animais disponíveis para adoção'}`;
        }

        if (filtrados.length === 0) {
            grade.innerHTML = `
                <div class="estado-vazio">
                    <h3>Nenhum animal encontrado com esses filtros</h3>
                    <p>Tente limpar os filtros ou buscar por outra espécie ou cidade.</p>
                </div>
            `;
            return;
        }

        filtrados.forEach(animal => {
            grade.appendChild(TecAdoptPopup.criarElementoCardAnimal(animal));
        });

        window.atualizarIcones();
    }

    inputBusca?.addEventListener('input', aplicarFiltros);
    selLocal?.addEventListener('change', aplicarFiltros);
    selEspecie?.addEventListener('change', aplicarFiltros);
    selOng?.addEventListener('change', aplicarFiltros);

    btnLimpar?.addEventListener('click', () => {
        if (inputBusca) inputBusca.value = '';
        if (selLocal) selLocal.value = '';
        if (selEspecie) selEspecie.value = '';
        if (selOng) selOng.value = '';
        aplicarFiltros();
    });

    aplicarFiltros();
});