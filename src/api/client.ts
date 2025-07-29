import createClient, {type Middleware} from "openapi-fetch";
import {paths} from "./schema";
import {useAuthStore} from "@/store/auth/auth-store";

const baseUrl = "https://actual-vpn.dzencode.net/";

const authMiddleware: Middleware = {
     onRequest({request, options}) {
        const {accessToken} = useAuthStore.getState();
        if (accessToken) {
            request.headers.set("Authorization", `Bearer ${accessToken}`);
        }

        return request;
    },
    onResponse({ response }) {
        if (!response.ok) {
            // Will produce error messages like "https://example.org/api/v1/example: 404 Not Found".
            throw new Error(`${response.url}: ${response.status} ${response.statusText}`)
        }
    }
};

export const client = createClient<paths>({baseUrl});

client.use(authMiddleware)
