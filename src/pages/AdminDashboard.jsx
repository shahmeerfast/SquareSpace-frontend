import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminApi, flipbookApi } from '../services/api';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalPhotos: 0,
    totalMagazines: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    setLoading(true);
    const { ok, data } = await adminApi.dashboard();
    if (ok && data?.data?.stats) {
      setStats(data.data.stats);
    }
    setLoading(false);
  }

  async function handleSyncMagazines() {
    setActionLoading('sync');
    const { ok, data } = await flipbookApi.sync();
    setActionLoading(null);
    alert(ok ? 'Magazines synced successfully!' : data?.error || 'Sync failed');
    if (ok) loadStats();
  }

  async function handleHealth() {
    setActionLoading('health');
    const { ok, data } = await adminApi.health();
    setActionLoading(null);
    if (ok && data?.data) {
      const h = data.data;
      alert(`Database: ${h.database}\nFlipBook: ${h.flipbook}\nLulu: ${h.lulu}`);
    } else {
      alert(data?.error || 'Health check failed');
    }
  }

  const apiCards = [
    {
      id: 'flipbook',
      icon: '📚',
      title: 'FlipBook Management',
      desc: 'Manage digital magazines from Heyzine. Sync magazines, view details, and manage access.',
      gradient: 'flipbook',
      primaryAction: { label: 'Sync Magazines', onClick: handleSyncMagazines, loadingKey: 'sync' },
      secondaryAction: { label: 'View All', route: '/admin/magazines' },
    },
    {
      id: 'photos',
      icon: '📸',
      title: 'Photo Management',
      desc: 'View and manage uploaded photos. Track photo status and orders sent to Lulu.',
      gradient: 'photos',
      primaryAction: { label: 'View All Photos', route: '/admin/photos' },
    },
    {
      id: 'orders',
      icon: '📦',
      title: 'Order Management',
      desc: 'View and manage all orders. Track payment status and fulfillment progress.',
      gradient: 'orders',
      primaryAction: { label: 'View All Orders', route: '/admin/orders' },
    },
    {
      id: 'cart',
      icon: '🛒',
      title: 'Shopping Cart',
      desc: 'Monitor active shopping carts and cart analytics across all sessions.',
      gradient: 'cart',
    },
    {
      id: 'fulfillment',
      icon: '🚚',
      title: 'Lulu Fulfillment',
      desc: 'Sync and track order fulfillment status with Lulu print-on-demand service.',
      gradient: 'fulfillment',
      primaryAction: { label: 'View Orders', route: '/admin/orders' },
    },
    {
      id: 'health',
      icon: '💚',
      title: 'API Health',
      desc: 'Check the health status of all integrated APIs and services.',
      gradient: 'health',
      primaryAction: { label: 'Check Health', onClick: handleHealth, loadingKey: 'health' },
    },
  ];

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage your digital magazine and photo printing platform</p>
        </div>
        <div className="header-actions">
          {user && <span className="user-email">{user.email}</span>}
          <button type="button" className="btn btn-secondary" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {loading ? (
        <div className="dashboard-loading">
          <div className="loading-spinner" />
          <p>Loading stats...</p>
        </div>
      ) : (
        <>
          <section className="stats-grid">
            <div className="stat-card">
              <h3>Total Orders</h3>
              <div className="stat-value">{stats.totalOrders ?? 0}</div>
            </div>
            <div className="stat-card">
              <h3>Pending Orders</h3>
              <div className="stat-value">{stats.pendingOrders ?? 0}</div>
            </div>
            <div className="stat-card">
              <h3>Total Photos</h3>
              <div className="stat-value">{stats.totalPhotos ?? 0}</div>
            </div>
            <div className="stat-card">
              <h3>Total Magazines</h3>
              <div className="stat-value">{stats.totalMagazines ?? 0}</div>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <div className="stat-value">${(stats.totalRevenue ?? 0).toFixed(2)}</div>
            </div>
          </section>

          <section className="api-grid">
            {apiCards.map((card) => (
              <div key={card.id} className={`api-card api-card-${card.gradient}`}>
                <div className="api-icon">{card.icon}</div>
                <h2>{card.title}</h2>
                <p>{card.desc}</p>
                <div className="api-actions">
                  {card.primaryAction?.onClick && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={card.primaryAction.onClick}
                      disabled={actionLoading === card.primaryAction.loadingKey}
                    >
                      {actionLoading === card.primaryAction.loadingKey
                        ? '...'
                        : card.primaryAction.label}
                    </button>
                  )}
                  {card.primaryAction?.route && (
                    <Link
                      to={card.primaryAction.route}
                      className="btn btn-primary"
                    >
                      {card.primaryAction.label}
                    </Link>
                  )}
                  {card.secondaryAction?.route && (
                    <Link
                      to={card.secondaryAction.route}
                      className="btn btn-secondary"
                    >
                      {card.secondaryAction.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
