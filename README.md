# Trợ lý ảo

Con trợ lý bay lơ lửng trên màn hình, chat được, theo dõi công việc và viết báo cáo hằng ngày.

## Cách mở
Bấm đúp file `index.html` để mở bằng trình duyệt (Chrome/Safari). Bấm vào quả cầu để mở khung chat.

## Lệnh hay dùng
- `thêm: nội dung` – ghi việc mới
- `việc hôm nay` – xem việc còn chờ
- `xong 1` – đánh dấu việc số 1 đã xong
- `báo cáo` – báo cáo cuối ngày

## Chuyển dữ liệu sang máy khác
Cài đặt → **Xuất dữ liệu** ở máy cũ, rồi **Nhập dữ liệu** ở máy mới.
API key chỉ lưu trong trình duyệt, không nằm trong code và không có trong file xuất.

## Tiện ích Chrome (bay trên mọi trang web)
Thư mục `chrome-extension` là bản tiện ích Chrome: con trợ lý hiện ở góc mọi trang web.

**Cài đặt (làm 1 lần trên mỗi máy):**
1. Mở Chrome, gõ vào thanh địa chỉ: `chrome://extensions`
2. Bật **Chế độ dành cho nhà phát triển** (Developer mode) ở góc trên bên phải
3. Bấm **Tải tiện ích đã giải nén** (Load unpacked) → chọn thư mục `chrome-extension`
4. Tải lại các trang web đang mở là thấy trợ lý

**Điều khiển:**
- Kéo con trợ lý đến chỗ khác → nó ở lại đó; bấm nhẹ → mở khung chat
- Bấm biểu tượng tiện ích trên thanh Chrome → mở/đóng khung chat
- Cài đặt → "Ẩn trợ lý trên các trang" để tắt ở trang không muốn thấy

**Đồng bộ:** cài đặt + danh sách việc tự đồng bộ giữa các máy đăng nhập cùng tài khoản Google trong Chrome (đã bật đồng bộ). API key không đồng bộ.

**Cập nhật bản mới:** sau khi `git pull`, vào `chrome://extensions` bấm nút ↻ trên thẻ "Trợ lý ảo".
