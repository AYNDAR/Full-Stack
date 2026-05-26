# ☕ Aromo Coffee House — Full-Stack Web Application

A professional, visually-rich coffee house website with a 360° virtual tour, built with **React + TypeScript + Tailwind CSS** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## 🗂 Project Structure

```
coffeehouse/
├── backend/                  # Node.js + Express + TypeScript API
│   └── src/
│       ├── config/db.ts      # MongoDB connection
│       ├── controllers/      # Route handlers (menu, reservation, contact, gallery)
│       ├── models/           # Mongoose schemas
│       ├── routes/           # Express routers (with validation middleware)
│       ├── middleware/       # errorHandler.ts, validation.ts
│       └── utils/            # dbHelpers.ts, seed.ts
│
├── frontend/                 # Vite + React + TypeScript + Tailwind
│   └── src/
│       ├── components/       # Reusable UI components
│       │   ├── layout/       # Header, Footer, Layout (with Outlet)
│       │   ├── home/         # HeroSection, FeaturedMenu, Testimonials
│       │   ├── menu/         # MenuList, MenuItemCard (with cart)
│       │   ├── gallery/      # ImageGrid (masonry), Lightbox
│       │   ├── reservation/  # ReservationForm
│       │   ├── virtual-tour/ # TourViewer (Pannellum), TourControls
│       │   └── common/       # Button, Spinner, ErrorMessage
│       ├── pages/            # HomePage, MenuPage, AboutPage, GalleryPage,
│       │                       VirtualTourPage, ContactPage, ReservationPage
│       ├── services/         # api.ts (Axios), tourService.ts (scene config)
│       ├── hooks/            # useMenu, useReservation
│       ├── context/          # CartContext
│       ├── types/            # TypeScript interfaces
│       ├── utils/            # helpers.ts (formatPrice, categoryLabel…)
│       └── styles/           # globals.css (Tailwind + custom)
│
└── database/                 # SQL migrations & seeds (PostgreSQL reference)
    ├── migrations/
    └── seeds/
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env       # set MONGODB_URI
npm run dev                # starts on :5000
npm run seed               # seeds menu + gallery data
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env       # set VITE_API_URL=http://localhost:5000/api
npm run dev                # starts on :5173
```

### 3. Docker (optional)
```bash
docker-compose up --build
```
Starts MongoDB + Backend + Frontend in containers.

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/menu` | All menu items (filter: `?category=espresso&featured=true`) |
| `GET` | `/api/menu/:id` | Single menu item |
| `POST` | `/api/menu` | Create menu item |
| `PUT` | `/api/menu/:id` | Update menu item |
| `DELETE` | `/api/menu/:id` | Delete menu item |
| `GET` | `/api/reservations` | All reservations |
| `POST` | `/api/reservations` | Create reservation |
| `PATCH` | `/api/reservations/:id/status` | Update status |
| `GET` | `/api/gallery` | Gallery images (filter: `?category=interior`) |
| `POST` | `/api/gallery` | Add gallery image |
| `POST` | `/api/contact` | Submit contact message |
| `GET` | `/api/health` | Health check |

---

## 🎨 Design System

- **Typography:** Playfair Display (headings) + Source Serif 4 (body) + DM Sans (UI)
- **Palette:** Espresso browns, warm creams, forest greens
- **Components:** Square-cornered (no border-radius) for a refined editorial feel
- **Animations:** Fade-up entrances, float orbs, steam effects

---

## 🗺 Virtual Tour

The tour uses [Pannellum](https://pannellum.org/) (CDN, no extra install) with equirectangular panoramas. To add your own spaces:

1. Edit `src/services/tourService.ts`
2. Replace `panorama` URLs with your own equirectangular `.jpg` images
3. Add hotspots with `pitch`/`yaw` coordinates

---

## 📦 Key Dependencies

### Frontend
- `react-router-dom` v6 — routing
- `axios` — API calls
- `pannellum` — 360° virtual tour (via CDN script in `index.html`)
- `lucide-react` — icons
- `tailwindcss` — utility CSS

### Backend
- `express` — HTTP server
- `mongoose` — MongoDB ODM
- `morgan` — request logging
- `cors` — cross-origin
- `dotenv` — env config
