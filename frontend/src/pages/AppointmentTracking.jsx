import React, { useState } from 'react';
import axios from 'axios';

function AppointmentTracking() {
    const [protocol, setProtocol] = useState('');
    const [appointment, setAppointment] = useState(null);
    const [error, setError] = useState('');

    const handleTrack = async (e) => {
        e.preventDefault();
        setError('');
        setAppointment(null);

        try {
            const response = await axios.get(`http://localhost:5000/api/appointments/track/${protocol}`);
            if (response.data.success) {
                setAppointment(response.data.data);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Código de protocolo não localizado.');
        }
    };

    return (
        <div className="card-box text-center">
            <h2>Acompanhamento de Processos Consulares</h2>
            <p>Consulte o estado do seu agendamento em tempo real através do seu protocolo.</p>

            <form onSubmit={handleTrack} className="search-form">
                <input
                    type="text"
                    placeholder="Ex: EMB701478"
                    value={protocol}
                    onChange={(e) => setProtocol(e.target.value.toUpperCase())}
                    required
                />
                <button type="submit">Pesquisar</button>
            </form>

            {error && <p className="error-message">{error}</p>}

            {appointment && (
                <div className="status-result">
                    <h3>Ficha do Agendamento</h3>
                    <p><strong>Requerente:</strong> {appointment.userDetails?.name || 'Não associado'}</p>
                    <p><strong>Tipo de Acto:</strong> {appointment.serviceType}</p>
                    <p><strong>Agendado para:</strong> {appointment.date} às {appointment.time}</p>

                    <div className="badge-wrapper">
                        <strong>Estado:</strong>
                        <span className={`badge ${appointment.status.toLowerCase()}`}>
                            {appointment.status}
                        </span>
                    </div>

                    <div className="timeline-bar">
                        <div className={`step ${['Pendente', 'Confirmado', 'Pronto'].includes(appointment.status) ? 'done' : ''}`}>Pendente</div>
                        <div className={`step ${['Confirmado', 'Pronto'].includes(appointment.status) ? 'done' : ''}`}>Confirmado</div>
                        <div className={`step ${appointment.status === 'Pronto' ? 'done' : ''}`}>Pronto para Levantamento</div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AppointmentTracking;
