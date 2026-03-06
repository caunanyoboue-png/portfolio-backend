const express = require('express');
const { body } = require('express-validator');

const controller = require('../controllers/contact.controller');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  [
    body('name').isString().trim().notEmpty().isLength({ max: 120 }),
    body('email').isEmail().normalizeEmail().isLength({ max: 254 }),
    body('message').isString().trim().notEmpty().isLength({ max: 5000 }),
  ],
  validate,
  controller.createContactMessage
);

module.exports = router;
