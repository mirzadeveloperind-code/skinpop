
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect MongoDB
connectDB();

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Test API
app.get('/', (req, res) => {
    res.send('Welcome to SkinPop Backend API!');
});

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'SkinPop Backend is running!'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`SkinPop server running on port ${PORT}`);
});
