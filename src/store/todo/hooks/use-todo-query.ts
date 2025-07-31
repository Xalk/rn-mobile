import {useQuery} from "@tanstack/react-query";
import {todoService} from "@/api/todo.service";


export const useTodoQuery = () => {

    const query = useQuery({
        queryKey: ['todos'],
        queryFn: async () =>  await todoService.getAllTodos(),
        retry: 2,
        refetchOnMount: true,
    })

    return {
        data: query.data,
        isPending: query.isPending,
        isError: query.isError,
        error: query.error
    }
}
