import {useMutation, useQueryClient} from "@tanstack/react-query";
import {ITodo, todoService} from "@/api/todo.service";

export const useDeleteTodoMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (todoId: number) => {
            return await todoService.deleteTodo(todoId)
        },
        // When mutate is called:
        onMutate: async (newTodo) => {
            // Cancel any outgoing refetches
            // (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({ queryKey: ['todos'] })

            // Snapshot the previous value
            const previousTodos = queryClient.getQueryData(['todos'])

            // Optimistically delete the todo
            queryClient.setQueryData(['todos'], (old: ITodo[]) => old.filter(todo => todo.id !== newTodo))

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
        // onSuccess: (_, todoId) => {
        //     queryClient.setQueriesData({queryKey: ['todos']}, (oldTodos: ITodo[]) => oldTodos?.filter(todo => todo.id !== todoId))
        // }
    })
}
