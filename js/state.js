/**
 * Gestión del Estado de la Aplicación
 * Gestiona el estado global de la aplicación bancaria
 */

const state = {
    balance: 24580.50,
    transactions: [
        { id: 1, type: 'expense', name: 'Suscripción Netflix', date: 'Hoy, 10:30 AM', amount: 15.99, icon: 'movie' },
        { id: 2, type: 'income', name: 'Nómina Mensual', date: 'Ayer, 09:00 AM', amount: 3200.00, icon: 'work' },
        { id: 3, type: 'expense', name: 'Supermercado Central', date: '23 Nov, 18:45 PM', amount: 142.50, icon: 'shopping_cart' },
        { id: 4, type: 'expense', name: 'Viaje Uber', date: '22 Nov, 23:15 PM', amount: 24.30, icon: 'local_taxi' },
        { id: 5, type: 'income', name: 'Transferencia Recibida', date: '20 Nov, 14:20 PM', amount: 150.00, icon: 'payments' },
        { id: 6, type: 'expense', name: 'Café Starbucks', date: '19 Nov, 08:15 AM', amount: 5.75, icon: 'coffee' },
        { id: 7, type: 'expense', name: 'Gasolinera Shell', date: '18 Nov, 19:30 PM', amount: 65.00, icon: 'local_gas_station' },
        { id: 8, type: 'expense', name: 'Spotify Premium', date: '17 Nov, 09:00 AM', amount: 9.99, icon: 'music_note' },
        { id: 9, type: 'expense', name: 'Gimnasio CityFit', date: '16 Nov, 17:30 PM', amount: 45.00, icon: 'fitness_center' },
        { id: 10, type: 'income', name: 'Devolución Amazon', date: '15 Nov, 11:20 AM', amount: 34.99, icon: 'shopping_bag' },
        { id: 11, type: 'expense', name: 'Cena Restaurante', date: '14 Nov, 21:00 PM', amount: 85.50, icon: 'restaurant' },
        { id: 12, type: 'expense', name: 'Farmacia', date: '12 Nov, 16:15 PM', amount: 23.40, icon: 'local_pharmacy' },
        { id: 13, type: 'income', name: 'Freelance Design', date: '10 Nov, 10:00 AM', amount: 450.00, icon: 'brush' },
        { id: 14, type: 'expense', name: 'Apple Store', date: '08 Nov, 15:30 PM', amount: 1299.00, icon: 'phone_iphone' }
    ]
};
