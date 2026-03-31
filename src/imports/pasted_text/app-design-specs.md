📱 1. Cấu trúc Khung chung (App Shell & Bottom Navigation)
Toàn bộ ứng dụng sẽ được bọc trong một khung cố định. Thanh điều hướng dưới cùng (Bottom Nav) sẽ thay đổi tùy theo vai trò người dùng.
Màu chủ đạo: Xanh lá cây đậm (Nông nghiệp), Trắng (Nền), Xám nhạt (Viền/Phụ).
Thanh Bottom Nav (Người Mua): [🗺️ Khám Phá] | [🛒 Đơn Hàng] | [💬 Tin Nhắn] | [👤 Hồ Sơ]
Thanh Bottom Nav (Nông Dân): [📝 Cộng Đồng] | [📦 Đơn Bán] | [💬 Tin Nhắn] | [👤 Hồ Sơ]
📱 2. Màn hình Khởi động & Đăng nhập (Mock Auth)
+---------------------------------------+
|                                       |
|             🌱 KẾT NỐI XANH          |
|      Nông sản Thật - Giá trị Thật     |
|                                       |
|                                       |
|   [===============================]   |
|   | 👨‍🌾 TÔI LÀ NÔNG DÂN             |   | <-- Lưu LocalStorage: role='farmer'
|   | (Bán hàng & Hỏi đáp kỹ thuật) |   |
|   [===============================]   |
|                                       |
|   [===============================]   |
|   | 🛒 TÔI LÀ NGƯỜI MUA              |   | <-- Lưu LocalStorage: role='buyer'
|   | (Tìm nông sản quanh đây)      |   |
|   [===============================]   |
|                                       |
|       (Hoặc [Z] Đăng nhập Zalo)       | <-- Fake UI chốt chặn phản biện OAuth
+---------------------------------------+

+---------------------------------------+
📱 3. Màn hình Người Mua (Bản đồ Khám Phá & Thẻ Nông Sản)
Nhiệm vụ: Hiển thị bản đồ bị khóa khung (Bounding Box), ghim tọa độ, và Bottom Sheet chốt đơn.
+---------------------------------------+
| 🔍 Tìm Sầu riêng, Cà phê...           | <-- Thanh Search bar nổi (z-index: 10)
+---------------------------------------+
|                                       |
|      [ Lớp bản đồ OpenStreetMap ]     | <-- Bị khóa khung, không kéo ra biển được
|                                       |
|        🍍 (Ghim Vàng - Trái cây)       |
|                                       |
|                   🥬 (Ghim Xanh - Rau)| <-- Render từ mảng Tọa độ API trả về
|                                       |
+=======================================+ <-- Bottom Sheet trượt mượt mà từ dưới lên
| 📸 [ Ảnh Nông Sản (Load từ ImgBB) ]   | 
|   +-------------------------------+   |
|   | ⏱️ 14:30 28/03/2026 (UTC+7)    |   | <-- Chữ đóng chết vào ảnh (Canvas Watermark)
|   | 📍 Lat: 12.66 - Lng: 108.03   |   |
|   +-------------------------------+   |
|                                       |
| 🏷️ Sầu Riêng Ri6 rụng bói            |
| 💰 60.000đ / kg   |   📦 500 kg       |
|                                       |
| ✨ [ AI GEMINI KIỂM ĐỊNH: ĐẠT ]        | <-- Lớp bảo chứng AI Vision
| 📍 Cách bạn: 5.2 km                   | <-- Tính toán bằng toán học Haversine
| 👨‍🌾 Đăng bởi: Bác Bảy Đắk Lắk        |
|                                       |
| [===================================] |
| [        🛒 THU MUA NGAY             ] | <-- Nút bấm to, kích hoạt màn hình Confetti
| [===================================] |
+---------------------------------------+
| 🗺️ Khám Phá | 🛒 Đơn Hàng | 👤 Hồ Sơ   | <-- Bottom Nav của Người Mua
+---------------------------------------+

 4. Màn hình Nông Dân (Threads Feed & AI Auto-Reply)
Nhiệm vụ: Giao diện tối giản, tập trung vào Text, khoe tính năng AI Auto-Reply và API Thời tiết.
+---------------------------------------+
| 🌤️ CẢNH BÁO: Mưa lớn Đắk Lắk (2 ngày) | <-- Banner thời tiết (Open-Meteo API)
+---------------------------------------+
| [Avatar] Bác Bảy Đắk Lắk  • Vừa xong  |
|   |                                   |
|   | Sầu riêng rụng trái non nhiều quá,|
|   | bà con có cách nào cứu không?     |
|   |                                   |
|   |  ♡ 12   💬 1                      |
|   |                                   |
| [🤖] Kỹ sư Kết Nối Xanh  ✨ AI        | <-- Giao diện comment thụt lề, viền sáng
|   | Chào Bác, hiện tượng này có thể do| <-- Kết quả trả về từ Background Task
|   | sốc nhiệt. Bác thử bổ sung Kali...| 
+---------------------------------------+
| [Avatar] Cô Ba Miền Tây   • 1 giờ     |
|   |                                   |
|   | [ 📸 Ảnh Cam Vinh kèm Watermark ] |
|   | 💰 Giá: 25k/kg - 📦 Còn: 1 Tấn    | <-- Thẻ bài đăng có bật "Chế độ Bán"
|   |                                   |
|   |  ♡ 45   💬 8                      |
+---------------------------------------+
|                                   [+] | <-- Floating Action Button (Tạo bài mới)
+---------------------------------------+
| 📝 Cộng Đồng | 📦 Đơn Bán | 👤 Hồ Sơ   | <-- Bottom Nav của Nông Dân
+---------------------------------------+




📱 5. Màn hình Tracking Đơn Hàng (Timeline UX)
Nhiệm vụ: Giải quyết bài toán Giao vận bằng giao diện giả lập (Mock).
+---------------------------------------+
| < Trở về        CHI TIẾT ĐƠN HÀNG     |
+---------------------------------------+
| Mã đơn: #KNX-9981                     |
| Sản phẩm: Sầu Riêng Ri6 (500kg)       |
| Tổng tiền: 30.000.000đ                |
|                                       |
| TRẠNG THÁI VẬN CHUYỂN:                |
|                                       |
|  🟢 [14:40] Đã thanh toán thành công  | <-- Nổ pháo hoa Confetti lúc vừa mua xong
|   |                                   |
|  🟢 [15:00] Bác Bảy đã xác nhận       |
|   |                                   |
|  🔵 [Đang chờ] Đang đóng gói lên xe   | <-- Auto-update khi bấm F5 lúc Demo
|   |                                   |
|  ⚪ [Chưa tới] Đang giao hàng         |
|   |                                   |
|  ⚪ [Chưa tới] Hoàn thành             |
+---------------------------------------+


