# Ghi chú làm việc – Trợ lý ảo

> File này tóm tắt các cuộc trò chuyện với Claude để máy khác (hoặc chat mới) nắm lại bối cảnh.
> **Không ghi mật khẩu, token hay API key vào đây.** Giờ ghi theo giờ Việt Nam.

## 02/12/2026 (làm trên máy Windows)

### Trạng thái: ⏸ TẠM DỪNG
Bạn không thích dùng trợ lý trên trình duyệt nên dự án đang tạm dừng. Code vẫn giữ nguyên trên GitHub, chưa phát triển thêm.

### Đã làm
- **Mục đích:** trợ lý riêng để theo dõi công việc và viết báo cáo cuối ngày.
- **Bản demo `index.html`:** con trợ lý hình quả cầu bay trên trang và mắt nhìn theo chuột. Có 3 tab:
  - **Chat:** nói chuyện với trợ lý.
  - **Công việc:** danh sách việc cần làm.
  - **Cài đặt:** đổi tên, tính cách, cách xưng hô, màu, lời chào, giờ báo cáo, kiểu bay.
- Cấu hình mặc định:
  - Tên "Mây", xưng "em", gọi bạn là "anh".
  - Báo cáo lúc 17:30.
  - Dùng model `claude-sonnet-5-5`.
- **Lệnh trong ô chat:**

  | Lệnh | Tác dụng |
  |---|---|
  | `thêm: …` | Thêm việc mới |
  | `việc hôm nay` | Xem việc trong ngày |
  | `xong N` | Đánh dấu việc số N đã xong |
  | `xoá N` | Xoá việc số N |
  | `báo cáo` | Viết báo cáo cuối ngày |
  | `hướng dẫn` | Xem danh sách lệnh |

  Các lệnh này chạy trên máy, không gọi AI nên không tốn tiền.
- **Tiện ích Chrome (thư mục `chrome-extension/`):** con trợ lý hiện trên mọi trang web.
  - **Điều khiển:**
    - Kéo con trợ lý đi chỗ khác thì nó ở lại đó; bấm nhẹ thì mở khung chat.
    - Bấm biểu tượng tiện ích để mở hoặc đóng khung chat.
    - Có thể ẩn trợ lý trên những trang tự chọn.
  - **Đồng bộ:**
    - Cài đặt và danh sách việc tự đồng bộ qua tài khoản Chrome.
    - API key chỉ lưu trên máy, không đồng bộ.
  - Cách cài xem trong README.md.

### Chi phí API
- Chat với AI cần API key của Anthropic và **tính tiền theo lượng dùng**. Hai model, giá theo mỗi triệu token (đầu vào / đầu ra):

  | Model | Giá |
  |---|---|
  | Sonnet 5.5 | $2 / $10 |
  | Haiku 5.5 | rẻ hơn nhiều, $0,10 / $0,50 |

- Dùng cá nhân vài chục tin nhắn một ngày chỉ tốn rất ít.

### Lưu ý
- API key **không** nằm trong code. Khi xuất dữ liệu cũng không kèm key.
- Muốn làm tiếp sau này, có thể chuyển sang app chạy thẳng trên máy tính thay vì trình duyệt.
