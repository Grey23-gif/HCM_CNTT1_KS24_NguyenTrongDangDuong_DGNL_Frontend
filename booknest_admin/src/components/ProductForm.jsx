import { Link } from 'react-router-dom';

export default function ProductForm({
  form,
  categories,
  errors,
  saving,
  isEditing,
  onChange,
  onSubmit,
}) {
  return (
    <form className="card shadow-sm" onSubmit={onSubmit} noValidate>
      <div className="card-body">
        <div className="row g-3">
          <div className="col-12">
            <label htmlFor="product-name" className="form-label">
              Tên sản phẩm
            </label>
            <input
              id="product-name"
              name="name"
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              value={form.name}
              onChange={onChange}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="col-12 col-md-6">
            <label htmlFor="product-sku" className="form-label">
              SKU
            </label>
            <input
              id="product-sku"
              name="sku"
              type="text"
              className={`form-control ${errors.sku ? 'is-invalid' : ''}`}
              value={form.sku}
              onChange={onChange}
              aria-invalid={Boolean(errors.sku)}
            />
            {errors.sku && (
              <div className="invalid-feedback">{errors.sku}</div>
            )}
          </div>

          <div className="col-12 col-md-6">
            <label htmlFor="product-category" className="form-label">
              Danh mục
            </label>
            <select
              id="product-category"
              name="category"
              className={`form-select ${errors.category ? 'is-invalid' : ''}`}
              value={form.category}
              onChange={onChange}
              aria-invalid={Boolean(errors.category)}
            >
              <option value="">-- Chọn danh mục --</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <div className="invalid-feedback">{errors.category}</div>
            )}
          </div>

          <div className="col-12 col-md-6">
            <label htmlFor="product-price" className="form-label">
              Giá
            </label>
            <input
              id="product-price"
              name="price"
              type="number"
              min="0"
              step="1000"
              className={`form-control ${errors.price ? 'is-invalid' : ''}`}
              value={form.price}
              onChange={onChange}
              aria-invalid={Boolean(errors.price)}
            />
            {errors.price && (
              <div className="invalid-feedback">{errors.price}</div>
            )}
          </div>

          <div className="col-12 col-md-6">
            <label htmlFor="product-stock" className="form-label">
              Tồn kho
            </label>
            <input
              id="product-stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
              value={form.stock}
              onChange={onChange}
              aria-invalid={Boolean(errors.stock)}
            />
            {errors.stock && (
              <div className="invalid-feedback">{errors.stock}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="product-status" className="form-label">
              Trạng thái
            </label>
            <select
              id="product-status"
              name="status"
              className={`form-select ${errors.status ? 'is-invalid' : ''}`}
              value={form.status}
              onChange={onChange}
              aria-invalid={Boolean(errors.status)}
            >
              <option value="active">Đang phát hành</option>
              <option value="inactive">Ngừng phát hành</option>
            </select>
            {errors.status && (
              <div className="invalid-feedback">{errors.status}</div>
            )}
          </div>
        </div>

        {errors.form && (
          <div className="alert alert-danger mt-3 mb-0" role="alert">
            {errors.form}
          </div>
        )}

        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link
            className="btn btn-outline-secondary"
            to="/products"
            aria-disabled={saving}
          >
            Hủy
          </Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"
                />
                Đang lưu...
              </>
            ) : isEditing ? (
              'Lưu thay đổi'
            ) : (
              'Lưu sản phẩm'
            )}
          </button>
        </div>
      </div>
    </form>
  );
}