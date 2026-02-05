import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import './AdminPhotos.css';

export default function AdminMagazines() {
    const [magazines, setMagazines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadMagazines();
    }, []);

    async function loadMagazines() {
        setLoading(true);
        setError('');
        const { ok, data } = await adminApi.magazines();
        if (ok && data?.data) {
            setMagazines(data.data);
        } else {
            setError(data?.error || 'Failed to load magazines');
        }
        setLoading(false);
    }

    return (
        <div className="admin-page">
            <header className="page-header">
                <div>
                    <Link to="/admin" className="back-link">← Back to Dashboard</Link>
                    <h1>Magazine Management</h1>
                    <p>View and manage digital magazines from Heyzine FlipBook</p>
                </div>
            </header>

            {loading ? (
                <div className="loading-container">
                    <div className="loading-spinner" />
                    <p>Loading magazines...</p>
                </div>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <div className="content">
                    <div className="stats-row">
                        <div className="stat-box" style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
                            <h3>Total Magazines</h3>
                            <div className="stat-number">{magazines.length}</div>
                        </div>
                    </div>

                    {magazines.length === 0 ? (
                        <div className="empty-state">
                            <p>📚 No magazines synced yet. Click "Sync Magazines" on the dashboard.</p>
                        </div>
                    ) : (
                        <div className="magazines-grid">
                            {magazines.map((magazine) => (
                                <div key={magazine.id || magazine._id} className="magazine-card">
                                    {magazine.coverImage && (
                                        <img
                                            src={magazine.coverImage}
                                            alt={magazine.title || 'Magazine'}
                                            onError={(e) => e.target.style.display = 'none'}
                                        />
                                    )}
                                    <div className="magazine-info">
                                        <h3>{magazine.title || 'Untitled Magazine'}</h3>
                                        {magazine.description && <p>{magazine.description}</p>}
                                        {magazine.subtitle && !magazine.description && <p>{magazine.subtitle}</p>}
                                        <div className="magazine-meta">
                                            <div className="meta-row">
                                                <span className="meta-label">Pages:</span>
                                                <span className="meta-value">{magazine.metadata?.pages || 'N/A'}</span>
                                            </div>
                                            {magazine.createdAt && (
                                                <div className="meta-row">
                                                    <span className="meta-label">Created:</span>
                                                    <span className="meta-value">{new Date(magazine.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                            {magazine.embedUrl && (
                                                <a
                                                    href={magazine.embedUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="view-flipbook-btn"
                                                >
                                                    View Flipbook →
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
