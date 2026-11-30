import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ProductTable from '../components/ProductTable.jsx';
import Toast from '../components/Toast.jsx';
import useProducts from '../hooks/useProducts.js';
import getErrorMessage from '../utils/getErrorMessage.js';

export default function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { products, loading, error, reload, deleteProduct } = useProducts();

  const [toast, setToast] = useState(location.state?.toast || '');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!location.state?.toast) return;

    setToast(location.state.toast);
    navigate('/products', { replace: true, state: null });
  }, [location.state, navigate]);

  async function confirmDelete() {
    setDeleting(true);
    setDeleteError('');

    try {
      await deleteProduct(deleteTarget.id);
      setDeleteTarget(null);
      setToast('Đã xóa sản phẩm.');
    } catch (requestError) {
      setDeleteError(getErrorMessage(requestError));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <div className="toolbar">
        <h1>Sản phẩm</h1>
        <Link className="add-button" to="/products/new">
          Thêm sản phẩm
        </Link>
      </div>

      <Toast message={toast} onClose={() => setToast('')} />

      {loading && <p role="status">Đang tải danh sách...</p>}

      {!loading && error && (
        <div className="error-state" role="alert">
          <p>{error}</p>
          <button type="button" onClick={reload}>Thử lại</button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="empty-state">Chưa có sản phẩm nào.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <ProductTable
          products={products}
          onEdit={(product) => navigate(`/products/${product.id}/edit`)}
          onDelete={(product) => {
            setDeleteError('');
            setDeleteTarget(product);
          }}
        />
      )}

      <ConfirmDialog
        product={deleteTarget}
        error={deleteError}
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}