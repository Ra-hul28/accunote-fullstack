const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  description: String
});

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  totalDue: { type: Number, default: 0 },
  transactions: [TransactionSchema] // Stores history for Reports
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);