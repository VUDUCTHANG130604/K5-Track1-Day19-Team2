# Chặng 3 — Human–AI Design Pass

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động**

Đầu vào: [Hypothesis Problem](Chang1-KhoaGiaThuyet.md) · [Option A/B/C và dữ liệu giả lập](Chang2-SolutionOptions.md)

## 0. Điểm tương tác then chốt (critical interaction)

Chặng này chỉ rà soát **một khoảnh khắc** và không thiết kế thêm phần nào khác của app:

> **19:10 — giá V02 giảm còn 1.590.000 đ (chạm ngưỡng 1.600.000 đ). Người đi quyết định mua ngay, chờ thêm hay bỏ qua, trong khi tới 19:18 giá công khai tăng lên 1.890.000 đ.**

Ba option khác nhau ở cách người đi **biết** về mức giá này và **còn bao nhiêu thời gian** để quyết định:

| | A — Tự quyết với dự báo | B — Theo dõi và báo giá | C — Tự giữ chỗ 15 phút |
|---|---|---|---|
| Ai phát hiện giá 1.590.000 đ | Người đi, nếu tự làm mới bảng giá trong khoảng 19:10–19:18 | Luật theo dõi → gửi thông báo | Luật theo dõi → gửi yêu cầu giữ chỗ → gửi thông báo |
| Giá khi người đi bấm mua | Giá hiện hành lúc xác nhận | Giá hiện hành lúc xác nhận | 1.590.000 đ nếu xác nhận trước 19:25 |
| Ai bấm mua | **Người đi** | **Người đi** | **Người đi** |

**Phân định AI và luật tự động:** chỉ **dự báo giá** là đầu ra AI (giả lập). Theo dõi, báo và giữ chỗ là **tự động hoá theo luật** (khớp chặng, giờ khởi hành, hạn đến 10:30, ngưỡng giá). Giao diện phải gọi đúng tên hai phần này để người đi không tưởng rằng việc "giữ chỗ" là AI tự suy đoán.

---

## 1. Human–AI Decision Table

| Trụ cột | Option A — Tự quyết với dự báo | Option B — Theo dõi và báo giá | Option C — Tự giữ chỗ 15 phút |
|---|---|---|---|
| **1. Expectation** — Người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Nút **"Xem dự báo giá"** có dòng chú thích ngay dưới: *"Dự đoán dựa trên lịch sử giá, không phải cam kết. Hệ thống không theo dõi hộ bạn. Muốn biết giá mới, bạn cần tự làm mới."* Khung kết quả mở đầu bằng *"Có thể"*, không dùng *"sẽ"*. **Mental model cần tránh:** người đi tưởng dự báo là lời hứa giá sẽ giảm, hoặc tưởng hệ thống vẫn canh giá sau khi họ đóng màn hình. | Màn bật theo dõi tóm tắt **luật** bằng một câu: *"Báo khi chuyến TP.HCM → Hà Nội, khởi hành T6 18:00–22:00 hoặc T7 từ 06:00, đến trước 10:30, có tổng giá ≤ 1.600.000 đ. Theo dõi đến 20:00."* Kèm giới hạn: *"Thông báo chỉ báo giá, không giữ chỗ. Giá có thể đổi trước khi bạn mở thông báo."* **Mental model cần tránh:** người đi tưởng nhận thông báo là đã có vé ở giá đó. | Màn cấp quyền liệt kê **phạm vi quyền** dạng checklist: chặng, khung giờ, hạn đến, ngưỡng 1.600.000 đ, **tối đa 1 chỗ**, **giữ 15 phút**, **không trừ tiền**, **không tự mua**. Thêm dòng: *"Chỉ giữ được khi hãng hỗ trợ giữ chỗ. Có thể giữ thất bại."* **Mental model cần tránh:** người đi tưởng hệ thống đã mua vé, hoặc tưởng có thể giữ chuyến bất kỳ. |
| **2. Role & Agency** — Act / Ask / Don't Act ở thời điểm then chốt? Vì sao? | **Người làm:** so sánh, tự làm mới giá, chọn chuyến, mua. **AI làm:** trả dự báo khi được hỏi. **Act:** hiện dự báo khi người đi bấm. Hệ quả khi sai chỉ là thông tin, người đi vẫn tự quyết. **Don't Act:** mua vé, tự làm mới, gửi nhắc. **Vì sao:** đây là mức tự trị thấp nhất, dùng làm mốc so sánh cho U1. | **Người làm:** bật/tắt theo dõi, chỉnh ngưỡng, mở thông báo, kiểm tra lại, mua. **Hệ thống làm:** theo dõi theo luật và gửi thông báo. **Act:** gửi thông báo khi chạm ngưỡng. Sai lệch (báo trễ, báo nhầm) chỉ làm người đi mất vài giây và họ kiểm tra lại được. **Ask:** bật theo dõi. Người đi phải bấm bật và thấy rõ luật. **Don't Act:** mua vé. **Vì sao:** thông báo không tác động tới tiền hay chỗ bán, nên tự động được. | **Người làm:** cấp/thu hồi quyền, xem chỗ giữ, mua hoặc nhả chỗ. **Hệ thống làm:** giữ chỗ theo luật và báo kết quả, hạn giữ. **Ask (một lần, trước):** cấp quyền giữ chỗ với phạm vi cụ thể. **Act (trong phạm vi đã duyệt):** giữ 1 chỗ khi giá chạm ngưỡng. Thao tác này không trừ tiền, tự nhả sau 15 phút và người đi nhả được ngay. **Don't Act:** mua, thanh toán, gia hạn chỗ giữ, giữ chuyến ngoài phạm vi. **Vì sao:** giữ chỗ có tác động tới chỗ bán nên phải được duyệt trước. Việc mua liên quan đến tiền nên luôn thuộc về người đi. |
| **Cost of Failure** — Thiệt hại khi sai và có dễ phát hiện không? | Dự báo sai → người đi chờ rồi lỡ giá thấp, hoặc phải trả 1.750.000 đ (V01). **Thiệt hại:** chênh lệch giá, tối đa trong ngân sách vì V01 vẫn còn. **Phát hiện:** khó. Người đi chỉ biết dự báo sai khi giá đã đổi, nên phải hiện độ bất định. | Báo trễ hoặc người đi mở thông báo sau 19:18 → giá đã tăng lên 1.890.000 đ (vượt ngân sách). **Thiệt hại:** mất cơ hội và cảm giác bị "hứa hão". **Phát hiện:** dễ, nếu màn mở thông báo hiện ngay giá hiện hành bên cạnh giá lúc báo. | Giữ nhầm chuyến, giữ thất bại hoặc người đi lỡ hạn 15 phút. **Thiệt hại:** không mất tiền (không trừ tiền, tự nhả). Có thể chiếm chỗ của người khác trong 15 phút, hoặc người đi lỡ giá giữ. **Phát hiện:** dễ, vì thông báo nêu rõ mã chuyến, giờ, giá giữ và đồng hồ đếm ngược. |
| **3. Evidence & Uncertainty** — Căn cứ và độ bất định được biểu thị ra sao? | **Căn cứ:** biểu đồ nhỏ giá 14 ngày gần nhất (giả lập) của các chuyến hợp lịch, kèm dòng *"Dựa trên lịch sử giá chặng này, cùng thứ trong tuần"*. **Bất định:** badge **"Độ tin cậy: Trung bình"** viền vàng. Nêu cả ba khả năng *"có thể giảm / giữ nguyên / tăng"*. Hiện mốc *"Dự báo lúc 19:00"* để người đi biết dự báo không tự cập nhật. | **Căn cứ:** thông báo ghi **luật đã khớp** (chuyến V02, T7 06:15–08:25, đến trước 10:30, 1.590.000 đ ≤ 1.600.000 đ) và **mốc giờ** *"Giá lúc 19:10"*. **Bất định:** dòng *"Giá có thể đã thay đổi"*. Khi mở thông báo, hệ thống tải lại và hiện **giá hiện hành** cạnh **giá lúc báo**. Nếu khác nhau thì dùng viền vàng hoặc đỏ. | **Căn cứ:** thẻ chỗ giữ ghi luật đã khớp, mã chuyến, giờ, **giá giữ 1.590.000 đ** và **giá công khai hiện tại** (sau 19:18 là 1.890.000 đ), cho thấy lợi ích của việc giữ. **Bất định / trạng thái:** đồng hồ đếm ngược *"Giữ đến 19:25 — còn số phút theo đồng hồ mô phỏng"*. Ba trạng thái tách màu: *Đang giữ* / *Giữ thất bại (hãng không hỗ trợ / hết chỗ)* / *Đã nhả*. Dự báo (nếu xem) dùng cùng badge độ tin cậy như A. |
| **4. Control & Recovery** — Edit / Undo / Stop và phục hồi khi sai | **Dismiss:** đóng khung dự báo, bảng chuyến vẫn nguyên. **Bối cảnh chung:** khung giờ và ngân sách cố định trong bài thử. **Preview:** màn xác nhận mua hiện chuyến, giờ, tổng giá trước khi bấm. **Fallback:** dự báo luôn là phần phụ. Bảng chuyến và nút **"Làm mới giá"** luôn hiện, V01 vẫn mua được. Người đi không mất lựa chọn khi bỏ qua AI. | **Stop:** công tắc **"Tắt theo dõi"** luôn hiện ở đầu màn. **Edit:** sửa ngưỡng giá ngay trên màn theo dõi. Khung giờ lấy từ tình huống chung. **Dismiss:** bỏ qua thông báo, theo dõi vẫn tiếp tục. **Undo:** tắt nhầm thì có **"Hoàn tác"** trong 5 giây. **Preview:** màn xác nhận mua hiện giá hiện hành. **Fallback:** nếu giá đã tăng khi mở thông báo, hiện banner *"Giá V02 đã lên 1.890.000 đ, vượt ngân sách"* và nút **"Về bảng giá"** với cùng khung giờ và ngân sách mô phỏng. V01 vẫn hiện. | **Stop:** **"Thu hồi quyền giữ chỗ"** bất cứ lúc nào trước khi giữ. **Reject:** nút **"Nhả chỗ ngay"** trên thẻ chỗ giữ. **Undo:** thu hồi quyền nhầm thì có **"Hoàn tác"** trong 5 giây. Nhả chỗ cần xác nhận một bước vì không hoàn tác được. **Edit:** sửa ngưỡng giá trước khi giữ. Khung giờ lấy từ tình huống chung. **Preview:** màn xác nhận mua hiện giá giữ và hạn giữ. **Fallback:** giữ thất bại, hết hạn hoặc nhả chỗ → hiện trạng thái *"Không trừ tiền"* và đưa người đi về bảng giá hiện hành với cùng dữ liệu bối cảnh để tự chọn (V01 vẫn còn). |

---

## 2. Feedback & Data Check

| Câu hỏi | Quyết định cho prototype |
|---|---|
| **Tác động của phản hồi** | Prototype **không có** Like/Dislike và không học từ hành vi. Lựa chọn bật theo dõi hoặc cấp quyền chỉ áp dụng trong phiên thử và mất khi tải lại. Không ghi nhớ sở thích. |
| **Dữ liệu dùng** | Chặng, khung giờ, hạn đến và ngân sách lấy từ dữ liệu mô phỏng. Người đi có thể sửa ngưỡng giá ở B và C. Không có dữ liệu thanh toán hay danh tính thật. Toàn bộ là dữ liệu giả lập. |
| **Quyền rút lại** | B: **"Tắt theo dõi"**. C: **"Thu hồi quyền giữ chỗ"**. Cả hai dừng cơ chế tự động. Ngưỡng giá vẫn giữ trong phiên để người dùng có thể bật lại hoặc hoàn tác. Nếu sản phẩm thật lưu lịch sử theo dõi thì cần thêm nút **"Xoá lịch sử theo dõi"**. Đây là ghi chú cho vòng sau, không dựng trong prototype. |

---

## 3. Các trạng thái cần dựng ở Chặng 4

Mỗi option chỉ dựng 2–3 trạng thái quanh khoảnh khắc 19:10. Màn mở đầu và bảng chuyến dùng chung.

| | Trạng thái 1 (chung) | Trạng thái 2 | Trạng thái 3 |
|---|---|---|---|
| **A** | Bảng chuyến 19:00 + nút xem dự báo | Khung dự báo (badge độ tin cậy, biểu đồ) + nút làm mới giá | Bảng sau khi làm mới (19:10 hoặc 19:18) → xác nhận mua |
| **B** | Bảng chuyến 19:00 + màn bật theo dõi (luật, giới hạn) | Thông báo 19:10 (luật khớp, "giá lúc 19:10") | Mở thông báo: giá hiện hành so với giá lúc báo → mua, hoặc banner "đã tăng" → về bảng |
| **C** | Bảng chuyến 19:00 + màn cấp quyền (checklist phạm vi) | Thông báo "Đã giữ V02 1.590.000 đ đến 19:25" + đếm ngược | Thẻ chỗ giữ: mua / nhả ngay / hết hạn → về bảng |

Mỗi option nên có một nút tua thời gian (19:00 → 19:10 → 19:18 → 19:25) để người thử tự chuyển mốc thời gian.

---

## 🚪 GATE 3 — Human Control

| Tiêu chí | A | B | C |
|---|---|---|---|
| Ranh giới người làm / AI hoặc luật làm rõ ràng | ✅ AI chỉ dự báo khi được hỏi | ✅ Luật theo dõi và báo. Người đi mua | ✅ Luật giữ chỗ trong phạm vi đã duyệt. Người đi mua |
| Mức tự trị cân xứng với rủi ro | ✅ Act chỉ với thông tin | ✅ Act chỉ với thông báo, Ask khi bật | ✅ Ask trước khi cấp quyền. Act chỉ với giữ chỗ (không trừ tiền, tự nhả). Don't Act với mua |
| Có ít nhất một đường kiểm soát / phục hồi trực quan | ✅ Dismiss, làm mới, bảng chuyến luôn hiện | ✅ Tắt theo dõi, Hoàn tác, về bảng giá | ✅ Thu hồi quyền, Nhả chỗ ngay, Hoàn tác, tự nhả + về bảng giá |
| Không có hành động quan trọng nào AI tự làm mà người dùng không hiểu hoặc không dừng được | ✅ | ✅ | ✅ Hành động mạnh nhất (giữ chỗ) có lý do (luật khớp), nút dừng và tự hết hạn |

**→ Đủ điều kiện sang Chặng 4.** Điểm cần quan sát khi thử: người đi có đọc dòng giới hạn và badge độ tin cậy không, và ở B có ai hiểu nhầm thông báo là đã giữ vé không.
