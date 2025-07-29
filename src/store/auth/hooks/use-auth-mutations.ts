import {useAuthStore} from "../auth-store";
import {useMutation} from "@tanstack/react-query";
import {client} from "@/api/client";
import {ISignInRequest, ISignUpRequest} from "@/store/auth/types";
import {useMemo} from "react";

export const useAuthMutations = () => {
    const {setTokens, setIsAuthenticated} = useAuthStore()

    const {mutate: signIn, isPending: isSignInLoading} = useMutation({
        mutationKey: ['sign-in'],
        mutationFn: async ({email, password}: ISignInRequest) => {
            const response = await client.POST('/api/auth/login/', {
                body: {
                    email,
                    password
                }
            })

            if (response.error){
                throw new Error(response.error.toString())
            }

            return response.data
        },
        onSuccess(data) {
            setTokens({
                access: data!.access,
                refresh: data!.refresh
            })
            setIsAuthenticated(true)
        }
    })

    const {mutate: signUp, isPending: isSignUpLoading} = useMutation({
        mutationKey: ['sign-up'],
        mutationFn: ({email, password}: ISignUpRequest) =>
            client.POST('/api/auth/login/', {email, password}),

        onSuccess(data) {
            // console.log(data)
        }
    })

    return useMemo(
        () => ({
            signIn,
            signUp,
            isLoading: isSignInLoading || isSignUpLoading
        }),
        [isSignInLoading, isSignUpLoading]
    )
}
