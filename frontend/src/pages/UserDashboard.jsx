import React, { useState } from 'react';
import axios from 'axios';

function UserDashboard() {
    const [serviceType, setServiceType] = useState('Passaport');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [protocol, setProtocol] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleBooking = async (e) => {
        e.preventDefault();
        setMessage('');
        setProtocol('');
        setError('');

        try {
            // Vai buscar o token JWT que guardámos no localStorage ao fazer Login
            const token = localStorage.getItem('token');

            const response = await axios.post(
                'http://localhost:5000/api/appointments/create',
                { serviceType, date, time },
                {
                    headers: {
                        Authorization: `Bearer ${token}` // Injeta o token para passar pelo middleware 'protect'
                    }
                }
            );

            if (response.data.success) {
                setProtocol(response.data.data.protocolNumber);
                setMessage('Rendez-vous programmé avec succès !');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la création du rendez-vous.');
        }
    };

    return (
        <div className="card-box max-width-600">
            <h2>Panneau de Services au Citoyen</h2>
            <p>Choisissez l'acte consulaire souhaité, sélectionnez une date et confirmez votre demande.</p>

            <form onSubmit={handleBooking} className="form-vertical">
                <label>Type de Service:</label>
                <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
                    <option value="Passaporte">Délivrance / Renouvellement de passeport</option>
                    <option value="Visto">Demande de visa d'entrée</option>
                    <option value="Inscrição Consular">Inscription consulaire requise</option>
                    <option value="Notariado">Authentification de documents / Services notariaux</option>
                </select>

                <label>Selectione la date:</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

                <label>Selectione l'heure:</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />

                <button type="submit" className="btn-submit">Soumettre le calendrier</button>
            </form>

            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}

            {protocol && (
                <div className="protocol-container">
                    <p>Conservez votre numéro de protocole pour référence ultérieure.:</p>
                    <span className="protocol-text">{protocol}</span>
                </div>
            )}
        </div>
    );
}

export default UserDashboard;
