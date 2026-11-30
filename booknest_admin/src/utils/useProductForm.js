import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';
import getErrorMessage from '../utils/getErrorMessage.js';
import validateProduct from '../utils/validateProduct.js';

export const emptyProductForm = {
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '',
  status: 'active',
};

const validFields = ['name', 'sku', 'category', 'price', 'stock', 'status'];

export default function useProductForm(id) {
  const isEditing = Boolean(id);

  const [form, setForm] = useState(emptyProductForm);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let active = true;

    async function loadFormData() {
      setLoading(true);
      setLoadError('');

      try {
        const categoriesResponse = await api.get('/categories');
        let product = null;

        if (isEditing) {
          const productResponse = await api.get(`/products/${id}`);
          product = productResponse.data;
        }

        if (!active) return;

        setCategories(categoriesResponse.data);

        if (product) {
          setForm({
            name: product.name,
            sku: product.sku,
            category: product.category,
            price: String(product.price),
            stock: String(product.stock),
            status: product.status,
          });
        }
      } catch (requestError) {
        if (active) setLoadError(getErrorMessage(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFormData();

    return () => {
      active = false;
    };
  }, [id, isEditing]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '', form: '' }));
  }

  async function submitForm(event) {
    event.preventDefault();
    if (saving) return false;

    const validationErrors = validateProduct(form, categories);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return false;

    setSaving(true);

    const payload = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (isEditing) {
        await api.put(`/products/${id}`, payload);
      } else {
        await api.post('/products', payload);
      }
      return true;
    } catch (requestError) {
      const responseData = requestError.response?.data;
      const field = responseData?.field;

      if (validFields.includes(field)) {
        setErrors({
          [field]: responseData.message || 'Giá trị không hợp lệ.',
        });
      } else {
        setErrors({ form: getErrorMessage(requestError) });
      }
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    form,
    categories,
    loading,
    saving,
    loadError,
    errors,
    updateField,
    submitForm,
  };
}