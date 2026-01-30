# NexoBank - Banking Dashboard

Una aplicación web moderna de banca digital construida con HTML5, Bootstrap 5 y JavaScript vanilla.

## 📁 Estructura del Proyecto

```
PruebaWeb/
│
├── index.html              # Landing Page (NexoBank Original)
├── dashboard.html          # Dashboard de la aplicación (Original Backup 1)
├── login.html              # Página de login
│
├── css/                    # Estilos
│   └── styles.css          # Estilos personalizados
│
├── js/                     # JavaScript
│   ├── config.js           # Configuración de la aplicación
│   ├── auth.js             # Sistema de autenticación
│   ├── state.js            # Estado de la aplicación
│   ├── utils.js            # Funciones utilitarias
│   ├── ui.js               # Funciones de UI
│   └── app.js              # Punto de entrada principal
│
├── assets/                 # Recursos
│   └── images/             # Imágenes
│
├── README.md               # Este archivo
├── LOGIN.md                # Documentación del sistema de login
└── ESTRUCTURA.md           # Guía de estructura del proyecto
```

## 🚀 Características

- ✨ **Diseño Moderno**: Interfaz oscura con efectos glassmorphism
- 🔐 **Sistema de Login**: Autenticación completa con sesiones
- 💳 **Tarjeta Interactiva**: Tarjeta de crédito 3D con animación de volteo
- 💸 **Transferencias Rápidas**: Sistema de transferencias con validación
- 📋 **Historial Premium**: Listado de movimientos con diseño visual avanzado y animaciones
- 📊 **Estadísticas en Tiempo Real**: Visualización de ingresos, gastos y ahorros
- 👤 **Gestión de Usuario**: Menú de perfil con logout
- 🔔 **Notificaciones Toast**: Sistema de notificaciones elegante
- ⚡ **Acciones Rápidas**: Botones de acceso directo para operaciones comunes (Enviar, Préstamos, etc.)
- 🎵 **Efectos de Sonido**: Feedback auditivo con Tone.js
- 📱 **Responsive**: Adaptado para todos los dispositivos

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **Bootstrap 5**: Framework CSS moderno
- **JavaScript (ES6+)**: Lógica de la aplicación
- **Tone.js**: Efectos de sonido
- **Google Fonts**: Tipografía Space Grotesk
- **Material Symbols**: Iconografía

## 📦 Instalación

1. Clona o descarga este repositorio
2. Abre `index.html` en tu navegador para ver la Landing Page
3. Haz clic en "Entrar" para ir a `login.html` e ingresa las credenciales
4. ¡Listo! No requiere instalación de dependencias

### 🔐 Credenciales de Demo

Para acceder al dashboard, usa cualquiera de estas credenciales:

**Opción 1:**

- Usuario: `demo`
- Contraseña: `1234`

**Opción 2:**

- Usuario: `alex`
- Contraseña: `1234`

> 📖 Para más información sobre el sistema de login, consulta [LOGIN.md](LOGIN.md)

## 💻 Uso

### Login

1. Abre `login.html` en tu navegador
2. Ingresa las credenciales de demo
3. Haz clic en "Iniciar Sesión"
4. Serás redirigido al dashboard automáticamente

### Navegación

- **Dashboard**: Vista principal con balance y transacciones
- **Tarjetas**: Haz clic en la tarjeta para ver el reverso
- **Estadísticas**: Visualiza tus métricas financieras
- **Perfil**: Haz clic en tu avatar para ver opciones y cerrar sesión

### Transferencias

1. Ingresa el nombre del destinatario
2. Especifica la cantidad a transferir
3. Haz clic en "Enviar Fondos"
4. Recibe confirmación con efecto de sonido

### Filtros de Transacciones

- **Todos**: Muestra todas las transacciones
- **Ingresos**: Solo transacciones de entrada
- **Gastos**: Solo transacciones de salida

## 🎨 Personalización

### Colores

Edita las variables en `js/config.js`:

```javascript
colors: {
    nexo: {
        black: '#0a0a0a',
        dark: '#121212',
        card: '#1a1a1a',
        orange: '#ff6b00',
        orangeHover: '#ff8533',
        accent: '#ff4d00'
    }
}
```

### Transacciones

Modifica el estado inicial en `js/state.js`:

```javascript
const state = {
  balance: 24580.5,
  transactions: [
    // Añade tus transacciones aquí
  ],
};
```

## 📝 Estructura de Código

### Separación de Responsabilidades

- **config.js**: Configuración de la aplicación y constantes
- **state.js**: Estado global de la aplicación
- **utils.js**: Funciones auxiliares (formateo, animaciones)
- **ui.js**: Renderizado y actualización de UI
- **app.js**: Inicialización y orquestación

### Funciones Principales

- `formatMoney()`: Formatea números como moneda
- `animateValue()`: Anima valores numéricos
- `renderTransactions()`: Renderiza lista de transacciones
- `handleTransfer()`: Procesa transferencias
- `showToast()`: Muestra notificaciones

## 🌐 Compatibilidad

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo y personal.

## 👨‍💻 Autor

Desarrollado como proyecto de demostración de desarrollo web moderno.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**NexoBank** - Banca del Futuro 🚀
