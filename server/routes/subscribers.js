const express = require('express');
const Subscriber = require('../models/Subscriber');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { email, source = 'home' } = req.body;
    if (!email) return res.status(400).json({ error: 'Email required' });
    
    // Use upsert to avoid error if already subscribed
    await Subscriber.findOneAndUpdate(
      { email: email.toLowerCase() },
      { email: email.toLowerCase(), source },
      { upsert: true, new: true }
    );
    
    res.json({ ok: true, message: 'Subscribed successfully' });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
