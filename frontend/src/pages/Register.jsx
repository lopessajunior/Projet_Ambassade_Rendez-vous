import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            if (res.data.success) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));

                if (res.data.user.role === 'admin') {
                    navigate('/admin-dashboard');
                } else {
                    navigate('/user-dashboard');
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors d\'enregistrement.');
        }
    };

    return (
        <div className="auth-container">
            <h2>Créer un nouveau compte</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit} className="form-vertical">
                <input
                    type="text"
                    placeholder="Nom complet"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                />
                <input
                    type="email"
                    placeholder="Saisissez votre adresse e-mail"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                />
                <input
                    type="password"
                    placeholder="Saisissez votre mot de passe"
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                />

                <label style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Type d'Utilisateur:</label>
                <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                    <option value="user">Citoyen (Utilisateur normal)</option>
                    <option value="admin">Employé (Administrateur)</option>
                </select>

                <button type="submit" className="btn-submit">Finalizar Registo</button>
            </form>
            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                Vous êtes déjà enregistré ? <Link to="/login">Connectez-vous ici</Link>
            </p>
        </div>
    );
}

export default Register;
