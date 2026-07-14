const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Route files
const auth = require('./routes/auth');
const resources = require('./routes/resources');
const recommendation = require('./routes/recommendation');

// Mount routers
app.use('/api/auth', auth);
app.use('/api/resources', resources);
app.use('/api/recommendation', recommendation);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
