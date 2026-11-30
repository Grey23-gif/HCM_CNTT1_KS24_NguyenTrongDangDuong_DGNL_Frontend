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
    <form className="product-form" onSubmit={onSubmit} noValidate>
      <label>
        Tên sản phẩm
        <input name="name" value={form.name} onChange={onChange} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>

      <label>
        SKU
        <input name="sku" value={form.sku} onChange={onChange} />
        {errors.sku && <span className="field-error">{errors.sku}</span>}
      </label>

      <label>
        Danh mục
        <select name="category" value={form.category} onChange={onChange}>
          <option value="">-- Chọn danh mục --</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <span className="field-error">{errors.category}</span>
        )}
      </label>

      <label>
        Giá
        <input
          name="price"
          type="number"
          min="0"
          value={form.price}
          onChange={onChange}
        />
        {errors.price && <span className="field-error">{errors.price}</span>}
      </label>

      <label>
        Tồn kho
        <input
          name="stock"
          type="number"
          min="0"
          step="1"
          value={form.stock}
          onChange={onChange}
        />
        {errors.stock && <span className="field-error">{errors.stock}</span>}
      </label>

      <label>
        Trạng thái
        <select name="status" value={form.status} onChange={onChange}>
          <option value="active">Đang phát hành</option>
          <option value="inactive">Ngừng phát hành</option>
        </select>
        {errors.status && <span className="field-error">{errors.status}</span>}
      </label>

      {errors.form && <p className="field-error">{errors.form}</p>}

      <div className="form-actions">
        <Link className="cancel-button" to="/products">Hủy</Link>
        <button type="submit" className="add-button" disabled={saving}>
          {saving ? 'Đang lưu...' : isEditing ? 'Lưu thay đổi' : 'Lưu'}
        </button>
      </div>
    </form>
  );
}