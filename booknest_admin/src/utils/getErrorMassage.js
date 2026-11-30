export default function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Đã xảy ra lỗi.';
}