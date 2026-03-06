const Project = require('../models/Project');
const fileDb = require('../store/fileDb');

function isFileMode() {
  return String(process.env.DATA_MODE || 'mongo').toLowerCase() === 'file';
}

async function listProjects(req, res, next) {
  try {
    if (isFileMode()) {
      const projects = await fileDb.list('projects');
      return res.json(projects);
    }

    const projects = await Project.find().sort({ createdAt: -1 });
    return res.json(projects);
  } catch (err) {
    return next(err);
  }
}

async function getProjectById(req, res, next) {
  try {
    const project = isFileMode()
      ? await fileDb.getById('projects', req.params.id)
      : await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: { message: 'Project not found' } });
    }
    return res.json(project);
  } catch (err) {
    return next(err);
  }
}

async function createProject(req, res, next) {
  try {
    const payload = {
      title: req.body.title,
      description: req.body.description,
      technologies: req.body.technologies || [],
      image: req.body.image || '',
      githubLink: req.body.githubLink || '',
      demoLink: req.body.demoLink || '',
    };

    const created = isFileMode()
      ? await fileDb.create('projects', payload)
      : await Project.create(payload);

    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
}

async function updateProject(req, res, next) {
  try {
    const payload = {
      title: req.body.title,
      description: req.body.description,
      technologies: req.body.technologies || [],
      image: req.body.image || '',
      githubLink: req.body.githubLink || '',
      demoLink: req.body.demoLink || '',
    };

    const updated = isFileMode()
      ? await fileDb.update('projects', req.params.id, payload)
      : await Project.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });

    if (!updated) {
      return res.status(404).json({ error: { message: 'Project not found' } });
    }

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

async function deleteProject(req, res, next) {
  try {
    if (isFileMode()) {
      const ok = await fileDb.remove('projects', req.params.id);
      if (!ok) {
        return res.status(404).json({ error: { message: 'Project not found' } });
      }
      return res.status(204).send();
    }

    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: { message: 'Project not found' } });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
