export default function ConfirmDialog({
  product,
  error,
  deleting,
  onCancel,
  onConfirm,
}) {
  if (!product) return null;

  return (
    <>
      <div
        className="modal d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-product-title"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title fs-5" id="delete-product-title">
                Xác nhận xóa
              </h2>
              <button
                type="button"
                className="btn-close"
                aria-label="Đóng"
                onClick={onCancel}
                disabled={deleting}
              />
            </div>

            <div className="modal-body">
              <p className="mb-0">
                Bạn có chắc muốn xóa sản phẩm “{product.name}” không?
              </p>

              {error && (
                <div className="alert alert-danger mt-3 mb-0" role="alert">
                  {error}
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancel}
                disabled={deleting}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirm}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      aria-hidden="true"
                    />
                    Đang xóa...
                  </>
                ) : (
                  'Đồng ý xóa'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop show" />
    </>
  );
}