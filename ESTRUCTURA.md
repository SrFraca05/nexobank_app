# Estructura del Proyecto NexoBank

## 📂 Organización de Archivos

El proyecto ha sido estructurado de forma profesional con la siguiente organización:

```
PruebaWeb/
│
├── index.html                  # Landing Page (NexoBank Original)
├── dashboard.html              # Dashboard de la aplicación (Original Backup 1)
├── login.html                  # Página de inicio de sesión
├── ESTRUCTURA.md               # Organización del proyecto
├── README.md                   # Documentación del proyecto
│
├── css/                        # Hojas de estilo
│   └── styles.css              # Estilos personalizados
│
├── js/                         # JavaScript modularizado
│   ├── config.js               # Configuración de la aplicación
│   ├── state.js                # Estado de la aplicación
│   ├── utils.js                # Funciones utilitarias
│   ├── ui.js                   # Funciones de interfaz
│   └── app.js                  # Punto de entrada
│
└── assets/                     # Recursos multimedia
    └── images/                 # Imágenes
        └── .gitkeep            # Placeholder para avatar

```

## ✅ Archivos Creados

### HTML

- ✅ `index.html` - Landing Page principal con estética NexoBank.
- ✅ `dashboard.html` - Vista principal del usuario (antiguo index.html).
- ✅ `login.html` - Sistema de acceso.

### CSS

- ✅ `css/styles.css` - Estilos globales, efectos glass, animaciones, estilos de transacciones premium
- ✅ `js/config.js` - Configuración de la aplicación (constantes, colores)
- ✅ `js/state.js` - Estado global (balance, transacciones)
- ✅ `js/utils.js` - Funciones auxiliares (formateo, animaciones, toast)
- ✅ `js/ui.js` - Renderizado de UI (transacciones con diseño premium, filtros, transferencias)
- ✅ `js/app.js` - Inicialización de la aplicación

### Documentación

- ✅ `README.md` - Documentación completa del proyecto

## 🎯 Ventajas de esta Estructura

### 1. **Separación de Responsabilidades**

- HTML: Estructura y contenido
- CSS: Presentación y estilos
- JS: Lógica y funcionalidad

### 2. **Mantenibilidad**

- Código organizado por función
- Fácil de encontrar y modificar
- Comentarios descriptivos

### 3. **Escalabilidad**

- Fácil añadir nuevas características
- Módulos independientes
- Reutilización de código

### 4. **Profesionalismo**

- Estructura estándar de la industria
- Código limpio y documentado
- Buenas prácticas de desarrollo

## 🚀 Cómo Usar

### Opción 1: Abrir directamente

```
Doble clic en index.html
```

### Opción 2: Servidor local (recomendado)

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (si tienes http-server)
npx http-server

# Con PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

## 📝 Próximos Pasos

1. **Reemplazar Avatar**: Añade una imagen real en `assets/images/avatar.jpg`
2. **Personalizar Colores**: Edita `js/config.js` para cambiar el tema
3. **Añadir Transacciones**: Modifica `js/state.js` con tus datos
4. **Optimizar**: Considera minificar CSS/JS para producción

## 🔧 Modificaciones Comunes

### Cambiar Colores del Tema

Edita `js/config.js`:

```javascript
colors: {
    nexo: {
        orange: '#tu-color-aqui',
        // ...
    }
}
```

### Añadir Nueva Transacción

Edita `js/state.js`:

```javascript
transactions: [
    { id: 8, type: 'income', name: 'Nueva Transacción', ... },
    // ...
]
```

### Modificar Estilos

Edita `css/styles.css` para cambios globales

## ✨ Características Implementadas

- ✅ Dashboard interactivo
- ✅ Tarjeta 3D con animación de volteo
- ✅ Sistema de transferencias con validación
- ✅ Panel de Acciones Rápidas (Préstamos, Ingresos, etc.)
- ✅ Filtrado de transacciones
- ✅ Notificaciones toast
- ✅ Animaciones suaves
- ✅ Efectos de sonido (Tone.js)
- ✅ Diseño responsive
- ✅ Tema oscuro premium

## 📚 Tecnologías

- HTML5
- Bootstrap 5
- JavaScript ES6+
- Tone.js (audio)
- Google Fonts
- Material Symbols

---

**¡Proyecto estructurado y listo para trabajar!** 🎉
