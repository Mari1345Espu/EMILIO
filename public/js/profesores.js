let contenidos = [];

document.addEventListener('DOMContentLoaded', async () => {
    // Proteger ruta - solo profesores y admins
    const usuario = await protegerRuta(['profesor', 'administrador']);
    if (!usuario) return;

    // Mostrar nombre del usuario
    document.getElementById('userName').textContent = usuario.nombre;

    // Cargar contenidos
    await cargarContenidos();

    // Mostrar sección de inicio
    mostrarSeccion('inicio');

    // Configurar navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Actualizar clase active
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Mostrar sección
            const seccion = link.dataset.seccion;
            mostrarSeccion(seccion);
        });
    });
});

async function cargarContenidos() {
    try {
        const response = await fetchAuth(`${API_URL}/contenido?audiencia=profesor`);
        if (response.ok) {
            contenidos = await response.json();
        }
    } catch (error) {
        console.error('Error cargando contenidos:', error);
    }
}

function mostrarSeccion(seccion) {
    const contenidoDiv = document.getElementById('contenidoDinamico');
    
    if (seccion === 'inicio') {
        contenidoDiv.innerHTML = generarInicio();
    } else {
        contenidoDiv.innerHTML = generarSeccionContenido(seccion);
    }
}

function generarInicio() {
    const categorias = [
        { id: 'neurodivergencias', titulo: 'Neurodivergencias', icono: '🧠', descripcion: 'Comprende las diferentes formas de procesar información' },
        { id: 'alertas', titulo: 'Señales de Alerta', icono: '⚠️', descripcion: 'Identifica indicadores tempranos en estudiantes' },
        { id: 'trastornos', titulo: 'Trastornos de Aprendizaje', icono: '📚', descripcion: 'Dislexia, Disgrafía, Discalculia y más' },
        { id: 'etica', titulo: 'Tratamiento Ético', icono: '⚖️', descripcion: 'Principios para una educación respetuosa' },
        { id: 'estres', titulo: 'Manejo del Estrés', icono: '🧘', descripcion: 'Técnicas de autocuidado docente' },
        { id: 'emociones', titulo: 'Educación Emocional', icono: '❤️', descripcion: 'Regulación emocional y respiración' },
        { id: 'disciplina', titulo: 'Disciplina Positiva', icono: '👥', descripcion: 'Límites con respeto y empatía' }
    ];

    return `
        <div class="content-section">
            <h2>Panel de Formación Docente</h2>
            <p>Bienvenido/a al espacio de formación continua. Aquí encontrarás material especializado para apoyar tu labor educativa y promover un ambiente de convivencia positiva.</p>
        </div>

        <div class="cards-grid">
            ${categorias.map(cat => `
                <div class="card" onclick="document.querySelector('[data-seccion=&quot;${cat.id}&quot;]').click()">
                    <h3><span style="font-size: 32px; margin-right: 10px;">${cat.icono}</span>${cat.titulo}</h3>
                    <p>${cat.descripcion}</p>
                    <span class="card-badge">Ver contenido</span>
                </div>
            `).join('')}
        </div>
    `;
}

function generarSeccionContenido(categoria) {
    const contenidosCategoria = contenidos.filter(c => c.categoria === categoria && c.activo);
    
    const titulos = {
        neurodivergencias: 'Neurodivergencias',
        alertas: 'Señales de Alerta Escolares',
        trastornos: 'Trastornos de Aprendizaje',
        etica: 'Tratamiento Ético del Estudiante',
        estres: 'Manejo del Estrés',
        emociones: 'Educación Emocional',
        disciplina: 'Disciplina Positiva'
    };

    const descripciones = {
        neurodivergencias: 'Comprende las diferentes formas en que el cerebro procesa la información y cómo apoyar a estudiantes neurodivergentes.',
        alertas: 'Aprende a identificar señales tempranas que pueden indicar dificultades en el desarrollo o bienestar de los estudiantes.',
        trastornos: 'Información detallada sobre Dislexia, Disgrafía, Discalculia y otros trastornos específicos del aprendizaje.',
        etica: 'Principios y prácticas para un trato ético, respetuoso y digno hacia todos los estudiantes.',
        estres: 'Técnicas y estrategias para manejar el estrés docente y mantener el equilibrio personal.',
        emociones: 'Herramientas para la regulación emocional, respiración consciente y bienestar integral.',
        disciplina: 'Estrategias de disciplina basadas en el respeto, la comunicación y los límites positivos.'
    };

    let html = `
        <div class="content-section">
            <h2>${titulos[categoria] || categoria}</h2>
            <p>${descripciones[categoria] || ''}</p>
        </div>
    `;

    if (contenidosCategoria.length === 0) {
        html += `
            <div class="content-section">
                <div class="empty-state">
                    <svg fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
                    </svg>
                    <h3>No hay contenido disponible</h3>
                    <p>Próximamente se agregará material en esta sección</p>
                </div>
            </div>
        `;
    } else {
        contenidosCategoria.forEach(contenido => {
            html += generarContenidoHTML(contenido);
        });
    }

    return html;
}

function generarContenidoHTML(contenido) {
    let html = `<div class="content-section">`;
    
    // Mostrar imagen si existe
    if (contenido.imagenUrl) {
        html += `
            <div class="card-image">
                <img src="${contenido.imagenUrl}" alt="${contenido.titulo}" onerror="this.parentElement.style.display='none'">
            </div>
        `;
    }
    
    html += `<h3>${contenido.titulo}</h3>`;
    
    if (contenido.descripcion) {
        html += `<p>${contenido.descripcion}</p>`;
    }

    if (contenido.tipo === 'video' && contenido.url) {
        const embedUrl = createYouTubeEmbed(contenido.url);
        html += `
            <div class="video-container">
                <iframe src="${embedUrl}" allowfullscreen></iframe>
            </div>
        `;
    }

    if (contenido.tipo === 'documento' && contenido.archivoUrl) {
        html += `
            <a href="${contenido.archivoUrl}" target="_blank" class="document-link">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"/>
                </svg>
                Descargar documento
            </a>
        `;
    }

    if (contenido.contenidoTexto) {
        html += `<div class="info-box" style="margin-top: 15px;">${contenido.contenidoTexto.replace(/\n/g, '<br>')}</div>`;
    }

    html += `</div>`;
    return html;
}
