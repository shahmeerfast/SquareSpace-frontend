import { useState, useEffect, useRef } from 'react';
import { photosApi, API_BASE_URL } from '../services/api';
import { getSessionId } from '../utils/session';
import './Photos.css';

const BASE_URL = API_BASE_URL.replace('/api', '');

export default function Photos() {
    const [photos, setPhotos] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);
    const sessionId = getSessionId();

    useEffect(() => {
        loadPhotos();
    }, []);

    async function loadPhotos() {
        setLoading(true);
        try {
            const { ok, data } = await photosApi.list(sessionId);
            if (ok && data?.data) {
                setPhotos(data.data);
            }
        } catch (err) {
            console.error('Error loading photos:', err);
        }
        setLoading(false);
    }

    async function handleFileChange(e) {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        setUploading(true);
        setError('');

        try {
            for (const file of files) {
                const formData = new FormData();
                formData.append('photo', file);
                formData.append('sessionId', sessionId);

                const result = await photosApi.upload(formData);
                if (result.success) {
                    // Refresh list after each successful upload or at the end
                    await loadPhotos();
                } else {
                    setError(result.error || 'Upload failed');
                }
            }
        } catch (err) {
            setError('An error occurred during upload');
            console.error(err);
        }

        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }

    async function handleDelete(id) {
        if (!window.confirm('Are you sure you want to delete this photo?')) return;

        try {
            const { ok } = await photosApi.delete(id);
            if (ok) {
                setPhotos(photos.filter(p => (p.id || p._id) !== id));
            }
        } catch (err) {
            console.error('Error deleting photo:', err);
        }
    }

    return (
        <div className="photos-page">
            <div className="photos-container">
                <header className="photos-header">
                    <h1>Send Your Pics</h1>
                    <p>Upload photos to create your custom prints and photo books</p>
                </header>

                <section className="upload-section">
                    <div
                        className={`dropzone ${uploading ? 'uploading' : ''}`}
                        onClick={() => !uploading && fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            multiple
                            accept="image/*"
                            style={{ display: 'none' }}
                        />
                        <div className="dropzone-content">
                            <span className="upload-icon">📸</span>
                            {uploading ? (
                                <p>Uploading your memories...</p>
                            ) : (
                                <>
                                    <p>Click to select or drag and drop photos</p>
                                    <span>Supports JPG, PNG (Max 10MB)</span>
                                </>
                            )}
                        </div>
                        {uploading && <div className="upload-progress-bar" />}
                    </div>
                    {error && <p className="upload-error">{error}</p>}
                </section>

                <section className="gallery-section">
                    <h2>Your Uploaded Photos</h2>
                    {loading ? (
                        <div className="loading-gallery">
                            <div className="loading-spinner"></div>
                            <p>Loading your gallery...</p>
                        </div>
                    ) : photos.length === 0 ? (
                        <div className="empty-gallery">
                            <p>No photos uploaded yet. Start by uploading some above!</p>
                        </div>
                    ) : (
                        <div className="photos-grid">
                            {photos.map(photo => (
                                <div key={photo.id || photo._id} className="photo-item">
                                    <img
                                        src={`${BASE_URL}/uploads/${photo.filename}`}
                                        alt={photo.originalName}
                                    />
                                    <button
                                        className="delete-photo-btn"
                                        onClick={() => handleDelete(photo.id || photo._id)}
                                        title="Delete photo"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
