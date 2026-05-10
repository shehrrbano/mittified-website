const mongoose = require('mongoose');

const ReadCompletionSchema = new mongoose.Schema(
  {
    articleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Article', required: true, index: true },
    slug: { type: String, required: true, index: true },
    // We don't store user info (still privacy-friendly), just a unique hash per device/session if needed
    sessionId: { type: String, index: true } 
  },
  { timestamps: true }
);

module.exports = mongoose.model('ReadCompletion', ReadCompletionSchema);
