import React, { useState } from 'react';
import './styling/DailyInsider.css';

const DailyInsider = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!email.trim()) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }

        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            const response = await fetch('/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email })
            });

            const result = await response.json();

            if (result.success) {
                showMessage('Subscribed successfully! ✅', 'success');
                setEmail('');
            } else {
                showMessage(result.message || 'Failed to subscribe', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('Network error. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showMessage = (text, type) => {
        setMessage({ text, type });
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                setMessage({ text: '', type: '' });
            }, 5000);
        }
    };

    return (
        <div className="daily-insider-section">
            <div className="container">
                <form onSubmit={handleSubmit} className="email-form">
                    <div className="form-group">
                        <label htmlFor="email">SIGN UP FOR OUR DAILY INSIDER</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="off"
                            required
                        />
                    </div>
                    <button type="submit" className="send-btn" disabled={loading}>
                        {loading ? 'Subscribing...' : 'Subscribe'}
                    </button>
                </form>
                
                {loading && (
                    <div className="loading">
                        <div className="spinner"></div>
                        Subscribing...
                    </div>
                )}
                
                {message.text && (
                    <div className={`message ${message.type}`}>
                        {message.text}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DailyInsider;
