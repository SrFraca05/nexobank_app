# Sistema de Login - NexoBank

## 🔐 Descripción

Sistema de autenticación completo para NexoBank con diseño premium que coincide con el estilo de la aplicación principal.

## ✨ Características

### Página de Login (`login.html`)

- ✅ **Diseño Glassmorphism**: Efecto de vidrio esmerilado premium
- ✅ **Animaciones de Fondo**: Gradientes animados con efecto glow
- ✅ **Validación de Credenciales**: Sistema de validación en tiempo real
- ✅ **Animaciones de Error**: Shake animation cuando las credenciales son incorrectas
- ✅ **Feedback Visual**: Mensajes de éxito y error elegantes
- ✅ **Toggle de Contraseña**: Mostrar/ocultar contraseña
- ✅ **Recordar Sesión**: Opción para mantener la sesión activa
- ✅ **Social Login UI**: Botones para Google y GitHub (UI only)
- ✅ **Responsive**: Adaptado para todos los dispositivos

### Sistema de Autenticación (`js/auth.js`)

- ✅ **Gestión de Sesiones**: LocalStorage y SessionStorage
- ✅ **Protección de Rutas**: Redirección automática según estado de auth
- ✅ **Usuarios Demo**: Sistema de usuarios de prueba
- ✅ **Logout Funcional**: Cierre de sesión completo
- ✅ **Persistencia**: Mantener sesión entre recargas

### Dashboard Protegido (`index.html`)

- ✅ **Menú de Usuario**: Dropdown con opciones de perfil
- ✅ **Logout Button**: Botón de cerrar sesión integrado
- ✅ **Datos Personalizados**: Muestra nombre y email del usuario
- ✅ **Avatar Dinámico**: Genera avatar basado en el nombre

## 🚀 Uso

### Credenciales de Demo

El sistema incluye dos usuarios de prueba:

**Usuario 1:**

- Usuario: `demo`
- Contraseña: `1234`

**Usuario 2:**

- Usuario: `alex`
- Contraseña: `1234`

### Flujo de Autenticación

1. **Acceso Inicial**: Al abrir `index.html` sin sesión, redirige a `login.html`
2. **Login**: Ingresa credenciales y haz clic en "Iniciar Sesión"
3. **Validación**: El sistema valida las credenciales
4. **Redirección**: Si son correctas, redirige al dashboard
5. **Sesión Activa**: El usuario permanece logueado según la opción "Recordarme"

### Cerrar Sesión

1. Haz clic en el avatar en la esquina superior derecha
2. Se abre un menú dropdown
3. Haz clic en "Cerrar Sesión"
4. Redirige automáticamente a la página de login

## 📂 Archivos del Sistema

```
PruebaWeb/
├── login.html              # Página de login
├── index.html              # Dashboard (protegido)
└── js/
    ├── auth.js             # Lógica de autenticación
    ├── app.js              # Inicialización (actualizado)
    └── utils.js            # Utilidades (actualizado)
```

## 🔧 Funciones Principales

### `auth.js`

```javascript
// Validar login
handleLogin(event);

// Verificar autenticación
checkAuth();

// Cerrar sesión
logout();

// Obtener usuario actual
getCurrentUser();

// Toggle visibilidad de contraseña
togglePassword();

// Mostrar errores
showLoginError(message);

// Mostrar éxito
showLoginSuccess(name);
```

### `app.js`

```javascript
// Actualizar UI con datos del usuario
updateUserDisplay(user);
```

### `utils.js`

```javascript
// Toggle menú de usuario
toggleUserMenu();
```

## 🎨 Personalización

### Añadir Nuevos Usuarios

Edita `js/auth.js`:

```javascript
const DEMO_USERS = {
  demo: { password: "1234", name: "Alex Morgan", email: "demo@nexobank.com" },
  alex: { password: "1234", name: "Alex Morgan", email: "alex@nexobank.com" },
  // Añade más usuarios aquí
  nuevo: {
    password: "pass",
    name: "Nuevo Usuario",
    email: "nuevo@nexobank.com",
  },
};
```

### Cambiar Estilo del Login

Edita `login.html` y modifica las clases de Bootstrap o añade estilos personalizados en `css/styles.css`.

### Integrar Backend Real

Para conectar con un backend real:

1. Reemplaza `DEMO_USERS` con una llamada a API
2. Modifica `handleLogin()` para hacer fetch a tu endpoint
3. Actualiza la gestión de tokens según tu sistema

```javascript
async function handleLogin(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("https://tu-api.com/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("nexobank_token", data.token);
      window.location.href = "index.html";
    } else {
      showLoginError(data.message);
    }
  } catch (error) {
    showLoginError("Error de conexión");
  }
}
```

## 🔒 Seguridad

### Consideraciones Actuales

⚠️ **Este es un sistema de demostración**. Para producción:

1. **NO almacenar contraseñas en texto plano**
2. **Usar HTTPS** siempre
3. **Implementar tokens JWT** o similar
4. **Añadir rate limiting** para prevenir ataques de fuerza bruta
5. **Validar en el servidor**, no solo en el cliente
6. **Usar hashing** (bcrypt, Argon2) para contraseñas
7. **Implementar 2FA** para mayor seguridad
8. **Añadir CSRF protection**

### Mejoras Recomendadas

```javascript
// Ejemplo de mejora con hash (requiere backend)
const hashedPassword = await bcrypt.hash(password, 10);

// Ejemplo con JWT
const token = jwt.sign({ userId: user.id }, SECRET_KEY, { expiresIn: "24h" });

// Ejemplo de validación de token
const decoded = jwt.verify(token, SECRET_KEY);
```

## 📱 Responsive Design

El sistema de login es completamente responsive:

- **Desktop**: Vista completa con todos los elementos
- **Tablet**: Adaptación de espaciados
- **Mobile**: Optimizado para pantallas pequeñas

## 🎯 Testing

### Casos de Prueba

1. ✅ Login con credenciales correctas
2. ✅ Login con credenciales incorrectas
3. ✅ Toggle de visibilidad de contraseña
4. ✅ Checkbox "Recordarme"
5. ✅ Logout desde el dashboard
6. ✅ Persistencia de sesión al recargar
7. ✅ Redirección automática si ya está logueado
8. ✅ Redirección automática si no está logueado

## 🐛 Troubleshooting

### El login no funciona

- Verifica que estés usando las credenciales correctas (`demo` / `1234`)
- Abre la consola del navegador para ver errores
- Verifica que todos los archivos JS estén cargados

### No redirige al dashboard

- Verifica que `auth.js` esté cargado antes que `app.js`
- Revisa la consola para errores de JavaScript
- Asegúrate de que localStorage esté habilitado

### El logout no funciona

- Verifica que la función `logout()` esté definida en `auth.js`
- Revisa que el botón tenga el onclick correcto
- Comprueba la consola para errores

## 📚 Recursos Adicionales

- [Bootstrap 5](https://getbootstrap.com/)
- [Material Symbols](https://fonts.google.com/icons)
- [Web Authentication API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)
- [JWT.io](https://jwt.io/)

---

**Sistema de Login NexoBank** - Seguro, Elegante, Funcional 🔐
