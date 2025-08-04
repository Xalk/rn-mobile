import {useMutation, useQueryClient} from "@tanstack/react-query";
import {ITodoRequest} from "@/api/todo.types";
import {todoService} from "@/api/todo.service";

export const useAddTodoMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data: ITodoRequest) => {
            return await todoService.postTodo(data)
        },
        onSuccess: async () => {
           await queryClient.invalidateQueries({
                queryKey: ['todos']
            })
        }
    })
}
