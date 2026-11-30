export default function validateProduct(form, categories) {
  const errors = {};
  const name = form.name.trim();

  if (name.length < 3 || name.length > 100) {
    errors.name = 'Tên phải từ 3 đến 100 ký tự.';
  }

  if (!/^[A-Z]{2}-\d{5}$/.test(form.sku)) {
    errors.sku = 'SKU phải theo dạng AB-12345.';
  }

  if (!categories.some((category) => category.id === form.category)) {
    errors.category = 'Vui lòng chọn danh mục.';
  }

  const price = Number(form.price);
  if (form.price === '' || !Number.isFinite(price) || price <= 0) {
    errors.price = 'Giá phải là số lớn hơn 0.';
  }

  const stock = Number(form.stock);
  if (form.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errors.stock = 'Tồn kho phải là số nguyên không âm.';
  }

  if (!['active', 'inactive'].includes(form.status)) {
    errors.status = 'Trạng thái không hợp lệ.';
  }

  return errors;
}