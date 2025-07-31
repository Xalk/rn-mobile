export interface ITodo {
    id: number
    title: string
    completed: boolean
    userId: number
}

const BASE_URL = 'http://192.168.0.103:3000'

export const todoService = {
    getAllTodos: async () => {
        const response = await fetch(`${BASE_URL}/todos`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
        const todos = await response.json()
        return todos as ITodo[]
    },
    postTodo: async (todo: Partial<ITodo>) => {
        const response = await fetch(`${BASE_URL}/todos`, {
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
        const response = await fetch(`${BASE_URL}/todos/${todo.id}`, {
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
        const response = await fetch(`${BASE_URL}/todos/${id}`, {
            method: 'DELETE',
        })
        const deletedTodo = await response.json()
        return deletedTodo as ITodo
    },
    getTodoById: async (id: number) => {
        const response = await fetch(`${BASE_URL}/todos/${id}`)
        const todo = await response.json()
        return todo as ITodo
    }
}
