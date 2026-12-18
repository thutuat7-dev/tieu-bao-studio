# Tiểu Bao Studio · Sổ Học Tiếng Trung 90 Ngày (HSK 3.0)

Nền tảng tự học tiếng Trung từ con số 0 đến **HSK 3 (NEW HSK 3.0)** trong 90 ngày, thiết kế theo ngôn ngữ thị giác **Sổ Hành Trình Màu Nước trên Giấy Dó** (*Giấy Dó `#F2ECDF`* ban ngày & *Đêm Trăng `#1E2229`* ban đêm), kết hợp linh vật gấu trúc bánh bao **Tiểu Bao (小包)** đồng hành xuyên suốt.

---

## Điểm nổi bật

- **Lộ trình 90 ngày hoàn chỉnh (1.000 từ vựng HSK 1–3)**:
  - Ngày 1: Nhập môn Pinyin (thanh mẫu, vận mẫu, 4 thanh điệu, biến điệu & phòng luyện nghe).
  - Ngày 2–73: 72 bài học cốt lõi HSK 1–3 với **Thẻ lật 3D (Postcard Flashcard)** (hỗ trợ phím `Space`, `←`, `→`) và **Sổ từ vựng kẻ ngang**.
  - Ngày 74–84: 11 chủ đề luyện tổng hợp phản xạ.
  - Ngày 85–90: 3 đề thi thử mô phỏng & chữa lỗi chuyên sâu.
- **Luyện viết Thư pháp Ô Mễ Tự (`米字格`)**: Tích hợp `HanziWriter` với lưới kẻ đỏ truyền thống, mô phỏng thứ tự nét, chế độ tập viết theo nét và màu mực tự thích ứng giữa Giấy Dó & Đêm Trăng.
- **214 Bộ thủ Khang Hy & Bàn giải phẫu chữ Hán tương tác**:
  - Tách cấu trúc chữ Hán với **tô màu nét theo từng thành phần** (Xanh Chàm `--indigo` & Đỏ Son `--cinnabar`).
  - Tra cứu tức thì họ chữ gợi âm (ví dụ `清 · 情 · 请 · 晴 · 睛`) và làm trắc nghiệm bộ thủ.
- **Sách Ngữ pháp Trực quan & Đấu trường Luyện tập**:
  - Sân khấu hội thoại + khối công thức ngữ pháp mã hóa màu.
  - 12 câu tự luyện (cơ bản & mở rộng), **Nối cặp chữ Hán – Nghĩa**, **Ghép mảnh chữ Hán**, sắp xếp trật tự câu, kiểm tra cuối bài với phản hồi biểu cảm từ Tiểu Bao.
- **Tương thích 100% dữ liệu & hoạt động Ngoại tuyến (Offline-first)**:
  - Giữ nguyên cấu trúc lưu trữ `tieubao.v5.*` + tự động đọc dữ liệu cũ v3/v4 + Xuất/Nhập tiến độ `.json`.
  - Giữ đầy đủ 43 liên kết slide PowerPoint, 3 PDF ngữ pháp NEW HSK và trình xuất bài học hằng ngày (`.html`).
  - Hỗ trợ biên dịch thành **một tệp HTML duy nhất** (`dist/Hanzi-ban-be.html`) mở trực tiếp không cần máy chủ.

---

## Cách sử dụng

### 1. Mở ngay không cần cài đặt (Offline 1 tệp)
Mở trực tiếp tệp [`dist/Hanzi-ban-be.html`](dist/Hanzi-ban-be.html) bằng bất kỳ trình duyệt hiện đại nào (Chrome, Safari, Edge, Firefox).

### 2. Chạy bản mã nguồn phát triển (Local)
```bash
python3 -m http.server 8080
```
Sau đó truy cập `http://localhost:8080`.

### 3. Đóng gói lại bản Offline 1 tệp
Sau khi chỉnh sửa CSS/JS/HTML hoặc tài nguyên, chạy trình đóng gói Python (không cần cài thêm thư viện ngoài):
```bash
python3 build.py
```
Tệp hoàn chỉnh sẽ được xuất ra tại `dist/Hanzi-ban-be.html`.

---

## Cấu trúc dự án

```text
tieu-bao-studio/
├── index.html              # Khung giao diện ngữ nghĩa + bộ lọc SVG giấy dó & triện son
├── build.py                # Trình đóng gói không phụ thuộc (xuất dist/Hanzi-ban-be.html)
├── css/
│   ├── tokens.css          # 12 sắc tố khoáng chất, hệ chữ & chế độ Đêm Trăng
│   ├── base.css            # Nền giấy dó, khung mực InkFrame, triện son, thước tre
│   ├── workspace.css       # Bố cục học hằng ngày, thẻ lật 3D, Ô Mễ Tự, đấu trường
│   └── atlas-pages.css     # Bàn giải phẫu 214 bộ thủ, lộ trình 90 ngày, ôn tập, hồ sơ
├── js/
│   ├── ink-art.js          # Biểu tượng mực vẽ tay, 8 tư thế Tiểu Bao, tranh nét bộ thủ
│   ├── storage.js          # Quản lý LocalStorage, sao lưu JSON, âm thanh & chủ đề
│   ├── writing.js          # Xưởng luyện viết Ô Mễ Tự (HanziWriter)
│   ├── atlas.js            # 214 bộ thủ Khang Hy & giải phẫu cấu trúc chữ Hán
│   ├── exercises.js        # 12 câu luyện tập, nối cặp, ghép mảnh chữ, luyện Pinyin
│   └── app.js              # Điều khiển luồng học, định tuyến trang & xuất giáo án HTML
├── data/                   # Dữ liệu bài học 90 ngày, 214 bộ thủ, nét chữ, âm thanh Pinyin
├── vendor/                 # hanzi-writer.min.js
├── assets/
│   ├── art/                # Minh họa màu nước trong suốt (.webp)
│   └── fonts/              # Phông chữ dự phòng ngoại tuyến (nunito.ttf)
├── dist/
│   └── Hanzi-ban-be.html   # Bản phát hành ngoại tuyến 1 tệp duy nhất
└── LICENSES.txt            # Ghi nhận bản quyền dữ liệu & mã nguồn mở
```

---

## Bản quyền dữ liệu
Xem chi tiết giấy phép của Unicode Unihan, Make Me a Hanzi, HanziWriter và dữ liệu học liệu trong tệp [`LICENSES.txt`](LICENSES.txt).
