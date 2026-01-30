/**
 * Funciones de UI
 * Funciones para renderizar y actualizar la interfaz de usuario
 */

/**
 * Renderiza la lista de transacciones
 * @param {Array} transactions - Array de objetos de transacción
 */
function renderTransactions(transactions) {
    const list = document.getElementById('transaction-list');
    list.innerHTML = '';

    transactions.forEach((tx, index) => {
        const isIncome = tx.type === 'income';
        // Usar las nuevas clases CSS definidas en styles.css
        const amountClass = isIncome ? 'text-nexo-green' : 'text-nexo-red';
        const iconClass = isIncome ? 'text-nexo-green' : 'text-nexo-red';
        const iconBgClass = isIncome ? 'bg-nexo-green-soft' : 'bg-nexo-red-soft';
        const cardTypeClass = isIncome ? 'income' : 'expense';
        const sign = isIncome ? '+' : '-';

        const html = `
            <div class="transaction-card ${cardTypeClass} d-flex align-items-center justify-content-between p-3 mb-3 rounded-3 cursor-pointer" 
                 style="animation: float 0.5s ease-out ${index * 0.1}s backwards">
                <div class="d-flex align-items-center gap-3">
                    <div class="transaction-icon-box ${iconBgClass}">
                        <span class="material-symbols-outlined ${iconClass} fs-4">${tx.icon}</span>
                    </div>
                    <div>
                        <p class="mb-0 fw-bold text-white" style="font-size: 0.95rem; letter-spacing: 0.02em;">${tx.name}</p>
                        <p class="mb-0 text-secondary small" style="font-size: 0.75rem;">${tx.date}</p>
                    </div>
                </div>
                <div class="text-end">
                    <p class="${amountClass} font-monospace fw-bold mb-0 fs-5">${sign}€${formatMoney(tx.amount)}</p>
                </div>
            </div>
        `;
        list.insertAdjacentHTML('beforeend', html);
    });
}

/**
 * Filtrar transacciones por tipo
 * @param {string} filter - Tipo de filtro ('all', 'income', 'expense')
 */
function filterTransactions(filter) {
    // Actualizar botones de la UI
    const buttons = document.querySelectorAll('button[onclick^="filter"]');
    buttons.forEach(btn => {
        if(btn.getAttribute('onclick').includes(filter)) {
            btn.classList.remove('btn-outline-secondary');
            btn.classList.add('btn-nexo', 'text-white');
        } else {
            btn.classList.add('btn-outline-secondary');
            btn.classList.remove('btn-nexo', 'text-white');
        }
    });

    // Lógica de Filtrado
    if (filter === 'all') {
        renderTransactions(state.transactions);
    } else {
        const filtered = state.transactions.filter(tx => tx.type === filter);
        renderTransactions(filtered);
    }
}

/**
 * Animación de volteo de tarjeta de crédito
 * @param {HTMLElement} element - Elemento de tarjeta a voltear
 */
function flipCard(element) {
    const inner = document.getElementById('credit-card-inner');
    if (inner.style.transform === 'rotateY(180deg)') {
        inner.style.transform = 'rotateY(0deg)';
    } else {
        inner.style.transform = 'rotateY(180deg)';
    }
}

/**
 * Manejar el envío del formulario de transferencia
 */
async function handleTransfer() {
    const recipientInput = document.getElementById('transfer-to');
    const amountInput = document.getElementById('transfer-amount');
    const amount = parseFloat(amountInput.value);

    if (!recipientInput.value || !amount || amount <= 0) {
        showToast('Error', 'Por favor ingresa un destinatario y una cantidad válida.', 'error');
        return;
    }

    if (amount > state.balance) {
        showToast('Fondos Insuficientes', 'No tienes suficiente saldo para esta operación.', 'error');
        return;
    }

    // Efecto de Sonido
    try {
        const synth = new Tone.PolySynth(Tone.Synth).toDestination();
        synth.triggerAttackRelease(["C5", "E5", "G5"], "8n");
    } catch (e) { 
        console.log("Audio no listo"); 
    }

    // Actualización Lógica
    state.balance -= amount;
    const newTx = {
        id: Date.now(),
        type: 'expense',
        name: `Transferencia a ${recipientInput.value}`,
        date: 'Ahora',
        amount: amount,
        icon: 'send'
    };
    state.transactions.unshift(newTx);

    // Actualización de UI
    animateValue("total-balance", state.balance + amount, state.balance, 1000);
    renderTransactions(state.transactions);
    
    // Actualizar Estadísticas
    const expenseStat = document.getElementById('stat-expense');
    let currentExpense = parseFloat(expenseStat.innerText.replace(/,/g, ''));
    animateValue("stat-expense", currentExpense, currentExpense + amount, 1000);

    // Resetear Inputs
    recipientInput.value = '';
    amountInput.value = '';

    showToast('Transferencia Exitosa', `Has enviado €${amount} a ${newTx.name.split(' a ')[1]}.`, 'success');
}
