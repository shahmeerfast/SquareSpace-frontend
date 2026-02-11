import { useState, useEffect } from 'react';
import { flipbookApi, cartApi } from '../services/api';
import { getSessionId } from '../utils/session';
import './Magazines.css';

export default function Magazines() {
    const [magazines, setMagazines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [addingToCart, setAddingToCart] = useState(false);
    const sessionId = getSessionId();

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

    async function handleAddToCart(magazineId, isDigital) {
        setAddingToCart(true);
        try {
            const result = await cartApi.addItem({
                sessionId,
                productType: 'magazine',
                productId: magazineId,
                quantity: 1,
                isDigital
            });
            if (result.ok) {
                alert(`Added ${isDigital ? 'Digital' : 'Print Bundle'} to cart!`);
            } else {
                alert('Failed to add to cart: ' + (result.data?.error || 'Unknown error'));
            }
        } catch (err) {
            console.error('Add to cart error:', err);
            alert('An error occurred while adding to cart');
        }
        setAddingToCart(false);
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
                                    {mag.coverImage ? (
                                        <img src={mag.coverImage} alt={mag.title} />
                                    ) : (
                                        <div className="no-cover">No Cover</div>
                                    )}
                                </div>
                                <div className="mag-content">
                                    <h3>{mag.title}</h3>
                                    <p className="mag-desc">{mag.description || 'Exclusive culture deep-dives and digital features.'}</p>

                                    <div className="mag-options">
                                        <div className="option-row">
                                            <div className="option-info">
                                                <span className="option-label">Digital Version</span>
                                                <span className="option-price">${mag.digitalPrice || '2.99'}</span>
                                            </div>
                                            <button
                                                className="buy-btn digital"
                                                onClick={() => handleAddToCart(mag._id, true)}
                                            >
                                                Add Digital
                                            </button>
                                        </div>

                                        <div className="option-row">
                                            <div className="option-info">
                                                <span className="option-label">Print + Digital Bundle</span>
                                                <span className="option-price">${mag.printPrice || '14.99'}</span>
                                            </div>
                                            <button
                                                className="buy-btn print"
                                                onClick={() => handleAddToCart(mag._id, false)}
                                            >
                                                Add Bundle
                                            </button>
                                        </div>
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
