import axiosInstance from './axiosInstance';

export const createTodo = async(todoData) => {
    const response = await axiosInstance.post('/todos',todoData)
    return response.data.data;
}
export const getAllTodos = async(page) => {
    const response = await axiosInstance.get(`/todos?page=${page}&limit=4`)
    return response.data.data;
}
export const updateTodo = async(updatedData, todoId) => {
    const response = await axiosInstance.put(`todos/${todoId}`, updatedData)
    return response.data.data;
}
export const deleteTodo = async(todoId) => {
    const response = await axiosInstance.delete(`todos/${todoId}`)
    return response.data.data;
}