const ContactMessage = require('../models/ContactMessage');
const fileDb = require('../store/fileDb');

function isFileMode() {
  return String(process.env.DATA_MODE || 'mongo').toLowerCase() === 'file';
}

async function createContactMessage(req, res, next) {
  try {
    if (isFileMode()) {
      const created = await fileDb.create('contacts', {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message,
        date: req.body.date ? new Date(req.body.date).toISOString() : new Date().toISOString(),
      });

      return res.status(201).json({ ok: true, id: created.id });
    }

    const created = await ContactMessage.create({
      name: req.body.name,
      email: req.body.email,
      message: req.body.message,
      date: req.body.date ? new Date(req.body.date) : new Date(),
    });

    return res.status(201).json({ ok: true, id: created.id });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createContactMessage,
};
