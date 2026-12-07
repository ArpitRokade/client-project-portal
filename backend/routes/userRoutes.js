const express = require('express');
const User = require('../models/User');
const checkAuth = require('../middleware/checkAuth');
const checkAdmin = require('../middleware/checkAdmin');
const router = express.Router();

// Sab Users - Apni Org ke
router.get('/', checkAuth, async (req, res) => {
  try {
    const users = await User.find({ organizationId: req.user.organizationId }).select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Role Change - Sirf Admin
router.patch('/:id/role', checkAuth, checkAdmin, async (req, res) => {
  try {
    const { role } = req.body;
    if (!['Admin', 'Member', 'Client'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, organizationId: req.user.organizationId },
      { role },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Role updated', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;