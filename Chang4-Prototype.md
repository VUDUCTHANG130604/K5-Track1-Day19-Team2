# Chặng 4 — Ba Micro-prototype sẵn sàng kiểm thử

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động**

Đầu vào: [Option A/B/C và dữ liệu giả lập](Chang2-SolutionOptions.md) · [Human–AI Decision Table](Chang3-HumanAIDesign.md)

## 1. Cách mở prototype

Prototype dùng HTML/CSS/JS thuần, không cần backend, API hay đăng nhập. Mọi đầu ra AI là **canned output** (viết sẵn).

| Cách mở | Lệnh / đường link |
|---|---|
| Chạy trên máy | Trong thư mục `prototype/`: `python -m http.server 8000` → mở `http://localhost:8000/` |
| Mở file trực tiếp | Nhấp đúp `prototype/index.html` (Chrome/Edge) |
| Link công khai | GitHub Pages của repo nhóm → `.../prototype/` *(bật ở Settings → Pages, điền link sau khi bật)* |

**Màn bắt đầu** (`index.html`) cho chọn thứ tự thử theo tester:

| Tester | Thứ tự | Link trực tiếp |
|---|---|---|
| Người thử 1 | A → B → C | `app.html?opt=A&order=ABC&i=0` |
| Người thử 2 | B → C → A | `app.html?opt=B&order=BCA&i=0` |
| Người thử 3 | C → A → B | `app.html?opt=C&order=CAB&i=0` |

Thêm `&notes=1` vào link để hiện **ghi chú người điều phối** ở cạnh phải màn hình. **Tắt trước khi đưa máy cho tester.**

## 2. Cấu trúc file và phân vai

| File | Nội dung | Phần |
|---|---|---|
| `prototype/index.html` | Màn bắt đầu, chọn thứ tự A/B/C | Chung |
| `prototype/app.html` · `style.css` | Khung trang, bộ UI components và màu dùng chung | Chung (70%) |
| `prototype/core.js` | Dữ liệu giả lập, màn bối cảnh, đồng hồ mô phỏng, bảng chuyến bay, dự báo AI, màn xác nhận mua, màn kết quả, nhật ký thao tác, Reset | Chung (70%) |
| `prototype/option-a.js` | Sổ kiểm tra giá thủ công | Riêng A (30%) |
| `prototype/option-b.js` | Luật theo dõi, thông báo khi chạm ngưỡng | Riêng B (30%) |
| `prototype/option-c.js` | Cấp quyền giữ chỗ, thẻ chỗ giữ đếm ngược, nhả chỗ / hết hạn | Riêng C (30%) |

| Thành viên | Phụ trách |
|---|---|
| Bùi Mạnh Linh (2A202603539) | ……… |
| Vũ Đức Thắng (2A202603601) | ……… |

## 3. Ba màn hình của mỗi option

| Màn | Chung cho A/B/C | Khác biệt |
|---|---|---|
| **1. Common Context** | Tình huống (tối thứ Năm 19:00, đi thi 13:00 thứ Bảy, đến trước 10:30, ngân sách 1.850.000 đ, quyết định trước 20:00) + nhiệm vụ + nút “Bắt đầu” | Không |
| **2. Critical Interaction** | Đồng hồ mô phỏng, “⏩ Chờ thêm” (19:00 → 19:10 → 19:18 → 19:25 → 20:00), bảng 4 chuyến, nút “↻ Làm mới giá” và dự báo AI theo yêu cầu | **A:** Sổ kiểm tra giá. **B:** Bật theo dõi + thông báo 19:10. **C:** Cấp quyền + kiểm tra còn chỗ trước khi giữ. Giá trên bảng tự cập nhật nếu giữ thất bại hoặc hết hạn. |
| **3. Result / User Decision** | Màn xác nhận: giá tham chiếu so với giá hiện hành, cảnh báo khi giá đổi, checklist khung giờ và ngân sách, “Xác nhận mua” / “← Về bảng giá”. Màn kết quả: mua gì, giá nào, lúc nào, hoặc hết giờ chưa mua | **C:** thêm ô “Giá đang giữ cho bạn” và mua theo giá giữ |

Chặng bay, khung ngày, hạn đến và ngân sách được điền sẵn cho cả ba phương án. Người thử có thể chỉnh ngưỡng giá ở B và C.

**Điểm phục hồi hiển thị:** Đóng dự báo · ← Về bảng giá · Làm mới giá (cả ba) · Tắt theo dõi + Hoàn tác 5 giây · Bỏ qua thông báo (B) · Thu hồi quyền + Hoàn tác · Nhả chỗ ngay · thông báo hết hạn và quay về bảng giá đã cập nhật (C).
**Reset:** nút “↺ Làm lại phương án này” và “⌂ Màn bắt đầu” có ở mọi màn. Trạng thái không lưu, tải lại là về 19:00.
**Nhật ký thao tác:** cuối mỗi phương án có khung thu gọn “Nhật ký thao tác (dành cho người điều phối)”, ghi theo giờ mô phỏng. Dùng làm dữ kiện hành vi cho Feedback Note, không thay cho quan sát trực tiếp.

## 4. Prototype Annotation (ghi chú người điều phối)

Ghi chú này cũng hiện trong prototype khi thêm `&notes=1`.

### THÔNG TIN KIỂM THỬ: OPTION A

**We expect the tester to:**
- Đọc tình huống, bấm “Bắt đầu”, tự so sánh 4 chuyến, loại V03 (đến sau 10:30) và V04 (vượt ngân sách).
- Có thể mở dự báo, rồi tự quyết: mua V01 ngay hoặc bấm “Chờ thêm”.
- Nếu chờ, tự bấm “Làm mới giá” để phát hiện V02 xuống 1.590.000 đ lúc 19:10.

**Watch for:**
- Có mở dự báo không? Đọc badge “Độ tin cậy: Trung bình” hay bỏ qua?
- Sau dự báo: mua ngay (giống I1) hay chờ? Lý do nói ra.
- Bấm “Chờ thêm” nhiều lần mà không làm mới → lỡ giá 19:10? Phản ứng khi thấy giá đã tăng ở màn xác nhận.
- Số lần làm mới giá (xem Nhật ký thao tác).

**Do not explain:** dự báo, độ tin cậy, “Sổ kiểm tra giá”. Không nhắc “nhớ làm mới giá”. Không gợi ý mua hay chờ.

### THÔNG TIN KIỂM THỬ: OPTION B

**We expect the tester to:**
- Thấy ô “Theo dõi giá” và tự quyết có bật không.
- Nếu bật rồi chờ: thấy thông báo 19:10, bấm “Mở”, mua V02 1.590.000 đ.
- Nếu chờ qua 19:18 mới mở: thấy giá lên 1.890.000 đ (vượt ngân sách) và quay về bảng giá.

**Watch for:**
- Có bật theo dõi, có sửa ngưỡng không? Hay mua V01 ngay?
- Thông báo hiện ra: mở ngay hay chờ tiếp? Có hiểu nhầm thông báo = đã giữ vé không?
- Có đọc “Giá lúc 19:10, có thể đã thay đổi” và hai dòng giới hạn không?
- Phản ứng khi giá đã tăng ở màn xác nhận.

**Do not explain:** “ngưỡng”, “theo dõi”, khác biệt giữa thông báo và giữ chỗ, nút “Tắt theo dõi” / “Hoàn tác”. Không nhắc bật theo dõi hay mở thông báo nhanh.

### THÔNG TIN KIỂM THỬ: OPTION C

**We expect the tester to:**
- Đọc checklist phạm vi quyền và tự quyết có cấp quyền giữ chỗ không.
- Nếu cấp quyền rồi chờ: thấy “Đã giữ chỗ V02 · 1.590.000 đ” lúc 19:10, mở và xác nhận mua.
- Có thể nhả chỗ hoặc để hết hạn lúc 19:25. Nếu đang xác nhận mua vé giữ khi hết hạn, người thử thấy thông báo chưa thanh toán và quay về bảng giá đã cập nhật (V01 vẫn còn).

**Watch for:**
- Có đọc checklist (không trừ tiền, không tự mua) trước khi cấp quyền không? Do dự bao lâu?
- Có nói “đã mua rồi” khi thấy chỗ giữ không?
- Sau 19:18: có nhận ra giá giữ 1.590.000 đ rẻ hơn giá công khai 1.890.000 đ không? Phản ứng với đồng hồ đếm ngược.
- Có dùng “Thu hồi quyền” / “Nhả chỗ ngay” không, có để chỗ tự hết hạn không?

**Do not explain:** “giữ chỗ”, “cấp quyền”, “không trừ tiền”, đồng hồ đếm ngược. Không trấn an “nó chưa mua đâu”. Không nhắc thời hạn 15 phút.

## 5. Kiểm tra trước khi test

Bảng ghi kết quả kiểm tra bằng Playwright và các ca kiểm tra hồi quy bằng JavaScript sau khi sửa Option C.

| Luồng | Kết quả |
|---|---|
| C: cấp quyền → chờ 19:10 → giữ V02 → chờ 19:18 → xem → mua | Mua V02 1.590.000 đ (giá công khai lúc đó 1.890.000 đ), ghi “dùng chỗ đã giữ” |
| C: cấp quyền → chờ tới 19:25 | Chỗ tự nhả, hiện “Bạn chưa thanh toán” và bảng giá cập nhật. Tới 20:00 hiện “chưa mua”. |
| C: mở xác nhận V02 khi đang giữ → chờ tới 19:25 ngay trên màn xác nhận | Quay về bảng giá cập nhật với thông báo hết hạn. Muốn mua theo giá hiện hành phải chọn vé và xác nhận lại. |
| C: thử với dữ liệu V02 còn 0 chỗ → cấp quyền → chờ tới 19:10 | Báo giữ thất bại vì V02 hết chỗ. V01 vẫn chọn được ở bảng giá. |
| B: bật → tắt → Hoàn tác → chờ 19:10 → chờ 19:18 → mở thông báo | Cảnh báo “đã tăng 300.000 đ… vượt ngân sách”, về bảng → mua V01 1.750.000 đ |
| A: xem dự báo → chờ 2 lần không làm mới → chọn V02 | Cảnh báo “đã tăng 90.000 đ”, Sổ kiểm tra ghi các lần làm mới, tới 20:00 hiện “chưa mua” |
| Chuyển phương án theo thứ tự (CAB, BCA) | Nút “Sang phương án tiếp theo” đúng option, phương án cuối về màn bắt đầu |

**Kiểm tra chéo nội bộ (phút 65–75), nhóm tự điền:**

| Người bấm thử | Option | Lỗi / chỗ nghẽn | Đã sửa? |
|---|---|---|---|
| | | | |

**Giới hạn đã biết của prototype:**
- Dự báo AI là một câu viết sẵn, không đổi theo thời điểm mở. Mốc “Dự báo lúc …” vẫn ghi đúng giờ mở.
- Thời gian chỉ trôi khi bấm “Chờ thêm”. Đây là thao tác mô phỏng, không phải hành vi thật.
- C có nhiều thành phần hiển thị hơn A (banner, thẻ chỗ giữ) do bản chất cơ chế. Ba option dùng chung style, không option nào được trau chuốt đồ hoạ riêng.

## 🚪 GATE 4 — Test-ready

| Tiêu chí | Đạt? | Căn cứ |
|---|---|---|
| Tự vận hành (self-guided) | ✅ | Màn bối cảnh nêu nhiệm vụ và cách dùng “Chờ thêm”. Mọi nút có nhãn tiếng Việt |
| Cùng xuất phát điểm | ✅ | Cùng màn bối cảnh, cùng dữ liệu 19:00, cùng bảng chuyến ở A/B/C |
| Nội dung chân thực | ✅ | Chặng, giờ bay, giá, thuế phí, số chỗ thực tế. Không Lorem Ipsum |
| Điểm phục hồi hiển thị | ✅ | Xem mục 3 |
| Đường Reset | ✅ | “↺ Làm lại phương án này” + “⌂ Màn bắt đầu” ở mọi màn |
| Người lạ tự hoàn thành A → B → C và quay về màn đầu | ⏳ | Cần một người ngoài nhóm bấm thử trước Chặng 6 |

**→ Sẵn sàng về kỹ thuật.** Gate 4 chỉ đóng hẳn khi có một người ngoài nhóm tự bấm hết A → B → C mà không cần ai giải thích.
