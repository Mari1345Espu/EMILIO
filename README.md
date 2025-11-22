# 🎓 Plataforma Educativa - Sistema de Formación y Convivencia

Plataforma web educativa para apoyar procesos de formación en instituciones educativas, dirigida a **Profesores/Directivos**, **Estudiantes** y **Administradores**.

---

## 🚀 Características

### ✅ Sistema de Autenticación
- Login seguro con JWT
- Roles diferenciados (Profesor, Estudiante, Administrador)
- Protección de rutas según rol

### 👨‍🏫 Módulo de Profesores y Directivos
- **Neurodivergencias**: Información sobre diferentes formas de procesar información
- **Señales de Alerta**: Identificación de indicadores tempranos
- **Trastornos de Aprendizaje**: Dislexia, Disgrafía, Discalculia
- **Tratamiento Ético**: Principios para una educación respetuosa
- **Manejo del Estrés**: Técnicas de autocuidado docente
- **Educación Emocional**: Regulación emocional y respiración
- **Disciplina Positiva**: Límites con respeto y empatía

### 🎓 Módulo de Estudiantes
- **Mis Derechos**: Derechos fundamentales estudiantiles
- **Mis Deberes**: Responsabilidades en el colegio
- **¿A quién acudir?**: Conducto regular para reclamaciones
- **Tips de Convivencia**: Mejora de relaciones interpersonales
- **Manual Escolar**: Normas y reglamento institucional

### 🔧 Panel de Administración
- Gestión de usuarios (Crear, editar, desactivar)
- Gestión de contenido (Videos, documentos, textos, guías)
- Categorización por audiencia
- Estadísticas de la plataforma

---

## 📦 Tecnologías Utilizadas

### Backend
- **Node.js** + **Express**: Servidor web
- **MongoDB** + **Mongoose**: Base de datos
- **JWT**: Autenticación
- **Bcrypt**: Encriptación de contraseñas
- **Multer**: Carga de archivos

### Frontend
- **HTML5** + **CSS3**: Estructura y diseño
- **JavaScript Vanilla**: Lógica del cliente
- **Diseño Responsivo**: Adaptable a móviles

### Diseño
- Colores institucionales: **Verde (#2d5016)** y **Blanco**
- Interfaz limpia y educativa
- Iconografía amigable

---

## 🛠️ Instalación y Configuración

### 1. Requisitos Previos
- Node.js (v14 o superior)
- MongoDB (local o MongoDB Atlas)
- Git

### 2. Clonar e Instalar Dependencias

```bash
# Instalar dependencias
npm install
```

### 3. Configurar Variables de Entorno

El archivo `.env` ya está creado con valores por defecto. **Para producción, cambia estos valores:**

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/plataforma_educativa
JWT_SECRET=tu_secreto_super_seguro_cambiar_en_produccion_2024
NODE_ENV=development
```

### 4. Iniciar MongoDB

Si usas MongoDB local:
```bash
# En Windows (si está instalado como servicio)
net start MongoDB

# O inicia mongod manualmente
mongod
```

Si usas **MongoDB Atlas** (cloud), actualiza `MONGODB_URI` en `.env` con tu cadena de conexión.

### 5. Inicializar Datos de Prueba

```bash
node scripts/inicializar-datos.js
```

Esto creará:
- **Admin**: usuario=`admin`, password=`admin123`
- **Profesor**: usuario=`profesor1`, password=`profesor123`
- **Estudiante**: usuario=`estudiante1`, password=`estudiante123`

### 6. Iniciar el Servidor

```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor estará en: **http://localhost:5000**

---

## 📱 Uso de la Plataforma

### Login
1. Ingresa a http://localhost:5000
2. Usa las credenciales según tu rol:
   - Admin: `admin` / `admin123`
   - Profesor: `profesor1` / `profesor123`
   - Estudiante: `estudiante1` / `estudiante123`

### Como Administrador
1. Gestiona usuarios desde el panel de administración
2. Crea y edita contenido (videos, documentos, textos)
3. Asigna contenido a profesores o estudiantes
4. Visualiza estadísticas

### Como Profesor
1. Explora material formativo en las diferentes categorías
2. Accede a videos, documentos y guías
3. Consulta información sobre neurodivergencias, trastornos, etc.

### Como Estudiante
1. Conoce tus derechos y deberes
2. Aprende sobre el conducto regular
3. Consulta tips de convivencia
4. Revisa el manual escolar

---

## 📂 Estructura del Proyecto

```
EMILIO-backend/
├── models/              # Modelos de MongoDB
│   ├── Usuario.js
│   └── Contenido.js
├── routes/              # Rutas de la API
│   ├── auth.js
│   ├── contenido.js
│   └── usuarios.js
├── middleware/          # Middlewares de autenticación
│   └── auth.js
├── public/              # Frontend estático
│   ├── index.html       # Login
│   ├── profesores.html  # Dashboard profesores
│   ├── estudiantes.html # Dashboard estudiantes
│   ├── admin.html       # Panel admin
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── config.js
│       ├── auth.js
│       ├── login.js
│       ├── profesores.js
│       ├── estudiantes.js
│       └── admin.js
├── scripts/             # Scripts de utilidad
│   └── inicializar-datos.js
├── uploads/             # Archivos subidos (se crea automáticamente)
├── .env                 # Variables de entorno
├── .gitignore
├── package.json
└── server.js            # Servidor principal
```

---

## 🔒 Seguridad

- ✅ Contraseñas encriptadas con bcrypt
- ✅ Autenticación con JWT
- ✅ Validación de roles en cada ruta
- ✅ Protección CORS configurada
- ⚠️ **Importante**: Cambia `JWT_SECRET` en producción

---

## 🌐 Despliegue

### Opción 1: Railway / Render / Heroku

1. Crea una cuenta en la plataforma elegida
2. Conecta tu repositorio Git
3. Configura las variables de entorno
4. Usa MongoDB Atlas para la base de datos
5. Despliega

### Opción 2: VPS (DigitalOcean, AWS, etc.)

```bash
# En el servidor
git clone <tu-repositorio>
cd EMILIO-backend
npm install
npm install -g pm2

# Configurar .env con valores de producción

# Inicializar datos
node scripts/inicializar-datos.js

# Iniciar con PM2
pm2 start server.js --name plataforma-educativa
pm2 save
pm2 startup
```

### MongoDB Atlas (Recomendado para producción)

1. Crea una cuenta en https://www.mongodb.com/cloud/atlas
2. Crea un cluster gratuito
3. Obtén la cadena de conexión
4. Actualiza `MONGODB_URI` en `.env`

---

## 📋 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/verificar` - Verificar token

### Contenido
- `GET /api/contenido` - Listar contenido (filtrable)
- `GET /api/contenido/:id` - Obtener contenido específico
- `POST /api/contenido` - Crear contenido (solo admin)
- `PUT /api/contenido/:id` - Actualizar contenido (solo admin)
- `DELETE /api/contenido/:id` - Eliminar contenido (solo admin)

### Usuarios
- `GET /api/usuarios` - Listar usuarios (solo admin)
- `POST /api/usuarios` - Crear usuario (solo admin)
- `PUT /api/usuarios/:id` - Actualizar usuario (solo admin)
- `DELETE /api/usuarios/:id` - Desactivar usuario (solo admin)

---

## 🎨 Personalización

### Cambiar Colores Institucionales

Edita `public/css/styles.css`:

```css
:root {
    --verde-principal: #2d5016;  /* Tu color principal */
    --verde-claro: #4a7c2c;      /* Variante clara */
    --verde-hover: #3d6622;      /* Color hover */
}
```

### Agregar Logo

Reemplaza el SVG en `public/index.html` con tu logo institucional.

---

## 🐛 Solución de Problemas

### Error al conectar a MongoDB
- Verifica que MongoDB esté corriendo
- Revisa la cadena de conexión en `.env`
- Si usas Atlas, verifica IP whitelist

### Error "Puerto ya en uso"
- Cambia el puerto en `.env`
- O cierra el proceso: `netstat -ano | findstr :5000` (Windows)

### No puedo hacer login
- Verifica que ejecutaste `scripts/inicializar-datos.js`
- Revisa las credenciales en la consola del script

---

## 📞 Soporte

Para dudas o problemas, contacta al administrador del sistema.

---

## 📄 Licencia

Este proyecto es de uso educativo institucional.

---

## 🙏 Créditos

Desarrollado como práctica educativa basado en:
- Constitución Política de Colombia
- Ley 115 (Ley General de Educación)
- Ley 1098 (Código de Infancia y Adolescencia)
- Decreto 1286 y 1290

---

**¡Plataforma lista para usar! 🚀**
