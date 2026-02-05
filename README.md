# MetagramMag Frontend

React-based frontend application for the MetagramMag digital magazine and photo printing platform.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- Backend server running on `http://localhost:3000`

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
# Opens on http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── MobileNav.jsx   # Mobile navigation
│   └── ProtectedRoute.jsx # Auth route protection
├── context/
│   └── AuthContext.jsx # Authentication context
├── pages/              # Page components
│   ├── AdminDashboard.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   └── Placeholder.jsx
├── services/           # API integration
│   ├── api.js         # API service layer
│   └── connectionTest.js # Connection testing
├── utils/
│   └── session.js     # Session management
├── App.jsx            # Main app component
└── main.jsx           # Entry point
```

## 🔌 Backend Integration

The frontend is fully integrated with the backend API. All API calls are handled through the service layer.

### Environment Configuration

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
```

### API Service Usage

```javascript
import { flipbookApi, cartApi, ordersApi } from './services/api';
import { getSessionId } from './utils/session';

// Get magazines
const { ok, data } = await flipbookApi.magazines();

// Add to cart
const sessionId = getSessionId();
await cartApi.addItem({
  sessionId,
  productType: 'magazine',
  productId: magazineId,
  quantity: 1,
});
```

### Authentication

```javascript
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  // Use auth state and methods
}
```

## 🧪 Testing Backend Connection

Open browser console and run:

```javascript
await window.logConnectionTest();
```

This will test:
- Health check endpoint
- Public API endpoints
- CORS configuration

## 📄 Available Routes

- `/` - Home page
- `/login` - Admin login
- `/admin` - Admin dashboard (protected)
- `/magazines` - Magazines page
- `/photos` - Photos upload page
- `/cart` - Shopping cart
- `/orders` - Order history
- `/contact` - Contact page

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router DOM v6** - Routing
- **Vite 5** - Build tool
- **Vanilla CSS** - Styling

## 📚 Documentation

See the [Backend Integration Guide](../server/README.md) for:
- Complete API reference
- Authentication flow
- Session management
- Error handling

## 🔐 Features

- ✅ JWT authentication
- ✅ Session management for guest users
- ✅ Protected routes for admin
- ✅ Mobile-responsive navigation
- ✅ Comprehensive API integration
- ✅ Error handling and auto-logout

## 🚦 Development Workflow

1. **Start backend:**
   ```bash
   cd ../server
   npm run dev
   ```

2. **Start frontend:**
   ```bash
   npm run dev
   ```

3. **Access app:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000/api

## 📝 Next Steps

- Implement full Magazines page
- Implement Photos upload page
- Implement Cart page
- Implement Orders history page
- Add payment integration UI
- Add loading states and error handling
