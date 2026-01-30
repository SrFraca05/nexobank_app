/**
 * Configuración de la Aplicación
 * Configuración del tema Bootstrap 5 y constantes de la app
 */

// Constantes de la App
const APP_CONFIG = {
  name: "NexoBank",
  version: "1.0.0",
  theme: {
    colors: {
      primary: "#ff6b00", // Naranja Nexo
      primaryHover: "#ff8533", // Naranja Nexo Hover
      dark: "#050505", // Fondo
      card: "#1a1a1a", // Fondo de Tarjeta
      accent: "#ff4d00", // Color de Acento
    },
  },
};

// Exportar para uso en otros módulos
if (typeof module !== "undefined" && module.exports) {
  module.exports = APP_CONFIG;
}
