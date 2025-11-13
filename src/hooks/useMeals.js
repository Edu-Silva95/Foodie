import { useCallback, useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export default function useMeals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/meals`, { signal });
      if (!res.ok) throw new Error('Failed to fetch meals');
      const data = await res.json();
      setMeals(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message || 'Error fetching meals');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return {
    meals,
    loading,
    error,
    reload: () => load(),
  };
}
