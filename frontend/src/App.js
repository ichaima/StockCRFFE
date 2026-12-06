import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Alerts from './components/Alerts';
import LoginHistory from './components/LoginHistory';
import DeliveryNoteForm from './components/DeliveryNoteForm';
import CarnetQuotidien from './components/CarnetQuotidien';
import './App.css';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard/*" element={<Dashboard />}>
                    <Route path="products" element={<Products />} />
                    <Route path="alerts" element={<Alerts/>} />
                    <Route path="login-history" element={<LoginHistory />} />
                    <Route path="deliveries" element={<DeliveryNoteForm/>} />
                    <Route path="carnet" element={<CarnetQuotidien/>}/>
                </Route>
            </Routes>
        </Router>
    );
}

export default App;


