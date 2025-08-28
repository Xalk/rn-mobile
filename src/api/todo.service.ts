export interface ITodo {
    id: number
    title: string
    completed: boolean
    userId: number
    location: {
        latitude: number
        longitude: number
    } | null
}

const BASE_URL = 'http://192.168.0.205:3000'

// Helper function to handle response and throw errors for non-2xx status codes
const handleResponse = async <T>(response: Response): Promise<T> => {
    if (!response.ok) {
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;

        try {
            // Try to get error details from response body
            const errorData = await response.json();
            if (errorData.message) {
                errorMessage = errorData.message;
            } else if (errorData.error) {
                errorMessage = errorData.error;
            }
        } catch {
            // If response body is not JSON, use the default error message
        }

        throw new Error(errorMessage);
    }

    return response.json() as Promise<T>;
}

export const todoService = {
    getAllTodos: async (): Promise<ITodo[]> => {
        const response = await fetch(`${BASE_URL}/todos`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        return handleResponse<ITodo[]>(response);
    },

    postTodo: async (todo: Partial<ITodo>): Promise<ITodo> => {
        const response = await fetch(`${BASE_URL}/todos`, {
            method: 'POST',
            body: JSON.stringify(todo),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        return handleResponse<ITodo>(response);
    },

    updateTodo: async (todo: Partial<ITodo>): Promise<ITodo> => {
        const response = await fetch(`${BASE_URL}/todos/${todo.id}`, {
            method: 'PATCH',
            body: JSON.stringify(todo),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        return handleResponse<ITodo>(response);
    },

    deleteTodo: async (id: number): Promise<ITodo> => {
        const response = await fetch(`${BASE_URL}/todos/${id}`, {
            method: 'DELETE',
        });

        return handleResponse<ITodo>(response);
    },

    getTodoById: async (id: number): Promise<ITodo> => {
        const response = await fetch(`${BASE_URL}/todos/${id}`);

        return handleResponse<ITodo>(response);
    }
}
