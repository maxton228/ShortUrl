import React, { useState } from 'react';
import axios from 'axios';
import './AuthForm.css';

const Register = ({ onLoginSuccess, onSwitchToLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        try {
            const response = await axios.post('/api/auth/register', {
                username,
                password,
                confirmPassword
            });
            if (response.data) {
                localStorage.setItem('user', JSON.stringify(response.data));
                onLoginSuccess(response.data);
            }
        } catch (err) {
            setError(err.response?.data?.message || "Registration error");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleRegister}>
                <input
                    className="auth-input"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    className="auth-input"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    className="auth-input"
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                <button type="submit" className="auth-btn">Register</button>
            </form>

            {error && <p className="auth-error">{error}</p>}

        </div>
    );
};

export default Register;