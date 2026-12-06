import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();

    const handleGoBack = () => {
        window.history.back();
    };

    const handleLogout = () => {
        navigate('/');
    };

    return (
        <div className="dashboard-container">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h1>Tableau De Bord</h1>
                </div>
                <ul>
                    <li><Link to="/dashboard/products">Produits</Link></li>
                    <li><Link to="/dashboard/alerts">Alertes</Link></li>
                    <li><Link to="/dashboard/carnet">Le carnet Journalier</Link></li>
                    <li><Link to="/dashboard/deliveries">Bons de Livraisons</Link></li>
                    <li><Link to="/dashboard/login-history">Historique</Link></li>
                    <li className="logout-button" onClick={handleLogout}>Logout</li>
                </ul>
            </div>
            <div className="main-content">
                <div className="back-button" onClick={handleGoBack} title="Click to go back">
                    ← Go Back
                </div>
               {/* Utilisez Outlet pour rendre les composants enfants */}
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;