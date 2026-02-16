import React, { useState } from 'react';
import axios from 'axios';
import './AuthForm.css';

const Login = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await axios.post('/api/Auth/login', { username, password });
            onLoginSuccess(res.data);
        } catch (err) {
            setError("Incorect password or username");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    className="auth-input"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="auth-input"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit" className="auth-btn">Login</button>
            </form>
            {error && <p className="auth-error">{error}</p>}
        </div>
    );
};

export default Login;