const express = require('express');
const { body, param } = require('express-validator');

const controller = require('../controllers/skills.controller');
const { validate } = require('../middleware/validate');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

function idValidator() {
  const mode = String(process.env.DATA_MODE || 'mongo').toLowerCase();
  return mode === 'file'
    ? param('id').isUUID().withMessage('Invalid skill id')
    : param('id').isMongoId().withMessage('Invalid skill id');
}

router.get('/', controller.listSkills);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  [
    body('name').isString().trim().notEmpty().isLength({ max: 120 }),
    body('level').isInt({ min: 0, max: 100 }).withMessage('level must be between 0 and 100'),
  ],
  validate,
  controller.createSkill
);

router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  [
    idValidator(),
    body('name').isString().trim().notEmpty().isLength({ max: 120 }),
    body('level').isInt({ min: 0, max: 100 }).withMessage('level must be between 0 and 100'),
  ],
  validate,
  controller.updateSkill
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  [idValidator()],
  validate,
  controller.deleteSkill
);

module.exports = router;
