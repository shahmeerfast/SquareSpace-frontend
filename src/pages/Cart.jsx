import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartApi, ordersApi, API_BASE_URL } from '../services/api';
import { getSessionId } from '../utils/session';
import './Cart.css';

const BASE_URL = API_BASE_URL.replace('/api', '');

export default function Cart() {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const navigate = useNavigate();
    const sessionId = getSessionId();

    useEffect(() => {
        loadCart();
    }, []);

    async function loadCart() {
        setLoading(true);
        try {
            const { ok, data } = await cartApi.get(sessionId);
            if (ok) {
                setCart(data.data);
            } else {
                setError('Failed to load cart');
            }
        } catch (err) {
            setError('An error occurred while loading your cart');
            console.error(err);
        }
        setLoading(false);
    }

    async function handleUpdateQuantity(itemId, newQuantity) {
        if (newQuantity < 1) return;
        try {
            const { ok, data } = await cartApi.updateItem(itemId, sessionId, newQuantity);
            if (ok) {
                setCart(data.data);
            }
        } catch (err) {
            console.error('Update quantity error:', err);
        }
    }

    async function handleRemoveItem(itemId) {
        try {
            const { ok, data } = await cartApi.removeItem(itemId, sessionId);
            if (ok) {
                setCart(data.data);
            }
        } catch (err) {
            console.error('Remove item error:', err);
        }
    }

    if (loading) return (
        <div className="cart-loading">
            <div className="loading-spinner"></div>
            <p>Loading your cart...</p>
        </div>
    );

    const items = cart?.items || [];
    const total = cart?.total || 0;

    return (
        <div className="cart-page">
            <div className="cart-container">
                <header className="cart-header">
                    <h1>Your Shopping Cart</h1>
                    <p>Review your items and proceed to checkout</p>
                </header>

                {items.length === 0 ? (
                    <div className="empty-cart">
                        <div className="empty-icon">🛒</div>
                        <h2>Your cart is empty</h2>
                        <p>Browse our magazines and photo products to add items here.</p>
                        <button onClick={() => navigate('/magazines')} className="browse-btn">
                            Browse Magazines
                        </button>
                    </div>
                ) : (
                    <div className="cart-content">
                        <div className="cart-items">
                            {items.map((item) => (
                                <div key={item._id} className="cart-item">
                                    <div className="item-image">
                                        {item.productType === 'magazine' ? (
                                            <img
                                                src={item.magazineId?.coverImage || '/placeholder-mag.png'}
                                                alt={item.magazineId?.title}
                                            />
                                        ) : (
                                            <div className="photo-stack">
                                                {item.photoIds?.slice(0, 3).map((photo, i) => (
                                                    <img
                                                        key={photo._id}
                                                        src={`${BASE_URL}/uploads/${photo.filename}`}
                                                        alt="Photo print"
                                                        style={{ transform: `rotate(${i * 5 - 5}deg)` }}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="item-details">
                                        <h3>{item.productType === 'magazine' ? item.magazineId?.title : 'Custom Photo Print'}</h3>
                                        <p className="item-meta">
                                            {item.productType === 'magazine' ? (
                                                <span className={`tag ${item.isDigital ? 'digital' : 'print'}`}>
                                                    {item.isDigital ? 'Digital Edition' : 'Print + Digital Bundle'}
                                                </span>
                                            ) : (
                                                <span className="tag photo">{item.photoIds?.length} Photos</span>
                                            )}
                                        </p>
                                        <div className="item-pricing">
                                            <span className="unit-price">${item.price.toFixed(2)}</span>
                                            {item.shippingFee > 0 && (
                                                <span className="shipping-note">+ ${item.shippingFee.toFixed(2)} shipping</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="item-actions">
                                        <div className="quantity-controls">
                                            <button onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}>+</button>
                                        </div>
                                        <button className="remove-btn" onClick={() => handleRemoveItem(item._id)}>Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <div className="summary-card">
                                <h3>Order Summary</h3>
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Estimated Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <button
                                    className="checkout-btn"
                                    onClick={() => navigate('/shipping')}
                                >
                                    Proceed to Shipping
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
