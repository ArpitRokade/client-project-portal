const express = require('express');
const Organization = require('../models/Organization');
const checkAuth = require('../middleware/checkAuth');
const checkAdmin = require('../middleware/checkAdmin');
const router = express.Router();

function generateInviteCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Org Banana
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Org name required' });
    let inviteCode = generateInviteCode();
    while (await Organization.findOne({ inviteCode })) {
      inviteCode = generateInviteCode();
    }
    const org = await Organization.create({ name, inviteCode });
    res.status(201).json(org);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Apni Org Dekhna - Admin ko inviteCode dikhega, Member ko nahi
router.get('/me', checkAuth, async (req, res) => {
  try {
    const org = await Organization.findById(req.user.organizationId);
    if (!org) return res.status(404).json({ message: 'Org not found' });
    if (req.user.role === 'Admin') {
      return res.json(org);
    }
    return res.json({ _id: org._id, name: org.name });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Invite Code Regenerate - Sirf Admin
router.patch('/:id/regenerate-invite', checkAuth, checkAdmin, async (req, res) => {
  try {
    let inviteCode = generateInviteCode();
    while (await Organization.findOne({ inviteCode })) {
      inviteCode = generateInviteCode();
    }
    const org = await Organization.findByIdAndUpdate(req.params.id, { inviteCode }, { new: true });
    if (!org) return res.status(404).json({ message: 'Org not found' });
    res.json(org);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;