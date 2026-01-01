// semana1.js - Manejo de la semana 1 del curso

class Semana1Manager {
    constructor() {
        this.currentUser = null;
        this.semanaData = null;
        this.leccionActual = null;
        this.progressManager = new ProgressManager();
        this.init();
    }

    async init() {
        // Verificar autenticación
        if (!auth.isAuthenticated()) {
            window.location.href = 'login.html';
            return;
        }

        this.currentUser = auth.currentUser;
        await this.loadSemanaData();
        this.setupEventListeners();
        this.updateUI();
        this.checkProgress();
    }

    async loadSemanaData() {
        // En producción, cargaría desde un archivo JSON
        // Por ahora usamos datos hardcodeados
        this.semanaData = {
            semana: 1,
            titulo: "Introducción al Griego Koiné",
            lecciones: [
                {
                    id: "w1l1",
                    numero: 1,
                    titulo: "El Alfabeto Griego",
                    completado: this.currentUser.progress.completedLessons?.some(l => l.id === "w1l1") || false
                },
                {
                    id: "w1l2",
                    numero: 2,
                    titulo: "Primeras Palabras en Griego",
                    completado: this.currentUser.progress.completedLessons?.some(l => l.id === "w1l2") || false
                },
                {
                    id: "w1l3",
                    numero: 3,
                    titulo: "Juan 1:1 en Griego Original",
                    completado: this.currentUser.progress.completedLessons?.some(l => l.id === "w1l3") || false
                }
            ],
            juego: {
                id: "w1g1",
                completado: this.currentUser.progress.completedGames?.includes("w1g1") || false
            }
        };
    }

    setupEventListeners() {
        // Botones de lecciones
        document.querySelectorAll('.btn-start-lesson').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lessonNum = parseInt(e.target.closest('button').dataset.lesson);
                const status = e.target.closest('button').dataset.status;
                
                if (status !== 'locked') {
                    this.openLesson(lessonNum);
                }
            });
        });

        // Botón de juego
        document.getElementById('play-game').addEventListener('click', () => {
            this.openGame();
        });

        // Botón de práctica de vocabulario
        document.getElementById('practice-vocab').addEventListener('click', () => {
            this.openVocabularyPractice();
        });

        // Cerrar modal
        document.querySelector('.close-modal')?.addEventListener('click', () => {
            this.closeModal();
        });

        // Cerrar modal al hacer clic fuera
        document.getElementById('lesson-modal')?.addEventListener('click', (e) => {
            if (e.target === document.getElementById('lesson-modal')) {
                this.closeModal();
            }
        });

        // Botón de logout
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            auth.logout();
        });
    }

    updateUI() {
        // Actualizar nombre de usuario
        document.getElementById('user-name').textContent = this.currentUser.name;
        
        // Actualizar puntos de la semana
        const weekPoints = this.calculateWeekPoints();
        document.getElementById('week-points').textContent = weekPoints;
        
        // Actualizar progreso
        const completedCount = this.getCompletedCount();
        document.getElementById('completed-count').textContent = completedCount;
        
        const progressPercentage = Math.round((completedCount / 4) * 100);
        document.getElementById('week-progress-fill').style.width = `${progressPercentage}%`;
        
        // Actualizar estado de lecciones
        this.updateLessonNodes();
        
        // Actualizar requisitos del examen
        this.updateExamRequirements();
    }

    calculateWeekPoints() {
        let points = 0;
        const lessons = this.currentUser.progress.completedLessons || [];
        
        lessons.forEach(lesson => {
            if (lesson.id.startsWith('w1')) {
                points += lesson.score || 0;
            }
        });
        
        // Añadir puntos del juego si está completado
        if (this.currentUser.progress.completedGames?.includes('w1g1')) {
            points += 150;
        }
        
        return points;
    }

    getCompletedCount() {
        let count = 0;
        const lessons = this.currentUser.progress.completedLessons || [];
        
        // Lecciones completadas
        count += lessons.filter(l => l.id.startsWith('w1')).length;
        
        // Juego completado
        if (this.currentUser.progress.completedGames?.includes('w1g1')) {
            count += 1;
        }
        
        return count;
    }

    updateLessonNodes() {
        const lessons = this.currentUser.progress.completedLessons || [];
        
        // Lección 1
        const lesson1Completed = lessons.some(l => l.id === 'w1l1');
        const lesson1Node = document.getElementById('lesson-1');
        
        if (lesson1Completed) {
            lesson1Node.className = 'lesson-node completed';
            const btn = lesson1Node.querySelector('.btn-start-lesson');
            btn.innerHTML = '<i class="fas fa-play-circle"></i> Repasar Lección';
            btn.dataset.status = 'completed';
            btn.disabled = false;
            
            const status = lesson1Node.querySelector('.node-status');
            status.innerHTML = '<i class="fas fa-check-circle"></i><span>Completada</span>';
        }
        
        // Lección 2
        const lesson2Completed = lessons.some(l => l.id === 'w1l2');
        const lesson2Node = document.getElementById('lesson-2');
        
        if (lesson2Completed) {
            lesson2Node.className = 'lesson-node completed';
            const btn = lesson2Node.querySelector('.btn-start-lesson');
            btn.innerHTML = '<i class="fas fa-play-circle"></i> Repasar Lección';
            btn.dataset.status = 'completed';
            btn.disabled = false;
            
            const status = lesson2Node.querySelector('.node-status');
            status.innerHTML = '<i class="fas fa-check-circle"></i><span>Completada</span>';
            
            // Desbloquear lección 3
            this.unlockLesson3();
        } else if (lesson1Completed) {
            // Lección 2 está disponible si la 1 está completada
            lesson2Node.className = 'lesson-node current';
        }
        
        // Lección 3
        const lesson3Completed = lessons.some(l => l.id === 'w1l3');
        const lesson3Node = document.getElementById('lesson-3');
        
        if (lesson3Completed) {
            lesson3Node.className = 'lesson-node completed';
            const btn = lesson3Node.querySelector('.btn-start-lesson');
            btn.innerHTML = '<i class="fas fa-play-circle"></i> Repasar Lección';
            btn.dataset.status = 'completed';
            btn.disabled = false;
            
            const status = lesson3Node.querySelector('.node-status');
            status.innerHTML = '<i class="fas fa-check-circle"></i><span>Completada</span>';
        }
    }

    unlockLesson3() {
        const lesson3Node = document.getElementById('lesson-3');
        const lessons = this.currentUser.progress.completedLessons || [];
        const lesson2Completed = lessons.some(l => l.id === 'w1l2');
        
        if (lesson2Completed && lesson3Node.classList.contains('locked')) {
            lesson3Node.className = 'lesson-node current';
            const btn = lesson3Node.querySelector('.btn-start-lesson');
            btn.innerHTML = '<i class="fas fa-play-circle"></i> Comenzar Lección';
            btn.dataset.status = 'current';
            btn.disabled = false;
            
            const status = lesson3Node.querySelector('.node-status');
            status.innerHTML = '<i class="fas fa-unlock"></i><span>Disponible</span>';
        }
    }

    updateExamRequirements() {
        const requirements = document.querySelectorAll('.exam-requirements li');
        const lessons = this.currentUser.progress.completedLessons || [];
        const gameCompleted = this.currentUser.progress.completedGames?.includes('w1g1') || false;
        
        // Lección 1
        requirements[0].querySelector('i').className = 
            lessons.some(l => l.id === 'w1l1') ? 'fas fa-check' : 'fas fa-times';
        
        // Lección 2
        requirements[1].querySelector('i').className = 
            lessons.some(l => l.id === 'w1l2') ? 'fas fa-check' : 'fas fa-times';
        
        // Lección 3
        requirements[2].querySelector('i').className = 
            lessons.some(l => l.id === 'w1l3') ? 'fas fa-check' : 'fas fa-times';
        
        // Juego
        requirements[3].querySelector('i').className = 
            gameCompleted ? 'fas fa-check' : 'fas fa-times';
        
        // Verificar si todo está completado
        const allCompleted = 
            lessons.some(l => l.id === 'w1l1') &&
            lessons.some(l => l.id === 'w1l2') &&
            lessons.some(l => l.id === 'w1l3') &&
            gameCompleted;
        
        if (allCompleted) {
            this.unlockExam();
        }
    }

    unlockExam() {
        const examSection = document.querySelector('.weekly-exam');
        examSection.classList.remove('locked');
        
        const examCard = examSection.querySelector('.exam-card');
        examCard.style.background = 'linear-gradient(135deg, #a1ffce 0%, #faffd1 100%)';
        
        const icon = examSection.querySelector('.exam-icon');
        icon.innerHTML = '<i class="fas fa-clipboard-check"></i>';
        icon.querySelector('i').style.color = '#2ecc71';
        
        const btn = examSection.querySelector('.btn-take-exam');
        btn.innerHTML = '<i class="fas fa-play"></i> Tomar Examen';
        btn.disabled = false;
        
        btn.addEventListener('click', () => {
            this.openExam();
        });
    }

    openLesson(lessonNumber) {
        this.leccionActual = lessonNumber;
        const modal = document.getElementById('lesson-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalContent = document.getElementById('modal-content');
        
        // Cargar contenido de la lección
        switch(lessonNumber) {
            case 1:
                modalTitle.textContent = 'Lección 1: El Alfabeto Griego';
                modalContent.innerHTML = this.getLesson1Content();
                break;
            case 2:
                modalTitle.textContent = 'Lección 2: Primeras Palabras en Griego';
                modalContent.innerHTML = this.getLesson2Content();
                break;
            case 3:
                modalTitle.textContent = 'Lección 3: Juan 1:1 en Griego Original';
                modalContent.innerHTML = this.getLesson3Content();
                break;
        }
        
        // Mostrar modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Configurar eventos de ejercicios
        this.setupLessonExercises();
    }

    getLesson1Content() {
        return `
            <div class="lesson-content">
                <div class="lesson-intro">
                    <p>El alfabeto griego es el sistema de escritura usado para el griego desde el siglo IX a.C. Es el primer alfabeto en tener símbolos distintos para vocales y consonantes, y es la base del alfabeto latino que usamos hoy.</p>
                </div>
                
                <div class="lesson-section">
                    <h3>Letras Mayúsculas</h3>
                    <p>El alfabeto griego tiene 24 letras. Aquí están las mayúsculas:</p>
                    
                    <table class="alphabet-table">
                        <thead>
                            <tr>
                                <th>Griego</th>
                                <th>Nombre</th>
                                <th>Transliteración</th>
                                <th>Pronunciación</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="greek-letter">Α</td>
                                <td>Alpha</td>
                                <td>A</td>
                                <td>a como en 'padre'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Β</td>
                                <td>Beta</td>
                                <td>B</td>
                                <td>b como en 'bebé'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Γ</td>
                                <td>Gamma</td>
                                <td>G</td>
                                <td>g suave como en 'ángel'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Δ</td>
                                <td>Delta</td>
                                <td>D</td>
                                <td>d como en 'dedo'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Ε</td>
                                <td>Épsilon</td>
                                <td>E</td>
                                <td>e corta como en 'elefante'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Ζ</td>
                                <td>Zeta</td>
                                <td>Z</td>
                                <td>z como en 'zapato'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Η</td>
                                <td>Eta</td>
                                <td>Ē</td>
                                <td>e larga como en 'rey'</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">Θ</td>
                                <td>Theta</td>
                                <td>Th</td>
                                <td>th como en 'teatro'</td>
                            </tr>
                        </tbody>
                    </table>
                    
                    <div class="exercise-container">
                        <div class="exercise-question">
                            ¿Cuántas letras tiene el alfabeto griego?
                        </div>
                        <div class="exercise-options">
                            <button class="option-btn" data-correct="false">22</button>
                            <button class="option-btn" data-correct="true">24</button>
                            <button class="option-btn" data-correct="false">26</button>
                            <button class="option-btn" data-correct="false">28</button>
                        </div>
                        <div class="exercise-feedback" id="feedback-1">
                            <p></p>
                        </div>
                    </div>
                </div>
                
                <div class="lesson-section">
                    <h3>Pronunciación del Koiné</h3>
                    <p>La pronunciación del griego koiné es diferente del griego moderno. Usamos la pronunciación erasmiana, que es la más común en estudios bíblicos.</p>
                    
                    <ul>
                        <li>Γ (gamma) antes de κ, γ, χ, ξ se pronuncia como 'n' (nasal)</li>
                        <li>Θ (theta) es una 't' aspirada, como 'th' en inglés 'think'</li>
                        <li>Φ (phi) es una 'p' aspirada, como 'ph' en inglés 'philosophy'</li>
                        <li>Las vocales pueden ser largas o cortas</li>
                    </ul>
                    
                    <div class="exercise-container">
                        <div class="exercise-question">
                            ¿Cómo se pronuncia la letra Θ (theta)?
                        </div>
                        <div class="exercise-options">
                            <button class="option-btn" data-correct="false">Como 't'</button>
                            <button class="option-btn" data-correct="true">Como 'th' en 'think'</button>
                            <button class="option-btn" data-correct="false">Como 'd'</button>
                            <button class="option-btn" data-correct="false">Como 's'</button>
                        </div>
                        <div class="exercise-feedback" id="feedback-2">
                            <p></p>
                        </div>
                    </div>
                </div>
                
                <div class="lesson-complete" id="lesson-complete" style="display: none;">
                    <i class="fas fa-trophy"></i>
                    <h3>¡Lección Completada!</h3>
                    <p>Has terminado la lección sobre el alfabeto griego. ¡Buen trabajo!</p>
                    <button class="btn-complete-lesson" id="complete-lesson">
                        <i class="fas fa-check-circle"></i> Completar Lección
                    </button>
                </div>
            </div>
        `;
    }

    getLesson2Content() {
        return `
            <div class="lesson-content">
                <div class="lesson-intro">
                    <p>Comencemos con algunas de las palabras más importantes del Nuevo Testamento. Estas palabras aparecen cientos de veces y son fundamentales para entender el texto bíblico.</p>
                </div>
                
                <div class="lesson-section">
                    <h3>Vocabulario Básico</h3>
                    <p>Aquí están las primeras 8 palabras que aprenderemos esta semana:</p>
                    
                    <div class="vocabulary-list">
                        <div class="vocab-item">
                            <div class="vocab-greek-large">θεός</div>
                            <div class="vocab-transliteration">theós</div>
                            <div class="vocab-pronunciation">ze-ÓS</div>
                            <div class="vocab-meaning">Dios</div>
                            <div class="vocab-references">Juan 1:1, Romanos 1:1</div>
                        </div>
                        
                        <div class="vocab-item">
                            <div class="vocab-greek-large">κύριος</div>
                            <div class="vocab-transliteration">kýrios</div>
                            <div class="vocab-pronunciation">KÍ-ri-os</div>
                            <div class="vocab-meaning">Señor, amo</div>
                            <div class="vocab-references">Mateo 7:21, Filipenses 2:11</div>
                        </div>
                        
                        <div class="vocab-item">
                            <div class="vocab-greek-large">λόγος</div>
                            <div class="vocab-transliteration">lógos</div>
                            <div class="vocab-pronunciation">LÓ-gos</div>
                            <div class="vocab-meaning">palabra, discurso, verbo</div>
                            <div class="vocab-references">Juan 1:1, Hebreos 4:12</div>
                        </div>
                        
                        <div class="vocab-item">
                            <div class="vocab-greek-large">πνεῦμα</div>
                            <div class="vocab-transliteration">pneûma</div>
                            <div class="vocab-pronunciation">PNÉU-ma</div>
                            <div class="vocab-meaning">espíritu, viento, aliento</div>
                            <div class="vocab-references">Juan 3:8, Hechos 2:4</div>
                        </div>
                    </div>
                    
                    <div class="exercise-container">
                        <div class="exercise-question">
                            ¿Qué palabra griega significa 'Dios'?
                        </div>
                        <div class="exercise-options">
                            <button class="option-btn" data-correct="false">κύριος</button>
                            <button class="option-btn" data-correct="true">θεός</button>
                            <button class="option-btn" data-correct="false">Ἰησοῦς</button>
                            <button class="option-btn" data-correct="false">πνεῦμα</button>
                        </div>
                        <div class="exercise-feedback" id="feedback-1">
                            <p></p>
                        </div>
                    </div>
                    
                    <div class="exercise-container">
                        <div class="exercise-question">
                            Empareja cada palabra griega con su significado:
                        </div>
                        <div class="matching-exercise">
                            <div class="matching-pair">
                                <span class="greek-word">κύριος</span>
                                <select class="matching-select">
                                    <option value="">Selecciona...</option>
                                    <option value="señor">Señor</option>
                                    <option value="espiritu">espíritu</option>
                                    <option value="fe">fe</option>
                                    <option value="palabra">palabra</option>
                                </select>
                            </div>
                            <div class="matching-pair">
                                <span class="greek-word">πνεῦμα</span>
                                <select class="matching-select">
                                    <option value="">Selecciona...</option>
                                    <option value="señor">Señor</option>
                                    <option value="espiritu">espíritu</option>
                                    <option value="fe">fe</option>
                                    <option value="palabra">palabra</option>
                                </select>
                            </div>
                            <div class="matching-pair">
                                <span class="greek-word">πίστις</span>
                                <select class="matching-select">
                                    <option value="">Selecciona...</option>
                                    <option value="señor">Señor</option>
                                    <option value="espiritu">espíritu</option>
                                    <option value="fe">fe</option>
                                    <option value="palabra">palabra</option>
                                </select>
                            </div>
                            <div class="matching-pair">
                                <span class="greek-word">λόγος</span>
                                <select class="matching-select">
                                    <option value="">Selecciona...</option>
                                    <option value="señor">Señor</option>
                                    <option value="espiritu">espíritu</option>
                                    <option value="fe">fe</option>
                                    <option value="palabra">palabra</option>
                                </select>
                            </div>
                        </div>
                        <button class="btn-check-matching" id="check-matching">
                            Verificar Respuestas
                        </button>
                        <div class="exercise-feedback" id="feedback-2">
                            <p></p>
                        </div>
                    </div>
                </div>
                
                <div class="lesson-complete" id="lesson-complete" style="display: none;">
                    <i class="fas fa-trophy"></i>
                    <h3>¡Lección Completada!</h3>
                    <p>Has aprendido las primeras palabras en griego koiné. ¡Excelente progreso!</p>
                    <button class="btn-complete-lesson" id="complete-lesson">
                        <i class="fas fa-check-circle"></i> Completar Lección
                    </button>
                </div>
            </div>
        `;
    }

    getLesson3Content() {
        return `
            <div class="lesson-content">
                <div class="lesson-intro">
                    <p>Ahora leeremos uno de los versículos más importantes del Nuevo Testamento en su idioma original. Juan 1:1 es fundamental para la cristología y contiene varias palabras clave que ya hemos aprendido.</p>
                </div>
                
                <div class="lesson-section">
                    <h3>Juan 1:1 en Griego</h3>
                    
                    <div class="bible-verse">
                        <div class="verse-greek">Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.</div>
                        <div class="verse-transliteration">En archḕ ēn ho lógos, kaì ho lógos ēn pròs tòn theón, kaì theòs ēn ho lógos.</div>
                        <div class="verse-translation">En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.</div>
                    </div>
                    
                    <h4>Análisis del Versículo:</h4>
                    <table class="alphabet-table">
                        <thead>
                            <tr>
                                <th>Palabra</th>
                                <th>Significado</th>
                                <th>Función</th>
                                <th>Notas</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="greek-letter">Ἐν</td>
                                <td>en</td>
                                <td>preposición</td>
                                <td>Indica ubicación o tiempo</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">ἀρχῇ</td>
                                <td>principio</td>
                                <td>sustantivo</td>
                                <td>De archḗ - comienzo, origen</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">ἦν</td>
                                <td>era</td>
                                <td>verbo</td>
                                <td>De eimí - ser, existir</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">ὁ</td>
                                <td>el</td>
                                <td>artículo</td>
                                <td>Indica sustantivo definido</td>
                            </tr>
                            <tr>
                                <td class="greek-letter">λόγος</td>
                                <td>palabra, verbo</td>
                                <td>sustantivo</td>
                                <td>Concepto filosófico importante</td>
                            </tr>
                        </tbody>
                    </table>
                    
                    <div class="exercise-container">
                        <div class="exercise-question">
                            ¿Qué palabra griega se traduce como 'Verbo' en Juan 1:1?
                        </div>
                        <div class="exercise-options">
                            <button class="option-btn" data-correct="false">θεός</button>
                            <button class="option-btn" data-correct="false">ἀρχῇ</button>
                            <button class="option-btn" data-correct="true">λόγος</button>
                            <button class="option-btn" data-correct="false">ἦν</button>
                        </div>
                        <div class="exercise-feedback" id="feedback-1">
                            <p></p>
                        </div>
                    </div>
                    
                    <div class="exercise-container">
                        <div class="exercise-question">
                            Traduce al español: "καὶ ὁ λόγος ἦν πρὸς τὸν θεόν"
                        </div>
                        <div class="exercise-options">
                            <button class="option-btn" data-correct="true">y el Verbo era con Dios</button>
                            <button class="option-btn" data-correct="false">y Dios era el Verbo</button>
                            <button class="option-btn" data-correct="false">en el principio era el Verbo</button>
                            <button class="option-btn" data-correct="false">el Verbo era Dios</button>
                        </div>
                        <div class="exercise-feedback" id="feedback-2">
                            <p></p>
                        </div>
                    </div>
                </div>
                
                <div class="lesson-complete" id="lesson-complete" style="display: none;">
                    <i class="fas fa-trophy"></i>
                    <h3>¡Lección Completada!</h3>
                    <p>Has leído tu primer versículo bíblico en griego original. ¡Un gran logro!</p>
                    <button class="btn-complete-lesson" id="complete-lesson">
                        <i class="fas fa-check-circle"></i> Completar Lección
                    </button>
                </div>
            </div>
        `;
    }

    setupLessonExercises() {
        // Configurar eventos para botones de opciones
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const isCorrect = e.target.dataset.correct === 'true';
                const feedbackId = e.target.closest('.exercise-container').querySelector('.exercise-feedback').id;
                const feedback = document.getElementById(feedbackId);
                
                // Deshabilitar todos los botones en este ejercicio
                e.target.closest('.exercise-container').querySelectorAll('.option-btn').forEach(b => {
                    b.disabled = true;
                    if (b.dataset.correct === 'true') {
                        b.classList.add('correct');
                    }
                    if (b === e.target && !isCorrect) {
                        b.classList.add('wrong');
                    }
                });
                
                // Mostrar feedback
                feedback.style.display = 'block';
                feedback.className = `exercise-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
                
                if (isCorrect) {
                    feedback.innerHTML = '<i class="fas fa-check-circle"></i> ¡Correcto!';
                } else {
                    feedback.innerHTML = '<i class="fas fa-times-circle"></i> Incorrecto. Intenta de nuevo.';
                }
                
                // Verificar si todos los ejercicios están completados
                this.checkAllExercisesCompleted();
            });
        });
        
        // Configurar emparejamiento (lección 2)
        const checkMatchingBtn = document.getElementById('check-matching');
        if (checkMatchingBtn) {
            checkMatchingBtn.addEventListener('click', () => {
                this.checkMatchingExercise();
            });
        }
        
        // Configurar botón de completar lección
        const completeBtn = document.getElementById('complete-lesson');
        if (completeBtn) {
            completeBtn.addEventListener('click', () => {
                this.completeCurrentLesson();
            });
        }
    }

    checkMatchingExercise() {
        const correctPairs = {
            'κύριος': 'señor',
            'πνεῦμα': 'espiritu',
            'πίστις': 'fe',
            'λόγος': 'palabra'
        };
        
        let allCorrect = true;
        const selects = document.querySelectorAll('.matching-select');
        
        selects.forEach(select => {
            const greekWord = select.closest('.matching-pair').querySelector('.greek-word').textContent;
            const correctValue = correctPairs[greekWord];
            
            if (select.value === correctValue) {
                select.style.borderColor = 'var(--success-color)';
                select.style.backgroundColor = '#d4edda';
            } else {
                select.style.borderColor = '#e74c3c';
                select.style.backgroundColor = '#f8d7da';
                allCorrect = false;
            }
        });
        
        const feedback = document.getElementById('feedback-2');
        feedback.style.display = 'block';
        
        if (allCorrect) {
            feedback.className = 'exercise-feedback correct';
            feedback.innerHTML = '<i class="fas fa-check-circle"></i> ¡Perfecto! Todas las parejas son correctas.';
        } else {
            feedback.className = 'exercise-feedback incorrect';
            feedback.innerHTML = '<i class="fas fa-times-circle"></i> Algunas parejas son incorrectas. Revisa tus respuestas.';
        }
        
        // Verificar si todos los ejercicios están completados
        this.checkAllExercisesCompleted();
    }

    checkAllExercisesCompleted() {
        // Verificar si todos los ejercicios están respondidos
        const exerciseContainers = document.querySelectorAll('.exercise-container');
        let allCompleted = true;
        
        exerciseContainers.forEach(container => {
            const options = container.querySelectorAll('.option-btn');
            const selects = container.querySelectorAll('.matching-select');
            
            if (options.length > 0) {
                const answered = Array.from(options).some(btn => btn.disabled);
                if (!answered) allCompleted = false;
            }
            
            if (selects.length > 0) {
                const allSelected = Array.from(selects).every(select => select.value !== '');
                if (!allSelected) allCompleted = false;
            }
        });
        
        // Mostrar botón de completar lección si todos los ejercicios están completados
        if (allCompleted) {
            document.getElementById('lesson-complete').style.display = 'block';
        }
    }

    completeCurrentLesson() {
        const lessonId = `w1l${this.leccionActual}`;
        const score = 100; // Puntuación base
        
        // Completar lección en el progreso
        this.progressManager.completeLesson(this.currentUser, lessonId, score);
        
        // Mostrar mensaje de éxito
        const modalContent = document.getElementById('modal-content');
        modalContent.innerHTML = `
            <div class="lesson-complete">
                <i class="fas fa-trophy" style="color: #f39c12;"></i>
                <h3 style="color: #f39c12;">¡Lección Completada con Éxito!</h3>
                <p>Has ganado <strong>${score} puntos</strong> por completar esta lección.</p>
                <p>¡Buen trabajo! Sigue así.</p>
                <button class="btn-complete-lesson" id="close-and-update">
                    <i class="fas fa-check"></i> Continuar
                </button>
            </div>
        `;
        
        document.getElementById('close-and-update').addEventListener('click', () => {
            this.closeModal();
            this.updateUI();
            this.checkProgress();
            
            // Si es lección 2, desbloquear lección 3
            if (this.leccionActual === 2) {
                this.unlockLesson3();
            }
        });
    }

    openGame() {
        // Guardar juego actual
        sessionStorage.setItem('currentGame', 'memory');
        sessionStorage.setItem('gameWeek', '1');
        
        // Redirigir a la página del juego
        window.location.href = 'game.html?type=memory&week=1';
    }

    openVocabularyPractice() {
        // Redirigir a práctica de vocabulario
        window.location.href = 'game.html?type=vocabulary&week=1';
    }

    openExam() {
        // Redirigir a examen de la semana
        window.location.href = 'examen.html?week=1';
    }

    closeModal() {
        const modal = document.getElementById('lesson-modal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    checkProgress() {
        // Verificar si todas las lecciones y juego están completados
        const lessons = this.currentUser.progress.completedLessons || [];
        const gameCompleted = this.currentUser.progress.completedGames?.includes('w1g1') || false;
        
        const allLessonsCompleted = 
            lessons.some(l => l.id === 'w1l1') &&
            lessons.some(l => l.id === 'w1l2') &&
            lessons.some(l => l.id === 'w1l3');
        
        if (allLessonsCompleted && gameCompleted) {
            // Desbloquear examen si no está ya desbloqueado
            const examSection = document.querySelector('.weekly-exam');
            if (examSection.classList.contains('locked')) {
                this.unlockExam();
            }
        }
    }
}

// Inicializar semana 1
document.addEventListener('DOMContentLoaded', () => {
    const semana1 = new Semana1Manager();
});