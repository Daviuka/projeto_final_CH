/* =========================================
   SISTEMA DE NAVEGAÇÃO ENTRE SEÇÕES
   - Mostra/esconde seções do site
   - Atualiza o menu de navegação
   - Recarrega o quiz se o usuário entrar nele
========================================= */

// Função para exibir uma seção da página
function showSection(sectionId) {
    // Esconde todas as seções
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostra a seção escolhida
    document.getElementById(sectionId).classList.add('active');
    
    // Atualiza estado do menu de navegação
    const navLinks = document.querySelectorAll('.nav-item a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
    
    // Reinicia o quiz caso entre na seção "quiz"
    if (sectionId === 'quiz') {
        initQuiz();
    }
    
    // Sempre rola para o topo
    window.scrollTo(0, 0);
}

/* =========================================
   SISTEMA DE QUIZ INTERATIVO
   - Gerencia perguntas, respostas, pontuação
   - Mostra resultados e revisão
========================================= */

// Banco de perguntas
const quizQuestions = [
    {
        question: "Qual foi o principal motivo econômico que levou o Sul a defender a manutenção da escravidão durante a Guerra Civil?",
        options: [
            "A necessidade de mão de obra barata para competir com produtos europeus",
            "A dependência da agricultura de plantation baseada no trabalho escravo para cultivos como algodão",
            "A falta de tecnologia industrial para substituir o trabalho manual",
            "O receio de perder o controle político sobre os estados do Norte",
            "A tradição cultural herdada dos colonizadores europeus"
        ],
        correct: 1, // índice da resposta correta
        explanation: "O Sul era dependente da agricultura de plantation (principalmente algodão). O trabalho escravo era essencial para manter a produção barata e em larga escala."
    },
    {
        question: "O que caracterizou a estratégia militar do 'Plano Anaconda' implementado pela União?",
        options: [
            "Ataques diretos e rápidos às principais cidades confederadas",
            "Bloqueio naval e controle dos rios para estrangular economicamente o Sul",
            "Invasões simultâneas do território confederado por múltiplas frentes",
            "Negociação diplomática com potências europeias para isolar o Sul",
            "Campanha de propaganda para desmoralizar as tropas confederadas"
        ],
        correct: 1,
        explanation: "O Plano Anaconda visava sufocar a Confederação com bloqueios navais e controle dos rios, cortando recursos e comércio."
    },
    {
        question: "Qual foi a principal consequência política da Proclamação de Emancipação de Lincoln em 1863?",
        options: [
            "Libertou imediatamente todos os escravos nos Estados Unidos",
            "Transformou a guerra em uma cruzada moral contra a escravidão, impedindo intervenção europeia",
            "Forçou os estados fronteiriços a se juntarem à Confederação",
            "Estabeleceu direitos de cidadania para todos os afro-americanos",
            "Criou um sistema de compensação financeira para os proprietários de escravos"
        ],
        correct: 1,
        explanation: "A Proclamação não libertou todos os escravos, mas transformou a guerra em cruzada moral e impediu apoio europeu ao Sul."
    },
    {
        question: "Por que a Batalha de Vicksburg (1863) foi considerada estrategicamente mais importante que Gettysburg?",
        options: [
            "Resultou em maior número de baixas confederadas que Gettysburg",
            "Foi a primeira vitória decisiva das forças da União na guerra",
            "Deu à União controle total do Rio Mississippi, dividindo a Confederação",
            "Permitiu a captura da capital confederada Richmond",
            "Levou diretamente à rendição do General Robert E. Lee"
        ],
        correct: 2,
        explanation: "A vitória em Vicksburg deu à União o controle do Rio Mississippi, dividindo os estados confederados."
    },
    {
        question: "Qual inovação militar da Guerra Civil teve maior impacto na alta letalidade do conflito?",
        options: [
            "O uso de balões de observação para reconhecimento aéreo",
            "A implementação de redes de telégrafo para comunicação rápida",
            "A combinação de rifle raiado com balas Minié contra táticas napoleônicas",
            "O desenvolvimento de couraçados blindados para combate naval",
            "A utilização de ferrovias para transporte rápido de tropas"
        ],
        correct: 2,
        explanation: "O rifle raiado com balas Minié tornou os disparos mais precisos e letais, mas os generais mantiveram táticas antiquadas."
    }
];

// Variáveis de controle
let currentQuestion = 0; // índice da questão atual
let score = 0;           // pontuação final
let userAnswers = [];    // respostas escolhidas pelo usuário

// Inicializa o quiz
function initQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('quiz-btn').style.display = 'block';
    
    loadQuestion(); // carrega a primeira questão
}

// Carrega uma pergunta na tela
function loadQuestion() {
    const question = quizQuestions[currentQuestion];
    const container = document.getElementById('question-container');
    
    // Atualiza contador e barra de progresso
    document.getElementById('question-counter').textContent = `Pergunta ${currentQuestion + 1} de ${quizQuestions.length}`;
    const progressPercentage = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progress-bar').style.width = progressPercentage + '%';
    
    // Renderiza as opções de resposta
    container.innerHTML = `
        <h3>${question.question}</h3>
        <div class="options">
            ${question.options.map((option, index) => `
                <div class="option" onclick="selectOption(${index})" data-index="${index}">
                    ${String.fromCharCode(65 + index)}. ${option}
                </div>
            `).join('')}
        </div>
    `;
}

// Seleciona uma opção de resposta
function selectOption(optionIndex) {
    // Remove seleção anterior
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Marca a resposta atual
    document.querySelector(`[data-index="${optionIndex}"]`).classList.add('selected');
    
    // Armazena a escolha do usuário
    userAnswers[currentQuestion] = optionIndex;
}

// Avança para a próxima pergunta
function nextQuestion() {
    if (userAnswers[currentQuestion] === undefined) {
        alert('Por favor, selecione uma opção antes de continuar.');
        return;
    }

    // Atualiza pontuação caso resposta esteja correta
    if (userAnswers[currentQuestion] === quizQuestions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    // Verifica se acabou o quiz
    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Mostra o resultado final do quiz
function showResults() {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('quiz-btn').style.display = 'none';
    
    const resultContainer = document.getElementById('quiz-result');
    const percentage = (score / quizQuestions.length) * 100;
    
    // Define mensagem motivacional
    let message, emoji;
    if (percentage >= 90) {
        message = "Excelente! Você é um verdadeiro especialista na Guerra Civil!";
        emoji = "🏆";
    } else if (percentage >= 70) {
        message = "Muito bom! Você tem um conhecimento sólido sobre o assunto.";
        emoji = "🎖️";
    } else if (percentage >= 50) {
        message = "Bom trabalho! Continue estudando para melhorar ainda mais.";
        emoji = "📚";
    } else {
        message = "Continue estudando! A história da Guerra Civil é fascinante.";
        emoji = "💪";
    }
    
    // Renderiza resultado
    resultContainer.innerHTML = `
        <div style="font-size: 4rem; margin-bottom: 1rem;">${emoji}</div>
        <h3>Quiz Concluído!</h3>
        <p style="font-size: 1.5rem; margin: 1rem 0; color: #f39c12;">
            ${score} de ${quizQuestions.length} corretas (${percentage.toFixed(0)}%)
        </p>
        <p>${message}</p>
        <button class="quiz-button" onclick="initQuiz()" style="margin-top: 1rem;">
            Tentar Novamente
        </button>
        <button class="quiz-button" onclick="showAnswerReview()" style="margin-top: 1rem; background:#27ae60; color:#fff;">
            Ver Respostas
        </button>
    `;
    
    resultContainer.style.display = 'block';
}

// Mostra a revisão detalhada das respostas
function showAnswerReview() {
    const resultContainer = document.getElementById('quiz-result');
    let reviewHTML = `<h3>Revisão das Respostas</h3>`;
    
    // Percorre todas as questões
    quizQuestions.forEach((q, i) => {
        const userAnswer = userAnswers[i];
        const isCorrect = userAnswer === q.correct;
        
        reviewHTML += `
            <div style="margin-bottom:1.5rem; padding:1rem; border-radius:8px; background:${isCorrect ? '#e8f8e8' : '#fbeaea'};">
                <p><strong>Pergunta ${i+1}:</strong> ${q.question}</p>
                <p><strong>Sua resposta:</strong> ${q.options[userAnswer] ? q.options[userAnswer] : "Não respondida"}</p>
                <p><strong>Resposta correta:</strong> ${q.options[q.correct]}</p>
                <p style="color:${isCorrect ? 'green' : 'red'}; font-weight:bold;">
                    ${isCorrect ? "✅ Você acertou!" : "❌ Você errou."}
                </p>
                <p><em>Explicação:</em> ${q.explanation}</p>
            </div>
        `;
    });
    
    reviewHTML += `<button class="quiz-button" onclick="initQuiz()" style="margin-top:1rem;">Refazer Quiz</button>`;
    
    resultContainer.innerHTML = reviewHTML;
}

/* =========================================
   ANIMAÇÕES E EFEITOS VISUAIS
========================================= */

// Observa elementos para animar quando entram na tela
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.content-block, .cause-item, .side-card, .timeline-content, .reference-card').forEach(el => {
        observer.observe(el);
    });
}

// Efeito parallax no fundo
function handleScroll() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.backgroundPosition = `center ${speed}px`;
    }
}

// Efeito máquina de escrever no título
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

/* =========================================
   INICIALIZAÇÃO DA APLICAÇÃO
========================================= */

document.addEventListener('DOMContentLoaded', function() {
    // Animações
    observeElements();
    window.addEventListener('scroll', handleScroll);
    
    // Animação do título principal
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 100);
        }, 500);
    }
    
    // Interações extras
    initializeInteractiveElements();
    
    // Atalhos do teclado
    document.addEventListener('keydown', handleKeyboardNavigation);
});

// Inicializa interações visuais
function initializeInteractiveElements() {
    // Efeito hover nos cards de causas
    document.querySelectorAll('.cause-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navegação rápida com o teclado
function handleKeyboardNavigation(e) {
    if (e.key === 'Escape') {
        showSection('home');
    }
    
    const sectionMap = {
        '1': 'home',
        '2': 'historia',
        '3': 'causas',
        '4': 'lados',
        '5': 'timeline',
        '6': 'quiz',
        '7': 'referencias'
    };
    
    if (sectionMap[e.key]) {
        showSection(sectionMap[e.key]);
    }
}

// Garante que o quiz inicie se a seção estiver ativa
setTimeout(() => {
    if (document.getElementById('quiz').classList.contains('active')) {
        initQuiz();
    }
}, 100);
