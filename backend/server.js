const authRoutes = require('./routes/auth');
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const leadRoutes = require('./routes/leads');

const app = express();

const allowedOrigins = [
    'http://localhost:5173',
    process.env.CLIENT_URL,
].filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);
app.use(express.json());

// health
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

//Routess
app.use('/api/auth', authRoutes)
app.use('/api/leads', leadRoutes);

//Error Handling 
app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ message: messages.join(', ') });
    }
    if (err.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid ID format' });
    }
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
});

// Connect db and start sercver 
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is running on port ${process.env.PORT || 5000}`);
    });
}).catch((err) => console.error('DB connection error: ', err));