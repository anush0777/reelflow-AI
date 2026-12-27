require('dotenv').config();

const config = {
  PORT: process.env.PORT || 3000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_USER: process.env.DB_USER || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_NAME: process.env.DB_NAME || 'reelflow_db',

  // Meta/Instagram API Configuration
  META_APP_ID: process.env.META_APP_ID || '',
  META_APP_SECRET: process.env.META_APP_SECRET || '',
  META_REDIRECT_URI: process.env.META_REDIRECT_URI || 'http://localhost:3000/api/instagram/callback',

  // AI Provider (for future integration)
  AI_PROVIDER: process.env.AI_PROVIDER || 'simulator',
  AI_API_KEY: process.env.AI_API_KEY || ''
};

module.exports = config;
