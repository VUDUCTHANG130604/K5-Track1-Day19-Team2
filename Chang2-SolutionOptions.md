# Chặng 2 — Ba Solution Options cho case Săn vé tự động

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động**

Ba phương án cùng kiểm tra [Hypothesis Problem đã khoá ở Chặng 1](Chang1-KhoaGiaThuyet.md#hypothesis-problem-nhóm-làm-tiếp). Người tự đặt vé cho chuyến đi có lịch cố định cần chọn chuyến hợp giờ và cân nhắc mua ngay hay chờ khi chưa biết giá sẽ biến động thế nào. Buổi thử tập trung vào U1: người đi có chịu chờ không, và họ sẵn sàng giao cho hệ thống việc theo dõi, báo giá hay giữ chỗ đến đâu?

## 1. Mở lại Solution Parking Lot ngày 17

| Ý tưởng đã có | Cách dùng ở Chặng 2 |
|---|---|
| Hiển thị giá và số chỗ của nhiều khung giờ | Dùng làm bảng chuyến bay chung để người đi tự so sánh và mua ngay trong cả ba phương án. |
| Dự báo xu hướng giá | Dùng chung một dự báo AI theo yêu cầu. Ở A, đây là phần hỗ trợ để người đi tự quyết và tự theo dõi tiếp. |
| Báo khi tổng giá chạm ngưỡng | Là cơ chế chính của B. C dùng cùng điều kiện giá để kích hoạt giữ chỗ. |
| Người đi chủ động giữ chỗ khi nhà cung cấp hỗ trợ | Dùng lại cơ chế giữ chỗ ở C, chuyển quyền kích hoạt sang hệ thống trong phạm vi người dùng đã duyệt. Thời hạn 15 phút kế thừa từ Case 2 và U1. |
| Gửi vé để người nhà xác nhận giờ đón | Để lại trong Parking Lot vì tình huống thử chỉ có một người tự quyết và lịch đi đã xác định. |

Nguồn Parking Lot nằm ở mục 2 của README ngày 17.

## 2. Comparison Contract

### 70% Invariants

| Thành phần | Quyết định chung cho A, B và C |
|---|---|
| **Target User** | Người tự đặt vé máy bay cho mình, ưu tiên chi phí trong các khung giờ phù hợp lịch. |
| **Situation** | Tối thứ Năm lúc 19:00, người đi tìm một vé một chiều từ TP.HCM đến Hà Nội để đi thi lúc 13:00 thứ Bảy. Có thể khởi hành tối thứ Sáu từ 18:00 đến 22:00 hoặc sáng thứ Bảy từ 06:00, và phải đến Hà Nội chậm nhất 10:30 thứ Bảy. Ngân sách tối đa 1.850.000 đ, giá mong muốn 1.600.000 đ. Người đi tự quyết và có thể mua ngay. |
| **Task** | Chọn vé khớp lịch, cân nhắc mua ngay hay chờ giá tốt hơn, rồi quyết định có xác nhận mua trước 20:00 thứ Năm hay không. |
| **Desired Outcome** | Xác nhận mua giả lập một vé đúng chặng, hợp khung giờ, đến đúng hạn và có tổng giá không vượt 1.850.000 đ trước 20:00. Chờ giá, bật theo dõi và giữ chỗ là các bước trung gian. Nếu kết thúc mà chưa mua, ghi nhận lựa chọn và lý do. |
| **Content / Data Fixture** | Cùng màn hình mở đầu, bảng chuyến bay, tùy chọn xem dự báo, mốc cập nhật giá và nút mua ngay. Mỗi lượt bắt đầu lại ở 19:00 với cùng các dữ liệu dưới đây. |

### Dữ liệu giả lập dùng chung

Một hành khách, giờ địa phương, tổng giá đã gồm thuế phí. Mã chuyến, giá, số chỗ và dự báo đều là dữ liệu mô phỏng.

| Mã chuyến | Khởi hành – đến nơi | Tổng giá lúc 19:00 | Chỗ lúc 19:00 | Điều kiện dùng trong bài thử |
|---|---|---:|---:|---|
| V01 | Thứ Sáu 19:00 – 21:10 | 1.750.000 đ | 5 | Hợp lịch và ngân sách ngay từ đầu. |
| V02 | Thứ Bảy 06:15 – 08:25 | 1.800.000 đ | 3 | Hợp lịch và ngân sách. Có hỗ trợ giữ chỗ trong mô phỏng. |
| V03 | Thứ Bảy 09:10 – 11:20 | 1.390.000 đ | 4 | Đến sau 10:30 thứ Bảy. |
| V04 | Thứ Sáu 20:00 – 22:10 | 1.930.000 đ | 6 | Vượt ngân sách. |

- **Dự báo khi được yêu cầu lúc mở bài.** “Một chuyến hợp lịch có thể xuống gần 1.600.000 đ trước 20:00. Giá có thể giữ nguyên hoặc tăng.” Đây là đầu ra AI giả lập dùng chung.
- **19:10.** Tổng giá V02 giảm còn 1.590.000 đ và đủ điều kiện chạm ngưỡng. A thấy giá này khi tự kiểm tra lại. B nhận thông báo nếu đã bật theo dõi. C nhận thông báo kèm chỗ giữ đến 19:25 nếu đã cấp quyền và giữ chỗ thành công.
- **19:18.** Giá công khai của V02 tăng lên 1.890.000 đ. Chỗ đã giữ thành công ở C vẫn có giá 1.590.000 đ đến 19:25. Giá các chuyến khác giữ nguyên trong kịch bản.
- **19:25 và 20:00.** Chỗ giữ tự nhả lúc 19:25 nếu người đi chưa xác nhận mua. V01 vẫn là lựa chọn phù hợp trước khi bài thử kết thúc lúc 20:00.

### 30% Variables across A/B/C

| Tiêu chí | A — Tự quyết với dự báo | B — Theo dõi và báo giá | C — Tự giữ chỗ trong 15 phút |
|---|---|---|---|
| **Solution Mechanism** | **Tự trị thấp.** Người đi tự so sánh và theo dõi giá. Dự báo theo yêu cầu hỗ trợ quyết định mua hay chờ. | **Tự trị trung bình.** Hệ thống theo dõi thay người đi và báo khi có chuyến hợp lịch với tổng giá ≤ 1.600.000 đ. | **Tự trị cao.** Khi đủ điều kiện như B và nhà cung cấp hỗ trợ, hệ thống tự giữ một chỗ trong 15 phút theo quyền đã được cấp. |
| **User Action** | So sánh chuyến, có thể xem dự báo, tự làm mới giá nếu chờ và xác nhận mua vé đã chọn. | Bật hoặc tắt theo dõi, mở cảnh báo, kiểm tra lại giá và xác nhận mua nếu vẫn phù hợp. | Duyệt hoặc thu hồi quyền giữ chỗ, xem chuyến và giá đã giữ, rồi xác nhận mua, nhả chỗ hoặc chờ hết hạn. |
| **AI Action** | Trả dự báo khi người đi yêu cầu. | Có dự báo theo yêu cầu như A. Tác vụ theo dõi và gửi cảnh báo chạy bằng luật khớp chặng, giờ, hạn đến và ngưỡng giá. | Có dự báo theo yêu cầu như A. Tác vụ giữ chỗ chạy theo cùng luật, kiểm tra quyền, hỗ trợ từ nhà cung cấp và tình trạng chỗ, rồi báo giá và hạn giữ. |
| **Trigger** | Người đi bấm xem dự báo hoặc chủ động kiểm tra lại bảng giá. | Người đi bật theo dõi. Hệ thống gửi thông báo khi giá vé đủ điều kiện chạm ngưỡng trước 20:00. | Người đi cấp quyền giữ chỗ trong phạm vi đã chọn. Hệ thống gửi yêu cầu giữ khi giá chạm ngưỡng và chuyến đủ điều kiện giữ, sau đó báo kết quả. |
| **Primary Trade-off** | Chủ động chọn lúc kiểm tra và mua, đổi lại có thể bỏ lỡ giá giảm giữa hai lần xem. | Bớt kiểm tra thủ công, đổi lại giá và chỗ có thể thay đổi trước khi mở thông báo. | Có thời gian xem lại ở mức giá đã giữ, đổi lại phải cấp quyền trước và quyết định trong thời hạn 15 phút. |
| **Giả thuyết giải pháp** | Dự báo theo yêu cầu giúp người đi tự cân nhắc việc chờ mà vẫn kiểm soát từng bước. | Giao việc theo dõi cho hệ thống giúp người đi sẵn sàng chờ hơn khi họ vẫn trực tiếp chọn và mua vé. | Giữ chỗ có giới hạn giúp người đi sẵn sàng chờ hơn nếu họ chấp nhận cấp quyền và vẫn có thể bỏ chỗ. |

Ở cả ba phương án, **người đi quyết định mua và xác nhận cuối cùng**. A và B mua theo giá hiện hành lúc xác nhận. Trong C, quyền chỉ bao gồm giữ một chỗ trong 15 phút cho chuyến khớp chặng, giờ khởi hành, hạn đến và ngưỡng giá đã duyệt. Nếu yêu cầu giữ thất bại hoặc hết hạn, C hiển thị trạng thái và đưa người đi về bảng giá hiện hành để tự chọn.

## 3. Distance Check

- **A khác B** ở việc ai theo dõi giá sau khi người đi quyết định chờ. Ở A, họ tự quay lại xem. Ở B, hệ thống theo dõi và báo khi giá chạm ngưỡng sau khi họ bật theo dõi.
- **B khác C** ở quyền tác động tới chỗ bán. B báo để người đi tự mở chuyến và mua theo giá hiện hành. C được phép giữ một chỗ và mức giá trong thời hạn trước khi người đi quyết định.
- **A khác C** ở phạm vi công việc được giao. A hỗ trợ bằng thông tin tại thời điểm người đi hỏi. C thực hiện bước giữ chỗ trong phạm vi đã cấp quyền, rồi đưa kết quả về cho người đi rà soát.

## Gate 2 — Meaningful Options

- [x] Ba phương án xuất phát từ cùng một Hypothesis Problem, dùng cùng người đi, tình huống, nhiệm vụ, đích đến và dữ liệu giả lập.
- [x] Ba mức phân quyền thể hiện qua hành động cụ thể: tự kiểm tra, giao theo dõi, giao giữ chỗ.
- [x] Cả ba có lựa chọn mua ngay và quyền xác nhận mua thuộc về người đi.
- [x] Đã đối chiếu cả ba cặp theo cơ chế và quyền thực thi.

**Đủ tiêu chí thiết kế để chuyển sang Chặng 3.** Khi thử, ghi nhận người đi mua ngay hay chờ, có bật theo dõi hoặc cấp quyền giữ chỗ không, và xử lý thế nào khi giá đổi hoặc chỗ hết hạn. Kết quả phản ánh hành vi trong mô phỏng, chưa xác lập mức độ phổ biến hay hậu quả thực tế của vấn đề.
