const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Organization = require('../models/Organization');
const router = express.Router();

// REGISTER - Org Creator = Admin, Invite Code = Member
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, inviteCode, isOrgCreator, organizationId } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, password required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    let orgId = organizationId;
    let roleToSet = 'Member';

    if (isOrgCreator) {
      if (!orgId) return res.status(400).json({ message: 'OrganizationId required for creator' });
      const orgExists = await Organization.findById(orgId);
      if (!orgExists) return res.status(400).json({ message: 'Organization not found' });
      roleToSet = 'Admin';
    } else {
      if (!inviteCode) return res.status(400).json({ message: 'Invite code required' });
      const org = await Organization.findOne({ inviteCode: inviteCode.toUpperCase().trim() });
      if (!org) return res.status(400).json({ message: 'Invalid invite code' });
      orgId = org._id;
      roleToSet = 'Member';
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hash,
      organizationId: orgId,
      role: roleToSet,
    });

    res.status(201).json({
      message: 'Registered successfully',
      user: { _id: user._id, name: user.name, email: user.email, role: user.role, organizationId: user.organizationId },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const accessToken = jwt.sign(
      { id: user._id, role: user.role, organizationId: user.organizationId },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      accessToken,
      refreshToken,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role, organizationId: user.organizationId },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;