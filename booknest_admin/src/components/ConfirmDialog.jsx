export default function ConfirmDialog({
  product,
  error,
  deleting,
  onCancel,
  onConfirm,
}) {
  if (!product) return null;

  return (
    <div className="dialog-backdrop">
      <section
        className="confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <h2 id="delete-title">Xác nhận xóa</h2>
        <p>Bạn có chắc muốn xóa “{product.name}” không?</p>

        {error && <p className="field-error" role="alert">{error}</p>}

        <div className="dialog-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
            disabled={deleting}
          >
            Hủy
          </button>
          <button
            type="button"
            className="delete-button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Đang xóa...' : 'Đồng ý'}
          </button>
        </div>
      </section>
    </div>
  );
}