import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { authService } from '../api/auth.service';
import { useAuth } from '../auth/auth.context';
import { Role } from '../types/api.types';
import type { ApiError } from '../types/api.types';

interface Step1Fields {
    email: string;
    password: string;
}

interface Step2Fields {
    otp: string;
}

export function LoginPage() {
    const [step, setStep] = useState<1 | 2>(1);
    const [email, setEmail] = useState('');
    const [serverMessage, setServerMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const step1Form = useForm<Step1Fields>();
    const step2Form = useForm<Step2Fields>();

    function extractErrorMessage(err: unknown): string {
        if (err instanceof AxiosError && err.response?.data) {
            const apiErr = err.response.data as ApiError;
            return apiErr.error?.message || 'Error desconocido';
        }
        return 'Error de conexion con el servidor';
    }

    async function onSubmitStep1(fields: Step1Fields) {
        setError('');
        setLoading(true);
        try {
            const result = await authService.loginStep1(fields.email, fields.password);
            setEmail(fields.email);
            setServerMessage(result.message);
            setStep(2);
        } catch (err) {
            setError(extractErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    async function onSubmitStep2(fields: Step2Fields) {
        setError('');
        setLoading(true);
        try {
            const tokens = await authService.loginStep2(email, fields.otp);
            login(tokens.accessToken, tokens.refreshToken);

            const payload = JSON.parse(atob(tokens.accessToken.split('.')[1]));
            if (payload.role === Role.ADMIN) {
                navigate('/admin/dashboard', { replace: true });
            } else {
                navigate('/student/mi-espacio', { replace: true });
            }
        } catch (err) {
            setError(extractErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Biblioteca Segura</h1>
                    <p className="login-subtitle">Sistema de Seguridad</p>
                </div>

                <div className="step-indicator">
                    <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>
                        <span>1</span>
                    </div>
                    <div className="step-line" />
                    <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>
                        <span>2</span>
                    </div>
                </div>

                {error && <div className="error-banner">{error}</div>}

                {step === 1 && (
                    <form onSubmit={step1Form.handleSubmit(onSubmitStep1)} className="login-form">
                        <h2>Credenciales</h2>
                        <div className="form-group">
                            <label htmlFor="email">Correo electronico</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="tu@gmail.com"
                                autoComplete="email"
                                {...step1Form.register('email', {
                                    required: 'El correo es obligatorio',
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Correo invalido',
                                    },
                                })}
                            />
                            {step1Form.formState.errors.email && (
                                <span className="field-error">
                                    {step1Form.formState.errors.email.message}
                                </span>
                            )}
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Contrasena</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Tu contrasena"
                                autoComplete="current-password"
                                {...step1Form.register('password', {
                                    required: 'La contrasena es obligatoria',
                                    minLength: { value: 6, message: 'Minimo 6 caracteres' },
                                })}
                            />
                            {step1Form.formState.errors.password && (
                                <span className="field-error">
                                    {step1Form.formState.errors.password.message}
                                </span>
                            )}
                        </div>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Verificando...' : 'Iniciar sesion'}
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={step2Form.handleSubmit(onSubmitStep2)} className="login-form">
                        <h2>Verificacion 2FA</h2>
                        <p className="otp-message">{serverMessage}</p>
                        <div className="form-group">
                            <label htmlFor="otp">Codigo OTP (4 digitos)</label>
                            <input
                                id="otp"
                                type="text"
                                inputMode="numeric"
                                maxLength={4}
                                placeholder="0000"
                                autoFocus
                                autoComplete="one-time-code"
                                {...step2Form.register('otp', {
                                    required: 'El codigo OTP es obligatorio',
                                    pattern: {
                                        value: /^\d{4}$/,
                                        message: 'Debe ser un codigo de 4 digitos',
                                    },
                                })}
                            />
                            {step2Form.formState.errors.otp && (
                                <span className="field-error">
                                    {step2Form.formState.errors.otp.message}
                                </span>
                            )}
                        </div>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Validando...' : 'Verificar codigo'}
                        </button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => {
                                setStep(1);
                                setError('');
                                setServerMessage('');
                            }}
                        >
                            Volver
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
