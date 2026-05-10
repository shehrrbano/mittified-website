const express = require('express');
const Article = require('../models/Article');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth, requireRole('admin', 'editor'));

router.get('/overview', async (req, res, next) => {
  try {
    const [total, published, drafts, scheduled] = await Promise.all([
      Article.countDocuments({}),
      Article.countDocuments({ status: 'published' }),
      Article.countDocuments({ status: 'draft' }),
      Article.countDocuments({ status: 'scheduled' }),
    ]);
    const recent = await Article.find().sort({ updatedAt: -1 }).limit(5);
    const viewsAgg = await Article.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]);
    res.json({
      kpis: {
        dailyViews: viewsAgg[0]?.total || 0,
        totalArticles: total,
        scheduled,
        drafts,
        published,
      },
      recent,
    });
  } catch (e) {
    next(e);
  }
});

router.get('/articles', async (req, res, next) => {
  try {
    const { status, category, q, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (category) filter.category = category;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const total = await Article.countDocuments(filter);
    const items = await Article.find(filter)
      .sort({ updatedAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));
    res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (e) {
    next(e);
  }
});

router.post('/articles', async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (data.status === 'published' && !data.publishedAt) data.publishedAt = new Date();
    const created = await Article.create(data);
    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
});

router.put('/articles/:id', async (req, res, next) => {
  try {
    const item = await Article.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    
    Object.assign(item, req.body);
    if (item.status === 'published' && !item.publishedAt) item.publishedAt = new Date();
    
    await item.save();
    res.json(item);
  } catch (e) {
    next(e);
  }
});

router.delete('/articles/:id', async (req, res, next) => {
  try {
    const deleted = await Article.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
