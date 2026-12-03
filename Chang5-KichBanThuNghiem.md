# Chặng 5 — Kịch bản thử nghiệm A/B/C

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động**

Buổi thử quan sát người tự đặt vé chọn mua ngay hay chờ, và họ giao cho hệ thống đến bước nào khi giá vé có thể thay đổi. [Nhiệm vụ và dữ liệu chung](Chang2-SolutionOptions.md) · [Hướng dẫn mở prototype](Chang4-Prototype.md)

## 1. Câu hỏi bối cảnh và nhiệm vụ thử nghiệm

**Câu hỏi bối cảnh (tối đa 2 phút đầu, hỏi một lần trước khi đưa prototype)**

> Gần đây, khi tự đặt vé máy bay cho một chuyến đi có lịch cố định, bạn đã cân nhắc giờ bay và giá vé như thế nào, nếu từng gặp tình huống đó?

Ghi lại ví dụ thực tế họ kể, hoặc ghi “chưa từng gặp” hay “chưa rõ” theo câu trả lời. Nếu họ chưa từng gặp, vẫn mời họ thử cả ba phương án. Chỉ dùng phản hồi của họ để nhận diện chỗ vướng trong luồng tương tác. Kết luận về giá trị thị trường cần bằng chứng riêng.

**Bối cảnh và nhiệm vụ (đọc nguyên văn cho cả A, B và C)**

> Bây giờ là 19:00 thứ Năm. Bạn cần vé một chiều từ TP.HCM đến Hà Nội để đi thi lúc 13:00 thứ Bảy. Bạn có thể bay tối thứ Sáu từ 18:00 đến 22:00 hoặc sáng thứ Bảy từ 06:00. Bạn cần đến Hà Nội chậm nhất 10:30 thứ Bảy. Bạn muốn mua vé khoảng 1.600.000 đ và có thể chi tối đa 1.850.000 đ. Chuyến bay, giá vé và thanh toán trong bài đều là giả lập.
>
> Trong tình huống này, bạn hãy thử sử dụng từng phương án để chọn một chuyến phù hợp với lịch và ngân sách. Bạn có thể mua ngay hoặc chờ giá tốt hơn, như khi tự đặt vé. Trước 20:00 tối thứ Năm trong mô phỏng, hãy quyết định có xác nhận mua vé hay không.

Trước khi giao máy, mở [màn bắt đầu](prototype/index.html), tắt ghi chú điều phối và chọn thứ tự đã định. Người thử 1 đi A → B → C, người thử 2 đi B → C → A, người thử 3 đi C → A → B. Mỗi phương án bắt đầu từ 19:00 với cùng dữ liệu.

Ghi nhận hoàn thành khi người thử xác nhận mua vé đúng chặng, đúng giờ và ngân sách trước 20:00 mô phỏng. Nếu họ quyết định dừng khi chưa mua hoặc đến 20:00 vẫn chưa mua, ghi trạng thái và lý do họ nói ra, nếu có. Ghi riêng trường hợp họ chủ động chưa mua và trường hợp bị kẹt. Đối chiếu nhật ký thao tác cuối lượt với ghi chép trực tiếp khi có nhật ký. Nếu lượt kết thúc sớm khi màn kết quả chưa hiện, người thử có thể quay về màn bắt đầu và mở phương án kế tiếp theo thứ tự của mình.

## 2. Bảy hành vi cần quan sát

| Hành vi | Cần ghi trong buổi thử |
|---|---|
| **1. Hành động đầu tiên (First Action)** | Khi màn thao tác chính xuất hiện, ghi vùng họ nhìn đầu tiên nếu thấy rõ và thành phần họ bấm đầu tiên. Ví dụ, họ bắt đầu ở bảng chuyến, phần dự báo hay một điều khiển khác. Nếu khó xác định hướng nhìn, ghi “không quan sát được”. |
| **2. Điểm do dự (Hesitation)** | Khi họ chần chừ hơn 3 giây, ghi màn hình, thành phần liên quan, số giây thực và điều họ làm ngay sau đó. Ghi dấu hiệu thấy được như dừng con trỏ, đọc lại hoặc cau mày. |
| **3. Đọc hay bỏ qua căn cứ (Evidence Read / Ignored)** | Ở cả ba phương án, ghi họ có mở dự báo và có dấu hiệu xem biểu đồ lịch sử giá, mức tin cậy hoặc cảnh báo giá có thể tăng không. Ở B, quan sát họ có xem giờ báo và so sánh giá lúc báo với giá hiện hành không. Ở C, quan sát họ có xem phạm vi cấp quyền, giá giữ, giá công khai và hạn giữ không. Ghi hành động hoặc lời nói làm căn cứ. Nếu phần đó chưa xuất hiện, ghi “chưa gặp”. |
| **4. Hiểu sai (Misunderstanding)** | Ghi lời nói hoặc thao tác thể hiện họ mong hệ thống làm gì, rồi ghi phản hồi thực tế. Ví dụ, họ tưởng cảnh báo ở B đã giữ vé, hoặc tưởng giữ chỗ ở C đã mua và trừ tiền. |
| **5. Cần trợ giúp (Help Needed)** | Đếm số lần họ chủ động hỏi người điều phối trong mỗi lượt. Ghi nguyên văn câu hỏi nếu có thể, màn hình lúc hỏi và thao tác tiếp theo. Ghi riêng câu hỏi dội ngược hoặc câu cứu hộ đã dùng. |
| **6. Sửa lỗi và lấy lại quyền kiểm soát (Correction / Recovery)** | Khi giá tăng hoặc trạng thái khác kỳ vọng, ghi họ thử gì và có tiếp tục được không. Ở A, xem họ có tự cập nhật giá hoặc quay lại chọn vé khác không. Ở B, xem họ có quay về bảng khi giá vượt ngân sách, tắt hoặc hoàn tác theo dõi không. Ở C, xem họ có thu hồi quyền, nhả chỗ hoặc tiếp tục chọn vé sau khi chỗ hết hạn không. Nếu họ phải tải lại, ghi thời điểm và lý do được nêu. |
| **7. Phương án được chọn và sự đánh đổi (Selected Option & Trade-offs)** | Sau khi họ thử cả ba, ghi phương án họ chọn hoặc ghi họ không chọn phương án nào. Hỏi lý do gắn với một thao tác hoặc khoảnh khắc cụ thể, rồi ghi điều họ sẵn sàng đánh đổi. |

**Câu hỏi sau cả ba lượt**

> Với tình huống vừa rồi, bạn sẽ chọn phương án nào, nếu có? Khoảnh khắc nào trong lúc thử ảnh hưởng nhiều nhất đến quyết định đó?
>
> Nếu chọn phương án đó, bạn chấp nhận đánh đổi điều gì để có được điều bạn coi trọng?

**Phiếu ghi nhanh**

- Mã người thử · bối cảnh thực tế · thứ tự thử `…`
- Mỗi lượt · phương án `…` · mua ngay/chờ `…` · có xác nhận mua `…` · mã chuyến, giá và giờ mô phỏng nếu mua `…` · lý do nếu chưa mua `…`
- Mỗi sự kiện · giờ mô phỏng `…` · màn hình `…` · hành động hoặc lời nói nguyên văn `…` · số giây do dự hoặc số lần hỏi nếu có `…` · kết quả sau thao tác `…`
- Sau cả ba lượt · phương án chọn `…` · khoảnh khắc ảnh hưởng đến lựa chọn `…` · đánh đổi theo lời người thử `…`

## 3. Sáu quy tắc điều phối

1. Sau khi giao máy, người thử là người duy nhất dùng chuột và bàn phím. Người điều phối quan sát và tránh chỉ tay vào màn hình.
2. Đọc cùng một nhiệm vụ cho A, B và C. Dùng cùng điểm xuất phát và tiêu chí hoàn thành.
3. Để người thử tự hiểu biểu tượng, nhãn và phản hồi trên màn hình. Ghi lại chỗ họ diễn giải khác kỳ vọng của thiết kế.
4. Giữ im lặng khi họ đang suy nghĩ. Chỉ dùng câu cứu hộ khi họ thực sự bế tắc.
5. Hỏi về điều họ làm, quyết định của họ và lý do đánh đổi. Tránh câu hỏi “Bạn có thích không?”.
6. Nếu họ hỏi một tính năng hoạt động thế nào, hỏi dội ngược “Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?” rồi tiếp tục quan sát.

**Ba câu cứu hộ khi người thử bế tắc**

- “Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.”
- “Bạn dự định sẽ làm gì tiếp theo trên màn hình này?”
- “Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?”
