import { useEffect, useState } from "react";
import api from "../api";

const useApiHook = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/todos");
      setTodos(response.data);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    todos,
    loading,
    error,
    refetch: fetchUsers,
  };
};

export default useApiHook;