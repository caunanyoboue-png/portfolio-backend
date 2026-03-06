const { validationResult } = require('express-validator');

function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  return res.status(400).json({
    error: {
      message: 'Validation Error',
      details: result.array().map((e) => ({
        path: e.path,
        msg: e.msg,
      })),
    },
  });
}

module.exports = { validate };
