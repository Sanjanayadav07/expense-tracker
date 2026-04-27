const router = require('express').Router();
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');
const mongoose = require('mongoose');

router.post('/', auth, async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    userId: req.user.id
  });
  res.json(expense);
});

router.get('/', auth, async (req, res) => {
  const data = await Expense.find({ userId: req.user.id });
  res.json(data);
});

router.put('/:id', auth, async (req, res) => {
  const updated = await Expense.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete('/:id', auth, async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

router.get('/summary', auth, async (req, res) => {
  const data = await Expense.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(req.user.id)
      }
    },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' }
      }
    }
  ]);
  res.json(data);
});

module.exports = router;