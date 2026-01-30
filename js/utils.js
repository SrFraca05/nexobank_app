/**
 * Funciones de Utilidad
 * Funciones auxiliares para formateo, animaciones y operaciones comunes
 */

/**
 * Formatear número como moneda
 * @param {number} amount - Cantidad a formatear
 * @returns {string} Cadena de moneda formateada
 */
function formatMoney(amount) {
    return amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Animar un valor numérico desde el inicio hasta el final
 * @param {string} id - ID del elemento a animar
 * @param {number} start - Valor inicial
 * @param {number} end - Valor final
 * @param {number} duration - Duración de la animación en milisegundos
 */
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    const range = end - start;
    const minTimer = 50;
    let stepTime = Math.abs(Math.floor(duration / (range * 100)));
    stepTime = Math.max(stepTime, minTimer);
    
    let startTime = new Date().getTime();
    let endTime = startTime + duration;
    let timer;
    
    function run() {
        let now = new Date().getTime();
        let remaining = Math.max((endTime - now) / duration, 0);
        let value = Math.round(end - (remaining * range));
        obj.innerHTML = formatMoney(value);
        if (value == end) {
            clearInterval(timer);
        }
    }
    
    timer = setInterval(run, stepTime);
    run();
}

/**
 * Mostrar notificación toast
 * @param {string} title - Título del toast
 * @param {string} message - Mensaje del toast
 * @param {string} type - Tipo de toast ('success' o 'error')
 */
function showToast(title, message, type) {
    const toast = document.getElementById('toast');
    const toastTitle = document.getElementById('toast-title');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');
    const border = toast.querySelector('div');

    toastTitle.innerText = title;
    toastMessage.innerText = message;

    if (type === 'error') {
        toastIcon.innerText = 'error';
        toastIcon.classList.replace('text-nexo-orange', 'text-nexo-red');
        border.classList.replace('border-nexo-orange', 'border-nexo-red');
    } else {
        toastIcon.innerText = 'check_circle';
        if(toastIcon.classList.contains('text-nexo-red')) toastIcon.classList.replace('text-nexo-red', 'text-nexo-orange');
        if(border.classList.contains('border-nexo-red')) border.classList.replace('border-nexo-red', 'border-nexo-orange');
    }

    toast.classList.remove('translate-y-toast', 'opacity-0');
    
    setTimeout(() => {
        toast.classList.add('translate-y-toast', 'opacity-0');
    }, 3000);
}


/**
 * Alternar menú desplegable de usuario
 */
function toggleUserMenu() {
    const menu = document.getElementById('user-menu');
    menu.classList.toggle('d-none');
}

// Cerrar desplegable al hacer clic fuera
document.addEventListener('click', (e) => {
    const menu = document.getElementById('user-menu');
    const button = document.querySelector('[onclick="toggleUserMenu()"]');
    
    if (menu && button && !menu.contains(e.target) && !button.contains(e.target)) {
        menu.classList.add('d-none');
    }
});

