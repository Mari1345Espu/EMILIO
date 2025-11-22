document.addEventListener('DOMContentLoaded', () => {
    // Si ya está logueado, redirigir a su dashboard
    const usuario = getCurrentUser();
    if (usuario) {
        redirigirSegunRol(usuario.rol);
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const btnLogin = document.getElementById('btnLogin');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const usuario = document.getElementById('usuario').value.trim();
        const password = document.getElementById('password').value;

        if (!usuario || !password) {
            mostrarAlerta('Por favor completa todos los campos', 'error');
            return;
        }

        // Deshabilitar botón
        btnLogin.disabled = true;
        btnLogin.textContent = 'Ingresando...';

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ usuario, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Error al iniciar sesión');
            }

            // Guardar sesión
            saveSession(data.token, data.usuario);

            // Mostrar mensaje de éxito
            mostrarAlerta('¡Bienvenido! Redirigiendo...', 'success');

            // Redirigir según el rol
            setTimeout(() => {
                redirigirSegunRol(data.usuario.rol);
            }, 1000);

        } catch (error) {
            console.error('Error en login:', error);
            mostrarAlerta(error.message || 'Error al iniciar sesión', 'error');
            btnLogin.disabled = false;
            btnLogin.textContent = 'Ingresar';
        }
    });
});
