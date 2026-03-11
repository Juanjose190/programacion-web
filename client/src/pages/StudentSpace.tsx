import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { protectedService } from '../api/auth.service';
import { useAuth } from '../auth/auth.context';
import type { StudentSpaceData } from '../types/api.types';

export function StudentSpace() {
    const [data, setData] = useState<StudentSpaceData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        protectedService
            .getStudentSpace()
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
                    <h1>Mi Espacio</h1>
                    <p className="page-subtitle">Panel del Estudiante</p>
                </div>
                <button className="btn-logout" onClick={handleLogout}>
                    Cerrar sesion
                </button>
            </header>

            <div className="stats-row">
                <div className="stat-card">
                    <span className="stat-value">{data?.totalBorrowed ?? 0}</span>
                    <span className="stat-label">Libros prestados</span>
                </div>
            </div>

            <section className="content-section">
                <h2>Libros en prestamo</h2>
                {data && data.borrowedBooks.length > 0 ? (
                    <div className="card-grid">
                        {data.borrowedBooks.map((book) => (
                            <div key={book.id} className="book-card">
                                <h3>{book.title}</h3>
                                <p className="book-author">{book.author}</p>
                                <span className="book-isbn">ISBN: {book.isbn}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">No tienes libros prestados actualmente.</p>
                )}
            </section>
        </div>
    );
}
