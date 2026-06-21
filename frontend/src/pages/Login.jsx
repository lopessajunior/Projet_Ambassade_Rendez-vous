import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            if (res.data.success) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));

                // Redireciona conforme o cargo
                if (res.data.user.role === 'admin') {
                    navigate('/admin-dashboard');
                } else {
                    navigate('/user-dashboard');
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'E-mail ou password incorret.');
        }
    };

    return (
        <div className="auth-container">
            <h2>Accès au panel consulaire</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleLogin} className="form-vertical">
                <input
                    type="email"
                    placeholder="Saisissez votre adresse e-mail.l"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Saisissez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" className="btn-submit">Entrer dans le système</button>
            </form>
            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                Vous n'avez pas de compte ? <Link to="/register">Créer un nouveau compte</Link>
            </p>
        </div>
    );
}

export default Login;
