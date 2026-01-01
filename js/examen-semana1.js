// examen-semana1.js - Examen completo para la semana 1



class ExamenSemana1 {
    constructor() {
        this.currentUser = null;
        this.examenData = null;
        this.currentQuestion = 0;
        this.respuestas = {};
        this.marcadas = new Set();
        this.tiempoInicio = null;
        this.tiempoRestante = 20 * 60; // 20 minutos en segundos
        this.timerInterval = null;
        this.examenEnviado = false;
        this.init();
    }

    async init() {
        // Verificar autenticación
        if (!auth.isAuthenticated()) {
            window.location.href = 'login.html';
            return;
            
        }

        
        

        this.currentUser = auth.currentUser;
        await this.loadExamenData();
        this.setupEventListeners();
        this.updateUI();
        this.startTimer();
        this.showQuestion(0);
    }

    async loadExamenData() {
        // Datos del examen para la semana 1
        this.examenData = {
            id: "examen_semana_1",
            titulo: "Examen Final - Introducción al Griego Koiné",
            duracion: 20, // minutos
            puntosMaximos: 200,
            porcentajeAprobacion: 70,
            preguntas: [
                {
                    id: 1,
                    tipo: "seleccion",
                    texto: "¿Cuántas letras tiene el alfabeto griego?",
                    puntos: 20,
                    opciones: [
                        { id: "a", texto: "22 letras" },
                        { id: "b", texto: "24 letras", correcta: true },
                        { id: "c", texto: "26 letras" },
                        { id: "d", texto: "28 letras" }
                    ],
                    explicacion: "El alfabeto griego tiene exactamente 24 letras, desde Alpha (Α) hasta Omega (Ω)."
                },
                {
                    id: 2,
                    tipo: "seleccion",
                    texto: "¿Qué letra griega es la última del alfabeto?",
                    puntos: 20,
                    opciones: [
                        { id: "a", texto: "Alpha" },
                        { id: "b", texto: "Omega", correcta: true },
                        { id: "c", texto: "Sigma" },
                        { id: "d", texto: "Chi" }
                    ],
                    explicacion: "Omega (Ω) es la última letra del alfabeto griego, como lo indica su nombre que significa 'gran O'."
                },
                {
                    id: 3,
                    tipo: "seleccion",
                    texto: "¿Cómo se pronuncia la letra Θ (theta)?",
                    puntos: 20,
                    opciones: [
                        { id: "a", texto: "Como 't' (ejemplo: taza)" },
                        { id: "b", texto: "Como 'th' en inglés 'think'", correcta: true },
                        { id: "c", texto: "Como 'd' (ejemplo: dedo)" },
                        { id: "d", texto: "Como 's' (ejemplo: sol)" }
                    ],
                    explicacion: "Theta se pronuncia como 'th' sorda, similar al inglés 'think' o español 'teatro'."
                },
                {
                    id: 4,
                    tipo: "seleccion",
                    texto: "¿Qué palabra griega significa 'Dios'?",
                    puntos: 20,
                    opciones: [
                        { id: "a", texto: "κύριος (kýrios)" },
                        { id: "b", texto: "θεός (theós)", correcta: true },
                        { id: "c", texto: "Ἰησοῦς (Iēsoûs)" },
                        { id: "d", texto: "πνεῦμα (pneûma)" }
                    ],
                    explicacion: "θεός (theós) significa 'Dios'. Aparece más de 1,300 veces en el Nuevo Testamento."
                },
                {
                    id: 5,
                    tipo: "seleccion",
                    texto: "¿Qué significa la palabra 'λόγος' (lógos)?",
                    puntos: 20,
                    opciones: [
                        { id: "a", texto: "Espíritu o viento" },
                        { id: "b", texto: "Amor divino" },
                        { id: "c", texto: "Fe o confianza" },
                        { id: "d", texto: "Palabra, discurso o verbo", correcta: true }
                    ],
                    explicacion: "λόγος (lógos) significa 'palabra', 'discurso' o 'verbo'. En Juan 1:1 se traduce como 'el Verbo'."
                },
                {
                    id: 6,
                    tipo: "multiple",
                    texto: "Selecciona las palabras que son sustantivos en griego koiné:",
                    puntos: 30,
                    opciones: [
                        { id: "a", texto: "θεός (Dios)", correcta: true },
                        { id: "b", texto: "καὶ (y)" },
                        { id: "c", texto: "λόγος (palabra)", correcta: true },
                        { id: "d", texto: "ἐν (en)" },
                        { id: "e", texto: "πνεῦμα (espíritu)", correcta: true }
                    ],
                    explicacion: "θεός, λόγος y πνεῦμα son sustantivos. καὶ y ἐν son conjunción y preposición respectivamente."
                },
                {
                    id: 7,
                    tipo: "emparejamiento",
                    texto: "Empareja cada palabra griega con su significado:",
                    puntos: 30,
                    parejas: [
                        { griego: "κύριος", significado: "Señor", opciones: ["Señor", "Dios", "Amor", "Espíritu"] },
                        { griego: "πνεῦμα", significado: "espíritu", opciones: ["palabra", "espíritu", "fe", "gracia"] },
                        { griego: "πίστις", significado: "fe", opciones: ["amor", "esperanza", "fe", "verdad"] },
                        { griego: "χάρις", significado: "gracia", opciones: ["paz", "gracia", "gozo", "misericordia"] }
                    ],
                    explicacion: "κύριος = Señor, πνεῦμα = espíritu, πίστις = fe, χάρις = gracia."
                },
                {
                    id: 8,
                    tipo: "completar",
                    texto: "Completa el versículo de Juan 1:1: 'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν ___, καὶ ___ ἦν ὁ λόγος.'",
                    puntos: 20,
                    espacios: [
                        { respuesta: "θεόν", pista: "Dios (acusativo)" },
                        { respuesta: "θεός", pista: "Dios (nominativo)" }
                    ],
                    explicacion: "El versículo completo es: 'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.' (En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios)."
                },
                {
                    id: 9,
                    tipo: "verdadero_falso",
                    texto: "El griego koiné es el idioma original del Nuevo Testamento.",
                    puntos: 10,
                    respuesta: true,
                    explicacion: "Verdadero. El griego koiné (κοινή = común) fue la lingua franca del mundo mediterráneo en el siglo I y es el idioma en el que fue escrito el Nuevo Testamento."
                },
                {
                    id: 10,
                    tipo: "seleccion",
                    texto: "¿Cuál de estas palabras aparece más veces en el Nuevo Testamento?",
                    puntos: 10,
                    opciones: [
                        { id: "a", texto: "θεός (Dios)", correcta: true },
                        { id: "b", texto: "κύριος (Señor)" },
                        { id: "c", texto: "Ἰησοῦς (Jesús)" },
                        { id: "d", texto: "Χριστός (Cristo)" }
                    ],
                    explicacion: "θεός aparece 1,317 veces, κύριος 717 veces, Ἰησοῦς 917 veces, Χριστός 529 veces en el Nuevo Testamento."
                }
            ]
        };
    }

    setupEventListeners() {
        // Navegación entre preguntas
        document.getElementById('prev-question').addEventListener('click', () => {
            this.prevQuestion();
        });

        document.getElementById('next-question').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Navegación por puntos
        document.querySelectorAll('.dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                const questionNum = parseInt(e.target.dataset.question) - 1;
                this.showQuestion(questionNum);
            });
        });

        // Marcar para revisar
        document.getElementById('mark-review').addEventListener('click', () => {
            this.toggleMarkReview();
        });

        // Limpiar respuesta
        document.getElementById('clear-answer').addEventListener('click', () => {
            this.clearAnswer();
        });

        // Enviar examen
        document.getElementById('submit-exam').addEventListener('click', () => {
            this.showSubmitModal();
        });

        document.getElementById('confirm-submit').addEventListener('click', () => {
            this.submitExam();
        });

        // Cerrar modal
        document.querySelector('.close-modal').addEventListener('click', () => {
            this.closeModal();
        });

        // Actualizar nombre de usuario
        document.getElementById('user-name').textContent = this.currentUser.name;
    }

    updateUI() {
        // Actualizar temporizador inicial
        this.updateTimerDisplay();
        
        // Actualizar botones de navegación
        this.updateNavigationButtons();
    }

    startTimer() {
        this.tiempoInicio = Date.now();
        this.timerInterval = setInterval(() => {
            this.tiempoRestante--;
            this.updateTimerDisplay();
            
            // Cambiar color según tiempo restante
            const minutes = Math.floor(this.tiempoRestante / 60);
            if (minutes < 5) {
                document.getElementById('timer-progress').style.stroke = '#e74c3c';
                document.getElementById('minutes').style.color = '#e74c3c';
                
                // Parpadeo en último minuto
                if (minutes < 1) {
                    document.querySelector('.timer-text').classList.toggle('warning');
                }
            }
            
            // Tiempo agotado
            if (this.tiempoRestante <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.tiempoRestante / 60);
        const seconds = this.tiempoRestante % 60;
        
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        // Actualizar círculo de progreso
        const totalSeconds = 20 * 60;
        const circumference = 2 * Math.PI * 54;
        const offset = circumference - (this.tiempoRestante / totalSeconds) * circumference;
        document.getElementById('timer-progress').style.strokeDashoffset = offset;
    }

    timeUp() {
        clearInterval(this.timerInterval);
        
        // Mostrar mensaje de tiempo agotado
        const container = document.getElementById('questions-container');
        container.innerHTML = `
            <div class="time-up-container">
                <i class="fas fa-hourglass-end"></i>
                <h2>¡Tiempo Agotado!</h2>
                <p>Se ha terminado el tiempo para completar el examen.</p>
                <p>Tus respuestas se enviarán automáticamente.</p>
                <button class="btn-primary" id="auto-submit">
                    Ver Resultados
                </button>
            </div>
        `;
        
        document.getElementById('auto-submit').addEventListener('click', () => {
            this.submitExam();
        });
        
        // Ocultar controles
        document.querySelector('.exam-controls').style.display = 'none';
        document.querySelector('.floating-submit').style.display = 'none';
        
        // Enviar automáticamente después de 5 segundos
        setTimeout(() => {
            if (!this.examenEnviado) {
                this.submitExam();
            }
        }, 5000);
    }

    showQuestion(index) {
        // Validar índice
        if (index < 0 || index >= this.examenData.preguntas.length) {
            return;
        }
        
        // Guardar estado actual
        this.currentQuestion = index;
        
        // Actualizar UI
        this.updateQuestionDisplay();
        this.updateProgressBar();
        this.updateDots();
        this.updateNavigationButtons();
    }

    updateQuestionDisplay() {
        const pregunta = this.examenData.preguntas[this.currentQuestion];
        const container = document.getElementById('questions-container');
        
        // Generar HTML según tipo de pregunta
        let questionHTML = '';
        
        switch(pregunta.tipo) {
            case 'seleccion':
                questionHTML = this.getSeleccionHTML(pregunta);
                break;
            case 'multiple':
                questionHTML = this.getMultipleHTML(pregunta);
                break;
            case 'emparejamiento':
                questionHTML = this.getEmparejamientoHTML(pregunta);
                break;
            case 'completar':
                questionHTML = this.getCompletarHTML(pregunta);
                break;
            case 'verdadero_falso':
                questionHTML = this.getVerdaderoFalsoHTML(pregunta);
                break;
        }
        
        container.innerHTML = `
            <div class="question-card active">
                <div class="question-header">
                    <div class="question-number">Pregunta ${this.currentQuestion + 1}</div>
                    <div class="question-text">${pregunta.texto}</div>
                    <div class="question-type">${this.getTipoNombre(pregunta.tipo)} • ${pregunta.puntos} pts</div>
                </div>
                <div class="question-content">
                    ${questionHTML}
                </div>
            </div>
        `;
        
        // Cargar respuesta previa si existe
        this.loadPreviousAnswer();
        
        // Configurar eventos para la pregunta actual
        this.setupQuestionEvents();
    }

    getSeleccionHTML(pregunta) {
        let optionsHTML = '';
        const respuestaAnterior = this.respuestas[pregunta.id];
        
        pregunta.opciones.forEach((opcion, index) => {
            const letra = String.fromCharCode(97 + index); // a, b, c, d
            const checked = respuestaAnterior === opcion.id ? 'checked' : '';
            
            optionsHTML += `
                <div class="option ${checked ? 'selected' : ''}">
                    <input type="radio" name="pregunta_${pregunta.id}" id="opcion_${pregunta.id}_${opcion.id}" 
                           value="${opcion.id}" ${checked}>
                    <div class="option-letter">${letra.toUpperCase()}</div>
                    <label for="opcion_${pregunta.id}_${opcion.id}" class="option-label">
                        <div class="option-text">${opcion.texto}</div>
                    </label>
                </div>
            `;
        });
        
        return `
            <div class="options-container">
                ${optionsHTML}
            </div>
        `;
    }

    getMultipleHTML(pregunta) {
        let optionsHTML = '';
        const respuestaAnterior = this.respuestas[pregunta.id] || [];
        
        pregunta.opciones.forEach((opcion, index) => {
            const letra = String.fromCharCode(97 + index);
            const checked = respuestaAnterior.includes(opcion.id) ? 'checked' : '';
            
            optionsHTML += `
                <div class="option ${checked ? 'selected' : ''}">
                    <input type="checkbox" name="pregunta_${pregunta.id}" id="opcion_${pregunta.id}_${opcion.id}" 
                           value="${opcion.id}" ${checked}>
                    <div class="option-letter">${letra.toUpperCase()}</div>
                    <label for="opcion_${pregunta.id}_${opcion.id}" class="option-label">
                        <div class="option-text">${opcion.texto}</div>
                    </label>
                </div>
            `;
        });
        
        return `
            <div class="options-container">
                ${optionsHTML}
                <p style="color: #666; font-size: 0.9rem; margin-top: 10px;">
                    <i class="fas fa-info-circle"></i> Selecciona todas las opciones correctas.
                </p>
            </div>
        `;
    }

    getEmparejamientoHTML(pregunta) {
        let pairsHTML = '';
        const respuestaAnterior = this.respuestas[pregunta.id] || {};
        
        pregunta.parejas.forEach((pareja, index) => {
            const selectedValue = respuestaAnterior[pareja.griego] || '';
            
            let optionsHTML = '<option value="">Selecciona...</option>';
            pareja.opciones.forEach(opcion => {
                const selected = selectedValue === opcion ? 'selected' : '';
                optionsHTML += `<option value="${opcion}" ${selected}>${opcion}</option>`;
            });
            
            pairsHTML += `
                <div class="matching-pair">
                    <div class="greek-term">${pareja.griego}</div>
                    <div style="flex: 1;">
                        <select class="matching-select" data-greek="${pareja.griego}">
                            ${optionsHTML}
                        </select>
                    </div>
                </div>
            `;
        });
        
        return `
            <div class="matching-container">
                ${pairsHTML}
            </div>
        `;
    }

    getCompletarHTML(pregunta) {
        const respuestaAnterior = this.respuestas[pregunta.id] || [];
        
        // Dividir el texto en partes
        const partes = pregunta.texto.split('___');
        let textoConInputs = '';
        
        partes.forEach((parte, index) => {
            textoConInputs += parte;
            if (index < partes.length - 1) {
                const valorAnterior = respuestaAnterior[index] || '';
                textoConInputs += `
                    <input type="text" class="blank-input" data-index="${index}" 
                           value="${valorAnterior}" placeholder="${pregunta.espacios[index].pista}">
                `;
            }
        });
        
        return `
            <div class="fill-blank-container">
                <div class="blank-text">
                    ${textoConInputs}
                </div>
                <p style="color: #666; font-size: 0.9rem; margin-top: 15px;">
                    <i class="fas fa-lightbulb"></i> Escribe la palabra griega que falta. Usa acentos si es necesario.
                </p>
            </div>
        `;
    }

    getVerdaderoFalsoHTML(pregunta) {
        const respuestaAnterior = this.respuestas[pregunta.id];
        
        return `
            <div class="options-container">
                <div class="option ${respuestaAnterior === 'true' ? 'selected' : ''}">
                    <input type="radio" name="pregunta_${pregunta.id}" id="vf_${pregunta.id}_true" 
                           value="true" ${respuestaAnterior === 'true' ? 'checked' : ''}>
                    <div class="option-letter">V</div>
                    <label for="vf_${pregunta.id}_true" class="option-label">
                        <div class="option-text">Verdadero</div>
                    </label>
                </div>
                <div class="option ${respuestaAnterior === 'false' ? 'selected' : ''}">
                    <input type="radio" name="pregunta_${pregunta.id}" id="vf_${pregunta.id}_false" 
                           value="false" ${respuestaAnterior === 'false' ? 'checked' : ''}>
                    <div class="option-letter">F</div>
                    <label for="vf_${pregunta.id}_false" class="option-label">
                        <div class="option-text">Falso</div>
                    </label>
                </div>
            </div>
        `;
    }

    getTipoNombre(tipo) {
        const tipos = {
            'seleccion': 'Selección única',
            'multiple': 'Selección múltiple',
            'emparejamiento': 'Emparejamiento',
            'completar': 'Completar espacios',
            'verdadero_falso': 'Verdadero/Falso'
        };
        return tipos[tipo] || tipo;
    }

    setupQuestionEvents() {
        const pregunta = this.examenData.preguntas[this.currentQuestion];
        
        // Eventos según tipo de pregunta
        switch(pregunta.tipo) {
            case 'seleccion':
            case 'verdadero_falso':
                document.querySelectorAll(`input[name="pregunta_${pregunta.id}"]`).forEach(input => {
                    input.addEventListener('change', (e) => {
                        this.saveAnswer(pregunta.id, e.target.value);
                        this.updateDots();
                        this.updateSubmitModal();
                    });
                });
                break;
                
            case 'multiple':
                document.querySelectorAll(`input[name="pregunta_${pregunta.id}"]`).forEach(input => {
                    input.addEventListener('change', (e) => {
                        this.saveMultipleAnswer(pregunta.id, e.target.value, e.target.checked);
                        this.updateDots();
                        this.updateSubmitModal();
                    });
                });
                break;
                
            case 'emparejamiento':
                document.querySelectorAll('.matching-select').forEach(select => {
                    select.addEventListener('change', (e) => {
                        this.saveMatchingAnswer(pregunta.id, e.target);
                        this.updateDots();
                        this.updateSubmitModal();
                    });
                });
                break;
                
            case 'completar':
                document.querySelectorAll('.blank-input').forEach(input => {
                    input.addEventListener('input', (e) => {
                        this.saveBlankAnswer(pregunta.id, e.target);
                        this.updateDots();
                        this.updateSubmitModal();
                    });
                });
                break;
        }
        
        // Eventos para selección visual
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', (e) => {
                // Evitar que se active dos veces
                if (e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL') {
                    return;
                }
                
                const input = option.querySelector('input');
                if (input) {
                    if (input.type === 'checkbox') {
                        input.checked = !input.checked;
                        input.dispatchEvent(new Event('change'));
                    } else {
                        input.checked = true;
                        input.dispatchEvent(new Event('change'));
                    }
                }
            });
        });
    }

    saveAnswer(preguntaId, respuesta) {
        this.respuestas[preguntaId] = respuesta;
        
        // Actualizar visualmente
        const options = document.querySelectorAll(`input[name="pregunta_${preguntaId}"]`);
        options.forEach(opt => {
            const optionDiv = opt.closest('.option');
            if (optionDiv) {
                optionDiv.classList.toggle('selected', opt.checked);
            }
        });
    }

    saveMultipleAnswer(preguntaId, opcionId, checked) {
        if (!this.respuestas[preguntaId]) {
            this.respuestas[preguntaId] = [];
        }
        
        if (checked) {
            if (!this.respuestas[preguntaId].includes(opcionId)) {
                this.respuestas[preguntaId].push(opcionId);
            }
        } else {
            this.respuestas[preguntaId] = this.respuestas[preguntaId].filter(id => id !== opcionId);
        }
        
        // Actualizar visualmente
        const optionDiv = document.querySelector(`#opcion_${preguntaId}_${opcionId}`).closest('.option');
        if (optionDiv) {
            optionDiv.classList.toggle('selected', checked);
        }
    }

    saveMatchingAnswer(preguntaId, selectElement) {
        const griego = selectElement.dataset.greek;
        const valor = selectElement.value;
        
        if (!this.respuestas[preguntaId]) {
            this.respuestas[preguntaId] = {};
        }
        
        this.respuestas[preguntaId][griego] = valor;
    }

    saveBlankAnswer(preguntaId, inputElement) {
        const index = parseInt(inputElement.dataset.index);
        
        if (!this.respuestas[preguntaId]) {
            this.respuestas[preguntaId] = [];
        }
        
        this.respuestas[preguntaId][index] = inputElement.value.trim();
    }

    loadPreviousAnswer() {
        const pregunta = this.examenData.preguntas[this.currentQuestion];
        const respuesta = this.respuestas[pregunta.id];
        
        if (!respuesta) return;
        
        // Cargar según tipo
        switch(pregunta.tipo) {
            case 'seleccion':
            case 'verdadero_falso':
                const radio = document.querySelector(`#opcion_${pregunta.id}_${respuesta}`);
                if (radio) {
                    radio.checked = true;
                    radio.closest('.option').classList.add('selected');
                }
                break;
                
            case 'multiple':
                respuesta.forEach(opcionId => {
                    const checkbox = document.querySelector(`#opcion_${pregunta.id}_${opcionId}`);
                    if (checkbox) {
                        checkbox.checked = true;
                        checkbox.closest('.option').classList.add('selected');
                    }
                });
                break;
                
            case 'emparejamiento':
                Object.entries(respuesta).forEach(([griego, significado]) => {
                    const select = document.querySelector(`.matching-select[data-greek="${griego}"]`);
                    if (select) {
                        select.value = significado;
                    }
                });
                break;
                
            case 'completar':
                respuesta.forEach((valor, index) => {
                    const input = document.querySelector(`.blank-input[data-index="${index}"]`);
                    if (input) {
                        input.value = valor;
                    }
                });
                break;
        }
    }

    updateProgressBar() {
        const porcentaje = ((this.currentQuestion + 1) / this.examenData.preguntas.length) * 100;
        document.getElementById('exam-progress-fill').style.width = `${porcentaje}%`;
        document.getElementById('current-question').textContent = this.currentQuestion + 1;
    }

    updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.remove('active', 'answered', 'marked');
            
            if (index === this.currentQuestion) {
                dot.classList.add('active');
            }
            
            const preguntaId = this.examenData.preguntas[index].id;
            if (this.respuestas[preguntaId]) {
                dot.classList.add('answered');
            }
            
            if (this.marcadas.has(preguntaId)) {
                dot.classList.add('marked');
            }
        });
    }

    updateNavigationButtons() {
        document.getElementById('prev-question').disabled = this.currentQuestion === 0;
        document.getElementById('next-question').textContent = 
            this.currentQuestion === this.examenData.preguntas.length - 1 ? 
            'Finalizar' : 'Siguiente';
            
        // Actualizar botón de marcar
        const preguntaId = this.examenData.preguntas[this.currentQuestion].id;
        const markBtn = document.getElementById('mark-review');
        if (this.marcadas.has(preguntaId)) {
            markBtn.innerHTML = '<i class="fas fa-flag"></i> Quitar marca';
            markBtn.classList.add('marked');
        } else {
            markBtn.innerHTML = '<i class="far fa-flag"></i> Marcar para revisar';
            markBtn.classList.remove('marked');
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.showQuestion(this.currentQuestion - 1);
        }
    }

    nextQuestion() {
        if (this.currentQuestion < this.examenData.preguntas.length - 1) {
            this.showQuestion(this.currentQuestion + 1);
        } else {
            this.showSubmitModal();
        }
    }

    toggleMarkReview() {
        const preguntaId = this.examenData.preguntas[this.currentQuestion].id;
        
        if (this.marcadas.has(preguntaId)) {
            this.marcadas.delete(preguntaId);
        } else {
            this.marcadas.add(preguntaId);
        }
        
        this.updateNavigationButtons();
        this.updateDots();
        this.updateSubmitModal();
    }

    clearAnswer() {
        const pregunta = this.examenData.preguntas[this.currentQuestion];
        delete this.respuestas[pregunta.id];
        
        // Limpiar UI
        switch(pregunta.tipo) {
            case 'seleccion':
            case 'verdadero_falso':
                document.querySelectorAll(`input[name="pregunta_${pregunta.id}"]`).forEach(input => {
                    input.checked = false;
                    input.closest('.option').classList.remove('selected');
                });
                break;
                
            case 'multiple':
                document.querySelectorAll(`input[name="pregunta_${pregunta.id}"]`).forEach(input => {
                    input.checked = false;
                    input.closest('.option').classList.remove('selected');
                });
                break;
                
            case 'emparejamiento':
                document.querySelectorAll('.matching-select').forEach(select => {
                    select.value = '';
                });
                break;
                
            case 'completar':
                document.querySelectorAll('.blank-input').forEach(input => {
                    input.value = '';
                });
                break;
        }
        
        this.updateDots();
        this.updateSubmitModal();
    }

    showSubmitModal() {
        this.updateSubmitModal();
        document.getElementById('submit-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    updateSubmitModal() {
        const totalPreguntas = this.examenData.preguntas.length;
        const respondidas = Object.keys(this.respuestas).length;
        
        // Para preguntas múltiples, contar como respondidas si tienen al menos una opción
        const preguntasMultiples = this.examenData.preguntas.filter(p => p.tipo === 'multiple');
        preguntasMultiples.forEach(p => {
            if (this.respuestas[p.id] && this.respuestas[p.id].length > 0) {
                // Ya está contada en Object.keys
            }
        });
        
        document.getElementById('answered-count').textContent = respondidas;
        document.getElementById('marked-count').textContent = this.marcadas.size;
        
        // Calcular tiempo usado
        const tiempoUsado = 20 * 60 - this.tiempoRestante;
        const minutos = Math.floor(tiempoUsado / 60);
        const segundos = tiempoUsado % 60;
        document.getElementById('time-used').textContent = 
            `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    }

    closeModal() {
        document.getElementById('submit-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    submitExam() {
        if (this.examenEnviado) return;
        
        this.examenEnviado = true;
        clearInterval(this.timerInterval);
        
        // Calcular resultados
        const resultados = this.calcularResultados();
        
        // Mostrar resultados
        this.mostrarResultados(resultados);
        
        // Guardar en progreso del usuario
        this.guardarResultados(resultados);
    }

    calcularResultados() {
        let puntuacion = 0;
        let respuestasCorrectas = 0;
        const revisionPreguntas = [];
        
        this.examenData.preguntas.forEach(pregunta => {
            const respuestaUsuario = this.respuestas[pregunta.id];
            let esCorrecta = false;
            let puntosObtenidos = 0;
            
            switch(pregunta.tipo) {
                case 'seleccion':
                case 'verdadero_falso':
                    const respuestaCorrecta = pregunta.opciones.find(o => o.correcta)?.id || 
                                            (pregunta.respuesta === true ? 'true' : 'false');
                    esCorrecta = respuestaUsuario === respuestaCorrecta;
                    puntosObtenidos = esCorrecta ? pregunta.puntos : 0;
                    break;
                    
                case 'multiple':
                    if (respuestaUsuario && Array.isArray(respuestaUsuario)) {
                        const correctas = pregunta.opciones.filter(o => o.correcta).map(o => o.id);
                        const usuarioSet = new Set(respuestaUsuario);
                        const correctasSet = new Set(correctas);
                        
                        // Todos las correctas seleccionadas y ninguna incorrecta
                        esCorrecta = correctas.every(id => usuarioSet.has(id)) && 
                                   respuestaUsuario.every(id => correctasSet.has(id));
                        
                        // Puntos proporcionales
                        const totalCorrectas = correctas.length;
                        const seleccionadasCorrectas = respuestaUsuario.filter(id => correctasSet.has(id)).length;
                        puntosObtenidos = Math.round((seleccionadasCorrectas / totalCorrectas) * pregunta.puntos);
                    }
                    break;
                    
                case 'emparejamiento':
                    if (respuestaUsuario && typeof respuestaUsuario === 'object') {
                        let correctas = 0;
                        pregunta.parejas.forEach(pareja => {
                            if (respuestaUsuario[pareja.griego] === pareja.significado) {
                                correctas++;
                            }
                        });
                        
                        esCorrecta = correctas === pregunta.parejas.length;
                        puntosObtenidos = Math.round((correctas / pregunta.parejas.length) * pregunta.puntos);
                    }
                    break;
                    
                case 'completar':
                    if (respuestaUsuario && Array.isArray(respuestaUsuario)) {
                        let correctas = 0;
                        pregunta.espacios.forEach((espacio, index) => {
                            const respuesta = respuestaUsuario[index] || '';
                            // Comparación flexible (sin importar mayúsculas ni acentos básicos)
                            const normalizadoUsuario = respuesta.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                            const normalizadoCorrecto = espacio.respuesta.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                            
                            if (normalizadoUsuario === normalizadoCorrecto) {
                                correctas++;
                            }
                        });
                        
                        esCorrecta = correctas === pregunta.espacios.length;
                        puntosObtenidos = Math.round((correctas / pregunta.espacios.length) * pregunta.puntos);
                    }
                    break;
            }
            
            if (esCorrecta) {
                respuestasCorrectas++;
                puntuacion += puntosObtenidos;
            }
            
            // Guardar para revisión
            revisionPreguntas.push({
                pregunta: pregunta,
                respuestaUsuario: respuestaUsuario,
                esCorrecta: esCorrecta,
                puntosObtenidos: puntosObtenidos
            });
        });
        
        // Calcular porcentaje
        const puntuacionMaxima = this.examenData.puntosMaximos;
        const porcentaje = Math.round((puntuacion / puntuacionMaxima) * 100);
        const aprobado = porcentaje >= this.examenData.porcentajeAprobacion;
        
        return {
            puntuacion,
            puntuacionMaxima,
            porcentaje,
            aprobado,
            respuestasCorrectas,
            totalPreguntas: this.examenData.preguntas.length,
            tiempoUsado: (20 * 60) - this.tiempoRestante,
            revisionPreguntas
        };
    }

    mostrarResultados(resultados) {
        const container = document.querySelector('.container');
        container.innerHTML = `
            <header class="header">
                <div class="logo">
                    <i class="fas fa-chart-bar"></i>
                    <h1>Resultados del Examen <span>Semana 1 - Griego Koiné</span></h1>
                </div>
                <nav class="nav">
                    <a href="semana1.html"><i class="fas fa-arrow-left"></i> Volver</a>
                    <a href="#" id="user-menu">
                        <i class="fas fa-user-circle"></i>
                        <span>${this.currentUser.name}</span>
                    </a>
                </nav>
            </header>
            
            <div class="results-container">
                <div class="score-display">
                    <div class="score-circle">
                        <svg>
                            <circle class="background-circle" cx="100" cy="100" r="90"></circle>
                            <circle class="score-progress" cx="100" cy="100" r="90" 
                                    stroke-dasharray="565.48" 
                                    stroke-dashoffset="${565.48 - (resultados.porcentaje / 100) * 565.48}"></circle>
                        </svg>
                        <div class="score-text">${resultados.porcentaje}%</div>
                    </div>
                    
                    <div class="pass-fail ${resultados.aprobado ? 'pass' : 'fail'}">
                        ${resultados.aprobado ? '¡APROBADO!' : 'REPROBADO'}
                    </div>
                    
                    <div class="points-earned">
                        <i class="fas fa-trophy"></i>
                        Puntuación: ${resultados.puntuacion}/${resultados.puntuacionMaxima} puntos
                    </div>
                </div>
                
                <div class="performance-details">
                    <div class="detail-card">
                        <i class="fas fa-check-circle"></i>
                        <h4>Correctas</h4>
                        <p>${resultados.respuestasCorrectas}/${resultados.totalPreguntas}</p>
                    </div>
                    <div class="detail-card">
                        <i class="fas fa-percentage"></i>
                        <h4>Porcentaje</h4>
                        <p>${resultados.porcentaje}%</p>
                    </div>
                    <div class="detail-card">
                        <i class="fas fa-clock"></i>
                        <h4>Tiempo</h4>
                        <p>${Math.floor(resultados.tiempoUsado / 60)}:${(resultados.tiempoUsado % 60).toString().padStart(2, '0')}</p>
                    </div>
                    <div class="detail-card">
                        <i class="fas fa-award"></i>
                        <h4>Estado</h4>
                        <p>${resultados.aprobado ? 'Aprobado' : 'Reprobado'}</p>
                    </div>
                </div>
                
                <div class="answers-review">
                    <h3><i class="fas fa-list-check"></i> Revisión de Respuestas</h3>
                    ${this.generarRevisionHTML(resultados.revisionPreguntas)}
                </div>
                
                <div class="results-actions">
                    <button id="retry-exam" class="btn-secondary">
                        <i class="fas fa-redo"></i> Intentar de nuevo
                    </button>
                    <button id="back-to-week" class="btn-primary">
                        <i class="fas fa-calendar-week"></i> Volver a Semana 1
                    </button>
                    ${resultados.aprobado ? `
                        <button id="next-week" class="btn-success">
                            <i class="fas fa-arrow-right"></i> Ir a Semana 2
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        
        // Configurar eventos
        this.setupResultsEvents(resultados);
    }

    generarRevisionHTML(revisionPreguntas) {
        let html = '';
        
        revisionPreguntas.forEach((item, index) => {
            const pregunta = item.pregunta;
            const esCorrecta = item.esCorrecta;
            const puntos = item.puntosObtenidos;
            
            let respuestaUsuarioHTML = '';
            let respuestaCorrectaHTML = '';
            
            switch(pregunta.tipo) {
                case 'seleccion':
                    const opcionUsuario = pregunta.opciones.find(o => o.id === item.respuestaUsuario);
                    const opcionCorrecta = pregunta.opciones.find(o => o.correcta);
                    
                    respuestaUsuarioHTML = opcionUsuario ? opcionUsuario.texto : 'Sin responder';
                    respuestaCorrectaHTML = opcionCorrecta ? opcionCorrecta.texto : '';
                    break;
                    
                case 'multiple':
                    if (item.respuestaUsuario && Array.isArray(item.respuestaUsuario)) {
                        const textosUsuario = pregunta.opciones
                            .filter(o => item.respuestaUsuario.includes(o.id))
                            .map(o => o.texto);
                        respuestaUsuarioHTML = textosUsuario.join(', ') || 'Sin responder';
                        
                        const textosCorrectos = pregunta.opciones
                            .filter(o => o.correcta)
                            .map(o => o.texto);
                        respuestaCorrectaHTML = textosCorrectos.join(', ');
                    } else {
                        respuestaUsuarioHTML = 'Sin responder';
                    }
                    break;
                    
                case 'emparejamiento':
                    if (item.respuestaUsuario && typeof item.respuestaUsuario === 'object') {
                        const paresUsuario = Object.entries(item.respuestaUsuario)
                            .map(([griego, significado]) => `${griego} = ${significado}`)
                            .join('; ');
                        respuestaUsuarioHTML = paresUsuario || 'Sin responder';
                        
                        const paresCorrectos = pregunta.parejas
                            .map(p => `${p.griego} = ${p.significado}`)
                            .join('; ');
                        respuestaCorrectaHTML = paresCorrectos;
                    } else {
                        respuestaUsuarioHTML = 'Sin responder';
                    }
                    break;
                    
                case 'completar':
                    if (item.respuestaUsuario && Array.isArray(item.respuestaUsuario)) {
                        respuestaUsuarioHTML = item.respuestaUsuario.join(', ') || 'Sin responder';
                        respuestaCorrectaHTML = pregunta.espacios.map(e => e.respuesta).join(', ');
                    } else {
                        respuestaUsuarioHTML = 'Sin responder';
                    }
                    break;
                    
                case 'verdadero_falso':
                    respuestaUsuarioHTML = item.respuestaUsuario === 'true' ? 'Verdadero' : 
                                         item.respuestaUsuario === 'false' ? 'Falso' : 'Sin responder';
                    respuestaCorrectaHTML = pregunta.respuesta ? 'Verdadero' : 'Falso';
                    break;
            }
            
            html += `
                <div class="review-item ${esCorrecta ? 'correct' : 'incorrect'}">
                    <div class="review-question">
                        <strong>Pregunta ${index + 1}:</strong> ${pregunta.texto}
                    </div>
                    <div class="review-answer">
                        <span class="answer-label">Tu respuesta:</span>
                        <span class="your-answer">${respuestaUsuarioHTML}</span>
                    </div>
                    ${!esCorrecta ? `
                        <div class="review-answer">
                            <span class="answer-label">Respuesta correcta:</span>
                            <span class="correct-answer">${respuestaCorrectaHTML}</span>
                        </div>
                    ` : ''}
                    <div class="review-explanation">
                        <strong>Explicación:</strong> ${pregunta.explicacion}
                    </div>
                    <div style="margin-top: 10px; color: ${esCorrecta ? '#155724' : '#721c24'}; font-weight: 600;">
                        ${esCorrecta ? '✓' : '✗'} ${puntos}/${pregunta.puntos} puntos
                    </div>
                </div>
            `;
        });
        
        return html;
    }

    setupResultsEvents(resultados) {
        // Intentar de nuevo
        document.getElementById('retry-exam').addEventListener('click', () => {
            window.location.href = 'examen-semana1.html';
        });
        
        // Volver a semana 1
        document.getElementById('back-to-week').addEventListener('click', () => {
            window.location.href = 'semana1.html';
        });
        
        // Ir a semana 2 (si está aprobado)
        const nextWeekBtn = document.getElementById('next-week');
        if (nextWeekBtn) {
            nextWeekBtn.addEventListener('click', () => {
                // En una implementación completa, esto llevaría a la semana 2
                alert('¡Felicidades! Has desbloqueado la Semana 2.');
                window.location.href = 'dashboard.html';
            });
        }
    }

    guardarResultados(resultados) {
        // Guardar resultados en el progreso del usuario
        if (!this.currentUser.progress.examenes) {
            this.currentUser.progress.examenes = [];
        }
        
        const resultadoExamen = {
            semana: 1,
            fecha: new Date().toISOString(),
            puntuacion: resultados.puntuacion,
            puntuacionMaxima: resultados.puntuacionMaxima,
            porcentaje: resultados.porcentaje,
            aprobado: resultados.aprobado,
            tiempoUsado: resultados.tiempoUsado,
            respuestasCorrectas: resultados.respuestasCorrectas,
            totalPreguntas: resultados.totalPreguntas
        };
        
        this.currentUser.progress.examenes.push(resultadoExamen);
        
        // Añadir puntos si está aprobado
        if (resultados.aprobado) {
            const puntosGanados = resultados.puntuacion;
            this.currentUser.progress.totalPoints = (this.currentUser.progress.totalPoints || 0) + puntosGanados;
            
            // Marcar semana como completada
            if (!this.currentUser.progress.semanasCompletadas) {
                this.currentUser.progress.semanasCompletadas = [];
            }
            
            if (!this.currentUser.progress.semanasCompletadas.includes(1)) {
                this.currentUser.progress.semanasCompletadas.push(1);
            }
            
            // Desbloquear semana 2
            this.currentUser.progress.currentWeek = 2;
        }
        
        // Guardar cambios
        this.guardarCambiosUsuario();
        
        // Mostrar insignia si corresponde
        if (resultados.porcentaje >= 90) {
            this.otorgarInsignia('examen_perfecto', 'Examen Perfecto', '¡100% en el examen!');
        } else if (resultados.aprobado) {
            this.otorgarInsignia('examen_aprobado', 'Examen Aprobado', 'Primer examen aprobado');
        }
    }

    guardarCambiosUsuario() {
        const users = auth.getUsers();
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);
        
        if (userIndex !== -1) {
            users[userIndex] = this.currentUser;
            localStorage.setItem('griego_users', JSON.stringify(users));
            localStorage.setItem('griego_current_user', JSON.stringify(this.currentUser));
        }
    }

    otorgarInsignia(id, nombre, descripcion) {
        if (!this.currentUser.progress.badges) {
            this.currentUser.progress.badges = [];
        }
        
        if (!this.currentUser.progress.badges.includes(id)) {
            this.currentUser.progress.badges.push(id);
            
            // Mostrar notificación
            this.mostrarNotificacionInsignia(nombre, descripcion);
            
            this.guardarCambiosUsuario();
        }
    }

    mostrarNotificacionInsignia(nombre, descripcion) {
        // Crear notificación
        const notification = document.createElement('div');
        notification.className = 'badge-notification';
        notification.innerHTML = `
            <div class="badge-notification-content">
                <i class="fas fa-award" style="color: #f39c12;"></i>
                <div>
                    <h4>¡Nueva Insignia!</h4>
                    <p>${nombre}</p>
                    <small>${descripcion}</small>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
}

// Inicializar examen
document.addEventListener('DOMContentLoaded', () => {
    const examen = new ExamenSemana1();
});