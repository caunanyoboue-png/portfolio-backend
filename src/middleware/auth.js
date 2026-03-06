const jwt = require('jsonwebtoken');

function getTokenFromHeader(req) {
  const auth = req.headers.authorization;
  if (!auth) return null;
  const [type, token] = auth.split(' ');
  if (type !== 'Bearer' || !token) return null;
  return token;
}

function requireAuth(req, res, next) {
  const token = getTokenFromHeader(req);
  if (!token) {
    return res.status(401).json({ error: { message: 'Unauthorized' } });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: { message: 'Unauthorized' } });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: { message: 'Unauthorized' } });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: { message: 'Forbidden' } });
  }
  return next();
}

module.exports = { requireAuth, requireAdmin };
