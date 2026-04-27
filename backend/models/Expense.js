const mongoose = require('mongoose');

module.exports = mongoose.model('Expense', new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  category: String,
  date: Date,
  note: String
}));