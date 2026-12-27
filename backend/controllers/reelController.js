const db = require('../config/db');

// GET /api/reels - Fetch all reels for dashboard
exports.getAllReels = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT r.*, u.username
            FROM reels r
            LEFT JOIN users u ON r.user_id = u.id
            ORDER BY r.created_at DESC
        `);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching reels:', error);
        res.status(500).json({ error: 'Database query failed' });
    }
};

// GET /api/reels/:id - Fetch single reel
exports.getReelById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM reels WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Reel not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching reel:', error);
        res.status(500).json({ error: 'Database query failed' });
    }
};

// POST /api/reels - Create new reel (from AI generator)
exports.createReel = async (req, res) => {
    try {
        const {
            user_id = 1, // Default to demo user
            title,
            niche,
            tone,
            script_hook,
            script_body,
            script_cta,
            caption,
            status = 'draft'
        } = req.body;

        const [result] = await db.query(`
            INSERT INTO reels (user_id, title, niche, tone, script_hook, script_body, script_cta, caption, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [user_id, title, niche, tone, script_hook, script_body, script_cta, caption, status]);

        const [newReel] = await db.query('SELECT * FROM reels WHERE id = ?', [result.insertId]);
        res.status(201).json(newReel[0]);
    } catch (error) {
        console.error('Error creating reel:', error);
        res.status(500).json({ error: 'Failed to create reel' });
    }
};

// PUT /api/reels/:id - Update reel (approve, reject, etc)
exports.updateReel = async (req, res) => {
    try {
        const { status, rejection_reason, instagram_media_id, published_at } = req.body;
        const reelId = req.params.id;

        const updates = [];
        const values = [];

        if (status) {
            updates.push('status = ?');
            values.push(status);
        }
        if (rejection_reason !== undefined) {
            updates.push('rejection_reason = ?');
            values.push(rejection_reason);
        }
        if (instagram_media_id) {
            updates.push('instagram_media_id = ?');
            values.push(instagram_media_id);
        }
        if (published_at) {
            updates.push('published_at = ?');
            values.push(published_at);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'No fields to update' });
        }

        values.push(reelId);
        await db.query(`UPDATE reels SET ${updates.join(', ')} WHERE id = ?`, values);

        const [updated] = await db.query('SELECT * FROM reels WHERE id = ?', [reelId]);
        res.json(updated[0]);
    } catch (error) {
        console.error('Error updating reel:', error);
        res.status(500).json({ error: 'Failed to update reel' });
    }
};

// POST /api/reels/:id/publish - Record published reel metrics
exports.publishReel = async (req, res) => {
    try {
        const { instagram_media_id, instagram_permalink } = req.body;
        const reelId = req.params.id;

        // Start transaction
        await db.query('START TRANSACTION');

        // Update reel status
        await db.query(
            'UPDATE reels SET status = ?, instagram_media_id = ?, published_at = NOW() WHERE id = ?',
            ['published', instagram_media_id, reelId]
        );

        // Get reel for user_id
        const [reel] = await db.query('SELECT user_id FROM reels WHERE id = ?', [reelId]);

        // Insert into published_reels
        await db.query(`
            INSERT INTO published_reels (reel_id, user_id, instagram_media_id, instagram_permalink)
            VALUES (?, ?, ?, ?)
        `, [reelId, reel[0].user_id, instagram_media_id, instagram_permalink]);

        await db.query('COMMIT');

        res.json({ success: true, message: 'Reel published successfully' });
    } catch (error) {
        await db.query('ROLLBACK');
        console.error('Error publishing reel:', error);
        res.status(500).json({ error: 'Failed to publish reel' });
    }
};
