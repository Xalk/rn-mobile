import {useMutation, useQueryClient} from "@tanstack/react-query";
import {ITodoRequest} from "@/api/todo.types";
import {ITodo, todoService} from "@/api/todo.service";

interface ITodoUpdateRequest extends ITodoRequest {
    id: number
    completed: boolean
}

export const useEditTodoMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data: Partial<ITodoUpdateRequest>) => {
            return await todoService.updateTodo(data)
        },
        // When mutate is called:
        onMutate: async (newTodo) => {
            // Cancel any outgoing refetches
            // (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({ queryKey: ['todos'] })

            // Snapshot the previous value
            const previousTodos = queryClient.getQueryData(['todos'])

            // Optimistically update todo
            queryClient.setQueryData(['todos'], (old: ITodo[]) => {
                return old.map(todo => {
                    if (todo.id === newTodo.id) {
                        return {...todo, ...newTodo}
                    }
                    return todo
                })
            })

            // Return a context object with the snapshotted value
            return { previousTodos }
        },
        // If the mutation fails,
        // use the context returned from onMutate to roll back
        onError: (err, newTodo, context) => {
            queryClient.setQueryData(['todos'], context?.previousTodos)
        },
        // Always refetch after error or success:
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] })
        },
    })
}
