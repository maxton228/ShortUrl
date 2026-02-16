import React, { useState, useEffect } from 'react';
import UrlTable from './Components/UrlTable/UrlTable';
import Login from './Components/AuthForm/Login';
import Register from './Components/AuthForm/Register';

import './App.css';

const App = () => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    const [showAuth, setShowAuth] = useState(null);
    const baseUrl = "https://localhost:7023";

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        window.location.reload();
    };

    const handleLoginSuccess = (data) => {
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
        setShowAuth(null);
    };

    return (
        <div className="app-container">
            <header className="navbar">
                <a href="/" className="logo">⚡ShortURL</a>

                <div className="nav-right">
                    <a href={`${baseUrl}/About`} className="btn btn-about">
                        About
                    </a>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', color: '#cbd5e1', fontSize: '0.9rem' }}>
                            <span>Hi, <strong style={{ color: '#818cf8' }}>{user.username}</strong></span>
                            <button onClick={handleLogout} className="btn btn-logout">Leave</button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setShowAuth('login')} className="btn btn-login">
                                Login
                            </button>
                            <button onClick={() => setShowAuth('register')} className="btn btn-register">
                                Register
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <main className="main-content">
                <UrlTable user={user} />
            </main>

            {showAuth && !user && (
                <div className="modal-overlay" onClick={() => setShowAuth(null)}>
                    <div className="modal-content" style={{ maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
                        <button onClick={() => setShowAuth(null)} style={{ position: 'absolute', top: '15px', right: '15px' }} className="modal-close">&times;</button>

                        <h2 style={{ marginTop: 0, marginBottom: '20px', color: '#f8fafc', textAlign: 'center' }}>
                            {showAuth === 'login' ? 'Login' : 'Creating an account'}
                        </h2>

                        {showAuth === 'login' && <Login onLoginSuccess={handleLoginSuccess} />}
                        {showAuth === 'register' && <Register onLoginSuccess={handleLoginSuccess} />}
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;