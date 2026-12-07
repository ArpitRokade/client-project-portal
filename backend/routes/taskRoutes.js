const checkAdmin = require('../middleware/checkAdmin');
const checkAuth = require('../middleware/checkAuth');
const router = require('express').Router();
const mongoose = require('mongoose');
const Task = require('../models/Task');

// POST - Naya task banana
router.post('/', checkAuth, async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      status: req.body.status,
      projectId: req.body.projectId,
      organizationId: req.user.organizationId,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET - Apni org ke tasks lana
router.get('/', checkAuth, async (req, res) => {
  try {
    const filter = { organizationId: req.user.organizationId };
    if (req.query.projectId) {
      filter.projectId = req.query.projectId;
    }

    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH - Task update karna
router.patch('/:id', checkAuth, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, organizationId: req.user.organizationId },
      {
        ...(req.body.title !== undefined && { title: req.body.title }),
        ...(req.body.status !== undefined && { status: req.body.status }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ error: 'Task not found in this organization' });
    }

    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE - Task delete karna
router.delete('/:id', checkAuth, checkAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }

    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      organizationId: req.user.organizationId,
    });

    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found in this organization' });
    }

    res.json({ message: 'Task deleted', deletedTask });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;