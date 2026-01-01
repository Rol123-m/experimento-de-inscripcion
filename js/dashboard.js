// dashboard.js - Manejo del dashboard del estudiante

class Dashboard {
    constructor() {
        this.currentUser = null;
        this.progressManager = new ProgressManager();
        this.init();
    }

    init() {
        // Verificar autenticación
        if (!auth.isAuthenticated()) {
            window.location.href = 'login.html';
            return;
        }

        this.currentUser = auth.currentUser;
        this.loadUserData();
        this.setupEventListeners();
        this.renderProgressPath();
        this.renderRecentLessons();
        this.renderBadges();
        this.updateStats();
    }

    loadUserData() {
        // Cargar datos del usuario
        document.getElementById('user-name').textContent = this.currentUser.name;
    }

    setupEventListeners() {
        // Botón de logout
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            auth.logout();
        });

        // Botones de juegos
        document.querySelectorAll('[data-game]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const gameType = e.target.closest('button').getAttribute('data-game');
                this.startGame(gameType);
            });
        });
    }

    renderProgressPath() {
        const pathContainer = document.getElementById('progress-path');
        pathContainer.innerHTML = '';

        // Generar 30 semanas
        for (let week = 1; week <= 30; week++) {
            const weekEl = document.createElement('div');
            weekEl.className = 'week-node';
            
            // Determinar estado de la semana
            let status = 'locked';
            let weekData = this.currentUser.progress.weeks?.[week] || {};
            
            if (week < this.currentUser.progress.currentWeek) {
                status = 'completed';
            } else if (week === this.currentUser.progress.currentWeek) {
                status = 'current';
            }

            weekEl.innerHTML = `
                <div class="week-circle ${status}">
                    <span>${week}</span>
                </div>
                <div class="week-label">Semana ${week}</div>
                ${week === 15 || week === 30 ? 
                    `<div class="week-milestone">${week === 15 ? 'Griego I' : 'Griego II'}</div>` : 
                    ''}
            `;

            // Añadir eventos para semanas desbloqueadas
            if (status !== 'locked') {
                weekEl.addEventListener('click', () => {
                    this.goToWeek(week);
                });
                weekEl.style.cursor = 'pointer';
            }

            pathContainer.appendChild(weekEl);
        }
    }

    renderRecentLessons() {
        const container = document.getElementById('recent-lessons');
        container.innerHTML = '';

        // Obtener lecciones recientes (últimas 3 completadas)
        const completedLessons = this.currentUser.progress.completedLessons || [];
        const recentLessons = completedLessons.slice(-3).reverse();

        recentLessons.forEach(lesson => {
            const lessonEl = document.createElement('div');
            lessonEl.className = 'lesson-card';
            lessonEl.innerHTML = `
                <div class="lesson-icon">
                    <i class="fas fa-book"></i>
                </div>
                <div class="lesson-info">
                    <h4>${lesson.title}</h4>
                    <p>Semana ${lesson.week}, Lección ${lesson.number}</p>
                    <div class="lesson-score">
                        <i class="fas fa-star"></i>
                        <span>${lesson.score || 0} puntos</span>
                    </div>
                </div>
            `;
            container.appendChild(lessonEl);
        });

        if (recentLessons.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-book-open"></i>
                    <p>¡Comienza tu primera lección!</p>
                </div>
            `;
        }
    }

    renderBadges() {
        const container = document.getElementById('badges-grid');
        container.innerHTML = '';

        const badges = this.currentUser.progress.badges || [];
        const allBadges = this.progressManager.getAvailableBadges();

        allBadges.forEach(badge => {
            const badgeEl = document.createElement('div');
            badgeEl.className = 'badge-item';
            const earned = badges.includes(badge.id);
            
            badgeEl.innerHTML = `
                <div class="badge-icon ${earned ? 'earned' : 'locked'}">
                    <i class="fas fa-${badge.icon}"></i>
                </div>
                <div class="badge-info">
                    <h4>${badge.name}</h4>
                    <p>${badge.description}</p>
                    ${earned ? 
                        `<span class="badge-earned-date">Obtenida: ${badge.earnedDate || ''}</span>` : 
                        `<span class="badge-requirement">${badge.requirement}</span>`}
                </div>
            `;
            container.appendChild(badgeEl);
        });
    }

    updateStats() {
        // Calcular porcentaje de progreso
        const totalLessons = 90; // 30 semanas * 3 lecciones promedio
        const completedLessons = this.currentUser.progress.completedLessons?.length || 0;
        const progressPercentage = Math.round((completedLessons / totalLessons) * 100);

        // Actualizar estadísticas
        document.getElementById('current-week').textContent = this.currentUser.progress.currentWeek;
        document.getElementById('total-points').textContent = this.currentUser.progress.totalPoints || 0;
        document.getElementById('badges-count').textContent = this.currentUser.progress.badges?.length || 0;
        document.getElementById('progress-percentage').textContent = `${progressPercentage}%`;
    }

    goToWeek(week) {
        // Guardar semana actual
        this.currentUser.progress.currentWeek = week;
        this.currentUser.progress.currentLesson = 1;
        
        // Guardar cambios
        this.progressManager.saveUserProgress(this.currentUser);
        
        // Redirigir al curso
        window.location.href = 'curso.html';
    }

    startGame(gameType) {
        // Guardar juego actual
        sessionStorage.setItem('currentGame', gameType);
        
        // Redirigir a la página del juego
        window.location.href = `game.html?type=${gameType}`;
    }
}

// Inicializar dashboard cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new Dashboard();
});