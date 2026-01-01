// progress.js - Manejo del progreso del estudiante

class ProgressManager {
    constructor() {
        this.lessonsData = this.loadLessonsData();
        this.vocabularyData = this.loadVocabularyData();
    }

    loadLessonsData() {
        // Datos de ejemplo para las lecciones
        // En producción, esto vendría de un JSON
        return {
            weeks: Array.from({length: 30}, (_, i) => ({
                week: i + 1,
                title: `Semana ${i + 1}`,
                level: i < 15 ? 'Griego I' : 'Griego II',
                lessons: [
                    {
                        id: `w${i+1}l1`,
                        title: i < 15 ? `Gramática Básica ${i+1}` : `Gramática Avanzada ${i-14}`,
                        type: 'lesson',
                        duration: '20 min',
                        points: 100,
                        content: `Contenido de la lección ${i+1}.1...`
                    },
                    {
                        id: `w${i+1}l2`,
                        title: i < 15 ? `Vocabulario ${i+1}` : `Lectura ${i-14}`,
                        type: 'vocabulary',
                        duration: '15 min',
                        points: 80,
                        content: `Vocabulario de la semana ${i+1}...`
                    },
                    {
                        id: `w${i+1}l3`,
                        title: i < 15 ? `Ejercicios ${i+1}` : `Exégesis ${i-14}`,
                        type: 'practice',
                        duration: '25 min',
                        points: 120,
                        content: `Ejercicios prácticos...`
                    }
                ],
                game: {
                    type: ['memory', 'quiz', 'matching'][i % 3],
                    points: 150
                },
                exam: i % 5 === 0 ? {
                    type: 'weekly',
                    points: 200
                } : null
            }))
        };
    }

    loadVocabularyData() {
        // Vocabulario básico de griego koiné
        return [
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

    completeLesson(user, lessonId, score = 100) {
        const lesson = this.findLesson(lessonId);
        if (!lesson) return false;

        // Añadir a lecciones completadas
        if (!user.progress.completedLessons) {
            user.progress.completedLessons = [];
        }

        // Verificar si ya está completada
        if (!user.progress.completedLessons.find(l => l.id === lessonId)) {
            user.progress.completedLessons.push({
                id: lessonId,
                week: lesson.week,
                title: lesson.title,
                score: score,
                completedAt: new Date().toISOString()
            });

            // Sumar puntos
            user.progress.totalPoints = (user.progress.totalPoints || 0) + score;

            // Actualizar puntuaciones
            if (!user.progress.scores) user.progress.scores = {};
            user.progress.scores[lessonId] = score;

            // Verificar insignias
            this.checkBadges(user);

            // Guardar cambios
            this.saveUserProgress(user);

            return true;
        }

        return false;
    }

    findLesson(lessonId) {
        for (const week of this.lessonsData.weeks) {
            for (const lesson of week.lessons) {
                if (lesson.id === lessonId) {
                    return { ...lesson, week: week.week };
                }
            }
        }
        return null;
    }

    getNextLesson(user) {
        const currentWeek = user.progress.currentWeek || 1;
        const weekData = this.lessonsData.weeks.find(w => w.week === currentWeek);
        
        if (!weekData) return null;

        // Encontrar primera lección no completada de la semana
        for (const lesson of weekData.lessons) {
            if (!user.progress.completedLessons?.find(l => l.id === lesson.id)) {
                return lesson;
            }
        }

        // Si todas las lecciones están completadas, pasar a la siguiente semana
        if (currentWeek < 30) {
            user.progress.currentWeek = currentWeek + 1;
            this.saveUserProgress(user);
            return this.getNextLesson(user);
        }

        return null;
    }

    checkBadges(user) {
        const badges = user.progress.badges || [];
        const newBadges = [];

        // Insignias basadas en puntos
        const points = user.progress.totalPoints || 0;
        if (points >= 1000 && !badges.includes('bronze')) {
            newBadges.push({ id: 'bronze', name: 'Bronze Scholar', icon: 'award' });
        }
        if (points >= 5000 && !badges.includes('silver')) {
            newBadges.push({ id: 'silver', name: 'Silver Scholar', icon: 'award' });
        }
        if (points >= 10000 && !badges.includes('gold')) {
            newBadges.push({ id: 'gold', name: 'Gold Scholar', icon: 'award' });
        }

        // Insignias basadas en rachas
        const completedCount = user.progress.completedLessons?.length || 0;
        if (completedCount >= 10 && !badges.includes('dedicated')) {
            newBadges.push({ id: 'dedicated', name: 'Estudiante Dedicado', icon: 'graduation-cap' });
        }

        // Añadir nuevas insignias
        newBadges.forEach(badge => {
            badges.push(badge.id);
            user.progress.badges = badges;
            
            // Mostrar notificación
            this.showBadgeNotification(badge);
        });

        return newBadges;
    }

    showBadgeNotification(badge) {
        // Crear notificación
        const notification = document.createElement('div');
        notification.className = 'badge-notification';
        notification.innerHTML = `
            <div class="badge-notification-content">
                <i class="fas fa-${badge.icon}"></i>
                <div>
                    <h4>¡Nueva Insignia!</h4>
                    <p>Has obtenido: ${badge.name}</p>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    getAvailableBadges() {
        return [
            { id: 'bronze', name: 'Bronze Scholar', icon: 'award', 
              description: 'Alcanza 1000 puntos', requirement: '1000 puntos' },
            { id: 'silver', name: 'Silver Scholar', icon: 'award',
              description: 'Alcanza 5000 puntos', requirement: '5000 puntos' },
            { id: 'gold', name: 'Gold Scholar', icon: 'award',
              description: 'Alcanza 10000 puntos', requirement: '10000 puntos' },
            { id: 'dedicated', name: 'Estudiante Dedicado', icon: 'graduation-cap',
              description: 'Completa 10 lecciones', requirement: '10 lecciones' },
            { id: 'week1', name: 'Primeros Pasos', icon: 'walking',
              description: 'Completa la primera semana', requirement: 'Semana 1' },
            { id: 'griego1', name: 'Griego I Completo', icon: 'medal',
              description: 'Termina el nivel Griego I', requirement: 'Semana 15' }
        ];
    }

    saveUserProgress(user) {
        // Actualizar usuario en localStorage
        const users = auth.getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('griego_users', JSON.stringify(users));
            
            // Actualizar usuario actual
            if (auth.currentUser?.id === user.id) {
                auth.currentUser = user;
                localStorage.setItem('griego_current_user', JSON.stringify(user));
            }
        }
    }

    generateProgressReport(user) {
        const report = {
            studentId: user.id,
            studentName: user.name,
            studentEmail: user.email,
            registrationDate: user.registrationDate,
            lastActive: new Date().toISOString(),
            progress: {
                currentWeek: user.progress.currentWeek,
                completedLessons: user.progress.completedLessons?.length || 0,
                totalPoints: user.progress.totalPoints || 0,
                averageScore: this.calculateAverageScore(user),
                badgesCount: user.progress.badges?.length || 0
            },
            weeklyProgress: this.getWeeklyProgress(user),
            completedLessons: user.progress.completedLessons || []
        };

        return report;
    }

    calculateAverageScore(user) {
        const scores = Object.values(user.progress.scores || {});
        if (scores.length === 0) return 0;
        
        const sum = scores.reduce((a, b) => a + b, 0);
        return Math.round(sum / scores.length);
    }

    getWeeklyProgress(user) {
        const weekly = {};
        const completed = user.progress.completedLessons || [];
        
        completed.forEach(lesson => {
            const week = lesson.week;
            if (!weekly[week]) weekly[week] = 0;
            weekly[week]++;
        });

        return weekly;
    }
}

// Instancia global
const progressManager = new ProgressManager();