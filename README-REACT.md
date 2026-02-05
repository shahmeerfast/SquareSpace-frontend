# Metagrammag Frontend (React)

React.js frontend for the Metagrammag admin dashboard and public pages, built with **Vite** and **React Router**.

## Tech Stack

- **React 18**
- **Vite 5**
- **React Router 6**
- CSS (no UI library; custom styles)

## Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Configure API URL

Create a `.env` file (or copy from `.env.example`):

```bash
cp .env.example .env
```

Set your backend API base URL:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Run the backend

Ensure the backend is running (e.g. `cd server && npm run dev`).

### 4. Start the dev server

```bash
npm run dev
```

The app will open at **http://localhost:5500** (or the port shown in the terminal).

## Scripts

| Command       | Description                |
|---------------|----------------------------|
| `npm run dev` | Start dev server (Vite)    |
| `npm run build` | Production build        |
| `npm run preview` | Preview production build |

## Routes

| Path       | Description                    | Auth   |
|------------|--------------------------------|--------|
| `/`        | Home                           | Public |
| `/login`   | Admin login                    | Public |
| `/admin`   | Admin dashboard (stats, APIs)  | Admin  |
| `/magazines` | Magazine store (placeholder) | Public |
| `/photos`  | Send Pics (placeholder)       | Public |
| `/cart`    | Shopping cart (placeholder)    | Public |
| `/orders`  | My orders (placeholder)       | Public |
| `/contact` | Contact (placeholder)         | Public |

## Project Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── api.js
│   ├── components/
│   │   ├── ProtectedRoute.jsx
│   │   ├── MobileNav.jsx
│   │   └── MobileNav.css
│   └── pages/
│       ├── Login.jsx
│       ├── Login.css
│       ├── Home.jsx
│       ├── Home.css
│       ├── AdminDashboard.jsx
│       ├── AdminDashboard.css
│       ├── Placeholder.jsx
│       └── Placeholder.css
└── README-REACT.md
```

## Features

- **Auth**: Login with admin credentials; JWT stored in `localStorage`. Protected routes redirect to `/login` when not authenticated.
- **Admin Dashboard**: Stats (orders, photos, magazines, revenue), API cards (FlipBook, Photos, Orders, Cart, Fulfillment, Health), Sync Magazines and Check Health actions.
- **Mobile Nav**: 3D bubbled, color-coded bottom nav on viewports &lt; 769px (Home, Magazines, Send Pics, Cart, Orders, Contact).
- **API Service**: Central `api.js` with `authApi`, `adminApi`, `flipbookApi`, `photosApi`, `cartApi`, `ordersApi`. Base URL from `VITE_API_URL`.

## Build for production

```bash
npm run build
```

Output is in `dist/`. Serve with any static host or point your server’s static middleware at `dist`.

## CORS

If you see CORS errors, ensure the backend `ALLOWED_ORIGINS` includes your frontend origin (e.g. `http://localhost:5500`, `http://127.0.0.1:5500`).
