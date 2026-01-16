import React, { useState } from 'react';

const Register = ({ onRegister, onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const validatePassword = (pwd) => {
        // First character uppercase, any characters, at least 3 digits at end
        const passwordRegex = /^[A-Z].*(\d{3,})$/;
        return passwordRegex.test(pwd);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);

        // Validation
        if (!name || !email || !password || !confirmPassword) {
            setMessage('Please fill all fields');
            setIsLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
            setIsLoading(false);
            return;
        }

        if (!validatePassword(password)) {
            setMessage('Password must start with uppercase letter and end with at least 3 digits');
            setIsLoading(false);
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setMessage('Please enter a valid email address');
            setIsLoading(false);
            return;
        }

        // Send registration to backend
        fetch('http://localhost:5000/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                location: 'Not specified'
            }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                setMessage('Account created successfully!');
                setTimeout(() => {
                    onRegister({ email: email, name: name, role: 'user' });
                }, 1000);
            } else {
                setMessage(data.message || 'Registration failed');
            }
            setIsLoading(false);
        })
        .catch(error => {
            console.error('Registration error:', error);
            setMessage('An error occurred. Please try again.');
            setIsLoading(false);
        });
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">
                <h2>Create Account</h2>
                <p>Join our task management system</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="password-box">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                placeholder="Password (start with uppercase, end with 3+ digits)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                                required
                            />
                            <i
                                className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
                                onClick={() => setShowPassword(!showPassword)}
                                style={{ cursor: 'pointer' }}
                            ></i>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Creating account...' : 'Create Account'}
                    </button>

                    <p className="signup-link">
                        Already have an account? <a href="#" onClick={onSwitchToLogin}>Sign in</a>
                    </p>

                    {message && <div className={`message ${message.includes('error') || message.includes('Please') || message.includes('valid') || message.includes('match') || message.includes('exists') ? 'error' : ''}`}>{message}</div>}
                </form>
            </div>
        </div>
    );
};

export default Register;
