import {useAuthStore} from "@/store/auth/auth-store";

const baseUrl = "https://actual-vpn.dzencode.net/";

export const refreshToken = async (): Promise<boolean> => {
    const {refreshToken: currentRefreshToken, setTokens, logout} = useAuthStore.getState();

    if (!currentRefreshToken) {
        logout();
        return false;
    }

    try {
        // Make refresh request - adjust this endpoint according to your API
        const response = await fetch(`${baseUrl}api/auth/token-refresh/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                refresh_token: currentRefreshToken
            })
        });

        if (!response.ok) {
            throw new Error('Token refresh failed');
        }

        const data = await response.json();
        setTokens({
            access: data.access_token,
            refresh: data.refresh_token || currentRefreshToken
        });

        return true;
    } catch (error) {
        console.error('Token refresh failed:', error);
        logout();
        return false;
    }
};
