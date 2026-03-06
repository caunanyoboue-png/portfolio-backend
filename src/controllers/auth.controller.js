const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User');

function isFileMode() {
  return String(process.env.DATA_MODE || 'mongo').toLowerCase() === 'file';
}

function signToken(user) {
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn }
  );
}

async function login(req, res, next) {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    const password = String(req.body.password || '');

    if (isFileMode()) {
      const adminEmail = String(process.env.ADMIN_EMAIL || '').toLowerCase().trim();
      const adminPassword = String(process.env.ADMIN_PASSWORD || '');
      if (!adminEmail || !adminPassword) {
        return res.status(500).json({ error: { message: 'Admin credentials are not configured' } });
      }

      if (email !== adminEmail || password !== adminPassword) {
        return res.status(401).json({ error: { message: 'Invalid credentials' } });
      }

      const token = jwt.sign(
        {
          sub: 'file-admin',
          role: 'admin',
          email: adminEmail,
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      return res.json({ token });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: { message: 'Invalid credentials' } });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: { message: 'Invalid credentials' } });
    }

    const token = signToken(user);
    return res.json({ token });
  } catch (err) {
    return next(err);
  }
}

module.exports = { login };
