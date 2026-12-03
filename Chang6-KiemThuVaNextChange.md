# Chặng 6 — Kiểm thử với ba người dùng và Next Change

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động** · 80 phút = 60 phút test (3 phiên × 20 phút) + 20 phút tổng hợp

Đầu vào: [Kịch bản kiểm thử](Chang5-KichBanTest.md) · [Prototype](prototype/index.html) · [Annotation](Chang4-Prototype.md#4-prototype-annotation-ghi-chú-người-điều-phối)

> **Nguyên tắc dữ liệu:** Mọi ô bên dưới chỉ được điền từ những gì đã quan sát hoặc đã nghe trong phiên thử. Không dùng AI để viết, "làm đẹp" hay suy ra quan sát và trích dẫn của tester. Ba phiên thử là đầu vào cho vòng cải tiến, **không** phải bằng chứng giải pháp đã được chứng minh.

## 1. Phân vai và phiếu ghi

| Phiên | Tester (đã phỏng vấn ngày 17) | Facilitator | Thứ tự | Feedback Note |
|---|---|---|---|---|
| 1 | P01 | Bùi Mạnh Linh (2A202603539) | A → B → C | [feedback/2A202603539-P01.md](feedback/2A202603539-P01.md) |
| 2 | P02 | Bùi Mạnh Linh (2A202603539) | B → C → A | [feedback/2A202603539-P02.md](feedback/2A202603539-P02.md) |
| 3 | P03 | Vũ Đức Thắng (2A202603601) | C → A → B | [feedback/2A202603601-P03.md](feedback/2A202603601-P03.md) |

Nhóm có 2 thành viên nên Linh dẫn 2 phiên với hai người Linh đã phỏng vấn ở ngày 17. Mỗi tester đều thử đủ **A, B và C**.

## 2. Timeline một phiên 20 phút

| Phút | Hoạt động | Ghi chú |
|---|---|---|
| 0–2 | Mở đầu + Context Question | Đọc Opening Script, hỏi **một** câu bối cảnh |
| 2–14 | Thử A/B/C, khoảng 4 phút mỗi option | Tester tự thao tác theo cùng Outcome Task. Facilitator im lặng, ghi 7 hành vi |
| 14–18 | Câu hỏi so sánh | 3 câu ở mục 3 |
| 18–20 | Hoàn thiện Feedback Note | Bóc tách 4 tầng ngay khi còn nhớ |

## 3. Lời thoại

**Opening Script**

> “Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé.”

**Context Question:** “Gần đây bạn có từng gặp khó khăn khi đặt vé máy bay cho một chuyến có lịch cố định mà phân vân nên mua ngay hay chờ giá tốt hơn không?”

**Outcome Task:** “Trong tình huống trên màn hình, bạn hãy thử dùng từng phương án để có được một vé máy bay TP.HCM → Hà Nội đến kịp trước 10:30 sáng thứ Bảy, trong ngân sách của bạn, và chốt quyết định trước 20:00 tối nay. Mua lúc nào hay có chờ không là do bạn quyết, cứ làm như bạn đang đặt vé thật.”

**Comparison Questions**

1. “Đặt mình vào tình huống thực tế này, bạn sẽ chọn Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?”
2. “Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?”
3. “Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?”

---

## 4. Group Feedback Synthesis (20 phút, điền sau 3 phiên)

| Nội dung đối chiếu | Feedback 1 (P01 · Linh) | Feedback 2 (P02 · Linh) | Feedback 3 (P03 · Thắng) | Pattern lặp lại hoặc điểm đối lập |
|---|---|---|---|---|
| **First Action** | | | | |
| **Major Breakdown** | | | | |
| **Control Taken** | | | | |
| **Selected Option** | Option … | Option … | Option … | |
| **Key Trade-off** | | | | |

### Đối chiếu với ẩn số U1

| Câu hỏi U1 | P01 | P02 | P03 | Nhận xét (hành vi, không đếm phiếu) |
|---|---|---|---|---|
| Có chờ không? (A / B / C) | | | | |
| Trao quyền tới đâu? (làm mới thủ công / bật theo dõi / cấp quyền giữ chỗ) | | | | |
| Có hiểu sai cơ chế không? (thông báo = giữ vé? giữ chỗ = đã mua? dự báo = chắc chắn?) | | | | |
| Kết quả mua (chuyến, giá, giờ / chưa mua) ở từng option | | | | |

> **Cách đọc pattern:** không ghi kiểu “2/3 chọn C”. Ghi **vì sao**: hành vi nào lặp lại, ở bước nào, gắn với lý do đánh đổi nào. Nếu ba người mâu thuẫn nhau, ghi rõ mâu thuẫn, vì đó cũng là kết quả.

### Quyết định của cả nhóm

**Đúng MỘT Next Change cho vòng tiếp theo:**
…………………………………………………………………………

> Viết theo dạng: *“Ở vòng sau, nhóm sẽ [thay đổi cụ thể ở màn / nút / cơ chế nào] để kiểm tra [điều gì].”* Next Change phải bắt nguồn từ một breakdown hoặc trade-off ở bảng trên, không phải từ ý tưởng mới.

**Dữ kiện thực tế từ 3 phiên dẫn tới quyết định này** (trích hành vi / nguyên văn, ghi rõ của P0x):
- …………………………………………………………………………
- …………………………………………………………………………

**Still Unproven sau 3 phiên test:**
- …………………………………………………………………………
- Hậu quả thật (trả cao hơn, đổi giờ) có xảy ra trong đặt vé thật không (U3): ba phiên thử prototype không đo được.

### Kết luận theo chuẩn

> “Với Hypothesis Problem này, nhóm đã thử nghiệm ba hướng giải quyết đối lập. Người dùng thực tế đã thao tác [hành vi …] và gặp trở ngại ở [điểm …], do đó ở vòng phát triển tiếp theo nhóm quyết định sẽ [Next Change …].”

---

## 🚪 GATE 5 — Learning, Not Praise

| Tiêu chí | Đạt? | Ở đâu |
|---|---|---|
| 3 Feedback Notes độc lập, mỗi bản do facilitator của phiên đó tự ghi | ☐ | `feedback/` |
| Chỉ ra pattern lặp lại hoặc mâu thuẫn giữa 3 người, kèm lý do hành vi | ☐ | Mục 4 |
| Chốt đúng một Next Change cụ thể, có dữ kiện dẫn tới | ☐ | Mục 4 |
| Nêu ít nhất một ẩn số Still Unproven | ☐ | Mục 4 |
| Không có câu kiểu “100% hài lòng”, “đã chứng minh”, “sẵn sàng ra thị trường” | ☐ | Toàn bộ |
