import { useState } from "react";
import api from "../api";

export const useCreateTodo = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const createTodo = async (data) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await api.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          userId: Number(data.userId),
          title: data.title,
          completed: data.completed,
        }
      );

      setSuccess("Todo created successfully!");
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || "Failed to create todo";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    createTodo,
    loading,
    error,
    success,
  };
};