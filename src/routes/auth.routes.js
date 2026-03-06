const express = require('express');
const { body } = require('express-validator');

const controller = require('../controllers/auth.controller');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().isLength({ max: 254 }),
    body('password').isString().isLength({ min: 8, max: 200 }),
  ],
  validate,
  controller.login
);

module.exports = router;
