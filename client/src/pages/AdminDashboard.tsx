import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { protectedService } from '../api/auth.service';
import { useAuth } from '../auth/auth.context';
import type { AdminDashboardData } from '../types/api.types';

export function AdminDashboard() {
    const [data, setData] = useState<AdminDashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        protectedService
            .getAdminDashboard()
            .then(setData)
            .catch((err) => setError(err?.response?.data?.error?.message || 'Error al cargar datos'))
            .finally(() => setLoading(false));
    }, []);

    function handleLogout() {
        logout();
        navigate('/login', { replace: true });
    }

    if (loading) {
        return (
            <div className="page-container">
                <div className="loading-spinner" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-container">
                <div className="error-banner">{error}</div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <header className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p className="page-subtitle">Panel de Administracion</p>
                </div>
                <button className="btn-logout" onClick={handleLogout}>
                    Cerrar sesion
                </button>
            </header>

            <div className="stats-row">
                <div className="stat-card">
                    <span className="stat-value">{data?.statistics.totalBooks ?? 0}</span>
                    <span className="stat-label">Total libros</span>
                </div>
                <div className="stat-card accent">
                    <span className="stat-value">{data?.statistics.borrowedBooks ?? 0}</span>
                    <span className="stat-label">Prestados</span>
                </div>
                <div className="stat-card success">
                    <span className="stat-value">{data?.statistics.availableBooks ?? 0}</span>
                    <span className="stat-label">Disponibles</span>
                </div>
                <div className="stat-card info">
                    <span className="stat-value">{data?.statistics.activeSessions ?? 0}</span>
                    <span className="stat-label">Sesiones activas</span>
                </div>
            </div>

            <section className="content-section">
                <h2>Inventario completo</h2>
                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Titulo</th>
                                <th>Autor</th>
                                <th>ISBN</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.inventory.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.title}</td>
                                    <td>{item.author}</td>
                                    <td className="mono">{item.isbn}</td>
                                    <td>
                                        <span
                                            className={`status-badge ${item.status === 'disponible' ? 'available' : 'borrowed'
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
