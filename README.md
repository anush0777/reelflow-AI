# ReelFlow AI

AI-powered Instagram Reels creation and approval platform.

## Project Structure
```
ReelFlow-AI/
├── backend/                 # Node.js Express API
│   ├── config/              # Configuration & Database
│   ├── controllers/         # Route controllers
│   ├── routes/              # API routes
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env                 # Environment variables
├── frontend/                # Static HTML/CSS/JS Dashboard
│   ├── index.html           # Dashboard
│   ├── style.css            # Modern design system
│   ├── script.js            # Shared utilities
│   └── pages/               # Feature pages
│       ├── feed.html        # Instagram Feed
│       ├── trends.html      # Discover Trends
│       ├── generator.html   # AI Reel Generator
│       ├── my-reels.html    # My Reels
│       ├── approval.html    # Approval Center
│       └── settings.html    # Settings & Instagram OAuth
├── database/                # MySQL Schema
│   └── schema.sql
└── README.md
```

## Features Implemented

| Feature | Status | Description |
|---------|--------|-------------|
| **Dashboard** | ✅ | Stats overview, recent reels from DB + localStorage |
| **Instagram Feed** | ✅ | Mock feed + OAuth connection flow ready |
| **Discover Trends** | ✅ | Algorithm-based trending topics with viral hooks |
| **AI Reel Generator** | ✅ | Generate scripts, captions, hashtags from trends |
| **My Reels** | ✅ | Saved drafts with view/edit/send-to-approval |
| **Approval Center** | ✅ | Review workflow: Approve/Reject with publish simulation |
| **Settings** | ✅ | Meta App config, Instagram OAuth, AI provider settings |
| **Database** | ✅ | MySQL schema with users, reels, published_reels, trends, logs |

## Quick Start

### 1. Prerequisites
- **Node.js** v18+ installed
- **MySQL** server running (local or remote)

### 2. Database Setup
```bash
# Run the schema (creates tables + seed data)
mysql -u root -p < database/schema.sql
```

### 3. Backend Setup
```bash
cd backend

# Install dependencies (already done)
npm install

# Configure environment
# Edit backend/.env with your MySQL password:
# DB_PASSWORD=your_actual_mysql_password

# For Instagram integration (optional - works in simulator mode without):
# META_APP_ID=your_meta_app_id
# META_APP_SECRET=your_meta_app_secret
# META_REDIRECT_URI=http://localhost:3000/api/instagram/callback

# Start server
node server.js
```
**Backend runs at:** `http://localhost:3000`

### 4. Frontend
Open `frontend/index.html` directly in your browser (double-click or use VS Code Live Server).

**No build step required** - pure HTML/CSS/JS.

---

## API Endpoints

### Reels (`/api/reels`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List all reels |
| GET | `/:id` | Get single reel |
| POST | `/` | Create new reel (from AI generator) |
| PUT | `/:id` | Update reel (status, rejection reason) |
| POST | `/:id/publish` | Mark as published with Instagram media ID |

### Instagram (`/api/instagram`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/trends` | Trending topics with engagement metrics |
| GET | `/account-status` | Check connection status + OAuth URL |
| GET | `/callback` | OAuth callback handler |
| POST | `/disconnect` | Disconnect Instagram |
| GET | `/feed` | Fetch user's Instagram feed |
| POST | `/publish` | Publish Reel to Instagram (container flow) |

### AI (`/api/ai`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/generate` | Generate Reel script from topic/niche/tone |

---

## Instagram Integration Setup (Optional)

To enable real Instagram publishing:

1. **Create Meta App**: https://developers.facebook.com/apps/
   - App Type: **Business**
   - Add **Instagram Basic Display** product

2. **Configure OAuth**:
   - Valid OAuth Redirect URI: `http://localhost:3000/api/instagram/callback`
   - App Domain: `localhost`
   - Privacy Policy URL: `http://localhost:3000/privacy` (can be placeholder)

3. **Required Permissions**:
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_read_engagement`
  

4. **Add to `.env`**:
   ```env
   META_APP_ID=your_app_id
   META_APP_SECRET=your_app_secret
   ```

5. **Connect in ReelFlow**:
   - Go to Settings page
   - Enter App ID/Secret
   - Click "Connect Instagram"
   - Authorize in Meta dialog

---

## Architecture Notes

### Data Flow
```
Frontend (HTML/JS) → REST API (Express) → MySQL
                                    ↓
                            Instagram Graph API (OAuth)
```

### Security
- CORS enabled for local development
- Environment variables for secrets (`.env` in `.gitignore`)
- Parameterized SQL queries (prevents injection)
- OAuth 2.0 flow for Instagram (no passwords stored)

### Simulator Mode
Without Meta credentials, the app runs in **simulator mode**:
- Trends: Mock algorithm data
- AI Generator: Built-in template engine
- Publishing: Simulated success responses
- Feed: Mock data

---

## Development

### Add New Feature Page
1. Create `frontend/pages/new-page.html`
2. Link in sidebar (`index.html` + all pages)
3. Add routes in `backend/routes/` if needed
4. Update `database/schema.sql` for new tables

### Database Changes
```bash
# Edit schema.sql, then re-run:
mysql -u root -p < database/schema.sql
```

---

## Next Development Stages

- [ ] Real AI integration (OpenAI/Claude API)
- [ ] Video upload + processing pipeline
- [ ] Scheduled publishing (cron jobs)
- [ ] Analytics dashboard with charts
- [ ] Team collaboration (multi-user)
- [ ] Mobile-responsive PWA

---

## License
Bachelor's Project - Educational Use"# reelflow-AI" 
