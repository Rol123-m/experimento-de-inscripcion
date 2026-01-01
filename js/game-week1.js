// game-week1.js - Juego específico para semana 1

class Week1Game {
    constructor(type) {
        this.type = type;
        this.score = 0;
        this.currentLevel = 1;
        this.maxLevel = 3;
        this.init();
    }

    init() {
        this.setupGameUI();
        this.startLevel(1);
    }

    setupGameUI() {
        const gameContainer = document.getElementById('game-container');
        
        if (this.type === 'memory') {
            gameContainer.innerHTML = this.getMemoryGameUI();
        } else if (this.type === 'vocabulary') {
            gameContainer.innerHTML = this.getVocabularyGameUI();
        }
        
        this.setupEventListeners();
    }

    getMemoryGameUI() {
        return `
            <div class="game-header">
                <h2><i class="fas fa-brain"></i> Memoria del Alfabeto</h2>
                <div class="game-stats">
                    <span class="score">Puntos: <span id="current-score">0</span></span>
                    <span class="level">Nivel: <span id="current-level">1</span>/3</span>
                    <span class="time">Tiempo: <span id="game-time">00:00</span></span>
                </div>
            </div>
            
            <div class="game-instructions">
                <p>Encuentra las parejas de letras griegas y sus nombres. Haz clic en dos cartas para voltearlas.</p>
            </div>
            
            <div class="memory-board" id="memory-board">
                <!-- Cartas generadas dinámicamente -->
            </div>
            
            <div class="game-controls">
                <button id="restart-level" class="btn-secondary">
                    <i class="fas fa-redo"></i> Reiniciar Nivel
                </button>
                <button id="next-level" class="btn-primary" style="display: none;">
                    <i class="fas fa-arrow-right"></i> Siguiente Nivel
                </button>
            </div>
        `;
    }

    getVocabularyGameUI() {
        return `
            <div class="game-header">
                <h2><i class="fas fa-book"></i> Práctica de Vocabulario</h2>
                <div class="game-stats">
                    <span class="score">Puntos: <span id="current-score">0</span></span>
                    <span class="question">Pregunta: <span id="current-question">1</span>/10</span>
                    <span class="streak">Racha: <span id="streak-count">0</span></span>
                </div>
            </div>
            
            <div class="game-content">
                <div class="vocab-question" id="vocab-question">
                    <!-- Pregunta cargada dinámicamente -->
                </div>
                
                <div class="vocab-options" id="vocab-options">
                    <!-- Opciones cargadas dinámicamente -->
                </div>
                
                <div class="game-feedback" id="game-feedback"></div>
            </div>
            
            <div class="game-controls">
                <button id="next-question" class="btn-primary" style="display: none;">
                    <i class="fas fa-arrow-right"></i> Siguiente Pregunta
                </button>
            </div>
        `;
    }

    startLevel(level) {
        this.currentLevel = level;
        document.getElementById('current-level').textContent = level;
        
        if (this.type === 'memory') {
            this.setupMemoryLevel(level);
        } else if (this.type === 'vocabulary') {
            this.startVocabularyGame();
        }
    }

    setupMemoryLevel(level) {
        const board = document.getElementById('memory-board');
        board.innerHTML = '';
        
        // Definir cartas según el nivel
        let cards = [];
        
        if (level === 1) {
            // Primeras 8 letras
            cards = [
                { type: 'letter', content: 'Α', match: 'alpha' },
                { type: 'name', content: 'alpha', match: 'Α' },
                { type: 'letter', content: 'Β', match: 'beta' },
                { type: 'name', content: 'beta', match: 'Β' },
                { type: 'letter', content: 'Γ', match: 'gamma' },
                { type: 'name', content: 'gamma', match: 'Γ' },
                { type: 'letter', content: 'Δ', match: 'delta' },
                { type: 'name', content: 'delta', match: 'Δ' }
            ];
        } else if (level === 2) {
            // Siguientes 8 letras
            cards = [
                { type: 'letter', content: 'Ε', match: 'epsilon' },
                { type: 'name', content: 'epsilon', match: 'Ε' },
                { type: 'letter', content: 'Ζ', match: 'zeta' },
                { type: 'name', content: 'zeta', match: 'Ζ' },
                { type: 'letter', content: 'Η', match: 'eta' },
                { type: 'name', content: 'eta', match: 'Η' },
                { type: 'letter', content: 'Θ', match: 'theta' },
                { type: 'name', content: 'theta', match: 'Θ' }
            ];
        } else if (level === 3) {
            // Mezcla de todas
            cards = [
                { type: 'letter', content: 'Α', match: 'alpha' },
                { type: 'name', content: 'alpha', match: 'Α' },
                { type: 'letter', content: 'Ω', match: 'omega' },
                { type: 'name', content: 'omega', match: 'Ω' },
                { type: 'letter', content: 'Λ', match: 'lambda' },
                { type: 'name', content: 'lambda', match: 'Λ' },
                { type: 'letter', content: 'Σ', match: 'sigma' },
                { type: 'name', content: 'sigma', match: 'Σ' }
            ];
        }
        
        // Mezclar cartas
        cards = this.shuffleArray(cards);
        
        // Crear elementos HTML para cada carta
        cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'memory-card';
            cardElement.dataset.index = index;
            cardElement.dataset.type = card.type;
            cardElement.dataset.content = card.content;
            cardElement.dataset.match = card.match;
            
            cardElement.innerHTML = `
                <div class="card-front">
                    <i class="fas fa-question"></i>
                </div>
                <div class="card-back">
                    ${card.type === 'letter' ? 
                        `<span class="greek-letter-large">${card.content}</span>` : 
                        `<span class="letter-name">${card.content}</span>`
                    }
                </div>
            `;
            
            cardElement.addEventListener('click', () => this.flipCard(cardElement));
            board.appendChild(cardElement);
        });
        
        // Ajustar tamaño del tablero según el nivel
        board.className = `memory-board level-${level}`;
    }

    flipCard(card) {
        if (card.classList.contains('flipped') || card.classList.contains('matched')) {
            return;
        }
        
        card.classList.add('flipped');
        
        // Verificar si hay dos cartas volteadas
        const flippedCards = document.querySelectorAll('.memory-card.flipped:not(.matched)');
        
        if (flippedCards.length === 2) {
            this.checkMatch(flippedCards[0], flippedCards[1]);
        }
    }

    checkMatch(card1, card2) {
        const content1 = card1.dataset.content;
        const match1 = card1.dataset.match;
        const content2 = card2.dataset.content;
        const match2 = card2.dataset.match;
        
        // Verificar si hacen pareja
        if ((content1 === match2 && content2 === match1) || 
            (content1 === match1 && content2 === match2)) {
            // Es una pareja
            setTimeout(() => {
                card1.classList.add('matched');
                card2.classList.add('matched');
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                
                this.score += 25;
                document.getElementById('current-score').textContent = this.score;
                
                // Verificar si todas las cartas están emparejadas
                this.checkLevelComplete();
            }, 500);
        } else {
            // No es pareja, voltear de nuevo
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            }, 1000);
        }
    }

    checkLevelComplete() {
        const allCards = document.querySelectorAll('.memory-card');
        const matchedCards = document.querySelectorAll('.memory-card.matched');
        
        if (allCards.length === matchedCards.length) {
            // Nivel completado
            setTimeout(() => {
                if (this.currentLevel < this.maxLevel) {
                    document.getElementById('next-level').style.display = 'block';
                } else {
                    this.gameComplete();
                }
            }, 500);
        }
    }

    shuffleArray(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    startVocabularyGame() {
        this.vocabulary = [
            { greek: "θεός", meaning: "Dios", options: ["Señor", "Dios", "Amor", "Espíritu"] },
            { greek: "κύριος", meaning: "Señor", options: ["Dios", "Señor", "Jesús", "Cristo"] },
            { greek: "λόγος", meaning: "palabra", options: ["espíritu", "fe", "palabra", "amor"] },
            { greek: "πνεῦμα", meaning: "espíritu", options: ["viento", "aliento", "espíritu", "alma"] },
            { greek: "ἀγάπη", meaning: "amor", options: ["gracia", "fe", "amor", "paz"] }
        ];
        
        this.currentQuestion = 0;
        this.correctStreak = 0;
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentQuestion >= this.vocabulary.length) {
            this.gameComplete();
            return;
        }
        
        const question = this.vocabulary[this.currentQuestion];
        
        document.getElementById('current-question').textContent = this.currentQuestion + 1;
        document.getElementById('streak-count').textContent = this.correctStreak;
        
        // Mostrar pregunta
        document.getElementById('vocab-question').innerHTML = `
            <div class="question-card">
                <h3>¿Qué significa <span class="greek-word">${question.greek}</span>?</h3>
            </div>
        `;
        
        // Mostrar opciones
        const optionsContainer = document.getElementById('vocab-options');
        optionsContainer.innerHTML = '';
        
        const shuffledOptions = this.shuffleArray([...question.options]);
        
        shuffledOptions.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'vocab-option';
            optionBtn.textContent = option;
            optionBtn.dataset.correct = (option === question.meaning);
            optionBtn.addEventListener('click', (e) => this.checkVocabularyAnswer(e.target));
            optionsContainer.appendChild(optionBtn);
        });
        
        // Ocultar feedback y botón siguiente
        document.getElementById('game-feedback').style.display = 'none';
        document.getElementById('next-question').style.display = 'none';
    }

    checkVocabularyAnswer(selectedBtn) {
        const isCorrect = selectedBtn.dataset.correct === 'true';
        
        // Deshabilitar todos los botones
        document.querySelectorAll('.vocab-option').forEach(btn => {
            btn.disabled = true;
            if (btn.dataset.correct === 'true') {
                btn.classList.add('correct');
            }
            if (btn === selectedBtn && !isCorrect) {
                btn.classList.add('wrong');
            }
        });
        
        // Mostrar feedback
        const feedback = document.getElementById('game-feedback');
        feedback.style.display = 'block';
        
        if (isCorrect) {
            feedback.className = 'game-feedback correct';
            feedback.innerHTML = '<i class="fas fa-check-circle"></i> ¡Correcto!';
            
            this.score += 20;
            this.correctStreak++;
            
            // Bonus por racha
            if (this.correctStreak >= 3) {
                this.score += 10;
                feedback.innerHTML += '<br><small>+10 puntos por racha de 3 respuestas correctas</small>';
            }
        } else {
            feedback.className = 'game-feedback incorrect';
            feedback.innerHTML = '<i class="fas fa-times-circle"></i> Incorrecto';
            this.correctStreak = 0;
        }
        
        document.getElementById('current-score').textContent = this.score;
        document.getElementById('streak-count').textContent = this.correctStreak;
        
        // Mostrar botón siguiente
        document.getElementById('next-question').style.display = 'block';
    }

    gameComplete() {
        // Guardar puntuación
        this.saveScore();
        
        // Mostrar pantalla de finalización
        const gameContainer = document.getElementById('game-container');
        
        if (this.type === 'memory') {
            gameContainer.innerHTML = this.getMemoryCompleteScreen();
        } else {
            gameContainer.innerHTML = this.getVocabularyCompleteScreen();
        }
        
        // Configurar eventos
        this.setupCompleteScreenEvents();
    }

    getMemoryCompleteScreen() {
        return `
            <div class="game-complete">
                <h2><i class="fas fa-trophy"></i> ¡Juego Completado!</h2>
                <div class="final-score">
                    <h3>Puntuación Final: ${this.score}</h3>
                    <p>Has completado todos los niveles del juego de memoria.</p>
                </div>
                
                <div class="achievements">
                    <h4>Logros:</h4>
                    <div class="achievement-list">
                        <div class="achievement ${this.score >= 200 ? 'earned' : ''}">
                            <i class="fas fa-medal"></i>
                            <span>Memoria Maestra (200+ puntos)</span>
                        </div>
                        <div class="achievement ${this.currentLevel === 3 ? 'earned' : ''}">
                            <i class="fas fa-star"></i>
                            <span>Completar 3 niveles</span>
                        </div>
                    </div>
                </div>
                
                <div class="game-actions">
                    <button id="play-again" class="btn-primary">
                        <i class="fas fa-redo"></i> Jugar Otra Vez
                    </button>
                    <button id="return-week" class="btn-secondary">
                        <i class="fas fa-calendar-week"></i> Volver a Semana 1
                    </button>
                </div>
            </div>
        `;
    }

    getVocabularyCompleteScreen() {
        const accuracy = Math.round((this.score / 200) * 100);
        
        return `
            <div class="game-complete">
                <h2><i class="fas fa-trophy"></i> ¡Práctica Completada!</h2>
                <div class="final-score">
                    <h3>Puntuación Final: ${this.score}</h3>
                    <p>Precisión: ${accuracy}%</p>
                </div>
                
                <div class="performance">
                    <h4>Tu desempeño:</h4>
                    <div class="performance-stats">
                        <div class="stat">
                            <i class="fas fa-check-circle"></i>
                            <span>Racha máxima: ${this.correctStreak}</span>
                        </div>
                        <div class="stat">
                            <i class="fas fa-brain"></i>
                            <span>Palabras practicadas: 5</span>
                        </div>
                    </div>
                </div>
                
                <div class="game-actions">
                    <button id="play-again" class="btn-primary">
                        <i class="fas fa-redo"></i> Practicar Otra Vez
                    </button>
                    <button id="return-week" class="btn-secondary">
                        <i class="fas fa-book"></i> Volver al Curso
                    </button>
                </div>
            </div>
        `;
    }

    setupCompleteScreenEvents() {
        document.getElementById('play-again').addEventListener('click', () => {
            this.score = 0;
            this.currentLevel = 1;
            this.setupGameUI();
            this.startLevel(1);
        });
        
        document.getElementById('return-week').addEventListener('click', () => {
            window.location.href = 'semana1.html';
        });
    }

    saveScore() {
        // Guardar puntuación en el progreso del usuario
        const user = auth.currentUser;
        if (!user) return;
        
        if (!user.progress.gameScores) {
            user.progress.gameScores = {};
        }
        
        if (!user.progress.gameScores[`week1_${this.type}`]) {
            user.progress.gameScores[`week1_${this.type}`] = [];
        }
        
        user.progress.gameScores[`week1_${this.type}`].push({
            score: this.score,
            date: new Date().toISOString(),
            level: this.currentLevel
        });
        
        // Marcar juego como completado si alcanza puntuación mínima
        if (this.score >= 100) {
            if (!user.progress.completedGames) {
                user.progress.completedGames = [];
            }
            
            if (!user.progress.completedGames.includes('w1g1')) {
                user.progress.completedGames.push('w1g1');
            }
            
            // Añadir puntos al total
            user.progress.totalPoints = (user.progress.totalPoints || 0) + this.score;
        }
        
        // Guardar cambios
        const users = auth.getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('griego_users', JSON.stringify(users));
            localStorage.setItem('griego_current_user', JSON.stringify(user));
        }
    }

    setupEventListeners() {
        // Botón reiniciar nivel (memoria)
        const restartBtn = document.getElementById('restart-level');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.startLevel(this.currentLevel);
            });
        }
        
        // Botón siguiente nivel (memoria)
        const nextLevelBtn = document.getElementById('next-level');
        if (nextLevelBtn) {
            nextLevelBtn.addEventListener('click', () => {
                this.currentLevel++;
                this.startLevel(this.currentLevel);
                nextLevelBtn.style.display = 'none';
            });
        }
        
        // Botón siguiente pregunta (vocabulario)
        const nextQuestionBtn = document.getElementById('next-question');
        if (nextQuestionBtn) {
            nextQuestionBtn.addEventListener('click', () => {
                this.currentQuestion++;
                this.showQuestion();
            });
        }
    }
}

// Inicializar juego cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const gameType = urlParams.get('type') || 'memory';
    
    const game = new Week1Game(gameType);
});