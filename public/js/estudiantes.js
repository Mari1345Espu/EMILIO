let contenidos = [];

document.addEventListener('DOMContentLoaded', async () => {
    // Proteger ruta - solo estudiantes y admins
    const usuario = await protegerRuta(['estudiante', 'administrador']);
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
        const response = await fetchAuth(`${API_URL}/contenido?audiencia=estudiante`);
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
        { id: 'derechos', titulo: 'Mis Derechos', icono: '✅', descripcion: 'Conoce tus derechos como estudiante', color: '#4a7c2c' },
        { id: 'deberes', titulo: 'Mis Deberes', icono: '📋', descripcion: 'Tus responsabilidades en el colegio', color: '#2d5016' },
        { id: 'conducto', titulo: '¿A quién acudir?', icono: '🎯', descripcion: 'Conducto regular para reclamaciones', color: '#388e3c' },
        { id: 'tips', titulo: 'Tips de Convivencia', icono: '🤝', descripcion: 'Mejora tus relaciones con los demás', color: '#66bb6a' },
        { id: 'normas', titulo: 'Manual Escolar', icono: '📚', descripcion: 'Normas y reglamento institucional', color: '#2d5016' }
    ];

    return `
        <div class="content-section">
            <h2>🎓 Tu Espacio Estudiantil</h2>
            <p style="font-size: 16px;">Bienvenido/a a tu espacio de formación. Aquí encontrarás información importante sobre tus derechos, deberes y cómo convivir mejor en el colegio.</p>
            <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin-top: 15px;">
                <p style="margin: 0; color: #2d5016;"><strong>💡 Sabías que:</strong> Conocer tus derechos y deberes te empodera y te ayuda a resolver situaciones de manera adecuada.</p>
            </div>
        </div>

        <div class="cards-grid">
            ${categorias.map(cat => `
                <div class="card" onclick="document.querySelector('[data-seccion=&quot;${cat.id}&quot;]').click()" style="border-left: 4px solid ${cat.color}">
                    <h3><span style="font-size: 32px; margin-right: 10px;">${cat.icono}</span>${cat.titulo}</h3>
                    <p>${cat.descripcion}</p>
                    <span class="card-badge" style="background: ${cat.color}">Explorar</span>
                </div>
            `).join('')}
        </div>
    `;
}

function generarSeccionContenido(categoria) {
    const contenidosCategoria = contenidos.filter(c => c.categoria === categoria && c.activo);
    
    const titulos = {
        derechos: 'Mis Derechos como Estudiante',
        deberes: 'Mis Deberes y Responsabilidades',
        conducto: '¿A quién acudir? - Conducto Regular',
        tips: 'Tips de Convivencia Escolar',
        normas: 'Manual de Convivencia Escolar'
    };

    const descripciones = {
        derechos: 'De acuerdo con la Constitución Política de Colombia, la Ley 115 (Ley General de Educación) y el Código de Infancia y Adolescencia (Ley 1098), tienes derechos fundamentales que deben ser respetados.',
        deberes: 'Con los derechos vienen responsabilidades. Conoce tus deberes para contribuir a un ambiente de convivencia positiva.',
        conducto: 'Si tienes una situación que necesitas resolver, sigue estos pasos para hacer valer tus derechos de manera adecuada.',
        tips: 'Aprende cómo mejorar tus relaciones con compañeros, profesores y toda la comunidad educativa.',
        normas: 'Normas institucionales basadas en la Constitución, Ley 115, Decreto 1286, Decreto 1290 y el Código de Infancia y Adolescencia.'
    };

    let html = `
        <div class="content-section">
            <h2>${titulos[categoria] || categoria}</h2>
            <p>${descripciones[categoria] || ''}</p>
        </div>
    `;

    // Contenido por defecto si no hay contenido en la BD
    if (contenidosCategoria.length === 0) {
        html += generarContenidoPorDefecto(categoria);
    } else {
        contenidosCategoria.forEach(contenido => {
            html += generarContenidoHTML(contenido);
        });
    }

    return html;
}

function generarContenidoPorDefecto(categoria) {
    const contenidoDefecto = {
        derechos: `
            <div class="content-section">
                <h3>🎯 Tus Derechos Fundamentales</h3>
                <ol style="line-height: 2;">
                    <li><strong>Derecho a la educación:</strong> Recibir educación de calidad sin discriminación.</li>
                    <li><strong>Derecho al respeto:</strong> Ser tratado con dignidad y respeto por toda la comunidad educativa.</li>
                    <li><strong>Derecho a la libre expresión:</strong> Expresar tus ideas de manera respetuosa.</li>
                    <li><strong>Derecho al debido proceso:</strong> Ser escuchado y tener derecho a la defensa.</li>
                    <li><strong>Derecho a la protección:</strong> Estar en un ambiente seguro y libre de violencia.</li>
                    <li><strong>Derecho a la participación:</strong> Participar en las decisiones que te afectan.</li>
                    <li><strong>Derecho a la salud:</strong> Recibir atención en caso de emergencia.</li>
                </ol>
                <p style="background: #e3f2fd; padding: 15px; border-radius: 8px; color: #1976d2;">
                    <strong>📜 Base legal:</strong> Estos derechos están consagrados en la Constitución Política (Arts. 44 y 67), 
                    Ley 115 de 1994 (Art. 6) y Código de Infancia y Adolescencia (Ley 1098).
                </p>
            </div>
        `,
        deberes: `
            <div class="content-section">
                <h3>📋 Tus Responsabilidades</h3>
                <ol style="line-height: 2;">
                    <li><strong>Respetar a todos:</strong> Tratar con respeto a compañeros, profesores y personal.</li>
                    <li><strong>Cumplir normas:</strong> Seguir el manual de convivencia y las reglas institucionales.</li>
                    <li><strong>Estudiar y participar:</strong> Esforzarte en tus estudios y participar activamente.</li>
                    <li><strong>Cuidar instalaciones:</strong> Respetar y cuidar los espacios y materiales del colegio.</li>
                    <li><strong>Ser honesto:</strong> Actuar con integridad en todo momento.</li>
                    <li><strong>Asistir puntualmente:</strong> Llegar a tiempo y asistir regularmente.</li>
                    <li><strong>Informar situaciones:</strong> Comunicar situaciones que afecten la convivencia.</li>
                </ol>
                <p style="background: #fff3e0; padding: 15px; border-radius: 8px; color: #e65100;">
                    <strong>💡 Recuerda:</strong> El ejercicio de tus derechos implica el cumplimiento de tus deberes.
                </p>
            </div>
        `,
        conducto: `
            <div class="content-section">
                <h3>🎯 Pasos a Seguir</h3>
                <p>Si tienes una situación académica o de convivencia, sigue este orden:</p>
                
                <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <div style="display: flex; align-items: center; margin-bottom: 15px;">
                        <div style="background: #2d5016; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-weight: bold;">1</div>
                        <div>
                            <strong>Profesor de la materia o situación</strong>
                            <p style="margin: 5px 0 0 0; color: #666;">Primera persona a quien debes acudir.</p>
                        </div>
                    </div>
                    
                    <div style="display: flex; align-items: center; margin-bottom: 15px;">
                        <div style="background: #2d5016; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-weight: bold;">2</div>
                        <div>
                            <strong>Director de grupo</strong>
                            <p style="margin: 5px 0 0 0; color: #666;">Si no se resuelve con el profesor.</p>
                        </div>
                    </div>
                    
                    <div style="display: flex; align-items: center; margin-bottom: 15px;">
                        <div style="background: #2d5016; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-weight: bold;">3</div>
                        <div>
                            <strong>Coordinación</strong>
                            <p style="margin: 5px 0 0 0; color: #666;">Siguiente instancia si persiste la situación.</p>
                        </div>
                    </div>
                    
                    <div style="display: flex; align-items: center;">
                        <div style="background: #2d5016; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-weight: bold;">4</div>
                        <div>
                            <strong>Rectoría</strong>
                            <p style="margin: 5px 0 0 0; color: #666;">Última instancia institucional.</p>
                        </div>
                    </div>
                </div>

                <p style="background: #e8f5e9; padding: 15px; border-radius: 8px; color: #2d5016;">
                    <strong>✅ Importante:</strong> Siempre comunica las situaciones con respeto y de manera oportuna. 
                    El conducto regular está diseñado para garantizar tu derecho al debido proceso (Decreto 1290, Art. 13).
                </p>
            </div>
        `,
        tips: `
            <div class="content-section">
                <h3>🤝 Consejos para Mejorar la Convivencia</h3>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin: 20px 0;">
                    <div style="background: #e8f5e9; padding: 20px; border-radius: 8px;">
                        <h4 style="color: #2d5016; margin-top: 0;">🗣️ Comunicación</h4>
                        <p>Expresa tus ideas con claridad y respeto. Escucha activamente a los demás.</p>
                    </div>
                    
                    <div style="background: #e3f2fd; padding: 20px; border-radius: 8px;">
                        <h4 style="color: #1976d2; margin-top: 0;">🤲 Empatía</h4>
                        <p>Ponte en el lugar de los demás. Todos tenemos días difíciles.</p>
                    </div>
                    
                    <div style="background: #fff3e0; padding: 20px; border-radius: 8px;">
                        <h4 style="color: #e65100; margin-top: 0;">⚖️ Justicia</h4>
                        <p>Trata a todos con equidad. No discrimines ni excluyas.</p>
                    </div>
                    
                    <div style="background: #f3e5f5; padding: 20px; border-radius: 8px;">
                        <h4 style="color: #7b1fa2; margin-top: 0;">🙌 Colaboración</h4>
                        <p>Trabaja en equipo. Juntos logramos más.</p>
                    </div>
                    
                    <div style="background: #fce4ec; padding: 20px; border-radius: 8px;">
                        <h4 style="color: #c2185b; margin-top: 0;">😊 Respeto</h4>
                        <p>Valora las diferencias. La diversidad nos enriquece.</p>
                    </div>
                    
                    <div style="background: #e0f2f1; padding: 20px; border-radius: 8px;">
                        <h4 style="color: #00695c; margin-top: 0;">✨ Solución</h4>
                        <p>Ante conflictos, busca soluciones, no culpables.</p>
                    </div>
                </div>

                <h3>💪 ¿Cómo manejar conflictos?</h3>
                <ul style="line-height: 2;">
                    <li>Respira profundo antes de reaccionar</li>
                    <li>Habla directamente con la persona involucrada</li>
                    <li>Busca un mediador si es necesario (profesor, orientador)</li>
                    <li>Propón soluciones constructivas</li>
                    <li>Aprende de la situación para el futuro</li>
                </ul>
            </div>
        `,
        normas: `
            <div class="content-section">
                <h3>📚 Marco Legal de la Convivencia Escolar</h3>
                <p>Nuestro manual de convivencia se basa en:</p>
                
                <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h4 style="color: #2d5016;">📜 Constitución Política de Colombia</h4>
                    <p>Artículo 44 y 67: Derecho fundamental a la educación y protección integral de la niñez.</p>
                    
                    <h4 style="color: #2d5016; margin-top: 20px;">📖 Ley 115 de 1994</h4>
                    <p>Ley General de Educación - Define los objetivos y estructura del sistema educativo.</p>
                    
                    <h4 style="color: #2d5016; margin-top: 20px;">👶 Ley 1098 de 2006</h4>
                    <p>Código de Infancia y Adolescencia - Protege tus derechos integralmente.</p>
                    
                    <h4 style="color: #2d5016; margin-top: 20px;">👨‍👩‍👧 Decreto 1286 de 2005</h4>
                    <p>Participación de padres de familia en el mejoramiento de los procesos educativos.</p>
                    
                    <h4 style="color: #2d5016; margin-top: 20px;">📊 Decreto 1290 de 2009</h4>
                    <p>Evaluación del aprendizaje y promoción de los estudiantes.</p>
                </div>

                <h3>⚖️ Principios de Nuestra Convivencia</h3>
                <ul style="line-height: 2;">
                    <li><strong>Respeto mutuo:</strong> Base de todas las interacciones</li>
                    <li><strong>Inclusión:</strong> Todos somos parte de la comunidad</li>
                    <li><strong>Responsabilidad:</strong> Cada acción tiene consecuencias</li>
                    <li><strong>Honestidad:</strong> La verdad construye confianza</li>
                    <li><strong>Solidaridad:</strong> Nos apoyamos mutuamente</li>
                </ul>

                <p style="background: #e8f5e9; padding: 15px; border-radius: 8px; color: #2d5016; margin-top: 20px;">
                    <strong>📌 Nota:</strong> Para conocer el manual completo con las normas específicas de la institución, 
                    consulta con tu director de grupo o coordinación.
                </p>
            </div>
        `
    };

    return contenidoDefecto[categoria] || `
        <div class="content-section">
            <div class="empty-state">
                <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
                </svg>
                <h3>Contenido en construcción</h3>
                <p>Pronto habrá más información disponible</p>
            </div>
        </div>
    `;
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
                Ver documento
            </a>
        `;
    }

    if (contenido.contenidoTexto) {
        html += `<div class="success-box" style="margin-top: 15px;">${contenido.contenidoTexto.replace(/\n/g, '<br>')}</div>`;
    }

    html += `</div>`;
    return html;
}
