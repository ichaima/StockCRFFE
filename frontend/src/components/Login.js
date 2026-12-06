import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [cin, setCin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login/', { cin, password });
            if (response.data.status === 'success') {
                console.log('Connexion réussie');
                navigate('/dashboard/login-history');
            } else {
                setError('Erreur de connexion: ' + response.data.message);
            }
        } catch (error) {
            console.error('Erreur de connexion:', error);
            setError('Erreur de connexion. Veuillez réessayer.');
        }
    };

    return (
        <div>
            <input 
                type="text" 
                value={cin} 
                onChange={(e) => setCin(e.target.value)} 
                placeholder="CIN" 
            />
            <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password" 
            />
            <button onClick={handleLogin}>Login</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default Login;
