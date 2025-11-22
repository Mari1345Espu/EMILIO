// Protección de rutas - verificar si el usuario tiene acceso
async function protegerRuta(rolesPermitidos) {
    const usuario = await verificarAuth();
    
    if (!usuario) {
        return false;
    }

    if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) {
        mostrarAlerta('No tienes permisos para acceder a esta página', 'error');
        // Redirigir al dashboard correcto según el rol
        setTimeout(() => {
            redirigirSegunRol(usuario.rol);
        }, 2000);
        return false;
    }

    return usuario;
}

// Redirigir según el rol del usuario
function redirigirSegunRol(rol) {
    switch(rol) {
        case 'profesor':
            window.location.href = '/profesores.html';
            break;
        case 'estudiante':
            window.location.href = '/estudiantes.html';
            break;
        case 'administrador':
            window.location.href = '/admin.html';
            break;
        default:
            logout();
    }
}
