/**
 * Punto de Entrada Principal de la Aplicación
 * Inicializa la aplicación y configura los event listeners
 */

// Inicialización de la Aplicación
document.addEventListener('DOMContentLoaded', () => {
    // Verificar autenticación
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Actualizar UI con datos del usuario
    updateUserDisplay(user);
    
    // Inicializar animación de balance
    animateValue("total-balance", 0, state.balance, 2000);
    
    // Renderizar transacciones iniciales
    renderTransactions(state.transactions);
    
    // Inicializar Tone.js en interacción del usuario (política del navegador)
    document.body.addEventListener('click', async () => {
        await Tone.start();
    }, { once: true });
    
    console.log('Aplicación NexoBank Inicializada');
    console.log('Usuario:', user.name);
});

/**
 * Actualizar visualización del usuario en la UI
 */
function updateUserDisplay(user) {
    // Actualizar mensaje de bienvenida
    // Selector corregido para usar clases de Bootstrap
    const welcomeElement = document.querySelector('h1.display-4 span');
    if (welcomeElement) {
        welcomeElement.textContent = user.name.split(' ')[0]; // Solo el primer nombre
    }
    
    // Actualizar menú de usuario
    const nameDisplay = document.getElementById('user-name-display');
    const emailDisplay = document.getElementById('user-email-display');
    const avatar = document.getElementById('user-avatar');
    
    if (nameDisplay) nameDisplay.textContent = user.name;
    if (emailDisplay) emailDisplay.textContent = user.email;
    if (avatar) {
        avatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ff6b00&color=fff&size=128`;
    }
}

