import { useCallback, useEffect, useState } from 'react';
import api from '../api/axiosClient.js';
import getErrorMessage from '../utils/getErrorMessage.js';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = useCallback(async (signal) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/products', {
        params: { page: 1, limit: 8 },
        signal,
      });
      setProducts(response.data.data);
    } catch (requestError) {
      if (requestError.code !== 'ERR_CANCELED') {
        setError(getErrorMessage(requestError));
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);

    return () => controller.abort();
  }, [loadProducts]);

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`);
    setProducts((current) => current.filter((product) => product.id !== id));
  }

  return { products, loading, error, reload: () => loadProducts(), deleteProduct };
}