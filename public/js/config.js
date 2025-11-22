// Configuración de la API
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000/api' 
    : '/api';

// Función para obtener el token
function getToken() {
    return localStorage.getItem('token');
}

// Función para obtener el usuario actual
function getCurrentUser() {
    const userStr = localStorage.getItem('usuario');
    return userStr ? JSON.parse(userStr) : null;
}

// Función para guardar sesión
function saveSession(token, usuario) {
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
}

// Función para cerrar sesión
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    window.location.href = '/';
}

// Función para hacer peticiones autenticadas
async function fetchAuth(url, options = {}) {
    const token = getToken();
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        ...options,
        headers
    });

    // Si el token es inválido, cerrar sesión
    if (response.status === 401) {
        logout();
        throw new Error('Sesión expirada');
    }

    return response;
}

// Función para verificar autenticación
async function verificarAuth() {
    const token = getToken();
    const usuario = getCurrentUser();

    if (!token || !usuario) {
        window.location.href = '/';
        return null;
    }

    try {
        const response = await fetchAuth(`${API_URL}/auth/verificar`);
        if (!response.ok) {
            logout();
            return null;
        }
        return usuario;
    } catch (error) {
        logout();
        return null;
    }
}

// Función para mostrar alertas
function mostrarAlerta(mensaje, tipo = 'error') {
    const alertDiv = document.getElementById('alertMessage');
    if (!alertDiv) return;

    alertDiv.textContent = mensaje;
    alertDiv.className = `alert alert-${tipo}`;
    alertDiv.style.display = 'block';

    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 5000);
}

// Función para extraer ID de video de YouTube
function getYouTubeID(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

// Función para crear embed de YouTube
function createYouTubeEmbed(url) {
    const videoId = getYouTubeID(url);
    if (!videoId) return url;
    return `https://www.youtube.com/embed/${videoId}`;
}

// Función para formatear fecha
function formatearFecha(fecha) {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
