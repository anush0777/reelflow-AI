-- Database Schema for ReelFlow AI

CREATE DATABASE IF NOT EXISTS reelflow_db;
USE reelflow_db;

-- User account table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    instagram_id VARCHAR(50) UNIQUE,
    instagram_username VARCHAR(100),
    access_token TEXT,
    token_expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Reel generation tasks table
CREATE TABLE IF NOT EXISTS reels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    title VARCHAR(255) NOT NULL,
    niche VARCHAR(100),
    tone VARCHAR(50),
    script_hook TEXT,
    script_body TEXT,
    script_cta TEXT,
    caption TEXT,
    hashtags TEXT,
    status ENUM('draft', 'pending', 'pending_approval', 'approved', 'rejected', 'published') DEFAULT 'draft',
    instagram_media_id VARCHAR(100) NULL,
    published_at TIMESTAMP NULL,
    rejection_reason TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Published reels tracking
CREATE TABLE IF NOT EXISTS published_reels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reel_id INT,
    user_id INT,
    instagram_media_id VARCHAR(100) NOT NULL,
    instagram_permalink VARCHAR(500),
    views BIGINT DEFAULT 0,
    likes BIGINT DEFAULT 0,
    comments BIGINT DEFAULT 0,
    shares BIGINT DEFAULT 0,
    reaches BIGINT DEFAULT 0,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reel_id) REFERENCES reels(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Trending topics cache (for algorithm analysis)
CREATE TABLE IF NOT EXISTS trends_cache (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hashtag VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    engagement_rate DECIMAL(5,2),
    avg_views BIGINT,
    growth_percent DECIMAL(5,2),
    viral_hook TEXT,
    suggested_audio VARCHAR(200),
    fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP
);

-- AI generation logs
CREATE TABLE IF NOT EXISTS ai_generation_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    prompt_topic VARCHAR(255),
    prompt_niche VARCHAR(100),
    prompt_tone VARCHAR(50),
    generated_title VARCHAR(255),
    tokens_used INT,
    model_used VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Seed Data
INSERT INTO users (username, email, instagram_username)
SELECT * FROM (SELECT 'demo_user', 'demo@reelflow.ai', 'demo_creator') AS tmp
WHERE NOT EXISTS (SELECT id FROM users WHERE username = 'demo_user') LIMIT 1;

INSERT INTO reels (user_id, title, niche, tone, script_hook, script_body, script_cta, caption, status)
SELECT * FROM (SELECT 1, 'Summer Vibes Reel', 'Lifestyle', 'Energetic', 'Summer is here!', 'Best summer tips...', 'Follow for more!', '#summer #vibes', 'pending') AS tmp
WHERE NOT EXISTS (SELECT id FROM reels WHERE title = 'Summer Vibes Reel') LIMIT 1;

INSERT INTO reels (user_id, title, niche, tone, script_hook, script_body, script_cta, caption, status)
SELECT * FROM (SELECT 1, 'Tech Review Reel', 'Technology', 'Educational', 'New gadget alert!', 'Full review...', 'Subscribe!', '#tech #review', 'approved') AS tmp
WHERE NOT EXISTS (SELECT id FROM reels WHERE title = 'Tech Review Reel') LIMIT 1;
