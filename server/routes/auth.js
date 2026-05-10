const express = require('express');
const User = require('../models/User');
const { sign, requireAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await user.verify(password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = sign({ id: user._id, email: user.email, role: user.role, name: user.name });
    res.json({
      token,
      user: { id: user._id, email: user.email, role: user.role, name: user.name, avatar: user.avatar || '' },
    });
  } catch (e) {
    next(e);
  }
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
