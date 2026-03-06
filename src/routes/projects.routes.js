const express = require('express');
const { body, param } = require('express-validator');

const controller = require('../controllers/projects.controller');
const { validate } = require('../middleware/validate');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

function idValidator() {
  const mode = String(process.env.DATA_MODE || 'mongo').toLowerCase();
  return mode === 'file'
    ? param('id').isUUID().withMessage('Invalid project id')
    : param('id').isMongoId().withMessage('Invalid project id');
}

router.get('/', controller.listProjects);

router.get(
  '/:id',
  [idValidator()],
  validate,
  controller.getProjectById
);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  [
    body('title').isString().trim().notEmpty().isLength({ max: 120 }),
    body('description').isString().trim().notEmpty().isLength({ max: 5000 }),
    body('technologies').optional().isArray(),
    body('technologies.*').optional().isString().trim().isLength({ max: 80 }),
    body('image').optional().isString().trim().isLength({ max: 2048 }),
    body('githubLink').optional().isString().trim().isLength({ max: 2048 }),
    body('demoLink').optional().isString().trim().isLength({ max: 2048 }),
  ],
  validate,
  controller.createProject
);

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  [
    idValidator(),
    body('title').isString().trim().notEmpty().isLength({ max: 120 }),
    body('description').isString().trim().notEmpty().isLength({ max: 5000 }),
    body('technologies').optional().isArray(),
    body('technologies.*').optional().isString().trim().isLength({ max: 80 }),
    body('image').optional().isString().trim().isLength({ max: 2048 }),
    body('githubLink').optional().isString().trim().isLength({ max: 2048 }),
    body('demoLink').optional().isString().trim().isLength({ max: 2048 }),
  ],
  validate,
  controller.updateProject
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  [idValidator()],
  validate,
  controller.deleteProject
);

module.exports = router;
