const express = require('express');
const router = express.Router();
const { Project, Canton } = require('../models');
const { authenticateToken } = require('../middleware/auth');

// GET /api/projects - Get all projects for the authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const projects = await Project.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
      include: [{ model: Canton }]
    });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/projects/:id - Get a specific project
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findOne({
      where: { 
        id: req.params.id,
        user_id: req.user.id 
      }
    });
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/projects - Create a new project
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, status, cantonIds } = req.body;
    
    const project = await Project.create({
      title,
      description,
      status: status || 'planning',
      user_id: req.user.id
    });
    
    if (cantonIds && cantonIds.length > 0) {
      await project.setCantons(cantonIds);
    }
    
    res.status(201).json(project);
  } catch (error) {
    console.error('Error creating project:', error);
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: error.errors.map(e => e.message) 
      });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/projects/:id - Update a project
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findOne({
      where: { 
        id: req.params.id,
        user_id: req.user.id 
      }
    });
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    const { title, description, status, cantonIds } = req.body;
    
    await project.update({ title, description, status });

    if (cantonIds) {
      await project.setCantons(cantonIds);
    }

    const projects = await Project.findAll({
      include: [{ model: Canton }]
    });
    
    res.json(projects);
  } catch (error) {
    console.error('Error updating project:', error);
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: error.errors.map(e => e.message) 
      });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/projects/:id - Delete a project
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findOne({
      where: { 
        id: req.params.id,
        user_id: req.user.id 
      }
    });
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    
    await project.destroy();
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;

// To run migrations
// npx sequelize-cli db:migrate:undo:all
// npx sequelize-cli db:migrate