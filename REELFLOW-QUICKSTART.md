# Reelflow AI - One-Click Shortcut

## How to Start Everything in One Click

### Option 1: Double-Click Batch File
1. Navigate to: `C:\Users\User\Reelflow-AI\start-reelflow.bat`
2. **Double-click** the file
3. ✅ Everything starts automatically

### What Happens:
- **Backend server** starts on `http://localhost:3000`
- **Frontend** opens automatically in your default browser
- **Database** connects via MySQL (using your `.env` config)

### Option 2: Manual Start (if you prefer terminal)

```batch
:: Step 1: Start the backend
cd C:\Users\User\Reelflow-AI\backend
node server.js

:: Step 2: In a separate terminal, open the frontend
start http://localhost:3000
```

### Project Structure Powered:
- **Backend**: Node.js + Express + MySQL
- **Frontend**: Static HTML/CSS/JS (ReelFlow AI dashboard)
- **API Endpoints**: `/api/reels`, `/api/instagram`, `/api/ai`
- **Database**: MySQL (`reelflow_db`)

### Default Config (from `.env`):
- Port: 3000
- DB Host: localhost
- DB User: root
- DB Name: reelflow_db

### Need to Stop?
Close the backend terminal window. The browser tab can be closed normally.

---
*Generated for: Reelflow AI project*