import {
    createContext,
    useContext,
    useState,
    useCallback,
    useEffect,
    type ReactNode,
} from 'react';
import { tokenStore } from './token.store';
import { Role } from '../types/api.types';
import type { JwtPayloadClient } from '../types/api.types';

interface AuthUser {
    userId: string;
    role: Role;
}

interface AuthContextValue {
    isAuthenticated: boolean;
    user: AuthUser | null;
    login: (accessToken: string, refreshToken: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function decodeJwtPayload(token: string): JwtPayloadClient | null {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload) as JwtPayloadClient;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);

    const login = useCallback((accessToken: string, refreshToken: string) => {
        tokenStore.setTokens(accessToken, refreshToken);
        const payload = decodeJwtPayload(accessToken);
        if (payload) {
            setUser({ userId: payload.sub, role: payload.role });
        }
    }, []);

    const logout = useCallback(() => {
        tokenStore.clear();
        setUser(null);
    }, []);

    useEffect(() => {
        const token = tokenStore.getAccessToken();
        if (token) {
            const payload = decodeJwtPayload(token);
            if (payload) {
                setUser({ userId: payload.sub, role: payload.role });
            }
        }
    }, []);

    return (
        <AuthContext.Provider
            value={{ isAuthenticated: user !== null, user, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
