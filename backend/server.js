const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
// Only connect if MONGO_URI is present, otherwise handle gracefully for setup
if (process.env.MONGO_URI) {
    connectDB();
} else {
    console.warn("MONGO_URI not found in .env file. Database connection skipped.");
}

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.use('/api/leads', require('./routes/leadRoutes'));

// Basic Auth Route (Simulated for now as per requirements)
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    
    // Hardcoded admin for "Basic Auth" requirement
    // In production, this would verify against a User collection and hash
    if (email === 'admin@example.com' && password === 'admin123') {
        res.json({
            success: true,
            token: 'dummy-jwt-token-for-demo',
            user: {
                name: 'Admin User',
                email: 'admin@example.com'
            }
        });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
