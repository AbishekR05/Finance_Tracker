require('dotenv').config();
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, 'views')));

const PORT = process.env.PORT || 3000;
const client = new MongoClient(process.env.MONGODB_URI);

let transactions;

// Connect to MongoDB
async function main() {
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME || 'financeDB');
    transactions = db.collection('transactions');
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

main();

/* ------------------ API ROUTES ------------------ */

// Get all transactions + summary
app.get('/api/data', async (req, res) => {
  try {
    const all = await transactions.find().sort({ date: -1 }).toArray();

    const summary = await transactions.aggregate([
      { $group: { _id: "$type", total: { $sum: "$amount" } } }
    ]).toArray();

    const income = summary.find(s => s._id === "income")?.total || 0;
    const expense = summary.find(s => s._id === "expense")?.total || 0;

    res.json({ transactions: all, income, expense, balance: income - expense });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new transaction
app.post('/api/add', async (req, res) => {
  try {
    const { type, category, amount, note } = req.body;
    await transactions.insertOne({
      type,
      category,
      amount: Number(amount),
      note,
      date: new Date()
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update existing transaction
app.put('/api/update/:id', async (req, res) => {
  try {
    const { type, category, amount, note } = req.body;

    const result = await transactions.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { type, category, amount: Number(amount), note } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete transaction
app.delete('/api/delete/:id', async (req, res) => {
  try {
    await transactions.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
