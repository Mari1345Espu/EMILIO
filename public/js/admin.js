let contenidos = [];
let usuarios = [];

document.addEventListener('DOMContentLoaded', async () => {
    // Proteger ruta - solo administradores
    const usuario = await protegerRuta(['administrador']);
    if (!usuario) return;

    // Mostrar nombre del usuario
    document.getElementById('userName').textContent = usuario.nombre;

    // Cargar datos
    await cargarContenidos();
    await cargarUsuarios();

    // Mostrar sección de inicio
    mostrarSeccion('inicio');

    // Configurar navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const seccion = link.dataset.seccion;
            mostrarSeccion(seccion);
        });
    });

    // Form handlers
    document.getElementById('formContenido').addEventListener('submit', guardarContenido);
    document.getElementById('formUsuario').addEventListener('submit', guardarUsuario);
    
    // Mostrar/ocultar campos según tipo de contenido
    document.getElementById('contenidoTipo').addEventListener('change', (e) => {
        const tipo = e.target.value;
        document.getElementById('campoUrl').style.display = tipo === 'video' ? 'block' : 'none';
        document.getElementById('campoTexto').style.display = ['texto', 'guia'].includes(tipo) ? 'block' : 'none';
    });
});

async function cargarContenidos() {
    try {
        const response = await fetchAuth(`${API_URL}/contenido`);
        if (response.ok) {
            contenidos = await response.json();
        }
    } catch (error) {
        console.error('Error cargando contenidos:', error);
    }
}

async function cargarUsuarios() {
    try {
        const response = await fetchAuth(`${API_URL}/usuarios`);
        if (response.ok) {
            usuarios = await response.json();
        }
    } catch (error) {
        console.error('Error cargando usuarios:', error);
    }
}

function mostrarSeccion(seccion) {
    const contenidoDiv = document.getElementById('contenidoDinamico');
    
    switch(seccion) {
        case 'inicio':
            contenidoDiv.innerHTML = generarDashboard();
            break;
        case 'contenidos':
            contenidoDiv.innerHTML = generarSeccionContenidos();
            break;
        case 'usuarios':
            contenidoDiv.innerHTML = generarSeccionUsuarios();
            break;
    }
}

function generarDashboard() {
    const totalContenidos = contenidos.length;
    const totalUsuarios = usuarios.length;
    const contenidosActivos = contenidos.filter(c => c.activo).length;
    const usuariosActivos = usuarios.filter(u => u.activo).length;

    return `
        <div class="content-section">
            <h2>📊 Estadísticas de la Plataforma</h2>
            <p>Resumen general de usuarios y contenido</p>
        </div>

        <div class="cards-grid">
            <div class="card" style="border-left: 4px solid #2d5016">
                <h3>📚 Contenidos</h3>
                <p style="font-size: 32px; font-weight: bold; color: #2d5016; margin: 10px 0;">${totalContenidos}</p>
                <p>${contenidosActivos} activos</p>
            </div>

            <div class="card" style="border-left: 4px solid #4a7c2c">
                <h3>👥 Usuarios</h3>
                <p style="font-size: 32px; font-weight: bold; color: #4a7c2c; margin: 10px 0;">${totalUsuarios}</p>
                <p>${usuariosActivos} activos</p>
            </div>

            <div class="card" style="border-left: 4px solid #66bb6a">
                <h3>👨‍🏫 Profesores</h3>
                <p style="font-size: 32px; font-weight: bold; color: #66bb6a; margin: 10px 0;">
                    ${usuarios.filter(u => u.rol === 'profesor' && u.activo).length}
                </p>
                <p>Registrados</p>
            </div>

            <div class="card" style="border-left: 4px solid #81c784">
                <h3>🎓 Estudiantes</h3>
                <p style="font-size: 32px; font-weight: bold; color: #81c784; margin: 10px 0;">
                    ${usuarios.filter(u => u.rol === 'estudiante' && u.activo).length}
                </p>
                <p>Registrados</p>
            </div>
        </div>

        <div class="content-section" style="margin-top: 20px;">
            <h3>🚀 Acciones Rápidas</h3>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="btn btn-primary" onclick="document.querySelector('[data-seccion=&quot;contenidos&quot;]').click(); setTimeout(() => abrirModalContenido(), 100)">
                    ➕ Nuevo Contenido
                </button>
                <button class="btn btn-primary" onclick="document.querySelector('[data-seccion=&quot;usuarios&quot;]').click(); setTimeout(() => abrirModalUsuario(), 100)">
                    ➕ Nuevo Usuario
                </button>
            </div>
        </div>
    `;
}

function generarSeccionContenidos() {
    return `
        <div class="content-section">
            <h2>📚 Gestión de Contenido</h2>
            <div class="admin-controls">
                <button class="btn btn-primary" onclick="abrirModalContenido()">
                    ➕ Nuevo Contenido
                </button>
                <button class="btn btn-secondary" onclick="cargarContenidos().then(() => mostrarSeccion('contenidos'))">
                    🔄 Actualizar
                </button>
            </div>
        </div>

        <div class="search-filter-bar">
            <div class="search-box">
                <input 
                    type="text" 
                    id="searchContenido" 
                    placeholder="Buscar por título o descripción..." 
                    onkeyup="filtrarContenidos()"
                >
            </div>
            <div class="filter-group">
                <select id="filterTipo" onchange="filtrarContenidos()">
                    <option value="">Todos los tipos</option>
                    <option value="video">Videos</option>
                    <option value="documento">Documentos</option>
                    <option value="texto">Textos</option>
                    <option value="guia">Guías</option>
                </select>
                
                <select id="filterAudiencia" onchange="filtrarContenidos()">
                    <option value="">Todas las audiencias</option>
                    <option value="profesor">Profesores</option>
                    <option value="estudiante">Estudiantes</option>
                    <option value="ambos">Ambos</option>
                </select>
                
                <select id="filterCategoria" onchange="filtrarContenidos()">
                    <option value="">Todas las categorías</option>
                    <optgroup label="Profesores">
                        <option value="neurodivergencias">Neurodivergencias</option>
                        <option value="alertas">Señales de Alerta</option>
                        <option value="trastornos">Trastornos</option>
                        <option value="etica">Ética</option>
                        <option value="estres">Estrés</option>
                        <option value="emociones">Emociones</option>
                        <option value="disciplina">Disciplina</option>
                    </optgroup>
                    <optgroup label="Estudiantes">
                        <option value="derechos">Derechos</option>
                        <option value="deberes">Deberes</option>
                        <option value="conducto">Conducto</option>
                        <option value="tips">Tips</option>
                        <option value="normas">Normas</option>
                    </optgroup>
                </select>
                
                <select id="filterEstado" onchange="filtrarContenidos()">
                    <option value="">Todos los estados</option>
                    <option value="activo">Activos</option>
                    <option value="inactivo">Inactivos</option>
                </select>
            </div>
            <button class="clear-filters" onclick="limpiarFiltros()">
                🔄 Limpiar Filtros
            </button>
        </div>

        <div class="content-section">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Título</th>
                            <th>Tipo</th>
                            <th>Categoría</th>
                            <th>Audiencia</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaContenidos">
                        ${generarFilasContenido(contenidos)}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function generarFilasContenido(contenidosFiltrados) {
    if (contenidosFiltrados.length === 0) {
        return `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--gris-texto);">
                    <div>🔍 No se encontraron contenidos con los filtros seleccionados</div>
                </td>
            </tr>
        `;
    }
    
    return contenidosFiltrados.map(c => `
        <tr>
            <td><strong>${c.titulo}</strong></td>
            <td><span class="badge badge-info">${c.tipo}</span></td>
            <td>${c.categoria}</td>
            <td>${c.audiencia}</td>
            <td>
                ${c.activo 
                    ? '<span class="badge badge-success">Activo</span>' 
                    : '<span class="badge badge-error">Inactivo</span>'}
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-secondary btn-small" onclick="editarContenido('${c._id}')" title="Editar">
                        ✏️
                    </button>
                    <button class="btn btn-danger btn-small" onclick="eliminarContenido('${c._id}')" title="Eliminar">
                        🗑️
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function filtrarContenidos() {
    const searchText = document.getElementById('searchContenido')?.value.toLowerCase() || '';
    const filterTipo = document.getElementById('filterTipo')?.value || '';
    const filterAudiencia = document.getElementById('filterAudiencia')?.value || '';
    const filterCategoria = document.getElementById('filterCategoria')?.value || '';
    const filterEstado = document.getElementById('filterEstado')?.value || '';

    const contenidosFiltrados = contenidos.filter(c => {
        const matchSearch = searchText === '' || 
                           c.titulo.toLowerCase().includes(searchText) || 
                           c.descripcion.toLowerCase().includes(searchText);
        const matchTipo = filterTipo === '' || c.tipo === filterTipo;
        const matchAudiencia = filterAudiencia === '' || c.audiencia === filterAudiencia;
        const matchCategoria = filterCategoria === '' || c.categoria === filterCategoria;
        const matchEstado = filterEstado === '' || 
                           (filterEstado === 'activo' && c.activo) || 
                           (filterEstado === 'inactivo' && !c.activo);

        return matchSearch && matchTipo && matchAudiencia && matchCategoria && matchEstado;
    });

    const tbody = document.getElementById('tablaContenidos');
    if (tbody) {
        tbody.innerHTML = generarFilasContenido(contenidosFiltrados);
    }
}

function limpiarFiltros() {
    document.getElementById('searchContenido').value = '';
    document.getElementById('filterTipo').value = '';
    document.getElementById('filterAudiencia').value = '';
    document.getElementById('filterCategoria').value = '';
    document.getElementById('filterEstado').value = '';
    filtrarContenidos();
}

function generarSeccionUsuarios() {
    return `
        <div class="content-section">
            <h2>👥 Gestión de Usuarios</h2>
            <div class="admin-controls">
                <button class="btn btn-primary" onclick="abrirModalUsuario()">
                    ➕ Nuevo Usuario
                </button>
                <button class="btn btn-secondary" onclick="cargarUsuarios().then(() => mostrarSeccion('usuarios'))">
                    🔄 Actualizar
                </button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Usuario</th>
                            <th>Rol</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${usuarios.map(u => `
                            <tr>
                                <td><strong>${u.nombre}</strong></td>
                                <td>${u.usuario}</td>
                                <td>
                                    <span class="badge ${u.rol === 'administrador' ? 'badge-error' : u.rol === 'profesor' ? 'badge-info' : 'badge-success'}">
                                        ${u.rol}
                                    </span>
                                </td>
                                <td>
                                    ${u.activo 
                                        ? '<span class="badge badge-success">Activo</span>' 
                                        : '<span class="badge badge-error">Inactivo</span>'}
                                </td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn-secondary btn-small" onclick="editarUsuario('${u._id}')">
                                            ✏️
                                        </button>
                                        <button class="btn btn-danger btn-small" onclick="eliminarUsuario('${u._id}')">
                                            🗑️
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Funciones de Modal
function abrirModalContenido(id = null) {
    const modal = document.getElementById('modalContenido');
    const form = document.getElementById('formContenido');
    form.reset();

    if (id) {
        const contenido = contenidos.find(c => c._id === id);
        if (contenido) {
            document.getElementById('modalContenidoTitulo').textContent = 'Editar Contenido';
            document.getElementById('contenidoId').value = contenido._id;
            document.getElementById('contenidoTitulo').value = contenido.titulo;
            document.getElementById('contenidoDescripcion').value = contenido.descripcion;
            document.getElementById('contenidoTipo').value = contenido.tipo;
            document.getElementById('contenidoAudiencia').value = contenido.audiencia;
            document.getElementById('contenidoCategoria').value = contenido.categoria;
            document.getElementById('contenidoUrl').value = contenido.url || '';
            document.getElementById('contenidoTexto').value = contenido.contenidoTexto || '';
            document.getElementById('contenidoImagenUrl').value = contenido.imagenUrl || '';
            document.getElementById('contenidoOrden').value = contenido.orden || 0;
            
            // Trigger change event para mostrar campos correctos
            document.getElementById('contenidoTipo').dispatchEvent(new Event('change'));
        }
    } else {
        document.getElementById('modalContenidoTitulo').textContent = 'Nuevo Contenido';
        document.getElementById('contenidoId').value = '';
    }

    modal.classList.add('active');
}

function abrirModalUsuario(id = null) {
    const modal = document.getElementById('modalUsuario');
    const form = document.getElementById('formUsuario');
    form.reset();

    const passwordField = document.getElementById('campoPassword');
    const passwordInput = document.getElementById('usuarioPassword');

    if (id) {
        const usuario = usuarios.find(u => u._id === id);
        if (usuario) {
            document.getElementById('modalUsuarioTitulo').textContent = 'Editar Usuario';
            document.getElementById('usuarioId').value = usuario._id;
            document.getElementById('usuarioNombre').value = usuario.nombre;
            document.getElementById('usuarioUsuario').value = usuario.usuario;
            document.getElementById('usuarioRol').value = usuario.rol;
            
            // La contraseña no es requerida al editar
            passwordField.style.display = 'none';
            passwordInput.required = false;
        }
    } else {
        document.getElementById('modalUsuarioTitulo').textContent = 'Nuevo Usuario';
        document.getElementById('usuarioId').value = '';
        passwordField.style.display = 'block';
        passwordInput.required = true;
    }

    modal.classList.add('active');
}

function cerrarModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// CRUD Contenido
async function guardarContenido(e) {
    e.preventDefault();

    const id = document.getElementById('contenidoId').value;
    const data = {
        titulo: document.getElementById('contenidoTitulo').value,
        descripcion: document.getElementById('contenidoDescripcion').value,
        tipo: document.getElementById('contenidoTipo').value,
        audiencia: document.getElementById('contenidoAudiencia').value,
        categoria: document.getElementById('contenidoCategoria').value,
        url: document.getElementById('contenidoUrl').value,
        contenidoTexto: document.getElementById('contenidoTexto').value,
        imagenUrl: document.getElementById('contenidoImagenUrl').value,
        orden: parseInt(document.getElementById('contenidoOrden').value)
    };

    try {
        const url = id ? `${API_URL}/contenido/${id}` : `${API_URL}/contenido`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetchAuth(url, {
            method,
            body: JSON.stringify(data)
        });

        if (response.ok) {
            mostrarAlerta('Contenido guardado exitosamente', 'success');
            cerrarModal('modalContenido');
            await cargarContenidos();
            mostrarSeccion('contenidos');
        } else {
            const error = await response.json();
            throw new Error(error.message);
        }
    } catch (error) {
        mostrarAlerta(error.message || 'Error guardando contenido', 'error');
    }
}

function editarContenido(id) {
    abrirModalContenido(id);
}

async function eliminarContenido(id) {
    if (!confirm('¿Estás seguro de eliminar este contenido?')) return;

    try {
        const response = await fetchAuth(`${API_URL}/contenido/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            mostrarAlerta('Contenido eliminado exitosamente', 'success');
            await cargarContenidos();
            mostrarSeccion('contenidos');
        } else {
            throw new Error('Error eliminando contenido');
        }
    } catch (error) {
        mostrarAlerta(error.message, 'error');
    }
}

// CRUD Usuarios
async function guardarUsuario(e) {
    e.preventDefault();

    const id = document.getElementById('usuarioId').value;
    const data = {
        nombre: document.getElementById('usuarioNombre').value,
        usuario: document.getElementById('usuarioUsuario').value,
        rol: document.getElementById('usuarioRol').value
    };

    // Solo incluir password si se está creando o si se cambió
    if (!id) {
        data.password = document.getElementById('usuarioPassword').value;
    }

    try {
        const url = id ? `${API_URL}/usuarios/${id}` : `${API_URL}/usuarios`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetchAuth(url, {
            method,
            body: JSON.stringify(data)
        });

        if (response.ok) {
            mostrarAlerta('Usuario guardado exitosamente', 'success');
            cerrarModal('modalUsuario');
            await cargarUsuarios();
            mostrarSeccion('usuarios');
        } else {
            const error = await response.json();
            throw new Error(error.message);
        }
    } catch (error) {
        mostrarAlerta(error.message || 'Error guardando usuario', 'error');
    }
}

function editarUsuario(id) {
    abrirModalUsuario(id);
}

async function eliminarUsuario(id) {
    if (!confirm('¿Estás seguro de desactivar este usuario?')) return;

    try {
        const response = await fetchAuth(`${API_URL}/usuarios/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            mostrarAlerta('Usuario desactivado exitosamente', 'success');
            await cargarUsuarios();
            mostrarSeccion('usuarios');
        } else {
            throw new Error('Error desactivando usuario');
        }
    } catch (error) {
        mostrarAlerta(error.message, 'error');
    }
}
