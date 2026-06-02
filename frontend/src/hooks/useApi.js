import { useState, useCallback } from 'react';
import axios from 'axios';

const API_BASE = '/api';

export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (method, path, data = null) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios({ method, url: `${API_BASE}${path}`, data });
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Something went wrong';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    get: (path) => request('GET', path),
    post: (path, data) => request('POST', path, data),
    put: (path, data) => request('PUT', path, data),
    del: (path) => request('DELETE', path),
  };
}
