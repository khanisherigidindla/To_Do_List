import React, { useState, useEffect } from 'react';

const Login = ({ onLogin, onSwitchToRegister }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [registerMode, setRegisterMode] = useState(false);
    const [location, setLocation] = useState('');
    const [username, setUsername] = useState('');
    const [adminLoginAttempt, setAdminLoginAttempt] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);

        // Validation
        if (!email || !password) {
            setMessage('Please enter both email and password');
            setIsLoading(false);
            return;
        }

        // API call to backend
        const endpoint = registerMode ? '/register' : '/login';
        const payload = registerMode ? { name, email, password, location } : { email, password };

        fetch('http://localhost:5000' + endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                if (registerMode) {
                    setMessage('Account created successfully! Please login.');
                    setRegisterMode(false);
                } else {
                    // Check for admin from backend response
                    const userRole = data.user?.role || 'user';
                    const userEmail = data.user?.email || email;

                    localStorage.setItem('role', userRole);
                    localStorage.setItem('userEmail', userEmail);
                    localStorage.setItem('username', userEmail);
                    localStorage.setItem('isAdmin', userRole === 'admin' ? 'true' : 'false');
                    localStorage.setItem('userName', userRole === 'admin' ? 'Khanish Ram' : userEmail);
                    localStorage.setItem('loginTime', new Date().toISOString());

                    onLogin({ email: userEmail, role: userRole });
                }
            } else {
                setMessage(data.message);
                if (data.message.includes('No account matches')) {
                    setRegisterMode(true);
                }
            }
            setIsLoading(false);
        })
        .catch(error => {
            console.error('Error:', error);
            setMessage('An error occurred. Please try again.');
            setIsLoading(false);
        });

        if (rememberMe) {
            localStorage.setItem('rememberedEmail', email);
        }
    };

    // Load remembered email on component mount
    useEffect(() => {
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        if (rememberedEmail) {
            setEmail(rememberedEmail);
            setRememberMe(true);
        }
    }, []);

    return (
        <div className="login-wrapper">
            <div className="login-container">
                <h2>Welcome Back</h2>
                <p>{registerMode ? 'Create a new account' : 'Sign in to your account'}</p>
                <form onSubmit={handleSubmit}>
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

                    {registerMode && (
                        <>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Enter your name"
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
                                <label htmlFor="location">Location</label>
                                <input
                                    type="text"
                                    id="location"
                                    placeholder="City, Country"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    disabled={isLoading}
                                    required
                                />
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="password-box">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                placeholder="Enter your password"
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

                    <div className="remember-me">
                        <input
                            type="checkbox"
                            id="remember"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            disabled={isLoading}
                        />
                        <label htmlFor="remember">Remember me</label>
                    </div>

                    <a href="#forgot" className="forgot-password">Forgot Password?</a>

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? (registerMode ? 'Creating account...' : 'Signing in...') : (registerMode ? 'Create Account' : 'Sign In')}
                    </button>

                    {!registerMode && (
                        <>
                            <div className="form-group">
                                <label htmlFor="username">Username</label>
                                <input
                                    type="text"
                                    id="username"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <button
                                type="button"
                                className="username-btn"
                                onClick={() => {
                                    if (username.trim()) {
                                        localStorage.setItem('customUsername', username);
                                        setMessage('Username set successfully!');
                                    } else {
                                        setMessage('Please enter a username');
                                    }
                                }}
                                disabled={isLoading}
                            >
                                Set Username
                            </button>
                            <button
                                type="button"
                                className="admin-login-btn"
                                onClick={() => {
                                    setEmail(process.env.REACT_APP_ADMIN_EMAIL);
                                    setPassword(process.env.REACT_APP_ADMIN_PASSWORD);
                                    setAdminLoginAttempt(true);
                                }}
                                disabled={isLoading}
                            >
                                Admin Access
                            </button>
                        </>
                    )}

                    <p className="signup-link">
                        {registerMode ? (
                            <>Already have an account? <a href="#login" onClick={(e) => { e.preventDefault(); setRegisterMode(false); }}>Sign in</a></>
                        ) : (
                            <>Don't have an account? <a href="#signup" onClick={(e) => { e.preventDefault(); setRegisterMode(true); }}>Create one</a></>
                        )}
                    </p>

                    {message && <div className={`message ${message.includes('error') || message.includes('Please') || message.includes('valid') ? 'error' : ''}`}>{message}</div>}
                </form>


            </div>
        </div>
    );
};

export default Login;
