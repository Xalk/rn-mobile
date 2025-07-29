import {useQuery} from "@tanstack/react-query";
import {client} from "@/api/client";

export const useMeQuery = () => {

    const query = useQuery({
        queryKey: ['me'],
        queryFn: async () => {
            const response = await client.GET('/api/users/me/')
            return response.data
        },
        retry: false
    })

    return {
        data: query.data,
        isLoading: query.isLoading
    }
}
