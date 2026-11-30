import { useCallback, useEffect, useState } from 'react';
import api from '../api/axiosClient.js';
import getErrorMessage from '../utils/getErrorMessage.js';

export default function useProductSearch({
  q = '',
  category = '',
  status = '',
  page = 1,
}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function loadProducts() {
      setLoading(true);
      setError('');

      const params = { page, limit: 8 };
      if (q) params.q = q;
      if (category) params.category = category;
      if (status) params.status = status;

      try {
        const response = await api.get('/products', { params, signal });
        if (signal.aborted) return;
        setProducts(response.data.data);
        setTotal(response.data.total);
      } catch (requestError) {
        if (!signal.aborted && requestError.code !== 'ERR_CANCELED') {
          setError(getErrorMessage(requestError));
        }
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [q, category, status, page, reloadVersion]);

  const reload = useCallback(() => {
    setReloadVersion((version) => version + 1);
  }, []);

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`);
    setProducts((current) => current.filter((product) => product.id !== id));
    setTotal((current) => Math.max(0, current - 1));
  }

  return { products, total, loading, error, reload, deleteProduct };
}
