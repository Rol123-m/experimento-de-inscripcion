// profesor.js - Panel del profesor

class ProfessorPanel {
    constructor() {
        this.professorPassword = 'ministerio2024'; // Contraseña simple para demo
        this.isAuthenticated = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthentication();
    }

    setupEventListeners() {
        // Acceso del profesor
        document.getElementById('access-professor').addEventListener('click', () => {
            this.authenticate();
        });

        // Enter en el campo de contraseña
        document.getElementById('professor-password').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.authenticate();
            }
        });

        // Exportar datos
        document.getElementById('export-json').addEventListener('click', () => {
            this.exportData('json');
        });

        document.getElementById('export-csv').addEventListener('click', () => {
            this.exportData('csv');
        });

        document.getElementById('export-summary').addEventListener('click', () => {
            this.generateSummary();
        });

        // Generar reportes
        document.getElementById('generate-reports').addEventListener('click', (e) => {
            e.preventDefault();
            this.showReports();
        });
    }

    authenticate() {
        const password = document.getElementById('professor-password').value;
        
        if (password === this.professorPassword) {
            this.isAuthenticated = true;
            this.showStudentsPanel();
            this.loadStudentsData();
        } else {
            alert('Contraseña incorrecta. Solo para personal autorizado.');
        }
    }

    checkAuthentication() {
        // Verificar si ya está autenticado (en sessionStorage)
        const auth = sessionStorage.getItem('professor_auth');
        if (auth === 'true') {
            this.isAuthenticated = true;
            this.showStudentsPanel();
            this.loadStudentsData();
        }
    }

    showStudentsPanel() {
        document.getElementById('students-panel').style.display = 'block';
        document.querySelector('.professor-access').style.display = 'none';
        
        // Guardar autenticación
        sessionStorage.setItem('professor_auth', 'true');
    }

    loadStudentsData() {
        const users = auth.getUsers();
        const studentsList = document.getElementById('students-list');
        const progressManager = new ProgressManager();
        
        studentsList.innerHTML = '';
        
        let totalLessons = 0;
        let totalPoints = 0;
        let totalProgress = 0;

        users.forEach(user => {
            // Generar reporte del estudiante
            const report = progressManager.generateProgressReport(user);
            
            // Calcular estadísticas
            totalLessons += report.progress.completedLessons;
            totalPoints += report.progress.totalPoints;
            totalProgress += report.progress.averageScore;

            // Crear fila de estudiante
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${report.progress.currentWeek}</td>
                <td>${report.progress.completedLessons}</td>
                <td>${report.progress.totalPoints}</td>
                <td>${new Date(report.lastActive).toLocaleDateString()}</td>
                <td>
                    <button class="btn-view" data-id="${user.id}">
                        <i class="fas fa-eye"></i> Ver
                    </button>
                    <button class="btn-contact" data-email="${user.email}">
                        <i class="fas fa-envelope"></i> Contactar
                    </button>
                </td>
            `;
            
            studentsList.appendChild(row);
        });

        // Actualizar estadísticas generales
        document.getElementById('total-students').textContent = users.length;
        document.getElementById('total-lessons').textContent = totalLessons;
        document.getElementById('total-points').textContent = totalPoints;
        document.getElementById('avg-progress').textContent = 
            users.length > 0 ? `${Math.round(totalProgress / users.length)}%` : '0%';

        // Añadir eventos a los botones
        this.addStudentActions();
    }

    addStudentActions() {
        // Botones ver detalle
        document.querySelectorAll('.btn-view').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const userId = e.target.closest('button').getAttribute('data-id');
                this.showStudentDetail(userId);
            });
        });

        // Botones contactar
        document.querySelectorAll('.btn-contact').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const email = e.target.closest('button').getAttribute('data-email');
                this.contactStudent(email);
            });
        });
    }

    showStudentDetail(userId) {
        const users = auth.getUsers();
        const user = users.find(u => u.id === userId);
        
        if (!user) return;

        const progressManager = new ProgressManager();
        const report = progressManager.generateProgressReport(user);

        // Crear modal con detalles
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Detalles del Estudiante</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="student-detail">
                        <div class="detail-row">
                            <strong>Nombre:</strong> ${user.name}
                        </div>
                        <div class="detail-row">
                            <strong>Email:</strong> ${user.email}
                        </div>
                        <div class="detail-row">
                            <strong>Fecha de registro:</strong> ${new Date(user.registrationDate).toLocaleDateString()}
                        </div>
                        <div class="detail-row">
                            <strong>Nivel de interés:</strong> ${user.level}
                        </div>
                        <div class="detail-row">
                            <strong>Semana actual:</strong> ${report.progress.currentWeek}
                        </div>
                        <div class="detail-row">
                            <strong>Lecciones completadas:</strong> ${report.progress.completedLessons}
                        </div>
                        <div class="detail-row">
                            <strong>Puntos totales:</strong> ${report.progress.totalPoints}
                        </div>
                        <div class="detail-row">
                            <strong>Puntuación promedio:</strong> ${report.progress.averageScore}
                        </div>
                        <div class="detail-row">
                            <strong>Insignias obtenidas:</strong> ${report.progress.badgesCount}
                        </div>
                        
                        <h4>Progreso semanal:</h4>
                        <div class="weekly-progress-chart">
                            ${Object.entries(report.weeklyProgress).map(([week, lessons]) => `
                                <div class="week-bar">
                                    <div class="bar-label">S${week}</div>
                                    <div class="bar-container">
                                        <div class="bar-fill" style="width: ${(lessons / 3) * 100}%"></div>
                                    </div>
                                    <div class="bar-value">${lessons}/3</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" id="export-student">Exportar Reporte</button>
                    <button class="btn-primary close-modal">Cerrar</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Cerrar modal
        modal.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                modal.remove();
            });
        });

        // Exportar reporte del estudiante
        modal.querySelector('#export-student').addEventListener('click', () => {
            this.exportStudentReport(user);
        });
    }

    contactStudent(email) {
        const subject = encodeURIComponent('Curso de Griego Koiné - Seguimiento');
        const body = encodeURIComponent(`Estimado estudiante,\n\nMe pongo en contacto contigo para hacer seguimiento de tu progreso en el curso.\n\nSaludos,\nProfesor del curso\nMinisterio Vivos para Servir`);
        
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    }

    exportData(format) {
        const users = auth.getUsers();
        const progressManager = new ProgressManager();
        
        const reports = users.map(user => 
            progressManager.generateProgressReport(user)
        );

        let data, filename, mimeType;

        if (format === 'json') {
            data = JSON.stringify(reports, null, 2);
            filename = `reporte-estudiantes-${new Date().toISOString().split('T')[0]}.json`;
            mimeType = 'application/json';
        } else if (format === 'csv') {
            // Convertir a CSV
            const headers = ['Nombre', 'Email', 'Semana', 'Lecciones', 'Puntos', 'Promedio', 'Insignias', 'Última Actividad'];
            const rows = reports.map(r => [
                r.studentName,
                r.studentEmail,
                r.progress.currentWeek,
                r.progress.completedLessons,
                r.progress.totalPoints,
                r.progress.averageScore,
                r.progress.badgesCount,
                r.lastActive
            ]);
            
            data = [headers, ...rows].map(row => 
                row.map(cell => `"${cell}"`).join(',')
            ).join('\n');
            
            filename = `reporte-estudiantes-${new Date().toISOString().split('T')[0]}.csv`;
            mimeType = 'text/csv';
        }

        // Descargar archivo
        const blob = new Blob([data], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    generateSummary() {
        const users = auth.getUsers();
        
        if (users.length === 0) {
            alert('No hay estudiantes registrados.');
            return;
        }

        // Calcular estadísticas
        const stats = {
            totalStudents: users.length,
            activeThisWeek: users.filter(u => {
                const lastActive = new Date(u.progress.lastActive || u.registrationDate);
                const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                return lastActive > oneWeekAgo;
            }).length,
            averageWeek: Math.round(
                users.reduce((sum, u) => sum + (u.progress.currentWeek || 1), 0) / users.length
            ),
            totalLessons: users.reduce((sum, u) => 
                sum + (u.progress.completedLessons?.length || 0), 0
            ),
            totalPoints: users.reduce((sum, u) => 
                sum + (u.progress.totalPoints || 0), 0
            )
        };

        // Crear resumen en formato legible
        const summary = `
            RESUMEN DEL CURSO - GRIEGO KOINÉ
            Ministerio Vivos para Servir
            Fecha: ${new Date().toLocaleDateString()}
            
            ESTADÍSTICAS GENERALES:
            ========================
            Total de estudiantes: ${stats.totalStudents}
            Activos esta semana: ${stats.activeThisWeek}
            Semana promedio: ${stats.averageWeek}
            Lecciones completadas: ${stats.totalLessons}
            Puntos totales: ${stats.totalPoints}
            
            DISTRIBUCIÓN POR SEMANA:
            ========================
            ${this.getWeeklyDistribution(users)}
            
            RECOMENDACIONES:
            ===============
            ${this.getRecommendations(stats)}
        `;

        // Mostrar resumen
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Resumen del Curso</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <pre style="white-space: pre-wrap; font-family: monospace;">${summary}</pre>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" id="copy-summary">Copiar</button>
                    <button class="btn-primary close-modal">Cerrar</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Cerrar modal
        modal.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                modal.remove();
            });
        });

        // Copiar al portapapeles
        modal.querySelector('#copy-summary').addEventListener('click', () => {
            navigator.clipboard.writeText(summary).then(() => {
                alert('Resumen copiado al portapapeles.');
            });
        });
    }

    getWeeklyDistribution(users) {
        const distribution = Array(30).fill(0);
        
        users.forEach(user => {
            const week = user.progress.currentWeek || 1;
            if (week <= 30) {
                distribution[week - 1]++;
            }
        });

        return distribution.map((count, index) => 
            `Semana ${index + 1}: ${count} estudiante(s)`
        ).join('\n');
    }

    getRecommendations(stats) {
        const recommendations = [];
        
        if (stats.activeThisWeek / stats.totalStudents < 0.5) {
            recommendations.push('- Enviar recordatorio a estudiantes inactivos');
        }
        
        if (stats.averageWeek < 5) {
            recommendations.push('- Reforzar contenido de las primeras semanas');
        }
        
        if (stats.totalPoints / stats.totalStudents < 1000) {
            recommendations.push('- Incentivar participación con actividades adicionales');
        }
        
        recommendations.push('- Programar sesión de preguntas para la próxima semana');
        recommendations.push('- Actualizar materiales según feedback recibido');
        
        return recommendations.join('\n');
    }

    exportStudentReport(user) {
        const progressManager = new ProgressManager();
        const report = progressManager.generateProgressReport(user);
        
        const data = JSON.stringify(report, null, 2);
        const filename = `reporte-${user.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
        
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showReports() {
        if (!this.isAuthenticated) {
            alert('Por favor, accede como profesor primero.');
            document.getElementById('professor-password').focus();
            return;
        }

        // Mostrar panel de reportes
        this.loadStudentsData();
    }
}

// Inicializar panel del profesor
document.addEventListener('DOMContentLoaded', () => {
    const professorPanel = new ProfessorPanel();
});