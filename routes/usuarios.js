const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const { auth, esAdmin } = require('../middleware/auth');

// GET /api/usuarios - Obtener todos los usuarios (solo admin)
router.get('/', auth, esAdmin, async (req, res) => {
  try {
    const usuarios = await Usuario.find({ activo: true }).select('-password');
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ message: 'Error obteniendo usuarios' });
  }
});

// POST /api/usuarios - Crear usuario (solo admin)
router.post('/', auth, esAdmin, async (req, res) => {
  try {
    const { usuario, password, nombre, rol } = req.body;

    // Verificar si el usuario ya existe
    const usuarioExiste = await Usuario.findOne({ usuario });
    if (usuarioExiste) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    const nuevoUsuario = new Usuario({
      usuario,
      password,
      nombre,
      rol
    });

    await nuevoUsuario.save();
    
    const usuarioRespuesta = nuevoUsuario.toObject();
    delete usuarioRespuesta.password;

    res.status(201).json(usuarioRespuesta);
  } catch (error) {
    console.error('Error creando usuario:', error);
    res.status(500).json({ message: 'Error creando usuario' });
  }
});

// PUT /api/usuarios/:id - Actualizar usuario (solo admin)
router.put('/:id', auth, esAdmin, async (req, res) => {
  try {
    const { nombre, rol, activo } = req.body;
    const updateData = { nombre, rol, activo };

    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select('-password');

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(usuario);
  } catch (error) {
    res.status(500).json({ message: 'Error actualizando usuario' });
  }
});

// DELETE /api/usuarios/:id - Desactivar usuario (solo admin)
router.delete('/:id', auth, esAdmin, async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      { activo: false },
      { new: true }
    ).select('-password');

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ message: 'Usuario desactivado' });
  } catch (error) {
    res.status(500).json({ message: 'Error desactivando usuario' });
  }
});

// PUT /api/usuarios/:id/cambiar-password - Cambiar contraseña
router.put('/:id/cambiar-password', auth, async (req, res) => {
  try {
    const { password } = req.body;
    
    // Solo admin o el mismo usuario pueden cambiar la contraseña
    if (req.usuario.rol !== 'administrador' && req.usuario.id !== req.params.id) {
      return res.status(403).json({ message: 'No autorizado' });
    }

    const usuario = await Usuario.findById(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    usuario.password = password;
    await usuario.save();

    res.json({ message: 'Contraseña actualizada' });
  } catch (error) {
    res.status(500).json({ message: 'Error cambiando contraseña' });
  }
});

module.exports = router;
