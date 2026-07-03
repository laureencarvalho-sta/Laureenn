/* ==========================================
   BANCO DE DADOS (Injeção Dinâmica)
   ========================================== */
const dadosPersonagens = [
    {
        nome: "Eleven (Onze)",
        descricao: "Garota com poderes telecinéticos que foi criada em laboratório e abriu o portal para o Mundo Invertido.",
        imagem: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=400"
    },
    {
        nome: "Vecna",
        descricao: "A terrível entidade humanoide que controla o ecossistema e as criaturas do Mundo Invertido a partir do laboratório.",
        imagem: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400"
    },
    {
        nome: "Dustin Henderson",
        descricao: "O cérebro estratégico e técnico do grupo de amigos, sempre munido de piadas e conhecimento científico.",
        imagem: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400"
    }
];

const dadosMisterios = [
    {
        titulo: "O que é de fato o Mundo Invertido?",
        conteudo: "Uma dimensão alternativa idêntica à nossa, porém em estado de decomposição, escuridão e dominada por uma mente de colmeia comandada pelo Devorador de Mentes e Vecna."
    },
    {
        titulo: "O Experimento do Laboratório de Hawkins",
        conteudo: "Liderado pelo Dr. Brenner sob o projeto MKUltra, o laboratório buscava usar crianças com capacidades psiônicas para espionagem, resultando na descoberta acidental do portal."
    }
];

/* ==========================================
   RENDERIZAÇÃO DINÂMICA DE COMPONENTES
   ========================================== */
function renderizarComponentes() {
    const track = document.getElementById('personagens-track');
    const accordion = document.getElementById('misterios-accordion');

    // Renderiza Cards do Carrossel
    dadosPersonagens.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.imagem}" alt="Foto de ${p.nome}" class="card-img">
            <div class="card-content">
                <h3>${p.nome}</h3>
                <p>${p.descricao}</p>
            </div>
        `;
        track.appendChild(card);
    });

    // Renderiza Itens do Acordeão (Acessível)
    dadosMisterios.forEach((m, index) => {
        const item = document.createElement('div');
        item.className = 'accordion-item';
        item.innerHTML = `
            <button class="accordion-trigger" aria-expanded="false" aria-controls="panel-${index}">
                <span>${m.titulo}</span>
                <span class="accordion-icon" aria-hidden="true">▼</span>
            </button>
            <div id="panel-${index}" class="accordion-panel" role="region">
                <div class="accordion-content">
                    <p>${m.conteudo}</p>
                </div>
            </div>
        `;
        accordion.appendChild(item);
    });
}

/* ==========================================
   FUNCIONALIDADE: CARROSSEL
   ========================================== */
let indexCarrossel = 0;
function configurarCarrossel() {
    const track = document.getElementById('personagens-track');
    const btnNext = document.getElementById('next-btn');
    const btnPrev = document.getElementById('prev-btn');

    function moverCarrossel() {
        const larguraCard = track.children[0].getBoundingClientRect().width;
        const gap = 20; // Correspondente ao gap do CSS
        // Em telas maiores, calcula proporcionalmente o deslocamento
        track.style.transform = `translateX(-${indexCarrossel * (larguraCard + gap)}px)`;
    }

    btnNext.addEventListener('click', () => {
        const limite = window.innerWidth >= 768 ? track.children.length - 2 : track.children.length - 1;
        if (indexCarrossel < limite) {
            indexCarrossel++;
            moverCarrossel();
        }
    });

    btnPrev.addEventListener('click', () => {
        if (indexCarrossel > 0) {
            indexCarrossel--;
            moverCarrossel();
        }
    });
}

/* ==========================================
   FUNCIONALIDADE: ACORDEÃO (EXPANDABLES)
   ========================================== */
function configurarAcordeao() {
    const triggers = document.querySelectorAll('.accordion-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = trigger.nextElementSibling;
            const icon = trigger.querySelector('.accordion-icon');

            // Fecha todos os painéis abertos antes de abrir o atual (comportamento padrão)
            document.querySelectorAll('.accordion-trigger').forEach(t => {
                t.setAttribute('aria-expanded', 'false');
                t.nextElementSibling.style.maxHeight = null;
                t.querySelector('.accordion-icon').style.transform = 'rotate(0deg)';
            });

            if (!isExpanded) {
                trigger.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + "px";
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

/* ==========================================
   ACESSIBILIDADE: CONTRASTE E FONTE
   ========================================== */
function configurarAcessibilidade() {
    const btnContraste = document.getElementById('btn-contraste');
    const btnAumentar = document.getElementById('btn-aumentar-fonte');
    const btnDiminuir = document.getElementById('btn-diminuir-fonte');
    
    let tamanhoFonteAtual = 100; // Porcentagem do tamanho padrão

    // Alternar Alto Contraste
    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        const estaAtivo = document.body.classList.contains('high-contrast');
        btnContraste.setAttribute('aria-label', estaAtivo ? "Desativar alto contraste" : "Alternar alto contraste");
    });

    // Controle de Fonte
    btnAumentar.addEventListener('click', () => {
        if (tamanhoFonteAtual < 140) {
            tamanhoFonteAtual += 10;
            document.documentElement.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });

    btnDiminuir.addEventListener('click', () => {
        if (tamanhoFonteAtual > 80) {
            tamanhoFonteAtual -= 10;
            document.documentElement.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });
}

/* ==========================================
   ANIMAÇÃO: SCROLL REVEAL
   ========================================== */
function configurarScrollReveal() {
    const elementosParaRevelar = document.querySelectorAll('.reveal');

    function checarScroll() {
        const gatilhoAtivacao = window.innerHeight * 0.85;

        elementosParaRevelar.forEach(el => {
            const topoElemento = el.getBoundingClientRect().top;
            if (topoElemento < gatilhoAtivacao) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checarScroll);
    checarScroll(); // Executa uma vez no início caso o usuário recarregue no meio do site
}

/* ==========================================
   INICIALIZAÇÃO DO APP
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    renderizarComponentes();
    configurarCarrossel();
    configurarAcordeao();
    configurarAcessibilidade();
    configurarScrollReveal();
});