# 💰 Expense Tracker

A personal expense tracking PWA with offline-first architecture.

## 🚀 Quick Start

1. **Clone and setup:**
   ```bash
   git clone <your-repo>
   cd expense-tracker
   cp env.example .env
   ```

2. **Configure Google Sheets:**
   - Create Google Cloud Project
   - Enable Sheets API
   - Create Service Account
   - Download credentials.json
   - Update .env with spreadsheet ID

3. **Run with Docker:**
   ```bash
   docker-compose up --build
   ```

4. **Access the app:**
   - Open http://localhost:8000
   - Works offline after first load

## ✨ Features

- ✅ Offline-first PWA
- ✅ Geolocation tracking
- ✅ Google Sheets integration
- ✅ Sync queue management
- ✅ CSV export
- ✅ Mobile-friendly

## 🔧 Development

- **Frontend:** React 18 + PWA
- **Backend:** PHP Lumen + Google Sheets API
- **Deployment:** Docker + GitHub Actions

## 📁 Project Structure

```
expense-tracker/
├── backend/               # PHP Lumen backend
│   ├── app/
│   ├── routes/
│   ├── public/            # React build copied here
│   └── Dockerfile
│
├── frontend/              # React PWA frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## 🔑 Environment Variables

- `GOOGLE_SHEETS_SPREADSHEET_ID`: Your Google Sheets ID
- `GOOGLE_SHEETS_WORKSHEET_NAME`: Worksheet name (default: Expenses)
- `REACT_APP_API_URL`: Backend API URL

## 🐳 Docker Commands

```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d

# Stop services
docker-compose down
```

## 📱 PWA Features

- Installable on mobile devices
- Works offline
- Service Worker caching
- Geolocation support
- Sync queue for offline expenses
