import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UrlTable.css';

const UrlTable = ({ user }) => {
    const [urls, setUrls] = useState([]);
    const [newUrl, setNewUrl] = useState('');
    const [selectedUrl, setSelectedUrl] = useState(null);
    const apiBase = "";

    useEffect(() => {
        fetchUrls();
    }, []);

    const fetchUrls = async () => {
        try {
            const res = await axios.get(`${apiBase}/api/url`);
            setUrls(res.data);
        } catch (err) {
            console.error("Error loading list:", err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this link?")) {
            try {
                await axios.delete(`${apiBase}/api/Url/${id}`, {
                    withCredentials: true
                });

                fetchUrls();
                if (selectedUrl && selectedUrl.id === id) setSelectedUrl(null);
            } catch (error) {
                console.error("Delete error:", error);
                if (error.response?.status === 401 || error.response?.status === 403) {
                    alert("You do not have permission or your session has expired.");
                } else {
                    alert("An error occurred while deleting.");
                }
            }
        }
    };

    const handleInfoClick = async (id) => {
        try {
            const res = await axios.get(`${apiBase}/api/Url/${id}`, {
                withCredentials: true
            });
            setSelectedUrl(res.data);
        } catch (err) {
            alert("Failed to load details. Please check your authorization.");
        }
    };

    const handleAddUrl = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${apiBase}/api/url`, {
                fullUrl: newUrl,
                createdById: user?.id
            }, {
                withCredentials: true
            });

            setUrls([...urls, response.data]);
            setNewUrl('');
        } catch (err) {
            console.error("Creation error:", err);
            alert(err.response?.data?.message || "Error while creating.");
        }
    };

    const isAdmin = user?.isAdmin || false;
    const currentUserId = user?.id || null;

    return (
        <div className="container">
            {user ? (
                <div className="card">
                    <div className="card-padding">
                        <h3 style={{ marginTop: 0, color: '#f8fafc' }}>Shorten new link</h3>
                        <form onSubmit={handleAddUrl} className="input-group">
                            <input
                                type="url"
                                placeholder="Insert a long link (https://...)"
                                value={newUrl}
                                onChange={(e) => setNewUrl(e.target.value)}
                                required
                                className="input-field"
                            />
                            <button type="submit" className="btn btn-primary">Shorten</button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="card card-empty">
                        <h2 style={{ color: '#818cf8', marginTop: 0 }}>Welcome to ShortUrl</h2>
                        <p style={{ color: '#94a3b8' }}>Please log in to create links.</p>
                </div>
            )}

            <div className="card">
                <table className="styled-table">
                    <thead>
                        <tr>
                            <th style={{ width: '55%' }}>Original</th>
                            <th style={{ width: '35%' }}>Short</th>
                            {user && <th style={{ width: '10%', textAlign: 'right' }}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {urls.length === 0 ? (
                            <tr>
                                <td colSpan="3" style={{ padding: '30px', textAlign: 'center', color: '#64748b' }}>The list is empty.</td>
                            </tr>
                        ) : (
                            urls.map(u => {
                                const canDelete = isAdmin || u.createdById === currentUserId;
                                const shortFullUrl = `${window.location.origin}/s/${u.shortCode}`;
                                return (
                                    <tr key={u.id}>
                                        <td>
                                            <a href={u.fullUrl} target="_blank" rel="noopener noreferrer" className="link-original" title={u.fullUrl}>
                                                {u.fullUrl}
                                            </a>
                                        </td>
                                        <td>
                                            <a href={shortFullUrl} target="_blank" rel="noopener noreferrer" className="link-short">
                                                {shortFullUrl}
                                            </a>
                                        </td>
                                        {user && (
                                            <td style={{ textAlign: 'right' }}>
                                                <div style={{ display: 'flex', gap: '5px', justifyContent: 'flex-end' }}>
                                                    <button onClick={() => handleInfoClick(u.id)} className="action-btn">Info</button>
                                                    {canDelete && (
                                                        <button onClick={() => handleDelete(u.id)} className="action-btn delete">Delete</button>
                                                    )}
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {selectedUrl && (
                <div className="modal-overlay" onClick={() => setSelectedUrl(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 style={{ margin: 0 }}>Link details</h3>
                            <button onClick={() => setSelectedUrl(null)} className="modal-close">&times;</button>
                        </div>
                        <div className="modal-row">
                            <span className="modal-label">Original</span>
                            <a href={selectedUrl.fullUrl} target="_blank" rel="noreferrer" className="link-short" style={{ display: 'block', wordBreak: 'break-all' }}>
                                {selectedUrl.fullUrl}
                            </a>
                        </div>
                        <div className="modal-row">
                            <span className="modal-label">Short</span>
                            <div className="modal-value-box">
                                {window.location.origin}/s/{selectedUrl.shortCode}
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                            <div>
                                <span className="modal-label">Date</span>
                                <span style={{ color: '#f8fafc' }}>{new Date(selectedUrl.createdDate).toLocaleDateString()}</span>
                            </div>
                            <div>
                                <span className="modal-label">Author</span>
                                <span style={{ color: '#f8fafc' }}>{selectedUrl.createdBy ? selectedUrl.createdBy.username : "Анонім"}</span>
                            </div>
                        </div>
                        <button onClick={() => setSelectedUrl(null)} className="modal-footer-btn">Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UrlTable;