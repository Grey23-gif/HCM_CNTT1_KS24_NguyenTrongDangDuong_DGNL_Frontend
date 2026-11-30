import { categoryNames } from '../data/sample.js';

export default function ProductRow({ product, onEdit, onDelete }) {
  const price = new Intl.NumberFormat('vi-VN').format(product.price);
  const categoryName = categoryNames[product.category] || product.category;

  return (
    <tr data-testid="product-row" className="product-row">
      <td data-label="Tên">{product.name}</td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">{categoryName}</td>
      <td data-label="Giá">{price} đ</td>
      <td
        data-label="Tồn kho"
        className={product.stock === 0 ? 'stock-empty' : ''}
      >
        {product.stock === 0 ? 'Hết sách' : product.stock}
      </td>
      <td data-label="Trạng thái" data-testid="product-status">
        <span className={`status ${product.status}`}>
          {product.status === 'active'
            ? 'Đang phát hành'
            : 'Ngừng phát hành'}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="edit-button"
            data-testid="edit-button"
            onClick={() => onEdit(product)}
          >
            Sửa
          </button>
          <button
            type="button"
            className="delete-button"
            data-testid="delete-button"
            onClick={() => onDelete(product)}
          >
            Xóa
          </button>
        </div>
      </td>
    </tr>
  );
}