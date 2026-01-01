// auth.js - Manejo de autenticación y usuarios

class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.usersKey = 'griego_users';
        this.currentUserKey = 'griego_current_user';
        this.init();
    }

    init() {
        // Cargar usuario actual si existe
        const userJson = localStorage.getItem(this.currentUserKey);
        if (userJson) {
            this.currentUser = JSON.parse(userJson);
            this.updateUI();
        }
        
        // Inicializar tabs en login
        this.initLoginTabs();
        
        // Inicializar formularios
        this.initForms();
    }

    initLoginTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        if (tabBtns.length === 0) return;

        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = btn.getAttribute('data-tab');
                
                // Actualizar tabs activos
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Mostrar formulario correspondiente
                document.querySelectorAll('.login-form').forEach(form => {
                    form.classList.remove('active');
                });
                document.getElementById(`${tab}-form`).classList.add('active');
            });
        });
    }

    initForms() {
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.login();
            });
        }

        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.register();
            });
        }

        // Switcher entre login y registro
        const switchLinks = document.querySelectorAll('#switch-to-login, #switch-to-register');
        switchLinks.forEach(link => {
            if (link) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                    const targetTab = link.id === 'switch-to-login' ? 'login' : 'register';
                    document.querySelector(`.tab-btn[data-tab="${targetTab}"]`).classList.add('active');
                    
                    document.querySelectorAll('.login-form').forEach(form => {
                        form.classList.remove('active');
                    });
                    document.getElementById(`${targetTab}-form`).classList.add('active');
                });
            }
        });
    }

    login() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const rememberMe = document.getElementById('remember-me')?.checked || false;

        // Obtener usuarios registrados
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Guardar usuario actual
            this.currentUser = user;
            
            if (rememberMe) {
                localStorage.setItem(this.currentUserKey, JSON.stringify(user));
            } else {
                sessionStorage.setItem(this.currentUserKey, JSON.stringify(user));
            }

            // Redirigir al dashboard
            window.location.href = 'dashboard.html';
            
            return true;
        } else {
            this.showMessage('Credenciales incorrectas. Por favor, intenta de nuevo.', 'error');
            return false;
        }
    }

    register() {
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm').value;
        const level = document.getElementById('register-level').value;
        const terms = document.getElementById('terms').checked;

        // Validaciones
        if (!terms) {
            this.showMessage('Debes aceptar los términos y condiciones', 'error');
            return false;
        }

        if (password !== confirmPassword) {
            this.showMessage('Las contraseñas no coinciden', 'error');
            return false;
        }

        if (password.length < 8) {
            this.showMessage('La contraseña debe tener al menos 8 caracteres', 'error');
            return false;
        }

        // Verificar si el usuario ya existe
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            this.showMessage('Este correo electrónico ya está registrado', 'error');
            return false;
        }

        // Crear nuevo usuario
        const newUser = {
            id: Date.now().toString(),
            name: name,
            email: email,
            password: password,
            level: level,
            registrationDate: new Date().toISOString(),
            progress: {
                currentWeek: 1,
                currentLesson: 1,
                completedLessons: [],
                scores: {},
                badges: [],
                totalPoints: 0
            }
        };

        // Guardar usuario
        users.push(newUser);
        localStorage.setItem(this.usersKey, JSON.stringify(users));

        // Iniciar sesión automáticamente
        this.currentUser = newUser;
        localStorage.setItem(this.currentUserKey, JSON.stringify(newUser));

        this.showMessage('¡Registro exitoso! Bienvenido al curso.', 'success');
        
        // Redirigir al dashboard después de 2 segundos
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);

        return true;
    }

    getUsers() {
        const usersJson = localStorage.getItem(this.usersKey);
        return usersJson ? JSON.parse(usersJson) : [];
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem(this.currentUserKey);
        sessionStorage.removeItem(this.currentUserKey);
        window.location.href = 'index.html';
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    updateUI() {
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const userMenu = document.getElementById('user-menu');

        if (this.currentUser) {
            if (loginBtn) loginBtn.style.display = 'none';
            if (registerBtn) registerBtn.style.display = 'none';
            if (userMenu) {
                userMenu.style.display = 'block';
                document.getElementById('user-name').textContent = this.currentUser.name;
            }
        }
    }

    showMessage(message, type = 'info') {
        // Crear elemento de mensaje
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="close-message">&times;</button>
        `;

        // Añadir al DOM
        const container = document.querySelector('.login-card') || document.body;
        container.insertBefore(messageEl, container.firstChild);

        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            messageEl.remove();
        }, 5000);

        // Botón para cerrar
        messageEl.querySelector('.close-message').addEventListener('click', () => {
            messageEl.remove();
        });
    }
}

// Inicializar sistema de autenticación
const auth = new AuthSystem();

// Exportar para uso global
window.auth = auth;