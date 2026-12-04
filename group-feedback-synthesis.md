# Group Feedback Synthesis — Team2

**Lab ngày 19 · Case 2 — Săn vé tự động**

Báo cáo tổng hợp ba lựa chọn cuối. Phần đối chiếu hành vi dùng hai phiên ngày 03/12/2026 do Linh điều phối.

[Phiếu P01 và P02](prototype-feedback-2A202603539.md) · [Phiên P03](#p03)



Bảng quan sát trong phiếu P03 có 29/30 ô trùng với P01 sau khi chuẩn hóa khoảng trắng, dấu chấm cuối ô và định dạng in đậm. Ô còn lại ghi thời gian xem giá ở lượt A là khoảng 1 phút trong phiếu P03 và khoảng 3 phút trong phiếu P01. Phiếu P03 giữ bảng đã nhập để đối chiếu nguồn. [Phiếu gốc của Thắng](prototype-feedback-2A202603601.md)

## Đối chiếu hành vi

| Nội dung đối chiếu | Feedback 1 (P01 · Linh) | Feedback 2 (P02 · Linh) | P03 | Điểm lặp lại hoặc đối lập |
|---|---|---|---|---|
| **First Action** | A: chọn V01. B: mở dự báo giá. C: cấp quyền giữ chỗ | Cả ba lượt: bấm “Bắt đầu” sau khi nghe giải thích | Cả ba lượt: bấm “Bắt đầu” sau khi nghe giải thích | Phiếu P02 chỉ ghi nút mở lượt, nên chưa đối chiếu được điểm chạm đầu tiên trên màn thao tác với P01. |
| **Major Breakdown** | C: hỏi “Rồi sao nữa ta?” sau khi cấp quyền và hỏi có phải vé được giữ 10 phút | C: hỏi “Cái AI giữ chỗ, nó là chỗ trên máy bay đúng không?” | C: hỏi “Rồi sao nữa ta?” sau khi cấp quyền và hỏi có phải vé được giữ 10 phút | Cả hai hỏi về cơ chế giữ chỗ ở C. P01 chưa rõ bước tiếp theo và thời hạn. P02 chưa rõ hệ thống đang giữ thứ gì. |
| **Evidence Checking** | B: đọc mức giá trong dự báo. C: nhắc lại điều kiện khi giá chưa chạm ngưỡng. | B: so V02 giá 1.800.000 đ với V01 giá 1.750.000 đ và nói giờ bay V02 phù hợp hơn. C: hỏi bảng giá có giống lượt trước không. | B: so V02 giá 1.800.000 đ với V01 giá 1.750.000 đ và nói giờ bay V02 phù hợp hơn. C: hỏi bảng giá có giống lượt trước không. | P01 xem thông tin kích hoạt, còn P02 đối chiếu giá với giờ bay trước khi chọn. |
| **Control Taken** | Không dùng các nút phục hồi trong cả ba lượt | Phiếu không ghi thao tác phục hồi. Khi được hỏi, P02 nói sẽ quay lại để kiểm tra thông tin | Phiếu không ghi thao tác phục hồi. Khi được hỏi, P02 nói sẽ quay lại để kiểm tra thông tin | Hai phiếu chưa cho thấy người thử tự dùng các thao tác Tắt theo dõi, Thu hồi quyền hoặc Nhả chỗ. |
| **Selected Option** | **B** | **A** ở câu hỏi chọn cuối vì “đỡ thao tác hơn”. Khi so riêng hai phương án có AI, P02 nói B hợp nhu cầu hơn C. | **C vì thấy tiện lợi hơn** · thông tin bổ sung từ người dùng | Ba lựa chọn cuối lần lượt là **B, A và C**. P02 và P03 đều nêu lý do liên quan đến sự thuận tiện. P02 nói rõ về số bước thao tác, còn P03 chưa nêu bước cụ thể. |
| **Key Trade-off** | Mua V01 ngay ở A và B, nêu lý do “đang gấp”. Chấp nhận chờ sau khi cấp quyền ở C | Chấp nhận chênh 50.000 đ khi so hai giờ bay. Dùng tính năng chờ ở B và C, rồi chọn A vì “đỡ thao tác hơn” | Chưa rõ P03 thấy tiện hơn ở bước nào và chấp nhận đánh đổi điều gì. | P01 nêu áp lực thời gian mua. P02 cân nhắc giờ bay và số bước thao tác. |

## Đối chiếu với ẩn số U1

| Câu hỏi U1 | P01 | P02 | P03 | Nhận xét (hành vi, không đếm phiếu) |
|---|---|---|---|---|
| Có chờ không? (A / B / C) | A: không · B: không · C: có | A: không ghi nhận · B: có · C: có | Chờ xác minh ghi chép gốc | Cả hai chờ ở C. Ở B, chỉ P02 bật theo dõi và chờ thông báo. |
| Trao quyền tới đâu? (làm mới thủ công / bật theo dõi / cấp quyền giữ chỗ) | A: 0 lần làm mới · B: không bật theo dõi · C: cấp quyền giữ chỗ | A: không ghi nhận · B: bật theo dõi · C: cấp quyền giữ chỗ | Chờ xác minh ghi chép gốc | Cả hai giao quyền giữ chỗ ở C và tự xác nhận mua. |
| Hiểu cơ chế thế nào? | Hỏi có phải thời hạn giữ là 10 phút, trong khi prototype giữ 15 phút | Hỏi có phải AI đang giữ chỗ ngồi trên máy bay | Chờ xác minh ghi chép gốc | Hai câu hỏi chỉ ra chỗ cần làm rõ về phạm vi và thời hạn giữ. |
| Kết quả mua trong mô phỏng | A và B: V01, 1.750.000 đ, 19:00 · C: mua V02 ở giá giữ 1.590.000 đ, giữ từ 19:10 | A: mua V01 1.750.000 đ, giờ chưa ghi · B và C: mua V02, giá 1.590.000 đ và mốc 19:10 theo kịch bản | Chờ xác minh ghi chép gốc | Cả hai mua V01 ở A và V02 ở C. Ở B, P01 mua V01 ngay, P02 mua V02 sau thông báo. |

## Next Change cho vòng tiếp theo

**Một thay đổi** — Sửa dòng trạng thái ngay sau khi cấp quyền ở Option C để mô tả việc đang diễn ra và bước tiếp theo. Ví dụ, với ngưỡng mặc định, hiển thị “Đang theo dõi vé đến 1.600.000 đ. Khi có vé phù hợp, hệ thống giữ vé ở mức giá đó trong 15 phút. Bạn xác nhận thì mới mua.” Dùng ngưỡng thực tế người dùng đã đặt.

**Dữ kiện dẫn đến thay đổi**

- P01 cấp quyền rồi hỏi “Rồi sao nữa ta?” và hỏi có phải thời hạn giữ là 10 phút. [Phiếu P01](prototype-feedback-2A202603539.md#prototype-feedback-note-1--p01)
- P02 cấp quyền, chờ đến khi có vé được giữ và hỏi “Cái AI giữ chỗ, nó là chỗ trên máy bay đúng không?”. [Phiếu P02](prototype-feedback-2A202603539.md#prototype-feedback-note-2--p02)

**Cách kiểm tra ở vòng sau** — Ngay sau khi người thử cấp quyền, hỏi “Theo bạn, hệ thống đang làm gì và bước tiếp theo là gì?”. Ghi xem họ có tự nêu được điều kiện giữ vé, thời hạn 15 phút và bước xác nhận mua. Nếu thử lại với P03, hỏi thêm bước nào khiến C thuận tiện để làm rõ lý do P03 đã nêu.

## Still Unproven

- Cần thử dòng trạng thái mới để biết người dùng có tự hiểu bước tiếp theo, thời hạn giữ và quyền xác nhận mua hay không.
- Cần xác nhận P03 thấy C tiện lợi ở bước nào và đã thao tác ra sao trong từng lượt.
- Chưa rõ việc chờ ở C có lặp lại khi người dùng tự đặt vé thật, nơi việc chờ có thể khiến họ trả thêm hoặc phải đổi giờ bay (U3).

## Kết luận theo chuẩn

Lựa chọn cuối được ghi nhận là B với P01, A với P02 và C với P03. P01 và P02 cấp quyền ở C, chờ và mua vé V02 được giữ. Các câu hỏi của hai người về bước tiếp theo, phạm vi và thời hạn giữ là căn cứ để sửa dòng trạng thái. P03 chọn C vì tiện lợi hơn theo thông tin bổ sung sau phiên. Mức độ dễ hiểu và thuận tiện của dòng trạng thái mới cần kiểm tra lại.


[Quy trình kiểm thử và Gate 5](Chang6-KiemThuVaNextChange.md)
