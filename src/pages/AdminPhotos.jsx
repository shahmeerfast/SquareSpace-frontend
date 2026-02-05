import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi, API_BASE_URL } from '../services/api';
import './AdminPhotos.css';

const BASE_URL = API_BASE_URL.replace('/api', '');

export default function AdminPhotos() {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadPhotos();
    }, []);

    async function loadPhotos() {
        setLoading(true);
        setError('');
        const { ok, data } = await adminApi.photos();
        if (ok && data?.data) {
            setPhotos(data.data);
        } else {
            setError(data?.error || 'Failed to load photos');
        }
        setLoading(false);
    }

    return (
        <div className="admin-page">
            <header className="page-header">
                <div>
                    <Link to="/admin" className="back-link">← Back to Dashboard</Link>
                    <h1>Photo Management</h1>
                    <p>View and manage all uploaded photos</p>
                </div>
            </header>

            {loading ? (
                <div className="loading-container">
                    <div className="loading-spinner" />
                    <p>Loading photos...</p>
                </div>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : (
                <div className="content">
                    <div className="stats-row">
                        <div className="stat-box">
                            <h3>Total Photos</h3>
                            <div className="stat-number">{photos.length}</div>
                        </div>
                    </div>

                    {photos.length === 0 ? (
                        <div className="empty-state">
                            <p>📸 No photos uploaded yet</p>
                        </div>
                    ) : (
                        <div className="photos-grid">
                            {photos.map((photo) => (
                                <div key={photo.id || photo._id} className="photo-card">
                                    <img
                                        src={`${BASE_URL}/uploads/${photo.filename}`}
                                        alt={photo.originalName}
                                        onError={(e) => e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>'}
                                    />
                                    <div className="photo-info">
                                        <p className="photo-name">{photo.originalName}</p>
                                        <p className="photo-date">{new Date(photo.uploadedAt || photo.createdAt).toLocaleDateString()}</p>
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
