import {useMutation, useQueryClient} from "@tanstack/react-query";
import {ITodoRequest} from "@/api/todo.types";
import {todoService} from "@/api/todo.service";

export const useAddTodoMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data: ITodoRequest) => {
            await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate network delay
            return await todoService.postTodo(data)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['todos']
            })
        }
    })
}
