# Hành Trình Cách Mạng

**Thể loại:** Interactive narrative adventure (choice-based RPG/strategy nhẹ) sử dụng Phaser.js.

**Cốt truyện:**
Người chơi hóa thân "Đồng Chí Lan", một cán bộ Đảng giả tưởng, dẫn dắt phong trào từ 1930 đến 1945. Qua sáu chương chính, ra quyết định chiến lược, quản lý chỉ số đoàn kết, lực lượng, quần chúng và thời cơ. Lựa chọn sai dẫn đến các bad end lịch sử thay thế; chọn đúng mở khóa True End Tổng khởi nghĩa Tháng Tám.

**Độ dài:** 2–4 giờ cho một playthrough, với 7 ending (1 true, 6 bad). Kết thúc có tóm tắt bài học lịch sử.

**Mục tiêu giáo dục:**
- Dựa trên tài liệu lịch sử (sách "Đảng Cộng Sản Việt Nam Lãnh Đạo Quá Trình Đấu Tranh Giành Chính Quyền 1930-1945" và nguồn có uy tín)
- Nhấn mạnh tầm quan trọng đoàn kết, chuyển hướng chiến lược, chớp thời cơ.
- "What-if" dựa trên các sự kiện như nạn đói Ất Dậu 1945, đảo chính Nhật 9/3/1945, Xô Viết Nghệ Tĩnh, v.v.

**Cơ chế chính:**
- Chỉ số: Đoàn kết, Lực lượng, Quần chúng, Thời cơ.
- Mỗi chương 3 lựa chọn ảnh hưởng chỉ số; số lượng chương và choices theo nội dung lịch sử.
- Mini-games đơn giản là placeholder (muốn mở rộng về sau).
- Hệ thống ending tính toán dựa trên các lựa chọn và chỉ số.

**Hướng dẫn chạy:**
1. Dùng `http-server` hoặc `python -m http.server` tại thư mục `game` để phục vụ nội dung (phải bởi vì game dùng ES modules).
2. Mở trình duyệt vào `http://localhost:8000` (hoặc cổng tương ứng).

**Lưu ý:**
- Đồ họa hiện đang là placeholder; sẽ cập nhật với pixel art theo phong cách tranh Đông Hồ và tuyên truyền cách mạng.
- Âm nhạc nền, voice-over có thể được thêm vào sau.

Tạo bởi: AI–Cộng tác viên (bản mẫu logic game).