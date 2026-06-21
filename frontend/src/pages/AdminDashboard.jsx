import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    // Função para listar os agendamentos da API
    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/appointments/admin/all', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setAppointments(res.data.data);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors du chargement des donnees du panneau.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    // Função para atualizar o estado do agendamento
    const handleStatusUpdate = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.put(
                `http://localhost:5000/api/appointments/admin/update/${id}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (res.data.success) {
                // Atualiza a lista local com o novo estado retornado
                fetchAppointments();
            }
        } catch (err) {
            alert(err.response?.data?.message || 'Erreur lors de la mise à jour de l\'état.');
        }
    };

    if (loading) return <p style={{ textAlign: 'center' }}>Chargement des donnees consulaires...</p>;

    return (
        <div className="card-box">
            <h2>Panneau de gestion mondiale - Ambassade</h2>
            <p>Contrôle des fluxes, validation des rendez-vous et mise à jour des demandes consulaires.</p>

            {error && <p className="error-message">{error}</p>}

            <div style={{ overflowX: 'auto', marginTop: '2rem' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#0f4c81', color: 'white' }}>
                            <th style={{ padding: '12px' }}>Protocole</th>
                            <th style={{ padding: '12px' }}>Citoyen</th>
                            <th style={{ padding: '12px' }}>Service</th>
                            <th style={{ padding: '12px' }}>Date / Heure</th>
                            <th style={{ padding: '12px' }}>État Actuel</th>
                            <th style={{ padding: '12px' }}>Actions Administratives</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((item) => (
                            <tr key={item._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                <td style={{ padding: '12px', fontWeight: 'bold', color: '#0f4c81' }}>{item.protocolNumber}</td>
                                <td style={{ padding: '12px' }}>
                                    {item.userDetails?.name} <br />
                                    <span style={{ fontSize: '0.8rem', color: '#718096' }}>{item.userDetails?.email}</span>
                                </td>
                                <td style={{ padding: '12px' }}>{item.serviceType}</td>
                                <td style={{ padding: '12px' }}>{item.date} às {item.time}</td>
                                <td style={{ padding: '12px' }}>
                                    <span className={`badge ${item.status.toLowerCase()}`}>{item.status}</span>
                                </td>
                                <td style={{ padding: '12px', display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={() => handleStatusUpdate(item._id, 'Confirmado')}
                                        style={{ padding: '4px 8px', background: '#0f4c81', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Confirmer
                                    </button>
                                    <button
                                        onClick={() => handleStatusUpdate(item._id, 'Pronto')}
                                        style={{ padding: '4px 8px', background: '#38a169', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Prêt
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {appointments.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#718096' }}>
                                    Aucun rendez-vous n'est enregistré dans le système.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminDashboard;
