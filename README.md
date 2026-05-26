# 💊 MediCare Reminder App

A beautiful, elder-friendly medicine reminder web app built with React.

## Features
- 📅 **Today's Schedule** — Track which medicines you've taken with a progress bar
- 💊 **Medicine Manager** — Add/delete medicines with dosage, time, food instructions
- 📊 **7-Day History** — View your adherence history over the past week
- 🤖 **AI Chatbot** — Ask anything about medicines powered by Claude AI

---

## 🚀 Setup Instructions (Step by Step)

### Step 1 — Install Node.js
If you don't have Node.js, download and install it from:
👉 https://nodejs.org (choose the "LTS" version)

To verify installation, open your terminal/command prompt and type:
```
node --version
npm --version
```
Both should show a version number.

---

### Step 2 — Extract the ZIP
Extract the `medicare-app.zip` file to a folder on your computer.

---

### Step 3 — Open Terminal in the Project Folder
- **Windows**: Right-click inside the `medicare-app` folder → "Open in Terminal"
- **Mac**: Right-click the folder → "New Terminal at Folder"

---

### Step 4 — Install Dependencies
In the terminal, run:
```
npm install
```
This will download all required packages (takes 1-2 minutes).

---

### Step 5 — Set Up Your Anthropic API Key (for AI Chat feature)

1. Go to https://console.anthropic.com/ and sign up / log in
2. Click **API Keys** → **Create Key** → Copy the key
3. In the project folder, find the file called `.env.example`
4. Rename it to `.env` (remove the `.example` part)
5. Open `.env` in any text editor (Notepad, VS Code, etc.)
6. Replace `your_api_key_here` with your actual API key:
   ```
   REACT_APP_ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
   ```
7. Save the file.

> ⚠️ The app works without the API key — only the AI Chat feature will be disabled.

---

### Step 6 — Start the App
```
npm start
```
The app will automatically open in your browser at:
👉 http://localhost:3000

---

## 📁 Project Structure

```
medicare-app/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/
│   │   ├── Header.jsx       # App header with greeting
│   │   ├── Header.module.css
│   │   ├── TabNav.jsx       # Bottom tab navigation
│   │   ├── TabNav.module.css
│   │   ├── TodayTab.jsx     # Today's medicine schedule
│   │   ├── TodayTab.module.css
│   │   ├── MedicinesTab.jsx # Add/manage medicines
│   │   ├── MedicinesTab.module.css
│   │   ├── HistoryTab.jsx   # 7-day history view
│   │   ├── HistoryTab.module.css
│   │   ├── ChatTab.jsx      # AI chatbot
│   │   └── ChatTab.module.css
│   ├── hooks/
│   │   └── useMedicines.js  # Custom hook for data storage
│   ├── App.js               # Main app component
│   ├── App.css              # App-level styles
│   ├── index.js             # React entry point
│   └── index.css            # Global CSS variables & styles
├── .env.example             # API key template
├── .gitignore
├── package.json
└── README.md
```

---

## 🛠️ Useful Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm install` | Install dependencies |

---

## 💡 Tips
- All medicine data is saved in your browser's localStorage — no server needed!
- The app works offline (except AI chat)
- Works great on mobile browsers too

---

## 🆘 Troubleshooting

**"npm is not recognized"** → Install Node.js from https://nodejs.org

**"Module not found"** → Run `npm install` again

**AI Chat not working** → Check your `.env` file has the correct API key

**App not opening** → Make sure port 3000 is free, or open http://localhost:3000 manually
