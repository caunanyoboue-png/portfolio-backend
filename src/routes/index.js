const express = require('express');

const projectsRoutes = require('./projects.routes');
const skillsRoutes = require('./skills.routes');
const contactRoutes = require('./contact.routes');
const authRoutes = require('./auth.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/projects', projectsRoutes);
router.use('/skills', skillsRoutes);
router.use('/contact', contactRoutes);

module.exports = router;
