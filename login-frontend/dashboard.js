
const urlParams = new URLSearchParams(window.location.search);
const usuario = urlParams.get('usuario');

// Mostrar el nombre de usuario
document.getElementById('nombreUsuario').textContent = usuario || 'Usuario';

// Función para cerrar sesión
document.getElementById('logoutBtn').addEventListener('click', () => {
    // Redirigir al login
    window.location.href = 'index.html';
});