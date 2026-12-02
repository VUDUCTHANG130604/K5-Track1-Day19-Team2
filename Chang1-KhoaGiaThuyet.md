# Chặng 1 — Khoá giả thuyết từ Insight Summary ngày 17

**Case kế thừa:** Case 2 — Đặt vé du lịch: Săn vé tự động (không đổi case).
**Nguồn đầu vào:** Repo ngày 17 — `README.md` mục 2 (Problem Hypothesis Brief, Solution Parking Lot), mục 4 (Kết quả phỏng vấn và Đối chiếu giả thuyết — dùng làm Insight Summary), bản ghi P01, P02 (`interview/2A202603539-notes.md`) và P03 (`interview/2A202603601-nodes.md`).

---

## 1. Đọc lại Insight Summary ngày 17

### Giả thuyết mang từ ngày 17

> Khi chuẩn bị về quê cuối tuần, có thể đi tối thứ Sáu hoặc sáng thứ Bảy và đã sẵn sàng mua, người tự đặt vé có thể lỡ chuyến phù hợp vì chỉ kiểm tra giá vào từng thời điểm. Họ có thể phải dò giá nhiều lần, trả thêm tiền hoặc chọn giờ đi kém thuận tiện hơn. *(Pain A — Phát hiện vé phù hợp quá muộn)*

### Ba insight và bằng chứng nguyên văn

| # | Insight | Bằng chứng (nguyên văn từ bản ghi ngày 17) | Người |
|---|---|---|---|
| **I1** | **Người đi chốt vé trong một lần xem.** Họ không kể chuyện quay lại dò giá, chờ giá giảm hay đổi vé. | “Thường sẽ là theo cái chuyến ban đầu… tham khảo thì nhưng mà ít khi mà thay đổi lắm.” · “Em vô app Vietjet em đặt luôn.” · “Em mua là em chốt cái vé đó luôn… em đâu có đổi vé đâu.” | P01, P02 |
| **I2** | **Ràng buộc về giờ được xác định trước, giá chỉ được xét trong những giờ còn lại.** Giờ bay phụ thuộc vào một việc cố định: chặng đi từ quê ra sân bay hoặc lịch thi. | P02 phải đi từ An Giang lên TP.HCM khoảng 4 tiếng nên chọn giờ bay theo lịch di chuyển. Dự định bay trưa hoặc chiều, cuối cùng mua chuyến 19 giờ (chưa rõ lý do). P03 đi thi, có thể bay vào một trong hai ngày. | P02, P03 |
| **I3** | **Khi được linh hoạt ngày/giờ, chi phí là tiêu chí đầu tiên. Người đi tự so sánh giữa các hãng.** | “Thường thì mình sẽ ưu tiên chi phí trước, sau đó mới tới giờ đẹp.” P03 kể thường so sánh các chuyến cùng khung giờ của Vietjet, Vietnam Airlines và Bamboo. P01 xem Traveloka hoặc web hãng và tham khảo hãng khác trước khi đặt. | P03, P01 |

### Kết luận về giả thuyết ngày 17

- **Pain A chưa có bằng chứng.** Không ai kể chuyện đã sẵn sàng mua nhưng biết đến vé sau khi vé tăng giá hoặc hết chỗ. I1 còn đi ngược lại: P01 và P02 chốt ngay.
- **Pain B chưa được kiểm tra.** Không ai nhắc đến việc chờ người khác xác nhận.
- **Tình huống “xe về quê cuối tuần” không có dữ liệu.** Cả ba người đều kể về vé máy bay.
- **Giới hạn dữ liệu:** chỉ 3 người. P01 và P02 chưa xác nhận lần đặt nằm trong 30 ngày qua. Không có mốc thời gian, giá thực trả hay số lần xem giá. **Insight Summary chỉ là tín hiệu, không phải bằng chứng bài toán đã được chứng minh.**

### Hai câu trả lời của nhóm

**Insight nào là điểm tựa cho prototype hôm nay?**
**I2 + I3.** Người đi có một khung giờ bị ràng buộc cứng và muốn rẻ nhất trong khung đó. Đây là đúng đầu vào của case Săn vé (chặng, khoảng ngày, mức giá). I1 là **rủi ro chính** của case: nếu người đi luôn chốt ngay khi thấy giá chấp nhận được, thì việc theo dõi, báo và giữ chỗ có thể không thay đổi hành vi của họ.

**Ẩn số nào nhóm muốn buổi thử prototype trả lời?**
Khi được cho thêm thông tin về xu hướng giá hoặc được đề nghị để AI theo dõi và giữ chỗ, người đi **vẫn chốt ngay** (như I1) hay **chịu chờ**? Và họ để AI làm đến bước nào (gợi ý / báo khi chạm giá / tự giữ chỗ 15 phút) với một chuyến có ràng buộc giờ cứng?

---

## 2. Khoá Hypothesis Problem

### Phát biểu theo khung 5 thành tố

| Thành tố | Nội dung | Căn cứ |
|---|---|---|
| **Situation** | Khi đặt vé máy bay cho một chuyến đi gắn với một việc cố định (về quê, đi thi) và có thể chọn giữa hai ngày hoặc vài khung giờ | I2 (P02, P03) |
| **User** | người tự tìm và đặt vé cho chính mình, ưu tiên chi phí khi được linh hoạt | I3 (P03, P01) |
| **Job** | chọn một chuyến vừa khớp ràng buộc giờ vừa có giá thấp nhất có thể, và quyết định mua ngay hay chờ | I2, I3 |
| **Barrier** | chỉ thấy giá ở đúng lúc đang xem (tự so sánh giữa các hãng và khung giờ) và không biết giá sẽ tăng hay giảm, nên phải quyết định ngay trong lần xem đó | I1, I3 |
| **Consequence** | có thể trả cao hơn mức cần thiết hoặc phải nhận giờ bay kém thuận tiện hơn dự định | **Chưa có bằng chứng** — chỉ có tín hiệu từ P02 (dự định trưa/chiều, mua 19 giờ, chưa rõ lý do) |

### Hypothesis Problem nhóm làm tiếp

> **Khi đặt vé máy bay cho một chuyến đi gắn với việc cố định (về quê, đi thi) và có thể chọn giữa hai ngày hoặc vài khung giờ, người tự đặt vé và ưu tiên chi phí gặp khó khi phải chọn chuyến rẻ nhất trong khung giờ khớp lịch và quyết định mua ngay hay chờ, bởi vì họ chỉ thấy giá ở đúng lúc đang xem và không biết giá sẽ tăng hay giảm, dẫn đến việc chốt ở lần xem đầu tiên và có thể trả cao hơn mức cần thiết hoặc phải nhận giờ bay kém thuận tiện hơn.**

### So với giả thuyết ngày 17: giữ gì, sửa gì

| Thành phần | Ngày 17 | Ngày 19 | Lý do |
|---|---|---|---|
| Case, actor, cơ chế AI | Săn vé tự động · người tự đặt vé | **Giữ nguyên** | Không đổi case |
| Situation | Xe về quê cuối tuần, tối thứ Sáu hoặc sáng thứ Bảy | Vé máy bay cho chuyến gắn với việc cố định, chọn giữa 2 ngày hoặc vài khung giờ | Cả 3 người đều kể về vé máy bay. Tình huống xe về quê không có dữ liệu |
| Barrier | Chỉ kiểm tra giá vào từng thời điểm → biết vé quá muộn | Chỉ thấy giá lúc đang xem và không biết giá sẽ đi về đâu → phải quyết ngay | I1: người dùng không dò giá nhiều lần mà chốt ngay. Rào cản nằm ở lúc quyết định, không phải ở lúc phát hiện |
| Consequence | Trả thêm tiền hoặc đổi giờ vì biết vé muộn | Có thể trả cao hơn mức cần thiết hoặc nhận giờ kém thuận tiện | Vẫn **chưa có bằng chứng**, ghi rõ là ẩn số |

### Bằng chứng từ ngày 17 ủng hộ giả thuyết này

1. **I2 — Ràng buộc giờ đi trước, giá xét sau:** P02 chọn giờ bay theo chặng 4 tiếng từ An Giang lên thành phố. P03 có thể bay vào một trong hai ngày để đi thi.
2. **I3 — Ưu tiên chi phí và tự so sánh:** P03: “Thường thì mình sẽ ưu tiên chi phí trước, sau đó mới tới giờ đẹp.” P03 so sánh cùng khung giờ giữa Vietjet, Vietnam Airlines và Bamboo.
3. **I1 — Quyết định trong một lần xem:** P02: “Em vô app Vietjet em đặt luôn.” P01: “Thường sẽ là theo cái chuyến ban đầu…”

> Lưu ý: ba bằng chứng này ủng hộ **Situation, User, Job và Barrier**. Chúng **không** chứng minh Consequence và không chứng minh người dùng cần AI theo dõi giá.

### Ẩn số then chốt chưa được chứng minh

| # | Ẩn số | Buổi thử hôm nay trả lời được không? |
|---|---|---|
| **U1 (trọng tâm)** | Khi có dự báo giá, có thông báo khi giá chạm ngưỡng hoặc có chỗ được giữ 15 phút, người đi **có chịu chờ** thay vì chốt ngay không? Họ trao quyền cho AI đến mức nào (gợi ý / báo / tự giữ chỗ)? | **Có** — quan sát hành vi khi thao tác A/B/C (bấm mua ngay, bấm chờ, bật theo dõi, để chỗ giữ hết hạn…) và lý do họ đưa ra |
| U2 | Người đi có tin dự báo giá đủ để trì hoãn một chuyến có ràng buộc giờ cứng không? Họ cần thấy gì (độ tin cậy, lịch sử giá) để tin? | **Một phần** — quan sát họ có mở phần giải thích hay bỏ qua |
| U3 | Hậu quả thật (trả cao hơn, đổi giờ) có xảy ra và đáng kể không? | **Không** — 3 phiên thử prototype không đo được. Ghi vào **Still Unproven** |

---

## 🚪 GATE 1 — Evidence Continuity

| Tiêu chí | Đạt? | Ở đâu |
|---|---|---|
| Phát biểu đủ 5 thành tố (Situation, User, Job, Barrier, Consequence) | ✅ | Mục 2 — bảng 5 thành tố |
| Ít nhất một bằng chứng từ Insight Summary ngày 17 | ✅ | I1, I2, I3 kèm trích dẫn nguyên văn |
| Một ẩn số cần buổi thử hôm nay trả lời | ✅ | U1 |
| Không tự nghĩ ra vấn đề mới | ✅ | Giữ case, actor, cơ chế. Chỉ thu hẹp situation theo dữ liệu |
| Không coi Insight Summary là bằng chứng đã chứng minh | ✅ | Consequence và U3 được ghi là chưa có bằng chứng. Ghi rõ giới hạn 3 người |

**→ Đủ điều kiện sang Chặng 2.** Gợi ý cho Chặng 2: ba option A/B/C nên trải trên phổ tự trị đúng theo U1. Ví dụ: AI chỉ dự báo và người dùng tự quyết → AI báo khi chạm ngưỡng → AI tự giữ chỗ 15 phút.
