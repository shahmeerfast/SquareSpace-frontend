import { useState, useEffect } from 'react';
import { flipbookApi } from '../services/api';
import './Magazines.css';

export default function Magazines() {
    const [magazines, setMagazines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadMagazines();
    }, []);

    async function loadMagazines() {
        setLoading(true);
        try {
            const { ok, data } = await flipbookApi.magazines();
            if (ok && data?.data) {
                setMagazines(data.data);
            } else {
                setError('Failed to load magazines');
            }
        } catch (err) {
            setError('An error occurred while loading magazines');
            console.error(err);
        }
        setLoading(false);
    }

    return (
        <div className="magazines-page">
            <div className="magazines-container">
                <header className="magazines-header">
                    <h1>Magazine Store</h1>
                    <p>Discover our latest digital editions and exclusive culture deep-dives</p>
                </header>

                {loading ? (
                    <div className="loading-state">
                        <div className="loading-spinner"></div>
                        <p>Fetching the latest editions...</p>
                    </div>
                ) : error ? (
                    <div className="error-state">
                        <p>{error}</p>
                        <button onClick={loadMagazines}>Try Again</button>
                    </div>
                ) : magazines.length === 0 ? (
                    <div className="empty-state">
                        <p>No magazines available at the moment. Check back soon!</p>
                    </div>
                ) : (
                    <div className="magazines-gallery">
                        {magazines.map((mag) => (
                            <div key={mag.id || mag._id} className="mag-card">
                                <div className="mag-cover">
                                    {mag.links?.thumbnail ? (
                                        <img src={mag.links.thumbnail} alt={mag.title} />
                                    ) : (
                                        <div className="no-cover">No Cover</div>
                                    )}
                                </div>
                                <div className="mag-content">
                                    <h3>{mag.title}</h3>
                                    <p className="mag-desc">{mag.description || 'Exclusive digital edition'}</p>
                                    <div className="mag-footer">
                                        <span className="mag-price">$12.99</span>
                                        <button className="buy-btn">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
