const mongoose = require('mongoose');

const contenidoSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  },
  tipo: {
    type: String,
    enum: ['video', 'documento', 'guia', 'texto'],
    required: true
  },
  categoria: {
    type: String,
    required: true
    // Profesores: neurodivergencias, alertas, trastornos, etica, estres, emociones
    // Estudiantes: derechos, deberes, conducto, tips, normas
  },
  audiencia: {
    type: String,
    enum: ['profesor', 'estudiante', 'ambos'],
    required: true
  },
  url: {
    type: String // Para videos de YouTube o archivos subidos
  },
  contenidoTexto: {
    type: String // Para contenido de texto
  },
  archivoUrl: {
    type: String // Para documentos PDF, Word, etc.
  },
  imagenUrl: {
    type: String // Para imágenes ilustrativas
  },
  activo: {
    type: Boolean,
    default: true
  },
  orden: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Contenido', contenidoSchema);
