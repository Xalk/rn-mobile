export interface ITodoRequest {
    userId: number
    title: string
    location: {
        latitude: number
        longitude: number
    } | null
}
