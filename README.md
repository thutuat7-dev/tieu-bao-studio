# Tiểu Bao & Tiểu Trà · Học Tiếng Trung Siêu Mượt (90 Ngày HSK 3.0)

Nền tảng tự học tiếng Trung từ con số 0 đến **HSK 3 (NEW HSK 3.0)** theo phong cách **Comic Pop Nhật – Hoa vui nhộn** (đường nét mực đậm, thẻ bấm nảy tactile, sắc màu rực rỡ, chế độ **Ngày Nắng** & **Đêm Đèn Lồng**) và trải nghiệm **“Học đến đâu, bày ra đến đó”** hoàn toàn không cần cuộn trang rườm rà.

- **Trang học trực tiếp**: https://thutuat7-dev.github.io/tieu-bao-studio/
- **Bản chạy ngoại tuyến 1 tệp**: [`dist/Hanzi-ban-be.html`](dist/Hanzi-ban-be.html)

---

## Tính năng thông minh & nổi bật

1. **Luồng học mượt 1 chạm (“Học đến đâu bày ra đến đó”)**:
   - Bấm 1 nút duy nhất **Bắt đầu học mượt** → hệ thống tự động dẫn từng thẻ một ở giữa màn hình (hỗ trợ phím `Space` / `Enter`), đan xen thông minh giữa khám phá từ mới và mini-game ngay sau mỗi 3–4 từ.
   - **Tự động phục thù từ sai (Adaptive Retry)**: Nếu bạn nhầm bất kỳ từ nào trong buổi học, Tiểu Bao sẽ tự chèn thẻ ôn lại ở cuối buổi trước khi ăn mừng.
   - **Tô màu 4 thanh điệu tự động**: Mọi Pinyin đều được mã hóa màu theo 4 thanh (Thanh 1 đỏ · Thanh 2 cam · Thanh 3 xanh lá · Thanh 4 xanh dương).
2. **Sân chơi thông minh (4 Mini-App tương tác)**:
   - **Ôn Thông Minh (Smart SRS)**: Tự ưu tiên lọc từ hay quên và từ độ thuộc thấp.
   - **Hấp Bánh Bao 60 Giây**: Đấu trường ghép cặp tính giờ, chuỗi Combo `x2, x3`, lưu kỷ lục cá nhân.
   - **Tàu Lượn Thanh Điệu**: Nghe âm và chọn đường cong cao độ SVG của thanh 1–2–3–4.
   - **Xưởng Hanzi Lego**: Lắp ghép mảnh bộ thủ gợi nghĩa + gợi âm thành chữ Hán chuẩn từ dữ liệu Unihan.
3. **Chat Cùng Tiểu Bao & Ô Mễ Tự (`米字格`)**:
   - Luyện hội thoại dạng khung tin nhắn comic + ghép câu trả lời.
   - Luyện viết nét bút lông trực tiếp bằng chuột/tay ngay trong bài học.
4. **214 Bộ thủ Khang Hy, Mạng lưới Họ Chữ & Kho 43 Slide PPTX**:
   - Giải phẫu màu nét chữ Hán + sơ đồ bong bóng họ chữ cùng âm (ví dụ `青` → `清 情 请 晴 睛`).
   - Giữ trọn 1.000 từ HSK 1–3, 43 bộ Slide PowerPoint, 3 PDF ngữ pháp, xuất bài học `.html` và sao lưu `.json` tương thích 100% khóa `tieubao.v5.*`.

---

## Chạy & Đóng gói lại

```bash
# Chạy cục bộ
python3 -m http.server 8080

# Đóng gói bản ngoại tuyến 1 tệp -> dist/Hanzi-ban-be.html
python3 build.py
```
