import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import crffeLogo from '../images/crffeLogo.jpg';
import './Home.css';

const Home = () => {
    const [cin, setCin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [registerCin, setRegisterCin] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');
    const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login/', { cin, password });
            if (response.data.status === 'success') {
                navigate('/dashboard/login-history');
            } else {
                setError('Numéro CIN ou mot de passe non valide. Veuillez vérifier.');
            }
        } catch (error) {
            setError('Erreur de connexion. Veuillez réessayer.');
        }
    };

    const handleRegister = async (event) => {
        event.preventDefault();
        if (registerPassword === registerConfirmPassword) {
            try {
                const response = await axios.post('http://127.0.0.1:8000/api/register/', { cin: registerCin, password: registerPassword });
                if (response.data.status === 'success') {
                    setIsRegister(false);
                    setCin(registerCin);
                    setPassword(registerPassword);
                } else {
                    setError('Erreur lors de la création du compte. Veuillez réessayer.');
                }
            } catch (error) {
                setError('Le numéro de CIN est déjà enregistré. Veuillez réessayer.');
            }
        } else {
            setError('Les mots de passe ne correspondent pas. Veuillez réessayer.');
        }
    };

    return (
        <div className="home">
            <div className="top-bar">
                <div className="top-bar-content">
                    <img src={crffeLogo} alt="CRFFE Logo" className="crffe-logo" />
                    <span className="crffe-title">CRFFE de Nabeul</span>
                    <div className="contact-info">
                        <span className="contact-item" title="72-236-218">Fax</span>
                        <span className="contact-item" title="72-236-218">Téléphone</span>
                        <span className="contact-item" title="maffepa_nabeul@hotmail.com">E-mail</span>
                        <span className="contact-item" title="www.femmes.gov.tn">Site Web</span>
                        <span className="contact-item" title="appartement n° 115 avenue Habib Thameur-4ème étage Nabeul 8000">Adresse</span>
                    </div>
                </div>
            </div>
            <div className="login-container">
                <h2>{isRegister ? 'Créer un compte' : 'Bienvenue Au Système De Gestion De Stock'}</h2>
                {isRegister ? (
                    <form onSubmit={handleRegister}>
                        <label htmlFor="registerCin">Veuillez entrer votre numéro CIN :</label>
                        <input
                            type="text"
                            id="registerCin"
                            value={registerCin}
                            onChange={(e) => setRegisterCin(e.target.value)}
                            pattern="[0-9]{8}"
                            placeholder="Entrez votre numéro CIN"
                            required
                        />
                        <label htmlFor="registerPassword">Veuillez entrer votre mot de passe :</label>
                        <input
                            type="password"
                            id="registerPassword"
                            value={registerPassword}
                            onChange={(e) => setRegisterPassword(e.target.value)}
                            placeholder="Choisissez votre mot de passe"
                            required
                        />
                        <label htmlFor="registerConfirmPassword">Confirmez le mot de passe :</label>
                        <input
                            type="password"
                            id="registerConfirmPassword"
                            value={registerConfirmPassword}
                            onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                            placeholder="Confirmez votre mot de passe"
                            required
                        />
                        <button type="submit" className="create-account-button">Créer</button>
                    </form>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="cin">Veuillez entrer votre numéro CIN :</label>
                        <input
                            type="text"
                            id="cin"
                            value={cin}
                            onChange={(e) => setCin(e.target.value)}
                            pattern="[0-9]{8}"
                            placeholder="Entrez votre numéro CIN"
                            required
                        />
                        <label htmlFor="password">Veuillez entrer votre mot de passe :</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Entrez votre mot de passe"
                            required
                        />
                        <button type="submit">Se connecter</button>
                    </form>
                )}
                {error && <div className="error-message">{error}</div>}
                <button onClick={() => setIsRegister(!isRegister)} className="register-button">
                    {isRegister ? "Se connecter" : "Créer un compte"}
                </button>
            </div>
        </div>
    );
};

export default Home;

