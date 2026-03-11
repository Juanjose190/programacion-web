import { useNavigate } from 'react-router-dom';

export function UnauthorizedPage() {
    const navigate = useNavigate();

    return (
        <div className="page-container centered">
            <div className="unauthorized-card">
                <div className="unauthorized-icon">403</div>
                <h1>Acceso denegado</h1>
                <p>No tienes los permisos necesarios para acceder a este recurso.</p>
                <button className="btn-primary" onClick={() => navigate('/login', { replace: true })}>
                    Volver al inicio
                </button>
            </div>
        </div>
    );
}
