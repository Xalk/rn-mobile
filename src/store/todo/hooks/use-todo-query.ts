import {useQuery} from "@tanstack/react-query";
import {todoService} from "@/api/todo.service";


export const useTodoQuery = () => {

    return useQuery({
        queryKey: ['todos'],
        queryFn: async () =>  await todoService.getAllTodos(),
        retry: 2,
        refetchOnMount: true,
    })

}
