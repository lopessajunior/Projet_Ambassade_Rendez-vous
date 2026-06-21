import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <Link to="/">🏛️ Embaixada Rendez-Vous</Link>
            </div>
            <div className="nav-links">
                <Link to="/">Acompanhar Pedido</Link>

                {!token ? (
                    <>
                        <Link to="/login" className="btn-nav">Login</Link>
                        <Link to="/register" className="btn-nav btn-register">Criar Conta</Link>
                    </>
                ) : (
                    <>
                        {user.role === 'admin' ? (
                            <Link to="/admin-dashboard">Painel Admin</Link>
                        ) : (
                            <Link to="/user-dashboard">Marcar Atendimento</Link>
                        )}
                        <span className="user-badge">Olá, {user.name}</span>
                        <button onClick={handleLogout} className="btn-logout">Sair</button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
