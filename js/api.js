/* ==========================================================
   JS/API.JS - LEITURA DIRETA DO ARQUIVO DADOS/BANCO.JSON
   ========================================================== */
window.TecAdoptAPI = (() => {
    const FOTO_PADRAO = 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80';

    let estadoBanco = { ongs: [], animais: [] };
    let promessaCarregamento = null;

    async function carregarDados() {
        if (promessaCarregamento) return promessaCarregamento;

        promessaCarregamento = (async () => {
            try {
                const resposta = await fetch('dados/banco.json', { cache: 'no-store' });
                if (!resposta.ok) {
                    throw new Error('Não foi possível carregar dados/banco.json');
                }
                estadoBanco = await resposta.json();
            } catch (erro) {
                console.error('Erro ao ler dados/banco.json:', erro);
            }
            return estadoBanco;
        })();

        return promessaCarregamento;
    }

    function obterAnimais() {
        return estadoBanco.animais;
    }

    function obterOngs() {
        return estadoBanco.ongs;
    }

    function obterOngPorId(ongId) {
        return estadoBanco.ongs.find(o => o.id === ongId) || {
            nome: 'ONG Parceira TecAdopt',
            cidade: 'São Paulo/SP',
            endereco: 'Rua Exemplo, 999 - São Paulo/SP',
            email: 'tecadopt@gmail.com',
            telefone: '(11) 99999-9999',
            descricao1: 'Instituição dedicada ao resgate e adoção responsável de animais.',
            descricao2: 'Entre em contato para conhecer o protocolo de adoção.'
        };
    }

    function obterAnimalPorId(id) {
        return estadoBanco.animais.find(a => a.id === Number(id));
    }

    return {
        FOTO_PADRAO,
        carregarDados,
        obterAnimais,
        obterOngs,
        obterOngPorId,
        obterAnimalPorId
    };
})();