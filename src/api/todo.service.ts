interface ITodo {
    id: number
    title: string
    body: string
    userId: number
}

export const todoService = {
    getAllTodos: async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos')
        const todos = await response.json()
        return todos as ITodo[]
    },
    postTodo: async (todo: ITodo) => {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
            method: 'POST',
            body: JSON.stringify(todo),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
        const newTodo = await response.json()
        return newTodo as ITodo
    },
    updateTodo: async (todo: Partial<ITodo>) => {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${todo.id}`, {
            method: 'PATCH',
            body: JSON.stringify(todo),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
        const updatedTodo = await response.json()
        return updatedTodo as ITodo
    },
    deleteTodo: async (id: number) => {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: 'DELETE',
        })
        const deletedTodo = await response.json()
        return deletedTodo as ITodo
    },
    getTodoById: async (id: number) => {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
        const todo = await response.json()
        return todo as ITodo
    }
}
