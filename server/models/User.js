const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'editor', 'reader'], default: 'reader' },
    avatar: { type: String, default: '' },
  },
  { timestamps: true }
);

UserSchema.statics.hash = async function (plain) {
  return bcrypt.hash(plain, 10);
};

UserSchema.methods.verify = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

module.exports = mongoose.model('User', UserSchema);
