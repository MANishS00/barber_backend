const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect MongoDB
connectDB();

// Middlewares
app.use(express.json());
app.use(
  cors({
    origin: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'x-email', 'x-password'],
    credentials: true,
  })
);

// Routes
app.use('/api/admin', adminRoutes);

// Health route
app.get('/', (req, res) => res.send('Salon Admin Backend Running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
