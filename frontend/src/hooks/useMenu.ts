import { useState, useEffect } from 'react';
import { fetchMenuItems } from '../services/api';
import type { MenuItem } from '../types';

export const useMenu = (params?: { category?: string; featured?: boolean }) => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchMenuItems(params)
      .then((res) => {
        setItems(res.data);
        setError(null);
      })
      .catch(() => setError('Failed to load menu items'))
      .finally(() => setLoading(false));
  }, [params?.category, params?.featured]);

  return { items, loading, error };
};
