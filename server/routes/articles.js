const express = require('express');
const Article = require('../models/Article');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { status = 'published', category, limit = 20, q, trending, breaking } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (category) filter.category = category;
    if (trending === 'true') filter.trending = true;
    if (breaking === 'true') filter.breaking = true;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const items = await Article.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(Math.min(Number(limit) || 20, 100));
    res.json(items);
  } catch (e) {
    next(e);
  }
});

router.get('/slug/:slug', async (req, res, next) => {
  try {
    const item = await Article.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (e) {
    next(e);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await Article.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
