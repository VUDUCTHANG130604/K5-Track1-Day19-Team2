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

### Những thành tố giữ nguyên (70% Invariants)

| Thành phần giữ nguyên | Mô tả quy định cụ thể | Quyết định thống nhất chung cho cả 3 Option (A / B / C) |
|---|---|---|
| **Target User (Người dùng mục tiêu)** | Cùng đối tượng thử và cùng vai trong cả ba phương án. | Người tự đặt vé máy bay cho mình và ưu tiên chi phí trong các khung giờ hợp lịch. Mỗi người thử cả A, B và C trong vai một hành khách có toàn quyền quyết định mua. |
| **Situation (Bối cảnh phát sinh)** | Cùng chặng đi, thời điểm xem vé, ràng buộc lịch trình và ngân sách. | Lúc 19:00 thứ Năm, người đi tìm vé một chiều TP.HCM–Hà Nội để đi thi lúc 13:00 thứ Bảy. Có thể khởi hành tối thứ Sáu từ 18:00 đến 22:00 hoặc sáng thứ Bảy từ 06:00 và phải đến trước hoặc đúng 10:30 thứ Bảy. Ngân sách tối đa 1.850.000 đ, giá mong muốn 1.600.000 đ. |
| **Task (Nhiệm vụ cần thực hiện)** | Giao cùng một nhiệm vụ, để người thử tự chọn cách thao tác. | Chọn chuyến khớp lịch, cân nhắc mua ngay hay chờ giá tốt hơn và quyết định có xác nhận mua trước 20:00 thứ Năm hay không. |
| **Desired Outcome (Kết quả mong đợi)** | Áp dụng cùng một chuẩn hoàn thành nhiệm vụ. | Xác nhận mua giả lập một vé đúng chặng, đúng khung giờ, đến chậm nhất 10:30 thứ Bảy và tổng giá không vượt 1.850.000 đ trước 20:00 thứ Năm. Nếu kết thúc khi chưa mua, ghi lại quyết định của người thử và lý do họ nêu, nếu có. |
| **Content / Data Fixture (Dữ liệu thử nghiệm mẫu)** | Dùng cùng dữ liệu đầu vào, trạng thái ban đầu và nhịp cập nhật. | Cùng màn hình mở đầu, bốn chuyến bay, diễn biến giá công khai, tùy chọn xem dự báo và mua ngay. Mỗi lượt đặt lại đồng hồ về 19:00 và dùng cùng tốc độ mô phỏng đến 20:00. |

### Dữ liệu giả lập dùng chung

Một hành khách, giờ địa phương, tổng giá đã gồm thuế phí. Mã chuyến, giá, số chỗ và dự báo đều là dữ liệu mô phỏng.

| Mã chuyến | Khởi hành – đến nơi | Tổng giá lúc 19:00 | Chỗ lúc 19:00 | Điều kiện dùng trong bài thử |
|---|---|---:|---:|---|
| V01 | Thứ Sáu 19:00 – 21:10 | 1.750.000 đ | 5 | Hợp lịch và ngân sách ngay từ đầu. |
| V02 | Thứ Bảy 06:15 – 08:25 | 1.800.000 đ | 3 | Hợp lịch và ngân sách. Có hỗ trợ giữ chỗ trong mô phỏng. |
| V03 | Thứ Bảy 09:10 – 11:20 | 1.390.000 đ | 4 | Đến sau 10:30 thứ Bảy. |
| V04 | Thứ Sáu 20:00 – 22:10 | 1.930.000 đ | 6 | Vượt ngân sách. |

- **Dự báo AI giả lập khi được yêu cầu lúc mở bài.** “Một chuyến hợp lịch có thể xuống gần 1.600.000 đ trước 20:00. Giá có thể giữ nguyên hoặc tăng.”
- **19:10.** Giá công khai của V02 giảm còn 1.590.000 đ, đạt ngưỡng mong muốn.
- **19:18.** Giá công khai của V02 tăng lên 1.890.000 đ. Giá các chuyến khác giữ nguyên.
- **20:00.** Bài thử kết thúc. Trước mốc này, V01 vẫn là lựa chọn hợp lịch và ngân sách ở mức 1.750.000 đ.

### Những thành tố khác biệt (30% Variables across A/B/C)

| Tiêu chí phân kỳ | Option A — Tự quyết với dự báo | Option B — Theo dõi và báo giá | Option C — Tự giữ chỗ trong 15 phút |
|---|---|---|---|
| **Solution Mechanism (Cơ chế vận hành)** | **Tự trị thấp.** Người đi tự so sánh và theo dõi giá, với dự báo hỗ trợ quyết định mua hay chờ. | **Tự trị trung bình.** Hệ thống theo dõi thay người đi và báo khi có chuyến hợp lịch với tổng giá từ 1.600.000 đ trở xuống. | **Tự trị cao.** Hệ thống tự giữ một chỗ trong 15 phút khi vé hợp lịch, đạt ngưỡng giá và nhà cung cấp hỗ trợ. |
| **User Action (Người dùng làm gì?)** | So sánh chuyến, tự làm mới bảng giá nếu chờ và xác nhận mua vé đã chọn. | Bật hoặc tắt theo dõi, mở cảnh báo, kiểm tra giá hiện hành và xác nhận mua nếu phù hợp. | Cấp hoặc thu hồi quyền giữ chỗ, xem chuyến và giá đã giữ, rồi xác nhận mua, nhả chỗ hoặc để hết hạn. |
| **AI Action (AI làm gì?)** | AI hiển thị dự báo khi người đi yêu cầu. Việc theo dõi giá do người đi thực hiện. | Ngoài dự báo theo yêu cầu, hệ thống tự theo dõi và gửi thông báo theo luật khớp chặng, giờ, hạn đến và ngưỡng giá. | Ngoài dự báo theo yêu cầu, hệ thống dùng cùng luật, kiểm tra quyền và tình trạng chỗ, tự giữ chỗ nếu đủ điều kiện rồi báo giá và hạn giữ. |
| **Trigger (Điểm kích hoạt)** | Người đi bấm xem dự báo. Để cập nhật giá, họ chủ động làm mới bảng chuyến. | Người đi bật theo dõi. Một vé đúng tiêu chí đạt ngưỡng trước 20:00 sẽ kích hoạt thông báo. | Người đi cấp quyền giữ chỗ. Một vé đúng tiêu chí đạt ngưỡng, còn chỗ và hỗ trợ giữ sẽ kích hoạt yêu cầu giữ trong phạm vi đã duyệt. |
| **Primary Trade-off (Sự đánh đổi chính)** | Chủ động chọn lúc kiểm tra và mua, đổi lại có thể bỏ lỡ giá giảm giữa hai lần xem. | Bớt kiểm tra thủ công, đổi lại giá và chỗ có thể thay đổi trước khi mở thông báo. | Có thời gian xem lại ở mức giá đã giữ, đổi lại phải cấp quyền trước và quyết định trong thời hạn 15 phút. |

**Ba giả thuyết giải pháp cần kiểm tra**

- **A.** Dự báo theo yêu cầu đủ để người đi chọn chờ và tự quay lại kiểm tra giá.
- **B.** Người đi sẵn sàng chờ khi có thể giao việc canh giá cho hệ thống và tự kiểm tra trước khi mua.
- **C.** Người đi sẵn sàng cấp quyền giữ chỗ để có thời gian quyết định ở mức giá đã giữ và có thể nhả chỗ.

Khi V02 giảm giá lúc 19:10, A thấy giá mới khi tự kiểm tra, B nhận báo giá nếu đã bật theo dõi, còn C nhận kết quả giữ chỗ nếu đã cấp quyền. Nếu C giữ thành công tại mốc này, vé giữ có giá 1.590.000 đ đến 19:25. Sau thời điểm đó, chỗ tự nhả nếu chưa xác nhận mua.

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
