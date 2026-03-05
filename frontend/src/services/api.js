import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const todoAPI = {
  // Get all todos
  getAllTodos: async () => {
    try {
      const response = await apiClient.get("/todos");
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get todo by id
  getTodoById: async (id) => {
    try {
      const response = await apiClient.get(`/todos/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create a new todo
  createTodo: async (title, description) => {
    try {
      const response = await apiClient.post("/todos", { title, description });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update todo
  updateTodo: async (id, updates) => {
    try {
      const response = await apiClient.put(`/todos/${id}`, updates);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete todo
  deleteTodo: async (id) => {
    try {
      const response = await apiClient.delete(`/todos/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Toggle todo completion
  toggleTodo: async (id) => {
    try {
      const response = await apiClient.patch(`/todos/${id}/toggle`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default apiClient;
