const express = require('express');
const router = express.Router();
const config = require('../config');

// Mock trends data based on Meta Graph API hashtag & insights structure
router.get('/trends', (req, res) => {
    res.json([
        {
            id: 'trend_1',
            hashtag: '#AItools2026',
            category: 'Tech & AI',
            engagementRate: '8.7%',
            avgViews: '245.2K',
            growth: '+142%',
            viralHook: '"Stop using ChatGPT until you watch this..."',
            suggestedAudio: 'Trending Synthwave - 120BPM'
        },
        {
            id: 'trend_2',
            hashtag: '#ProductivityHack',
            category: 'Business',
            engagementRate: '6.4%',
            avgViews: '180.5K',
            growth: '+95%',
            viralHook: '"3 tools that saved me 10 hours this week..."',
            suggestedAudio: 'Upbeat Lo-Fi Chill'
        },
        {
            id: 'trend_3',
            hashtag: '#DevLife',
            category: 'Software Engineering',
            engagementRate: '9.2%',
            avgViews: '310.0K',
            growth: '+210%',
            viralHook: '"Nobody is talking about this new full-stack setup..."',
            suggestedAudio: 'Tech Ambient Bass'
        }
    ]);
});

// Simulate Instagram Meta Graph API Account Status
router.get('/account-status', (req, res) => {
    // In real app, check database for user's stored token
    res.json({
        connected: false,
        accountName: null,
        permissionsNeeded: [
            'instagram_basic',
            'instagram_content_publish',
            'pages_read_engagement',

        ],
        oauthUrl: `https://www.facebook.com/v18.0/dialog/oauth?client_id=${config.META_APP_ID || 'YOUR_META_APP_ID'}&redirect_uri=${config.META_REDIRECT_URI || 'http://localhost:3000/api/instagram/callback'}&scope=instagram_basic,instagram_content_publish,pages_show_list,pages_read_engagement&response_type=code`
    });
});

// Instagram OAuth Callback - Handles the redirect from Meta
router.get('/callback', async (req, res) => {
    const { code, error, error_description } = req.query;

    if (error) {
        console.error('OAuth Error:', error, error_description);
        return res.redirect('/pages/settings.html?error=' + encodeURIComponent(error_description));
    }

    if (!code) {
        return res.redirect('/pages/settings.html?error=No authorization code received');
    }

    try {
        // Exchange code for access token
        const tokenResponse = await fetch('https://graph.facebook.com/v18.0/oauth/access_token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                client_id: config.META_APP_ID,
                client_secret: config.META_APP_SECRET,
                redirect_uri: config.META_REDIRECT_URI,
                code: code
            })
        });

        const tokenData = await tokenResponse.json();

        if (!tokenResponse.ok || tokenData.error) {
            throw new Error(tokenData.error?.message || 'Facebook token exchange failed');
        }

        // Get long-lived token (60 days)
        const longLivedResponse = await fetch(`https://graph.facebook.com/v18.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${config.META_APP_ID}&client_secret=${config.META_APP_SECRET}&fb_exchange_token=${tokenData.access_token}`);
        const longLivedData = await longLivedResponse.json();
        
        // Get Facebook Pages and linked Instagram accounts
        const pagesResponse = await fetch(
            `https://graph.facebook.com/v27.0/me/accounts?fields=id,name,access_token,tasks,instagram_business_account&access_token=${longLivedData.access_token}`
        );

        const pagesData = await pagesResponse.json();

        if (!pagesResponse.ok || pagesData.error) {
            throw new Error(
                pagesData.error?.message || 'Failed to retrieve Facebook Pages'
            );
        }

        if (!pagesData.data || pagesData.data.length === 0) {
            throw new Error(
                'No Facebook Pages found. Check your Page access and permissions.'
            );
        }

        // Find the Page connected to Instagram
        const connectedPage = pagesData.data.find(
            page => page.instagram_business_account
        );

        if (!connectedPage) {
            throw new Error(
                'Facebook Pages found, but no linked Instagram account was detected.'
            );
        }

        const igAccount = connectedPage.instagram_business_account;

        // Get Instagram account details
       const igResponse = await fetch(
    `https://graph.facebook.com/v27.0/${igAccount.id}?fields=id,username,profile_picture_url,followers_count,media_count`,
    {
        headers: {
            Authorization: `Bearer ${longLivedData.access_token}`
        }
    }
);

        const igData = await igResponse.json();

        if (!igResponse.ok || igData.error) {
            throw new Error(
                igData.error?.message || 'Failed to retrieve Instagram details'
            );
        }

        console.log('Connected Instagram:', igData.username);
// Redirect to settings after successful connection
const successParams = new URLSearchParams({
    success: 'true',
    username: igData.username || '',
    followers: String(igData.followers_count || 0),
    mediaCount: String(igData.media_count || 0)
});

res.redirect(`/pages/settings.html?${successParams.toString()}`);
} catch (err) {
    console.error('OAuth Callback Error:', err);

    res.redirect(
        '/pages/settings.html?error=' +
        encodeURIComponent(err.message)
    );
}
});

// Disconnect Instagram
router.post('/disconnect', (req, res) => {
    // In real app: Delete token from database
    res.json({ success: true, message: 'Instagram disconnected' });
});

// Get Feed (requires valid token)
router.get('/feed', async (req, res) => {
    // Mock response - in real app, use stored token to fetch from Graph API
    res.json({
        data: [
            { id: '1', media_type: 'REELS', media_url: 'https://picsum.photos/seed/reel1/400/600', caption: 'New AI tool launch! 🚀', like_count: 12400, comments_count: 342, timestamp: '2026-12-10T10:00:00+0000' },
            { id: '2', media_type: 'REELS', media_url: 'https://picsum.photos/seed/reel2/400/600', caption: 'Productivity hack #shorts', like_count: 8900, comments_count: 156, timestamp: '2026-12-08T14:30:00+0000' }
        ]
    });
});

// Publish Reel to Instagram (Container + Publish flow)
router.post('/publish', async (req, res) => {
    const { video_url, caption, access_token, ig_user_id } = req.body;

    // This is the actual Meta Graph API flow for Reels publishing:
    // 1. Create container: POST /{ig-user-id}/media with video_url, media_type=REELS, caption
    // 2. Check status: GET /{container-id}?fields=status_code
    // 3. Publish: POST /{ig-user-id}/media_publish with creation_id={container-id}

    res.json({
        success: true,
        message: 'Reel published to Instagram (simulated)',
        instagram_media_id: 'ig_' + Date.now(),
        instagram_permalink: 'https://www.instagram.com/reel/simulated/'
    });
});

module.exports = router;
