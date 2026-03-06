const Skill = require('../models/Skill');
const fileDb = require('../store/fileDb');

function isFileMode() {
  return String(process.env.DATA_MODE || 'mongo').toLowerCase() === 'file';
}

async function listSkills(req, res, next) {
  try {
    if (isFileMode()) {
      const skills = await fileDb.list('skills');
      return res.json(skills);
    }

    const skills = await Skill.find().sort({ createdAt: -1 });
    return res.json(skills);
  } catch (err) {
    return next(err);
  }
}

async function createSkill(req, res, next) {
  try {
    const payload = { name: req.body.name, level: req.body.level };
    const created = isFileMode() ? await fileDb.create('skills', payload) : await Skill.create(payload);

    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
}

async function updateSkill(req, res, next) {
  try {
    const payload = { name: req.body.name, level: req.body.level };
    const updated = isFileMode()
      ? await fileDb.update('skills', req.params.id, payload)
      : await Skill.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });

    if (!updated) {
      return res.status(404).json({ error: { message: 'Skill not found' } });
    }

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

async function deleteSkill(req, res, next) {
  try {
    if (isFileMode()) {
      const ok = await fileDb.remove('skills', req.params.id);
      if (!ok) {
        return res.status(404).json({ error: { message: 'Skill not found' } });
      }
      return res.status(204).send();
    }

    const deleted = await Skill.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: { message: 'Skill not found' } });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listSkills,
  createSkill,
  updateSkill,
  deleteSkill,
};
