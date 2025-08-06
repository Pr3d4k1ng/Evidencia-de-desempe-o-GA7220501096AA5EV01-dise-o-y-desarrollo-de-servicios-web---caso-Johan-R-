document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const usuario = document.getElementById('usuario').value;
    const contraseña = document.getElementById('contraseña').value;
    const messageDiv = document.getElementById('message');
    const loginBtn = document.getElementById('loginBtn');
    
    // Limpiar mensajes anteriores
    messageDiv.textContent = '';
    messageDiv.className = 'message';
    loginBtn.disabled = true;
    loginBtn.textContent = 'Cargando...';
    
    try {
        const response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ usuario, contraseña })
        });
        
        const data = await response.json();
        

if (!response.ok) {
    throw new Error(data.message || 'Error en la autenticación');
}

// Login exitoso
messageDiv.textContent = '¡Login exitoso! Redirigiendo...';
messageDiv.className = 'message success';

// Redirigir al dashboard después de 2 segundos
setTimeout(() => {
    window.location.href = `dashboard.html?usuario=${encodeURIComponent(data.usuario.usuario)}`;
}, 2000);
        
    } catch (error) {
        console.error('Error:', error);
        messageDiv.textContent = error.message;
        messageDiv.className = 'message error';
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Ingresar';
    }
});