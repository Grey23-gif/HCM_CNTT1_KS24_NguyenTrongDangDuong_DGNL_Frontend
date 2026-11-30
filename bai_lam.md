# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 02
- **Họ tên:** Nguyễn Trọng Đăng Dương
- **Lớp:** K24_CNTT1
- **Link repository:**
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):** 1be2e773261ccf7daa21f0a759aeb8f9603880e1
- **Phiên bản Node.js (gõ `node -v`):** v22.18.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x ] 4.1.1. Bố cục trang
- [ x] 4.1.2. Bảng sản phẩm
- [x ] 4.1.3. Định dạng dữ liệu
- [x ] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin.

- [x ] 4.2.1. Tải danh sách
- [x ] 4.2.2. Form thêm sản phẩm
- [x ] 4.2.3. Gửi form
- [x ] 4.2.4. Sửa sản phẩm
- [x ] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x ] 4.3.1. Tìm kiếm và lọc
- [x ] 4.3.2. Phân trang
- [x ] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

**Các bước thao tác**

1. Chạy `npm run api:cham` trong `booknest_admin`. Trong kiểm thử trang danh sách, thay hook của trang bằng `src/ai/useProductSearch_ai.js` và ánh xạ `data` của hook mẫu thành `products` để bảng nhận dữ liệu.
2. Nhập `tieu` và đợi khoảng 0,7 giây để trang gửi yêu cầu tìm kiếm sau 500 ms.
3. Trong lúc yêu cầu `tieu` còn đang chạy, thay toàn bộ từ khóa bằng `meo`. Chờ kết quả `meo` xuất hiện, rồi đợi thêm khoảng 2 giây.

**Kết quả hiển thị**

Danh sách hiện sách có tên chứa “Thám Tử Mèo” trước, sau đó chuyển sang các sách “Tiểu thuyết…”. Ô tìm kiếm vẫn hiển thị `meo` và URL vẫn có `q=meo`.

**Kết quả đúng**

Danh sách tiếp tục hiển thị các sách khớp với `meo`, chẳng hạn “Truyện tranh Thám Tử Mèo”.

#### b) Vì sao hook hiển thị sai

Hook mẫu để cả hai yêu cầu chạy cùng lúc và cập nhật danh sách mỗi khi nhận được phản hồi. API trả kết quả `tieu` sau kết quả `meo`, nên dữ liệu của từ khóa cũ ghi đè danh sách đang hiển thị.

#### c) Hook đã sửa

Trang `src/pages/ProductListPage.jsx` dùng hook `src/hooks/useProductSearch.js`. Hook truyền `signal` vào yêu cầu API và gọi `abort()` khi từ khóa, bộ lọc hoặc trang thay đổi, khi tải lại hoặc khi rời trang. Các yêu cầu đã hủy được bỏ qua khi cập nhật trạng thái.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

| Lần | Câu lệnh chính gửi cho AI                                                          | Đoạn mã hoặc ý AI đưa ra (file)                                                                                                          | Quyết định (giữ/sửa/loại bỏ) | Lý do                                                                                          | Bằng chứng kiểm chứng (chạy thử gì, kết quả)                                                                                                               |
| --- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | “Sửa đi” sau khi AI xác định lỗi import và lỗi khi bấm **Thử lại** rồi đổi bộ lọc. | Khôi phục tên `src/utils/getErrorMessage.js` và đưa thao tác **Thử lại** vào cùng luồng xử lý `AbortController` trong hook tải sản phẩm. | Giữ                          | Build cần đúng đường dẫn import. Request khi bấm **Thử lại** cũng cần được hủy khi bộ lọc đổi. | Vite build thành công. Kiểm thử mô phỏng phản hồi đến sai thứ tự cho thấy kết quả của bộ lọc mới được giữ lại.                                             |
| 2   | Hoàn thiện mục 4.3.4 và 4.3.5 theo đề gửi kèm.                                     | Chuyển hook đã sửa sang `src/hooks/useProductSearch.js` và dùng hook đó trong `src/pages/ProductListPage.jsx`.                           | Giữ                          | Đúng đường dẫn yêu cầu và trang danh sách sử dụng hook có xử lý hủy request.                   | Kiểm thử trang danh sách với `npm run api:cham`. Hook mẫu bị ghi đè kết quả khi tìm `tieu` rồi `meo`. Hook đã sửa hủy request `tieu` và giữ kết quả `meo`. |

## Ghi chú (không tính điểm)

- Từ khóa chỉ có khoảng trắng được cắt khoảng trắng, xóa `q` khỏi URL và đưa danh sách về trang 1.
- `page=-3` được đưa về trang 1. `page=999` được đưa về trang cuối sau khi nhận tổng số sản phẩm. Với 120 sản phẩm và 8 sản phẩm mỗi trang, trang cuối là trang 15.
