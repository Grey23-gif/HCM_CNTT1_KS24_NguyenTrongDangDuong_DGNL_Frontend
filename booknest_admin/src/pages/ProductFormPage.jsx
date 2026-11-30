import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm.jsx';
import useProductForm from '../hooks/useProductForm.js';

export default function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const {
    form,
    categories,
    loading,
    saving,
    loadError,
    errors,
    updateField,
    submitForm,
  } = useProductForm(id);

  async function handleSubmit(event) {
    const saved = await submitForm(event);

    if (saved) {
      navigate('/products', {
        state: {
          toast: isEditing ? 'Đã cập nhật sản phẩm.' : 'Đã thêm sản phẩm.',
        },
      });
    }
  }

  if (loading) return <p role="status">Đang tải...</p>;

  if (loadError) {
    return (
      <div className="error-state" role="alert">
        <p>{loadError}</p>
        <Link to="/products">Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <section>
      <h1>{isEditing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h1>
      <ProductForm
        form={form}
        categories={categories}
        errors={errors}
        saving={saving}
        isEditing={isEditing}
        onChange={updateField}
        onSubmit={handleSubmit}
      />
    </section>
  );
}