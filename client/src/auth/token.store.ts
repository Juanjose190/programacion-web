let accessToken: string | null = null;
let refreshToken: string | null = null;

export const tokenStore = {
    getAccessToken(): string | null {
        return accessToken;
    },

    getRefreshToken(): string | null {
        return refreshToken;
    },

    setTokens(access: string, refresh: string): void {
        accessToken = access;
        refreshToken = refresh;
    },

    clear(): void {
        accessToken = null;
        refreshToken = null;
    },

    hasTokens(): boolean {
        return accessToken !== null && refreshToken !== null;
    },
};
