/**
 * Sistema de Autenticación
 * Maneja el inicio de sesión, cierre de sesión y gestión de sesiones
 */

// Base de datos de usuarios demo
const DEMO_USERS = {
    'demo': { password: '1234', name: 'Alex Morgan', email: 'demo@nexobank.com' },
    'alex': { password: '1234', name: 'Alex Morgan', email: 'alex@nexobank.com' }
};

/**
 * Alternar visibilidad de la contraseña
 */
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleButton = passwordInput.nextElementSibling;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.textContent = 'visibility_off';
    } else {
        passwordInput.type = 'password';
        toggleButton.textContent = 'visibility';
    }
}

/**
 * Manejar el envío del formulario de login
 */
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Validar credenciales
    const user = DEMO_USERS[username.toLowerCase()];
    
    if (!user || user.password !== password) {
        showLoginError('Usuario o contraseña incorrectos');
        shakeForm();
        return;
    }
    
    // Login exitoso
    const userData = {
        username: username,
        name: user.name,
        email: user.email,
        loginTime: new Date().toISOString()
    };
    
    // Almacenar sesión
    if (remember) {
        localStorage.setItem('nexobank_user', JSON.stringify(userData));
    } else {
        sessionStorage.setItem('nexobank_user', JSON.stringify(userData));
    }
    
    // Mostrar animación de éxito
    showLoginSuccess(user.name);
    
    // Redirigir al dashboard después de la animación
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

/**
 * Mostrar mensaje de error de login
 */
function showLoginError(message) {
    // Eliminar error existente si lo hay
    const existingError = document.querySelector('.login-error');
    if (existingError) existingError.remove();
    
    const form = document.getElementById('login-form');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'login-error bg-nexo-red-soft border border-nexo-red rounded-3 p-3 mb-4 d-flex align-items-center gap-2';
    errorDiv.innerHTML = `
        <span class="material-symbols-outlined text-nexo-red small">error</span>
        <span class="text-nexo-red small">${message}</span>
    `;
    
    form.insertBefore(errorDiv, form.firstChild);
    
    // Eliminar después de 3 segundos
    setTimeout(() => errorDiv.remove(), 3000);
}

/**
 * Mostrar mensaje de éxito de login
 */
function showLoginSuccess(name) {
    const form = document.getElementById('login-form');
    const successDiv = document.createElement('div');
    successDiv.className = 'login-success bg-nexo-green-soft border border-nexo-green rounded-3 p-4 mb-4 d-flex align-items-center gap-3 animate-float';
    successDiv.innerHTML = `
        <span class="material-symbols-outlined text-nexo-green fs-2">check_circle</span>
        <div>
            <p class="text-nexo-green fw-semibold mb-0">¡Bienvenido, ${name}!</p>
            <p class="text-nexo-green opacity-75 small mb-0">Redirigiendo al dashboard...</p>
        </div>
    `;
    
    form.insertBefore(successDiv, form.firstChild);
}

/**
 * Animación de sacudida del formulario en error
 */
function shakeForm() {
    const card = document.querySelector('.glass-panel');
    card.style.animation = 'shake 0.5s';
    setTimeout(() => {
        card.style.animation = '';
    }, 500);
}

/**
 * Verificar si el usuario ya ha iniciado sesión
 */
function checkAuth() {
    const user = localStorage.getItem('nexobank_user') || sessionStorage.getItem('nexobank_user');
    
    if (user && window.location.pathname.includes('login.html')) {
        // Usuario logueado, redirigir al dashboard
        window.location.href = 'dashboard.html';
    } else if (!user && window.location.pathname.includes('dashboard.html')) {
        // Usuario no logueado, redirigir al login
        window.location.href = 'login.html';
    }
    
    return user ? JSON.parse(user) : null;
}

/**
 * Función de cierre de sesión
 */
function logout() {
    localStorage.removeItem('nexobank_user');
    sessionStorage.removeItem('nexobank_user');
    window.location.href = 'login.html';
}

/**
 * Obtener datos del usuario actual
 */
function getCurrentUser() {
    const userData = localStorage.getItem('nexobank_user') || sessionStorage.getItem('nexobank_user');
    return userData ? JSON.parse(userData) : null;
}

// Añadir animación shake al CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // Verificar estado de autenticación
    checkAuth();
    
    // Configurar formulario de login si estamos en la página de login
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
        
        // Añadir soporte para tecla Enter
        document.getElementById('username').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') document.getElementById('password').focus();
        });
    }
    
    console.log('Sistema de autenticación inicializado');
});
