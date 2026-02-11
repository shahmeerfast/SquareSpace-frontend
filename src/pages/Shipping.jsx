import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartApi, ordersApi } from '../services/api';
import { getSessionId } from '../utils/session';
import './Shipping.css';

export default function Shipping() {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();
    const sessionId = getSessionId();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'US'
    });

    useEffect(() => {
        loadCart();
    }, []);

    async function loadCart() {
        try {
            const { ok, data } = await cartApi.get(sessionId);
            if (ok) {
                if (data.data.items.length === 0) {
                    navigate('/cart');
                    return;
                }
                setCart(data.data);
            }
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    }

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setIsProcessing(true);
        try {
            const { ok, data } = await ordersApi.create({
                sessionId,
                customerEmail: formData.email,
                shippingAddress: {
                    name: formData.name,
                    street: formData.street,
                    city: formData.city,
                    state: formData.state,
                    zip: formData.zip,
                    country: formData.country,
                }
            });

            if (ok) {
                // Navigate to order confirmation/payment
                navigate(`/orders/${data.data._id}`);
            } else {
                alert('Failed to create order: ' + (data.error || 'Unknown error'));
            }
        } catch (err) {
            console.error('Order creation error:', err);
            alert('An error occurred while creating your order');
        }
        setIsProcessing(false);
    }

    if (loading) return <div className="loading">Checking your cart...</div>;

    return (
        <div className="shipping-page">
            <div className="shipping-container">
                <header className="shipping-header">
                    <button className="back-btn" onClick={() => navigate('/cart')}>← Back to Cart</button>
                    <h1>Shipping & Contact</h1>
                    <p>Where should we send your order?</p>
                </header>

                <div className="shipping-content">
                    <form className="shipping-form" onSubmit={handleSubmit}>
                        <section className="form-section">
                            <h2>Contact Information</h2>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                />
                            </div>
                        </section>

                        <section className="form-section">
                            <h2>Shipping Address</h2>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="form-group">
                                <label>Street Address</label>
                                <input
                                    type="text"
                                    name="street"
                                    required
                                    value={formData.street}
                                    onChange={handleChange}
                                    placeholder="123 Main St"
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>State / Province</label>
                                    <input
                                        type="text"
                                        name="state"
                                        required
                                        value={formData.state}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>ZIP / Postal Code</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        required
                                        value={formData.zip}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Country</label>
                                    <select name="country" value={formData.country} onChange={handleChange}>
                                        <option value="US">United States</option>
                                        <option value="CA">Canada</option>
                                        <option value="GB">United Kingdom</option>
                                        <option value="AU">Australia</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        <button type="submit" className="submit-btn" disabled={isProcessing}>
                            {isProcessing ? 'Processing...' : 'Continue to Payment'}
                        </button>
                    </form>

                    <aside className="order-summary-sidebar">
                        <div className="summary-card">
                            <h3>Order Summary</h3>
                            <div className="summary-items">
                                {cart?.items.map(item => (
                                    <div key={item._id} className="mini-item">
                                        <span>{item.quantity}x {item.productType === 'magazine' ? item.magazineId?.title : 'Photo Print'}</span>
                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="summary-total">
                                <span>Total</span>
                                <span>${cart?.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
