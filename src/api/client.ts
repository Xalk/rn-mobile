import createClient, {type Middleware} from "openapi-fetch";
import {paths} from "./schema";
import {useAuthStore} from "@/store/auth/auth-store";
import {refreshToken} from "@/api/api.helper";

const baseUrl = "https://actual-vpn.dzencode.net/";

// Track ongoing refresh attempts to prevent multiple simultaneous refresh calls
let isRefreshing = false;
let refreshPromise: Promise<boolean> | null = null;

const authMiddleware: Middleware = {
    onRequest({request, options}) {
        const {accessToken} = useAuthStore.getState();
        if (accessToken) {
            request.headers.set("Authorization", `Bearer ${accessToken}`);
        }

        return request;
    },
    async onResponse({response, request}) {
        // Handle successful responses
        if (response.ok) {
            return response;
        }

        // Handle 401 Unauthorized - token might be expired
        if (response.status === 401) {
            const {accessToken, refreshToken: currentRefreshToken} = useAuthStore.getState();

            // Only attempt refresh if we have tokens
            if (accessToken && currentRefreshToken) {
                // Prevent multiple simultaneous refresh attempts
                if (isRefreshing) {
                    await refreshPromise;
                } else {
                    isRefreshing = true;
                    refreshPromise = refreshToken();
                    const refreshSuccess = await refreshPromise;
                    isRefreshing = false;
                    refreshPromise = null;

                    if (refreshSuccess) {
                        // Retry the original request with new token
                        const {accessToken: newAccessToken} = useAuthStore.getState();
                        const clonedRequest = request.clone();
                        clonedRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);

                        // Return the retried request
                        return fetch(clonedRequest);
                    }
                }

                // If refresh failed or we're still getting 401, redirect to login
                return response;
            }
        }

        // For other error responses, throw an error
        throw new Error(`${response.url}: ${response.status} ${response.statusText}`);
    }
};

export const client = createClient<paths>({baseUrl});

client.use(authMiddleware)
