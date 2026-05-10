const express = require('express');
const Category = require('../models/Category');
const Article = require('../models/Article');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const cats = await Category.find().sort({ name: 1 });
    res.json(cats);
  } catch (e) {
    next(e);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const cat = await Category.findOne({ slug: req.params.slug });
    if (!cat) return res.status(404).json({ error: 'Not found' });
    const articles = await Article.find({ category: cat.slug, status: 'published' })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(40);
    res.json({ category: cat, articles });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
