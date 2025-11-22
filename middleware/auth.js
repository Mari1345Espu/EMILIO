const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Acceso denegado. No hay token.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};

const esProfesor = (req, res, next) => {
  if (req.usuario.rol !== 'profesor' && req.usuario.rol !== 'administrador') {
    return res.status(403).json({ message: 'Acceso denegado. Solo profesores.' });
  }
  next();
};

const esEstudiante = (req, res, next) => {
  if (req.usuario.rol !== 'estudiante' && req.usuario.rol !== 'administrador') {
    return res.status(403).json({ message: 'Acceso denegado. Solo estudiantes.' });
  }
  next();
};

const esAdmin = (req, res, next) => {
  if (req.usuario.rol !== 'administrador') {
    return res.status(403).json({ message: 'Acceso denegado. Solo administradores.' });
  }
  next();
};

module.exports = { auth, esProfesor, esEstudiante, esAdmin };
