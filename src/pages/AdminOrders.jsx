import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import './AdminPhotos.css';

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadOrders();
    }, []);

    async function loadOrders() {
        setLoading(true);
        setError('');
        const { ok, data } = await adminApi.orders();
        if (ok && data?.data) {
            setOrders(data.data);
        } else {
            setError(data?.error || 'Failed to load orders');
        }
        setLoading(false);
    }

    const getStatusBadge = (status) => {
        const colors = {
            pending: '#ffa500',
            paid: '#4caf50',
            processing: '#2196f3',
            fulfilled: '#9c27b0',
            shipped: '#00bcd4',
            cancelled: '#f44336',
        };
        return {
            backgroundColor: colors[status] || '#999',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '0.8rem',
            fontWeight: '600',
            textTransform: 'capitalize',
        };
    };

    return (
        <div className="admin-page">
            <header className="page-header">
                <div>
                    <Link to="/admin" className="back-link">← Back to Dashboard</Link>
                    <h1>Order Management</h1>
                    <p>View and manage all orders</p>
                </div>
            </header>

            {loading ? (
                <div className="loading-container">
                    <div className="loading-spinner" />
                    <p>Loading orders...</p>
                </div>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <div className="content">
                    <div className="stats-row">
                        <div className="stat-box">
                            <h3>Total Orders</h3>
                            <div className="stat-number">{orders.length}</div>
                        </div>
                        <div className="stat-box" style={{ background: 'linear-gradient(135deg, #43e97b, #38f9d7)' }}>
                            <h3>Paid Orders</h3>
                            <div className="stat-number">
                                {orders.filter(o => o.paymentStatus === 'completed').length}
                            </div>
                        </div>
                    </div>

                    {orders.length === 0 ? (
                        <div className="empty-state">
                            <p>📦 No orders yet</p>
                        </div>
                    ) : (
                        <div className="table-container">
                            <table className="orders-table">
                                <thead>
                                    <tr>
                                        <th>Order #</th>
                                        <th>Customer</th>
                                        <th>Items</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order._id}>
                                            <td><strong>{order.orderNumber}</strong></td>
                                            <td>{order.customerEmail}</td>
                                            <td>{order.items?.length || 0}</td>
                                            <td>${order.total?.toFixed(2) || '0.00'}</td>
                                            <td><span style={getStatusBadge(order.status)}>{order.status}</span></td>
                                            <td><span style={getStatusBadge(order.paymentStatus)}>{order.paymentStatus}</span></td>
                                            <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
