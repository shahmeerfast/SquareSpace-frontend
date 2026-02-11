import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import MobileNav from './components/MobileNav';
import Login from './pages/Login';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import AdminPhotos from './pages/AdminPhotos';
import AdminOrders from './pages/AdminOrders';
import AdminMagazines from './pages/AdminMagazines';
import Photos from './pages/Photos';
import Magazines from './pages/Magazines';
import Cart from './pages/Cart';
import Shipping from './pages/Shipping';
import Placeholder from './pages/Placeholder';
import './App.css';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/photos"
          element={
            <ProtectedRoute>
              <AdminPhotos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute>
              <AdminOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/magazines"
          element={
            <ProtectedRoute>
              <AdminMagazines />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Home />} />
        <Route path="/magazines" element={<Magazines />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/orders" element={<Placeholder page="orders" />} />
        <Route path="/contact" element={<Placeholder page="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MobileNav />
    </>
  );
}
