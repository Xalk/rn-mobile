import {MutationCache, QueryClient} from "@tanstack/react-query";
import {mutationGlobalErrorHandler} from "@/utils/mutation-global-error-handler";

export type MutationMeta = {
    /**
     * If 'off' — global error handler is skipped,
     * if 'on' (or no field) — call.
     */
    globalErrorHandler?: 'on' | 'off'
}
declare module '@tanstack/react-query' {
    interface Register {
        /**
         * Type for the `meta` field in useMutation(...)
         */
        mutationMeta: MutationMeta
    }
}

export const queryClient = new QueryClient({
    mutationCache: new MutationCache({
        onError: mutationGlobalErrorHandler,
    }),
    defaultOptions: {
        queries: {
        },
    },
})
