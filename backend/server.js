const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config');

const reelRoutes = require('./routes/reelRoutes');
const instagramRoutes = require('./routes/instagramRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.use('/api/reels', reelRoutes);
app.use('/api/instagram', instagramRoutes);
app.use('/api/ai', aiRoutes);

// Serve frontend HTML pages for SPA routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(config.PORT, () => {
    console.log('Server running on http://localhost:${config.PORT}');
});