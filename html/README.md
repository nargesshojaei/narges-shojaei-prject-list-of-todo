# My Weblog 📝

A responsive blog app using **JSON Server** as backend.

## Project Structure

```
weblog/
├── index.html       ← Blog list + search
├── add.html         ← Add / Edit blog
├── detail.html      ← Blog detail
├── db.json          ← JSON Server database
├── css/
│   └── style.css
└── js/
    ├── api.js       ← Shared API calls
    ├── index.js     ← List page logic
    ├── add.js       ← Add/Edit logic
    └── detail.js    ← Detail page logic
```

## Setup & Run

### 1. Install JSON Server
```bash
npm install -g json-server
```

### 2. Start the server
```bash
cd weblog
json-server --watch db.json --port 3000
```

### 3. Open in browser
Open `index.html` in your browser (use Live Server in VS Code or similar).

## Features
- ✅ View all blogs
- ✅ Search blogs (handled by backend via `title_like` query)
- ✅ Add new blog
- ✅ Edit existing blog (fields pre-filled, button changes to "Edit Blog")
- ✅ View blog detail with image
- ✅ Responsive design (mobile + desktop)
