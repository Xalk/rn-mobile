import {useQuery} from "@tanstack/react-query";
import {todoService} from "@/api/todo.service";

export const useGetByIdTodoQuery = (todoId: number) => {

    return useQuery({
        queryKey: ['todos', todoId],
        queryFn: async () =>  await todoService.getTodoById(todoId),
        enabled: !!todoId, // Only run query if todoId exists
        staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
        retry: 2, // Retry failed requests twice
    })

}
