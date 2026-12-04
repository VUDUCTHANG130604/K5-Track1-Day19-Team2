# Lab ngày 19 — Team2 · Case 2: Săn vé tự động

## 1. Case của nhóm

Team2 tiếp tục **Case 2 — Đặt vé du lịch: Săn vé tự động** từ ngày 17. Tình huống thử là đặt vé máy bay cho một chuyến đi có lịch cố định và còn linh hoạt khung giờ bay. [Thành viên và phân vai](TEAM.md)

## 2. Hypothesis Problem

> Khi đặt vé máy bay cho một chuyến đi có lịch cố định và có thể chọn giữa hai ngày hoặc vài khung giờ, người tự đặt vé và ưu tiên chi phí có thể gặp khó khi chọn chuyến vừa hợp giờ vừa hợp ngân sách và quyết định mua ngay hay chờ. Nhóm giả định rằng họ chỉ thấy mức giá tại lúc kiểm tra và khó biết giá sẽ biến động ra sao, vì vậy có thể chốt sớm, trả thêm tiền hoặc chọn giờ bay kém thuận tiện.

**Căn cứ ngày 17** — Lịch di chuyển của P02 giới hạn các giờ bay phù hợp. P03 có thể bay vào một trong hai ngày và cho biết thường ưu tiên chi phí. Hai ghi chép giúp thu hẹp đối tượng và bối cảnh. Lý do chốt sớm và hậu quả về giá vẫn cần kiểm tra. [Chi tiết giả thuyết và U1](Chang1-KhoaGiaThuyet.md)

## 3. Three Solution Options

| Phương án | Cơ chế | Trải nghiệm |
|---|---|---|
| A · Tự quyết với dự báo | Người đi có thể xem dự báo, tự kiểm tra giá và chọn thời điểm mua. | [Mở A](prototype/app.html?opt=A) |
| B · Theo dõi và báo giá | Người đi bật theo dõi. Hệ thống báo khi vé phù hợp chạm ngưỡng, người đi kiểm tra lại giá và quyết định mua. | [Mở B](prototype/app.html?opt=B) |
| C · Tự giữ chỗ 15 phút | Người đi cấp quyền trước. Hệ thống giữ một vé đủ điều kiện ở mức giá đó trong 15 phút và người đi xác nhận mua nếu muốn. | [Mở C](prototype/app.html?opt=C) |

Cả ba phương án dùng cùng dữ liệu, nhiệm vụ và bước xác nhận mua. Link trong bảng chạy từ bản tải về hoặc máy chủ cục bộ. [Thiết kế ba phương án](three-option-design-sheet.md) · [Link và hướng dẫn mở prototype](prototype-link.md)

## 4. Đóng góp của từng thành viên

**Bùi Mạnh Linh (2A202603539).** Hồ sơ ghi nhận Linh làm bản giả thuyết, Human–AI Decision Table, mã ba prototype và ghi chú điều phối. Linh dẫn hai phiên P01 và P02 và rà lại thao tác theo bản chép. Phần option chịu trách nhiệm chính, hỗ trợ đồng đội và đoạn tự đánh giá chờ Linh xác nhận và tự viết. [Phiếu của Linh](prototype-feedback-2A202603539.md)

**Vũ Đức Thắng (2A202603601).** Các đầu ra được ghi nhận trong lịch sử Git và nhật ký AI gồm:

- **Chặng 2** — Chuẩn bị Comparison Contract, đối chiếu sự khác biệt giữa ba phương án và thiết lập dữ liệu giá chung với Codex. [Thiết kế ba phương án](Chang2-SolutionOptions.md)
- **Chặng 4** — Cùng Codex sửa luồng Option C khi vé giữ hết hạn và thêm kiểm tra chỗ trống trước khi giữ. [Hồ sơ prototype](Chang4-Prototype.md)
- **Chặng 5** — Chuẩn bị bản kịch bản ban đầu, gồm câu hỏi bối cảnh, nhiệm vụ chung và các hành vi cần quan sát. [Kịch bản hiện hành](Chang5-KichBanTest.md)
- **Chặng 6** — Điều phối P03 theo xác nhận của Thắng. Phiếu có bối cảnh từ phỏng vấn ngày 17 và bảng quan sát ngày 19 đang chờ xác minh nguồn. [Phiếu của Thắng](prototype-feedback-2A202603601.md)

Phần phụ trách chính một option, đóng góp cụ thể vào Decision Table, việc hỗ trợ đồng đội và bài học cá nhân chờ Thắng tự xác nhận và viết. [Nhật ký AI](ai-support-log.md)

## 5. Dữ liệu kiểm thử & Bài học

Bảng đối chiếu ghi lựa chọn cuối của cả ba người thử. Ghi chép hành vi của P01/P02 là căn cứ cho Next Change. Lựa chọn C và lý do tiện lợi hơn của P03 được cung cấp sau phiên. Xem [đối chiếu nguồn của từng kết quả](group-feedback-synthesis.md#đối-chiếu-hành-vi).

| Phiên | Hành vi quan sát được | Phương án chọn sau khi so sánh |
|---|---|---|
| P01 · Linh · A → B → C | Mua V01 ngay ở A và B. Ở C, cấp quyền, chờ và mua V02. P01 hỏi làm gì sau khi cấp quyền và nghĩ thời hạn giữ là 10 phút. | B. P01 không bật theo dõi khi thử B. |
| P02 · Linh · B → C → A | Bật theo dõi ở B, cấp quyền ở C và chờ để mua V02 trong cả hai lượt. P02 hỏi có phải hệ thống giữ chỗ ngồi trên máy bay. | A, vì “đỡ thao tác hơn”. |
| [P03 · Thắng](group-feedback-synthesis.md#p03) · C → A → B theo kế hoạch | Phiếu giữ nguyên bảng quan sát do người dùng nhập, với trạng thái chờ đối chiếu ghi chép gốc. | C vì thấy tiện lợi hơn, theo thông tin người dùng cung cấp. |

**Next Change** — Làm rõ trạng thái ngay sau khi cấp quyền ở C. Prototype đã bổ sung ngưỡng đang theo dõi, thời hạn giữ 15 phút và quyền xác nhận mua của người dùng.

**Still Unproven** — Cần thử xem người dùng có tự hiểu trạng thái mới. Cũng chưa rõ họ có chịu chờ khi đặt vé thật và việc chờ ảnh hưởng thế nào đến giá hoặc giờ bay.

[Bảng tổng hợp và căn cứ quyết định](group-feedback-synthesis.md) · [Kịch bản điều phối](Chang5-KichBanTest.md) · [Gate 5](Chang6-KiemThuVaNextChange.md)

## 6. AI Support Log

- **Bùi Mạnh Linh dùng Claude Code** để soạn bản nháp giả thuyết, Decision Table, dựng prototype và hỗ trợ ghi chép P01/P02 từ bản chép TurboScribe. Linh xác nhận lại thứ tự, thao tác và kết quả mua, rồi chọn và sửa các nhận định trước khi đưa vào phiếu.
- **Vũ Đức Thắng dùng Codex** để đối chiếu Comparison Contract, tạo dữ liệu mô phỏng, soạn kịch bản và rà luồng Option C. Hạng mục nào chưa có ghi nhận về phần nhóm tự sửa được đánh dấu trong nhật ký.

[Nhật ký AI của nhóm](ai-support-log.md)

### Tiến độ theo đề bài

**Còn thiếu bằng chứng để xác nhận Gate 4 và Gate 5.** Xem [tiêu chí từng chặng](check.md).

| Chặng | Trạng thái | Căn cứ |
|---|---|---|
| 1. Khoá giả thuyết | Đạt | Đủ năm thành tố, có căn cứ ngày 17 và ẩn số U1. [Giả thuyết](Chang1-KhoaGiaThuyet.md) |
| 2. Ba Solution Options | Đạt | A/B/C có chung nhiệm vụ và khác cơ chế phân quyền. [Comparison Contract và Distance Check](Chang2-SolutionOptions.md) |
| 3. Human–AI Design | Đạt | Decision Table có đủ bốn trụ cột và cơ chế phục hồi. [Human–AI Design Pass](Chang3-HumanAIDesign.md) |
| 4. Prototype | Chưa xác nhận Gate 4 | Đã kiểm tra kỹ thuật trên máy. Cần ghi một lượt người ngoài nhóm tự thử đủ A/B/C, tự về màn đầu và kiểm tra quyền truy cập link công khai. [Ghi nhận lượt tự thử](Chang4-Prototype.md#ghi-nhận-lượt-tự-thử) · [Link prototype](prototype-link.md) |
| 5. Kịch bản test | Đủ nội dung, còn tổng duyệt | Chặng 5 và 6 dùng chung lời thoại. Lịch giữ 4 phút cho mỗi phương án, nhóm còn chờ diễn tập và ghi mốc thực tế. [Bảng ghi tổng duyệt](Chang5-KichBanTest.md#checklist-sẵn-sàng-chặng-5) |
| 6. Test và tổng hợp | Chưa xác nhận Gate 5 | Đã đối chiếu lựa chọn của cả ba người thử và có một Next Change. Bảng quan sát của P03 còn chờ ghi chép gốc. [Phiếu P03](prototype-feedback-2A202603601.md) · [Gate 5](Chang6-KiemThuVaNextChange.md) |

Phần đóng góp và phản tư chờ từng thành viên tự viết. Các mục chỉnh sửa thủ công còn thiếu trong [nhật ký AI](ai-support-log.md) cần người đã thực hiện xác nhận. Quy cách phân vai của [nhóm hai thành viên](TEAM.md) chờ giảng viên xác nhận.
