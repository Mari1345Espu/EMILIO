const express = require('express');
const router = express.Router();
const Contenido = require('../models/Contenido');
const { auth, esAdmin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

// Configuración de multer para subir archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// GET /api/contenido - Obtener contenido por audiencia
router.get('/', auth, async (req, res) => {
  try {
    const { audiencia, categoria } = req.query;
    const query = { activo: true };

    if (audiencia) {
      query.$or = [
        { audiencia: audiencia },
        { audiencia: 'ambos' }
      ];
    }

    if (categoria) {
      query.categoria = categoria;
    }

    const contenidos = await Contenido.find(query).sort({ orden: 1, createdAt: -1 });
    res.json(contenidos);
  } catch (error) {
    console.error('Error obteniendo contenido:', error);
    res.status(500).json({ message: 'Error obteniendo contenido' });
  }
});

// GET /api/contenido/:id - Obtener un contenido específico
router.get('/:id', auth, async (req, res) => {
  try {
    const contenido = await Contenido.findById(req.params.id);
    
    if (!contenido) {
      return res.status(404).json({ message: 'Contenido no encontrado' });
    }

    res.json(contenido);
  } catch (error) {
    res.status(500).json({ message: 'Error obteniendo contenido' });
  }
});

// POST /api/contenido - Crear contenido (solo admin)
router.post('/', auth, esAdmin, async (req, res) => {
  try {
    const contenido = new Contenido(req.body);
    await contenido.save();
    res.status(201).json(contenido);
  } catch (error) {
    console.error('Error creando contenido:', error);
    res.status(500).json({ message: 'Error creando contenido' });
  }
});

// PUT /api/contenido/:id - Actualizar contenido (solo admin)
router.put('/:id', auth, esAdmin, async (req, res) => {
  try {
    const contenido = await Contenido.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!contenido) {
      return res.status(404).json({ message: 'Contenido no encontrado' });
    }

    res.json(contenido);
  } catch (error) {
    res.status(500).json({ message: 'Error actualizando contenido' });
  }
});

// DELETE /api/contenido/:id - Eliminar contenido (solo admin)
router.delete('/:id', auth, esAdmin, async (req, res) => {
  try {
    const contenido = await Contenido.findByIdAndUpdate(
      req.params.id,
      { activo: false },
      { new: true }
    );
    
    if (!contenido) {
      return res.status(404).json({ message: 'Contenido no encontrado' });
    }

    res.json({ message: 'Contenido eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error eliminando contenido' });
  }
});

// POST /api/contenido/upload - Subir archivo
router.post('/upload', auth, esAdmin, upload.single('archivo'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No se subió ningún archivo' });
    }

    res.json({
      message: 'Archivo subido exitosamente',
      url: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    res.status(500).json({ message: 'Error subiendo archivo' });
  }
});

// GET /api/contenido/categorias/:audiencia - Obtener categorías por audiencia
router.get('/categorias/:audiencia', auth, async (req, res) => {
  try {
    const categorias = await Contenido.distinct('categoria', {
      audiencia: { $in: [req.params.audiencia, 'ambos'] },
      activo: true
    });
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ message: 'Error obteniendo categorías' });
  }
});

module.exports = router;
