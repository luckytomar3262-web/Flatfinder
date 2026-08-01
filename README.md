# 🏠 FlatFinder

> Find verified flat rooms near you — zero brokerage, Delhi NCR, Noida & Gurugram.

A complete room-rental platform built with **React + Vite**. Includes home page, listings with filters, room detail with photo gallery, user dashboard, property posting with smart budget suggestion, live chat, and a full admin panel.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open **http://localhost:5173** in Chrome.

### 3. Build for production
```bash
npm run build
```
The built files go into the `dist/` folder.

### 4. Preview the production build
```bash
npm run preview
```

---

## 🔐 Demo Login Credentials

| Role  | Email                    | Password     |
|-------|--------------------------|--------------|
| Admin | admin@flatfinder.com     | admin123     |
| User  | john@example.com         | password123  |
| User  | priya@example.com        | user123      |

---

## 📦 Tech Stack

| Package        | Version  | Purpose                    |
|----------------|----------|----------------------------|
| React          | 18.3.x   | UI framework               |
| Vite           | 5.4.x    | Dev server & bundler       |
| lucide-react   | 0.383.x  | Icon library               |
| recharts       | 2.12.x   | Admin dashboard charts     |

---

## 🗂 Project Structure

```
flatfinder/
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies & scripts
├── eslint.config.js     # Linting rules
└── src/
    ├── main.jsx         # React entry point
    ├── index.css        # Global styles
    └── App.jsx          # Complete FlatFinder app (all components)
```

---

## 🌐 Pages & Features

| Page             | Route (state) | Description                                          |
|------------------|---------------|------------------------------------------------------|
| Home             | `home`        | Hero, featured listings, how-it-works, CTA           |
| Browse Rooms     | `listings`    | Search + filters + sort, room cards grid             |
| Room Detail      | `room`        | Photo gallery, amenities, chat with owner            |
| Login / Register | `login`       | Auth with validation, Enter key support              |
| User Dashboard   | `dashboard`   | Saved rooms, my listings, post property              |
| Post Property    | (tab)         | 4-step wizard with photo upload & budget suggestion  |
| Admin Panel      | `admin`       | Charts, manage listings & users                      |

---

## ✨ Key Features

- **Smart Budget Suggestion** — recommends rent based on type, location, sqft, amenities
- **Photo Upload** — drag & drop, up to 8 photos, cover image, live preview
- **Live Chat** — message property owners; numbers auto-masked with ★ for privacy
- **Floating + Button** — quick-access "Post Property" button on every page
- **Enter to Login** — press Enter in any auth input to submit
- **Admin Dashboard** — bar & pie charts, toggleable listing status, user management

---

## 🚀 Deploy to the Web

### Netlify (easiest — 3 min, no account needed)
1. Run `npm run build`
2. Go to [netlify.com/drop](https://netlify.com/drop)
3. Drag the `dist/` folder onto the page
4. Live! ✅

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
1. Add `base: '/flatfinder/'` to `vite.config.js`
2. Run `npm run deploy`
3. Live at `yourusername.github.io/flatfinder`

---

## 📝 Notes

- All data is **in-memory** (no backend/database). Refreshing the page resets everything.
- To add a real backend, connect to a Node.js/Express or Next.js API.
- Image uploads create object URLs — they reset on page refresh (expected behavior without a server).

---

Built with ❤️ using React + Vite
