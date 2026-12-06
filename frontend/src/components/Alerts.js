import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Alerts.css';

const Alerts = () => {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/alerts/')
            .then(response => {
                setAlerts(response.data);
            })
            .catch(error => {
                console.error('There was an error fetching the alerts!', error);
            });
    }, []);

    return (
        <div className="alerts-container">
            <div className="alerts-header">
                <h2 className="alerts-title">Alertes d'Expiration des Produits</h2>
            </div>
            <table className="alerts-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Numéro de Référence</th>
                        <th>Nom</th>
                        <th>Quantité</th>
                        <th>Prix</th>
                        <th>Date d'Expiration</th>
                        <th>Statut d'Alerte</th>
                    </tr>
                </thead>
                <tbody>
                    {alerts.map((product, index) => (
                        <tr key={product.id} className={new Date(product.expiry_date) < new Date() ? 'expired' : 'near-expiry'}>
                            <td>{index + 1}</td>
                            <td>{product.reference}</td>
                            <td>{product.name}</td>
                            <td>{product.quantity}</td>
                            <td>{product.price}</td>
                            <td>{product.expiry_date}</td>
                            <td>{new Date(product.expiry_date) < new Date() ? 'Expiré' : 'Proche Expiration'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Alerts;
