import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ProductTable from '../components/ProductTable.jsx';
import Toast from '../components/Toast.jsx';
import useProductSearch from '../hooks/useProductSearch.js';
import getErrorMessage from '../utils/getErrorMessage.js';

const PAGE_SIZE = 8;

function readPage(value) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export default function ProductListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';
  const rawPage = searchParams.get('page');
  const page = readPage(rawPage);

  const [searchInput, setSearchInput] = useState(q);
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState('');
  const [toast, setToast] = useState(location.state?.toast || '');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const {
    products,
    total,
    loading,
    error,
    reload,
    deleteProduct,
  } = useProductSearch({ q, category, status, page });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setCategoryError('');

      try {
        const response = await api.get('/categories', {
          signal: controller.signal,
        });
        setCategories(response.data);
      } catch (requestError) {
        if (requestError.code !== 'ERR_CANCELED') {
          setCategoryError(getErrorMessage(requestError));
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  // Keep the search box in sync when the URL changes, including Back/Forward.
  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  // Wait until typing stops, then update the URL and trigger one API request.
  useEffect(() => {
    const nextQuery = searchInput.trim();
    if (nextQuery === q) return undefined;

    const timer = setTimeout(() => {
      setSearchParams((current) => {
        if ((current.get('q') || '') === nextQuery) return current;

        const next = new URLSearchParams(current);
        if (nextQuery) next.set('q', nextQuery);
        else next.delete('q');
        next.set('page', '1');
        return next;
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, q, setSearchParams]);

  // Normalize missing or invalid page values in the URL.
  useEffect(() => {
    if (rawPage === String(page)) return;

    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('page', String(page));
      return next;
    }, { replace: true });
  }, [rawPage, page, setSearchParams]);

  // If filtering or deleting leaves the current page past the end, go to the last page.
  useEffect(() => {
    if (loading || error || page <= totalPages) return;

    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('page', String(totalPages));
      return next;
    }, { replace: true });
  }, [loading, error, page, totalPages, setSearchParams]);

  useEffect(() => {
    if (!location.state?.toast) return;

    setToast(location.state.toast);
    navigate(`${location.pathname}${location.search}`, {
      replace: true,
      state: null,
    });
  }, [location, navigate]);

  function updateFilters(changes) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);

      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }

      next.set('page', '1');
      return next;
    });
  }

  function goToPage(nextPage) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('page', String(nextPage));
      return next;
    });
  }

  async function confirmDelete() {
    if (!deleteTarget) return;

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
        <Link className="btn btn-primary" to="/products/new">
          Thêm sản phẩm
        </Link>
      </div>

      <Toast message={toast} onClose={() => setToast('')} />

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6">
          <label htmlFor="search-input" className="form-label">
            Tìm theo tên hoặc SKU
          </label>
          <input
            id="search-input"
            data-testid="search-input"
            className="form-control"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Nhập từ khóa..."
          />
        </div>

        <div className="col-12 col-md-3">
          <label htmlFor="category-filter" className="form-label">
            Danh mục
          </label>
          <select
            id="category-filter"
            data-testid="category-filter"
            className="form-select"
            value={category}
            onChange={(event) => updateFilters({ category: event.target.value })}
            disabled={Boolean(categoryError)}
          >
            <option value="">Tất cả</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-3">
          <label htmlFor="status-filter" className="form-label">
            Trạng thái
          </label>
          <select
            id="status-filter"
            data-testid="status-filter"
            className="form-select"
            value={status}
            onChange={(event) => updateFilters({ status: event.target.value })}
          >
            <option value="">Tất cả</option>
            <option value="active">Đang phát hành</option>
            <option value="inactive">Ngừng phát hành</option>
          </select>
        </div>
      </div>

      {categoryError && (
        <div className="alert alert-danger" role="alert">
          Không tải được danh mục: {categoryError}
        </div>
      )}

      {loading && <p role="status">Đang tải danh sách...</p>}

      {!loading && error && (
        <div className="alert alert-danger" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-outline-danger" onClick={reload}>
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="alert alert-light" role="status">
          Không tìm thấy sản phẩm phù hợp.
        </div>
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

      {!loading && !error && (
        <nav
          className="d-flex align-items-center justify-content-center gap-3 my-3"
          aria-label="Phân trang sản phẩm"
        >
          <button
            type="button"
            className="btn btn-outline-primary"
            data-testid="page-prev"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
          >
            Trước
          </button>

          <span data-testid="page-current">
            {page} / {totalPages}
          </span>

          <button
            type="button"
            className="btn btn-outline-primary"
            data-testid="page-next"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
          >
            Tiếp
          </button>
        </nav>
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
