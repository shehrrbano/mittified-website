const express = require('express');
const Article = require('../models/Article');
const ReadCompletion = require('../models/ReadCompletion');

const router = express.Router();

// ... (existing routes)

router.post('/:id/complete', async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    await ReadCompletion.create({
      articleId: article._id,
      slug: article.slug,
      sessionId: req.headers['x-session-id'] || 'anonymous'
    });

    res.status(201).json({ message: 'Completion logged' });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
