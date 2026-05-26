import { useState } from 'react';
import { createReservation } from '../services/api';
import type { Reservation } from '../types';

export const useReservation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async (data: Omit<Reservation, '_id' | 'status'>) => {
    setLoading(true);
    setError(null);
    try {
      const res = await createReservation(data);
      setSuccess(true);
      setMessage(res.message || 'Reservation confirmed!');
    } catch {
      setError('Failed to submit reservation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSuccess(false);
    setError(null);
    setMessage('');
  };

  return { submit, loading, error, success, message, reset };
};
