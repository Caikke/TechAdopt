/* ==========================================================
   JS/POPUP.JS - CARDS, POPUP DESKTOP E FORMULÁRIO DE ADOÇÃO
   ========================================================== */
window.TecAdoptPopup = (() => {
    function ehTelaCelular() {
        return window.matchMedia('(max-width: 768px)').matches;
    }

    function criarElementoCardAnimal(animal) {
        const ong = TecAdoptAPI.obterOngPorId(animal.ongId);
        const foto = animal.foto || TecAdoptAPI.FOTO_PADRAO;

        const artigo = document.createElement('article');
        artigo.className = 'cartao-animal';
        artigo.setAttribute('tabindex', '0');

        artigo.innerHTML = `
            <div class="moldura-foto">
                <span class="etiqueta-especie">${animal.especie}</span>
                <img src="${foto}" onerror="this.onerror=null;this.src='${TecAdoptAPI.FOTO_PADRAO}';" alt="Foto de ${animal.nome}">
            </div>
            <div class="cartao-corpo">
                <h3>${animal.nome}</h3>
                <p class="cartao-resumo">${animal.raca} • ${animal.personalidade}</p>
                <span class="cartao-ong">
                    <i data-lucide="building-2"></i> ${ong.nome}
                </span>
            </div>
        `;

        const acaoAoSelecionar = () => {
            if (ehTelaCelular()) {
                window.location.href = `detalhes.html?id=${animal.id}`;
            } else {
                abrirPopupAnimal(animal.id);
            }
        };

        artigo.addEventListener('click', acaoAoSelecionar);
        artigo.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') acaoAoSelecionar();
        });

        return artigo;
    }

    function gerarHtmlFichaCompleta(animal, incluirBotaoFechar = true) {
        const ong = TecAdoptAPI.obterOngPorId(animal.ongId);
        const foto = animal.foto || TecAdoptAPI.FOTO_PADRAO;

        return `
            ${incluirBotaoFechar ? `
                <button class="fechar-popup" id="btn-fechar-popup" aria-label="Fechar detalhes">
                    <i data-lucide="x"></i>
                </button>
            ` : ''}

            <div class="popup-topo-animal">
                <div class="popup-foto-animal">
                    <img src="${foto}" onerror="this.onerror=null;this.src='${TecAdoptAPI.FOTO_PADRAO}';" alt="${animal.nome}">
                </div>
                <div class="popup-info-animal">
                    <h2>${animal.nome}</h2>
                    <p class="popup-historia">${animal.historia}</p>
                    <ul class="lista-atributos">
                        <li><i data-lucide="ruler"></i> ${animal.altura}</li>
                        <li><i data-lucide="maximize-2"></i> ${animal.largura}</li>
                        <li><i data-lucide="heart"></i> ${animal.personalidade}</li>
                        <li><i data-lucide="paw-print"></i> ${animal.especie} (${animal.raca})</li>
                    </ul>
                </div>
            </div>

            <div class="popup-secao-ong">
                <div class="cabecalho-ong">
                    <div class="selo-ong">
                        <i data-lucide="paw-print"></i>
                        <span>${ong.nome}</span>
                    </div>
                </div>

                <div class="texto-ong">
                    <p>${ong.descricao1}</p>
                    <p>${ong.descricao2}</p>
                </div>

                <div class="rodape-ong-contato">
                    <div class="mini-mapa-ong">
                        <iframe 
                            title="Localização da ONG ${ong.nome}"
                            src="https://www.openstreetmap.org/export/embed.html?bbox=-46.6650%2C-23.5650%2C-46.6250%2C-23.5400&layer=mapnik&marker=-23.5525%2C-46.6450">
                        </iframe>
                    </div>
                    <ul class="dados-contato-ong">
                        <li><i data-lucide="map-pin"></i> ${ong.endereco}</li>
                        <li><i data-lucide="mail"></i> E-mail: ${ong.email}</li>
                        <li><i data-lucide="phone"></i> Tel: ${ong.telefone}</li>
                    </ul>
                </div>
            </div>

            <div class="faixa-adotar">
                <span>Despertou interesse?</span>
                <div class="acoes-faixa">
                    ${incluirBotaoFechar ? `
                        <a href="detalhes.html?id=${animal.id}" class="botao-pagina-completa">
                            Abrir página <i data-lucide="external-link"></i>
                        </a>
                    ` : ''}
                    <button type="button" class="botao-coral botao-acao-adotar">
                        Adotar
                    </button>
                </div>
            </div>
        `;
    }

    function garantirModalAdocao() {
        let modal = document.getElementById('modal-adocao');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-adocao';
            modal.className = 'modal-popup';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.innerHTML = `<div class="caixa-popup caixa-adocao" id="conteudo-modal-adocao"></div>`;
            document.body.appendChild(modal);

            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('aberto');
            });
        }
        return modal;
    }

    function abrirFormularioAdocao(animal) {
        const ong = TecAdoptAPI.obterOngPorId(animal.ongId);
        const modal = garantirModalAdocao();
        const conteudo = document.getElementById('conteudo-modal-adocao');

        conteudo.innerHTML = `
            <button class="fechar-popup" id="fechar-modal-adocao" aria-label="Fechar formulário">
                <i data-lucide="x"></i>
            </button>
            <div class="cabecalho-adocao">
                <h2>Quero adotar: ${animal.nome}</h2>
                <p>Preencha seus dados para manifestar interesse junto à ONG <strong>${ong.nome}</strong>.</p>
            </div>
            <form class="formulario-adocao" id="form-interesse-adocao">
                <div class="campo-adocao">
                    <label for="adocao-nome">Seu Nome *</label>
                    <input type="text" id="adocao-nome" required placeholder="Digite seu nome completo">
                </div>
                <div class="campo-adocao">
                    <label for="adocao-whatsapp">WhatsApp *</label>
                    <input type="tel" id="adocao-whatsapp" required placeholder="(11) 99999-9999">
                </div>
                <div class="campo-adocao">
                    <label for="adocao-mensagem">Mensagem *</label>
                    <textarea id="adocao-mensagem" rows="4" required placeholder="Conte um pouco sobre você e por que gostaria de adotar ${animal.nome}..."></textarea>
                </div>
                <div class="nota-email-futuro">
                    <i data-lucide="mail"></i>
                    <span>Sua solicitação será enviada por e-mail para a ONG responsável (<strong>${ong.email}</strong>) e para nossa equipe entrar em contato com você.</span>
                </div>
                <button type="submit" class="botao-coral">
                    <i data-lucide="send"></i>
                    <span>Enviar interesse</span>
                </button>
            </form>
        `;

        modal.classList.add('aberto');
        window.atualizarIcones();

        document.getElementById('fechar-modal-adocao')?.addEventListener('click', () => {
            modal.classList.remove('aberto');
        });

        document.getElementById('form-interesse-adocao')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('adocao-nome').value.trim();
            const whatsapp = document.getElementById('adocao-whatsapp').value.trim();
            const mensagem = document.getElementById('adocao-mensagem').value.trim();

            conteudo.innerHTML = `
                <button class="fechar-popup" id="fechar-confirmacao-adocao" aria-label="Fechar">
                    <i data-lucide="x"></i>
                </button>
                <div class="confirmacao-adocao">
                    <div class="icone-sucesso-adocao">
                        <i data-lucide="check-circle-2"></i>
                    </div>
                    <h2>Solicitação enviada!</h2>
                    <p>Obrigado, <strong>${nome}</strong>! Registramos seu interesse em adotar <strong>${animal.nome}</strong>.</p>
                    <div class="resumo-envio-adocao">
                        <span><strong>Destino (E-mail):</strong> ${ong.email} / tecadopt@gmail.com</span>
                        <span><strong>WhatsApp informado:</strong> ${whatsapp}</span>
                        <span><strong>Mensagem:</strong> "${mensagem}"</span>
                    </div>
                    <button type="button" class="botao-coral" id="btn-concluir-adocao">Concluir</button>
                </div>
            `;

            window.atualizarIcones();

            const fecharTudo = () => {
                modal.classList.remove('aberto');
                document.getElementById('modal-detalhes')?.classList.remove('aberto');
            };

            document.getElementById('fechar-confirmacao-adocao')?.addEventListener('click', fecharTudo);
            document.getElementById('btn-concluir-adocao')?.addEventListener('click', fecharTudo);
        });
    }

    function vincularBotaoAdotar(container, animal) {
        const btnAdotar = container.querySelector('.botao-acao-adotar');
        if (btnAdotar) {
            btnAdotar.addEventListener('click', () => abrirFormularioAdocao(animal));
        }
    }

    function abrirPopupAnimal(animalId) {
        if (ehTelaCelular()) {
            window.location.href = `detalhes.html?id=${animalId}`;
            return;
        }

        const modal = document.getElementById('modal-detalhes');
        const conteudo = document.getElementById('conteudo-popup');
        const animal = TecAdoptAPI.obterAnimalPorId(animalId);

        if (!modal || !conteudo || !animal) return;

        conteudo.innerHTML = gerarHtmlFichaCompleta(animal, true);
        vincularBotaoAdotar(conteudo, animal);
        modal.classList.add('aberto');
        window.atualizarIcones();

        const btnFechar = document.getElementById('btn-fechar-popup');
        if (btnFechar) {
            btnFechar.addEventListener('click', () => modal.classList.remove('aberto'));
        }

        modal.onclick = (e) => {
            if (e.target === modal) modal.classList.remove('aberto');
        };
    }

    return {
        criarElementoCardAnimal,
        gerarHtmlFichaCompleta,
        vincularBotaoAdotar,
        abrirPopupAnimal
    };
})();