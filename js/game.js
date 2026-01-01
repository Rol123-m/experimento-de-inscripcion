// game.js - Juegos educativos

class VocabularyGame {
    constructor(type) {
        this.type = type;
        this.score = 0;
        this.currentQuestion = 0;
        this.questions = [];
        this.vocabulary = [];
        this.init();
    }

    init() {
        this.loadVocabulary();
        this.generateQuestions();
        this.setupGameUI();
        this.startGame();
    }

    loadVocabulary() {
        // Vocabulario de griego koiné
        this.vocabulary = [
            { greek: "λόγος", transliteration: "lógos", meaning: "palabra, discurso" },
            { greek: "θεός", transliteration: "theós", meaning: "Dios" },
            { greek: "ἀγάπη", transliteration: "agápē", meaning: "amor" },
            { greek: "ἀνθρώπος", transliteration: "anthrōpos", meaning: "hombre, humano" },
            { greek: "ἐκκλησία", transliteration: "ekklēsía", meaning: "iglesia, asamblea" },
            { greek: "εὐαγγέλιον", transliteration: "euangélion", meaning: "evangelio, buena noticia" },
            { greek: "πίστις", transliteration: "pístis", meaning: "fe, confianza" },
            { greek: "χάρις", transliteration: "cháris", meaning: "gracia, favor" },
            { greek: "κόσμος", transliteration: "kósmos", meaning: "mundo, orden" },
            { greek: "πνεῦμα", transliteration: "pneûma", meaning: "espíritu, viento" }
        ];
    }

    generateQuestions() {
        switch(this.type) {
            case 'matching':
                this.generateMatchingQuestions();
                break;
            case 'quiz':
                this.generateQuizQuestions();
                break;
            case 'memory':
                this.generateMemoryCards();
                break;
        }
    }

    generateMatchingQuestions() {
        // Crear pares para emparejar
        this.vocabulary.forEach(word => {
            this.questions.push({
                type: 'matching',
                question: `Empareja "${word.greek}" (${word.transliteration})`,
                correct: word.meaning,
                options: this.getRandomMeanings(word.meaning, 3)
            });
        });
        
        // Mezclar preguntas
        this.shuffleArray(this.questions);
    }

    getRandomMeanings(correctMeaning, count) {
        const allMeanings = this.vocabulary.map(w => w.meaning);
        const wrongMeanings = allMeanings.filter(m => m !== correctMeaning);
        const shuffled = [...wrongMeanings].sort(() => Math.random() - 0.5);
        
        const options = [correctMeaning, ...shuffled.slice(0, count)];
        return this.shuffleArray(options);
    }

    shuffleArray(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    setupGameUI() {
        const gameContainer = document.getElementById('game-container');
        
        switch(this.type) {
            case 'matching':
                gameContainer.innerHTML = this.getMatchingUI();
                break;
            case 'quiz':
                gameContainer.innerHTML = this.getQuizUI();
                break;
            case 'memory':
                gameContainer.innerHTML = this.getMemoryUI();
                break;
        }

        this.setupEventListeners();
    }

    getMatchingUI() {
        return `
            <div class="game-header">
                <h2>Empareja el Vocabulario</h2>
                <div class="game-stats">
                    <span class="score">Puntos: <span id="current-score">0</span></span>
                    <span class="question">Pregunta: <span id="current-question">1</span>/10</span>
                </div>
            </div>
            
            <div class="game-content">
                <div id="question-display"></div>
                <div id="options-container" class="options-grid"></div>
            </div>
            
            <div class="game-feedback" id="feedback"></div>
            
            <div class="game-controls">
                <button id="next-question" class="btn-primary" style="display: none;">
                    Siguiente <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;
    }

    startGame() {
        this.currentQuestion = 0;
        this.score = 0;
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.endGame();
            return;
        }

        const question = this.questions[this.currentQuestion];
        
        // Actualizar UI
        document.getElementById('current-score').textContent = this.score;
        document.getElementById('current-question').textContent = this.currentQuestion + 1;
        
        // Mostrar pregunta
        document.getElementById('question-display').innerHTML = `
            <div class="question-card">
                <h3>${question.question}</h3>
            </div>
        `;

        // Mostrar opciones
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionEl = document.createElement('button');
            optionEl.className = 'option-btn';
            optionEl.textContent = option;
            optionEl.dataset.index = index;
            optionEl.addEventListener('click', () => this.checkAnswer(option));
            optionsContainer.appendChild(optionEl);
        });

        // Ocultar feedback y botón siguiente
        document.getElementById('feedback').style.display = 'none';
        document.getElementById('next-question').style.display = 'none';
    }

    checkAnswer(selectedAnswer) {
        const question = this.questions[this.currentQuestion];
        const isCorrect = selectedAnswer === question.correct;
        
        // Deshabilitar botones
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === question.correct) {
                btn.classList.add('correct');
            }
            if (btn.textContent === selectedAnswer && !isCorrect) {
                btn.classList.add('wrong');
            }
        });

        // Mostrar feedback
        const feedback = document.getElementById('feedback');
        feedback.style.display = 'block';
        feedback.innerHTML = `
            <div class="feedback ${isCorrect ? 'correct' : 'incorrect'}">
                <i class="fas fa-${isCorrect ? 'check-circle' : 'times-circle'}"></i>
                <span>${isCorrect ? '¡Correcto!' : `Incorrecto. La respuesta es: ${question.correct}`}</span>
            </div>
        `;

        // Actualizar puntuación
        if (isCorrect) {
            this.score += 10;
            document.getElementById('current-score').textContent = this.score;
        }

        // Mostrar botón siguiente
        document.getElementById('next-question').style.display = 'block';
    }

    setupEventListeners() {
        document.getElementById('next-question').addEventListener('click', () => {
            this.currentQuestion++;
            this.showQuestion();
        });
    }

    endGame() {
        // Guardar puntuación
        this.saveScore();
        
        // Mostrar pantalla final
        document.getElementById('game-container').innerHTML = `
            <div class="game-complete">
                <h2>¡Juego Completado!</h2>
                <div class="final-score">
                    <i class="fas fa-trophy"></i>
                    <h3>Puntuación Final: ${this.score}</h3>
                </div>
                <div class="score-message">
                    ${this.getScoreMessage()}
                </div>
                <div class="game-actions">
                    <button id="play-again" class="btn-primary">
                        <i class="fas fa-redo"></i> Jugar Otra Vez
                    </button>
                    <button id="return-course" class="btn-secondary">
                        <i class="fas fa-book"></i> Volver al Curso
                    </button>
                </div>
            </div>
        `;

        // Eventos de los botones
        document.getElementById('play-again').addEventListener('click', () => {
            this.startGame();
        });

        document.getElementById('return-course').addEventListener('click', () => {
            window.location.href = 'dashboard.html';
        });
    }

    getScoreMessage() {
        const percentage = (this.score / (this.questions.length * 10)) * 100;
        
        if (percentage >= 90) {
            return '¡Excelente! Dominas el vocabulario.';
        } else if (percentage >= 70) {
            return '¡Muy bien! Buen trabajo.';
        } else if (percentage >= 50) {
            return 'Buen esfuerzo. Sigue practicando.';
        } else {
            return 'Sigue estudiando. ¡Puedes mejorar!';
        }
    }

    saveScore() {
        // Guardar puntuación en el progreso del usuario
        const user = auth.currentUser;
        if (!user) return;

        if (!user.progress.gameScores) {
            user.progress.gameScores = {};
        }

        if (!user.progress.gameScores[this.type]) {
            user.progress.gameScores[this.type] = [];
        }

        user.progress.gameScores[this.type].push({
            score: this.score,
            date: new Date().toISOString(),
            questions: this.questions.length
        });

        // Añadir puntos al total
        user.progress.totalPoints = (user.progress.totalPoints || 0) + this.score;

        // Guardar cambios
        const users = auth.getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('griego_users', JSON.stringify(users));
            localStorage.setItem('griego_current_user', JSON.stringify(user));
        }
    }
}

// Inicializar juego cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const gameType = urlParams.get('type') || 'matching';
    
    const game = new VocabularyGame(gameType);
});