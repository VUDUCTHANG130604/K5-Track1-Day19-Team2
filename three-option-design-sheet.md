# Three-option design sheet — Team2

**Case 2 · Đặt vé du lịch — Săn vé tự động**

Ba phương án kiểm tra cùng một ẩn số. Khi có hỗ trợ về giá, người tự đặt vé có chịu chờ và giao cho hệ thống đến bước nào? [Hypothesis Problem và căn cứ ngày 17](Chang1-KhoaGiaThuyet.md)

## Comparison Contract

| Thành phần giữ nguyên | Quyết định chung |
|---|---|
| Target User | Người tự đặt vé máy bay, cân nhắc chi phí trong các khung giờ phù hợp. |
| Situation | 19:00 thứ Năm, đặt vé TP.HCM → Hà Nội để đi thi thứ Bảy. Khởi hành tối thứ Sáu hoặc sáng thứ Bảy, đến chậm nhất 10:30 thứ Bảy. |
| Task | Chọn chuyến hợp lịch và ngân sách, cân nhắc mua ngay hay chờ. |
| Desired Outcome | Xác nhận vé phù hợp trong ngân sách 1.850.000 đ trước 20:00. Ghi riêng lượt chủ động kết thúc chưa mua và lượt hết thời gian. |
| Content / Data Fixture | Cùng màn bối cảnh, bốn chuyến vé giả lập, dự báo theo yêu cầu và các mốc giờ. V02 giảm còn 1.590.000 đ lúc 19:10 và tăng lên 1.890.000 đ lúc 19:18. |

| Thành phần khác biệt | A · Tự quyết với dự báo | B · Theo dõi và báo giá | C · Tự giữ chỗ 15 phút |
|---|---|---|---|
| Cơ chế | Người đi tự dò giá. | Hệ thống theo dõi và gửi thông báo theo luật. | Hệ thống giữ một vé trong phạm vi người đi đã duyệt. |
| Hành động của người dùng | Xem dự báo nếu cần, làm mới giá, chọn và xác nhận mua. | Bật theo dõi, đặt ngưỡng, đọc thông báo và tự xác nhận mua. | Cấp quyền, đặt ngưỡng, xem vé giữ rồi tự mua, nhả hoặc để hết hạn. |
| Hành động của AI hoặc hệ thống | AI trả dự báo theo yêu cầu. | Hệ thống báo khi có vé hợp lịch đạt ngưỡng. | Hệ thống kiểm tra chuyến, giá, chỗ trống và điều kiện hãng trước khi giữ. |
| Kích hoạt | Người đi mở dự báo hoặc tự làm mới giá. | Sau khi bật theo dõi, vé phù hợp có giá bằng hoặc thấp hơn ngưỡng. | Sau khi cấp quyền, vé phù hợp đạt ngưỡng và có thể giữ. |
| Đánh đổi | Chủ động hoàn toàn, có thể bỏ lỡ giá giảm giữa hai lần xem. | Bớt công dò giá, giá có thể tăng trước khi mở thông báo. | Giữ được mức giá trong 15 phút, cần cấp quyền và để ý thời hạn. |

## Human–AI Decision Table

| Trụ cột | A | B | C |
|---|---|---|---|
| Expectation | Dự báo là khả năng. Người đi chủ động kiểm tra giá. | Thông báo ghi giá tại thời điểm báo. | Giữ ở mức giá phù hợp trong 15 phút. Người đi xác nhận thì mới mua. |
| Role & Agency | **Act** khi người dùng yêu cầu dự báo. Người đi tự dò giá, chọn vé và mua. | **Ask** khi bật theo dõi. **Act** khi luật khớp. Người đi tự mở thông báo và mua. | **Ask** khi cấp quyền. **Act** khi đủ điều kiện giữ. Thanh toán luôn do người đi xác nhận. |
| Evidence & Uncertainty | Biểu đồ giá mô phỏng 14 ngày, mốc dự báo và độ tin cậy trung bình. | Giá lúc báo, giá hiện hành và cảnh báo giá thay đổi. | Mã chuyến, phạm vi được duyệt, giá giữ, giá công khai và thời hạn. |
| Control & Recovery | Đóng dự báo, làm mới, quay về bảng giá. | Sửa ngưỡng, bỏ qua thông báo, tắt theo dõi, hoàn tác, quay về bảng giá. | Sửa ngưỡng trước khi giữ, thu hồi quyền và hoàn tác, nhả chỗ, quay về bảng giá cập nhật. |

**Distance Check** — A tự kiểm tra giá. B giao việc theo dõi và báo cho hệ thống. C giao thêm quyền giữ một vé có thời hạn. Cả ba giữ bước xác nhận mua cho người đi.

[Dữ liệu giá và Comparison Contract đầy đủ](Chang2-SolutionOptions.md) · [Decision Table đầy đủ](Chang3-HumanAIDesign.md) · [Mở ba prototype](prototype-link.md)
