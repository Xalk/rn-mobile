import {isJsonApiErrorDocument, parseJsonApiErrors} from "@/utils/json-api-error";
import {Alert} from "react-native";

export const mutationGlobalErrorHandler = (error: Error, _: unknown, __: unknown, mutation: unknown) => {
    // @ts-expect-error look at MutationMeta type
    if (mutation.meta.globalErrorHandler === 'off') {
        return
    }



    if (isJsonApiErrorDocument(error)) {
        const { globalErrors } = parseJsonApiErrors(error)
        console.log('globalErrors', globalErrors)
        // global
        if (globalErrors.length > 0) {
            Alert.alert('Error', error.message);
        }
    }
}
