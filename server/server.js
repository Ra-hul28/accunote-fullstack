const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Customer = require('./models/Customer');

const app = express();
app.use(cors());
app.use(express.json());

// 1. DASHBOARD STATS (Real Calculation)
app.get('/api/dashboard', async (req, res) => {
    try {
        const customers = await Customer.find();
        const totalCustomers = customers.length;
        const totalDue = customers.reduce((acc, curr) => acc + curr.totalDue, 0);

        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        
        let monthlySales = 0;
        customers.forEach(cust => {
            cust.transactions.forEach(trans => {
                if (new Date(trans.date) >= startOfMonth) {
                    monthlySales += trans.amount;
                }
            });
        });

        res.json({ totalCustomers, totalDue, monthlySales });
    } catch (err) {
        res.status(500).json({ message: "Error fetching dashboard data" });
    }
});

// 2. ADD CUSTOMER (Fix: Manually set updatedAt to the chosen date)
app.post('/api/customers', async (req, res) => {
    const { name, totalDue, date } = req.body;
    try {
        const selectedDate = date ? new Date(date) : new Date();
        
        const newCustomer = new Customer({ 
            name, 
            totalDue, 
            // Save the transaction with the manual date
            transactions: [{ amount: totalDue, date: selectedDate }],
            // Force updatedAt to be the manual date so it shows correctly in the table
            updatedAt: selectedDate 
        });

        await newCustomer.save();
        res.json(newCustomer);
    } catch (err) {
        res.status(500).json({ message: "Error adding customer" });
    }
});

// 3. UPDATE CUSTOMER (Fix: Name is locked, Date is manually preserved)
app.put('/api/customers/:id', async (req, res) => {
    const { totalDue, date } = req.body; 
    try {
        const selectedDate = date ? new Date(date) : new Date();
        
        // Use { timestamps: false } to prevent Mongoose from setting updatedAt to "now"
        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            { 
                totalDue: totalDue, 
                updatedAt: selectedDate 
            },
            { returnDocument: 'after', timestamps: false }
        );

        if (!updatedCustomer) return res.status(404).json({ message: "Customer not found" });

        // Add to transaction history using the same manual date
        updatedCustomer.transactions.push({ 
            amount: totalDue, 
            date: selectedDate 
        });
        
        await updatedCustomer.save();
        res.json(updatedCustomer);
    } catch (err) {
        console.error("Update error:", err);
        res.status(500).json({ message: "Update failed" });
    }
});

// 4. DELETE CUSTOMER
app.delete('/api/customers/:id', async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Delete failed" });
    }
});

// 5. REPORTS (Filter by date)
app.get('/api/reports', async (req, res) => {
    const { start, end } = req.query;
    try {
        const customers = await Customer.find({
            "transactions.date": { $gte: new Date(start), $lte: new Date(end) }
        });
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: "Error fetching reports" });
    }
});

// 6. SETTINGS (Reset)
app.delete('/api/settings/reset', async (req, res) => {
    try {
        await Customer.deleteMany({});
        res.json({ message: "All data cleared" });
    } catch (err) {
        res.status(500).json({ message: "Reset failed" });
    }
});

// GET ALL CUSTOMERS - MUST BE BEFORE mongoose.connect!
app.get('/api/customers', async (req, res) => {
  try {
    const customers = await Customer.find().sort({ updatedAt: -1 });
    console.log("Customers fetched:", customers.length); // This will show in terminal
    res.json(customers);
  } catch (err) {
    console.error("Error in /api/customers route:", err);
    res.status(500).json({ message: "Server error fetching customers" });
  }
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => console.log(err));
