import { apiClient } from './api.client';
import { tokenStore } from '../auth/token.store';
import type {
    ApiResponse,
    LoginStep1Response,
    LoginStep2Response,
    StudentSpaceData,
    AdminDashboardData,
} from '../types/api.types';

export const authService = {
    async loginStep1(
        email: string,
        password: string
    ): Promise<LoginStep1Response> {
        const { data } = await apiClient.post<ApiResponse<LoginStep1Response>>(
            '/auth/login-step1',
            { email, password }
        );
        return data.data;
    },

    async loginStep2(email: string, otp: string): Promise<LoginStep2Response> {
        const { data } = await apiClient.post<ApiResponse<LoginStep2Response>>(
            '/auth/login-step2',
            { email, otp }
        );
        tokenStore.setTokens(data.data.accessToken, data.data.refreshToken);
        return data.data;
    },

    logout(): void {
        tokenStore.clear();
    },
};

export const protectedService = {
    async getStudentSpace(): Promise<StudentSpaceData> {
        const { data } = await apiClient.get<ApiResponse<StudentSpaceData>>(
            '/student/mi-espacio'
        );
        return data.data;
    },

    async getAdminDashboard(): Promise<AdminDashboardData> {
        const { data } = await apiClient.get<ApiResponse<AdminDashboardData>>(
            '/admin/dashboard'
        );
        return data.data;
    },
};
