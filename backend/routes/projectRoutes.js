const checkAdmin = require('../middleware/checkAdmin');
const checkAuth = require('../middleware/checkAuth');
const express = require('express');
const mongoose = require('mongoose');
const Project = require('../models/Project');

const router = express.Router();

// POST - Naya project banana
router.post('/', checkAuth, async (req, res) => {
  try {
    const project = await Project.create({
      title: req.body.title,
      status: req.body.status,
      organizationId: req.user.organizationId,
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET - Apni org ke saare projects lana
router.get('/', checkAuth, async (req, res) => {
  try {
    const projects = await Project.find({
      organizationId: req.user.organizationId,
    });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH - Project update karna
router.patch('/:id', checkAuth, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid project ID' });
    }

    const updatedProject = await Project.findOneAndUpdate(
      { _id: req.params.id, organizationId: req.user.organizationId },
      {
        ...(req.body.title !== undefined && { title: req.body.title }),
        ...(req.body.status !== undefined && { status: req.body.status }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ error: 'Project not found in this organization' });
    }

    res.json(updatedProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE - Project delete karna
router.delete('/:id', checkAuth, checkAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid project ID' });
    }

    const deletedProject = await Project.findOneAndDelete({
      _id: req.params.id,
      organizationId: req.user.organizationId,
    });

    if (!deletedProject) {
      return res.status(404).json({ error: 'Project not found in this organization' });
    }

    res.json({ message: 'Project deleted', deletedProject });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;