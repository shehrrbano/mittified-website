const mongoose = require('mongoose');
const slugify = require('slugify');

const ArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    excerpt: { type: String, default: '' },
    body: { type: String, default: '' },
    summary: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    videoPoster: { type: String, default: '' },
    quote: {
      text: { type: String, default: '' },
      cite: { type: String, default: '' },
    },
    category: { type: String, default: 'general', index: true },
    tags: { type: [String], default: [] },
    author: { type: String, default: 'Mittified Desk' },
    status: {
      type: String,
      enum: ['draft', 'scheduled', 'published'],
      default: 'draft',
      index: true,
    },
    breaking: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
    readMinutes: { type: Number, default: 5 },
    views: { type: Number, default: 0 },
    publishAt: { type: Date, default: null },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

ArticleSchema.pre('validate', function (next) {
  if (this.title && (this.isNew || this.isModified('title'))) {
    const base = slugify(this.title, { lower: true, strict: true });
    // If it's a new slug or title changed, regenerate with a fresh random suffix to avoid collisions
    this.slug = `${base}-${Math.random().toString(36).slice(2, 7)}`;
  }
  next();
});

module.exports = mongoose.model('Article', ArticleSchema);
