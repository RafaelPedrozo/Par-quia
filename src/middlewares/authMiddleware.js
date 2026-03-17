const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/auth');

function authRequired(roles = []) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token não fornecido' });
    }

    const token = header.split(' ')[1];

    try {
      const payload = jwt.verify(token, jwtSecret);

      if (roles.length && !roles.includes(payload.role)) {
        return res.status(403).json({ message: 'Acesso negado' });
      }

      req.user = payload;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Token inválido ou expirado' });
    }
  };
}

module.exports = { authRequired };
