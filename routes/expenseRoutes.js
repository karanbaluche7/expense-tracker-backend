const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// ➕ Add Expense
router.post("/add", async (req, res) => {
  try {
    const { userId, amount, category, note } = req.body;

    const expense = new Expense({
      userId,
      amount,
      category,
      note
    });

    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📥 Get All Expenses
router.get("/:userId", async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.params.userId });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ❌ Delete Expense
router.delete("/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;