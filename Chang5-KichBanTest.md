# Chặng 5 — Kịch bản kiểm thử

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động**

Đầu vào: [Hypothesis Problem và ẩn số U1](Chang1-KhoaGiaThuyet.md) · [Option A/B/C](Chang2-SolutionOptions.md) · [Prototype và annotation](Chang4-Prototype.md)

**Câu hỏi buổi thử cần trả lời (U1):** Khi có dự báo giá, có thông báo khi giá chạm ngưỡng hoặc có chỗ được giữ 15 phút, người đi **có chịu chờ** thay vì chốt ngay không, và họ trao quyền cho hệ thống đến mức nào?
**Buổi thử không trả lời được:** vấn đề có phổ biến không, hậu quả thật có xảy ra không (U3), sản phẩm có giá trị thị trường không.

---

## 1. Phân công phiên thử

| Phiên | Tester (người đã phỏng vấn ngày 17) | Facilitator | Thứ tự | Link mở (tắt `notes=1` khi đưa máy) |
|---|---|---|---|---|
| 1 | P01 | Bùi Mạnh Linh | A → B → C | [Mở lượt 1](prototype/app.html?opt=A&order=ABC&i=0) |
| 2 | P02 | Bùi Mạnh Linh | B → C → A | [Mở lượt 2](prototype/app.html?opt=B&order=BCA&i=0) |
| 3 | P03 | Vũ Đức Thắng | C → A → B | [Mở lượt 3](prototype/app.html?opt=C&order=CAB&i=0) |

> Nhóm có 2 thành viên nên Linh dẫn 2 phiên (P01, P02 đều do Linh phỏng vấn ngày 17). Nếu cần, người còn lại ngồi ghi chép, không lên tiếng.

## 2. Chuẩn bị trước mỗi phiên (2 phút)

- [x] Mở link đúng thứ tự của tester, **không có `notes=1`**. Màn hình đang ở trang “Tình huống”.
- [x] Bản in hoặc tab riêng của **phiếu ghi** (mục 8) và annotation (Chặng 4, mục 4) trên máy facilitator.
- [x] Đồng hồ bấm giờ 20 phút.
- [x] Xin phép ghi âm hoặc ghi màn hình.
- [x] Facilitator ngồi lệch phía sau. Tester tự cầm chuột.

## 3. Lịch một phiên 20 phút

| Phút | Việc | Facilitator nói / làm |
|---|---|---|
| 0–2 | Mở đầu, hỏi bối cảnh và giao nhiệm vụ | Đọc lời mở đầu, hỏi một câu bối cảnh và giao nhiệm vụ một lần trước khi đưa máy. Dành phần lớn thời gian cho người thử trả lời. |
| 2–14 | Thử ba phương án | Lượt 1 từ phút 2 đến 6, lượt 2 từ 6 đến 10, lượt 3 từ 10 đến 14. Quan sát và ghi hành vi trong từng lượt. Nếu còn thời gian, dùng một câu hỏi ngắn sau lượt trong cùng khung 4 phút. |
| 14–18 | Hỏi so sánh | Hỏi các câu về phương án chọn, mức quyền giao cho hệ thống và đánh đổi. |
| 18–20 | Hoàn thiện Feedback Note | Rà lại dữ kiện và điền bốn tầng trong phiếu. |

Nếu hết thời lượng của lượt mà tester còn mắc, ghi màn hình cuối và lý do chuyển lượt. Nếu chính tester quyết định dừng, ghi “chủ động kết thúc chưa mua” và mốc giờ.

## 4. Lời thoại dẫn nhập

### Lời mở đầu

> “Cảm ơn bạn đã quay lại. Hôm nay mình thử ba thiết kế đặt vé. Bạn cứ thao tác theo cách của mình và nói ra điều đang nghĩ. Mình xin phép ghi âm để ghi chép chính xác nhé?”

### Relevant Context Question (tối đa 2 phút)

> **“Nếu từng gặp tình huống này, bạn kể lại một lần gần đây phải chọn mua ngay hay chờ khi tự đặt vé máy bay cho chuyến có lịch cố định được không?”**

Ghi nguyên văn ví dụ người thử kể. Nếu người thử chưa trải qua bối cảnh, ghi rõ và dùng lượt thử đó để tìm chỗ vướng trong tương tác.

### Outcome Task (dùng chung cho A/B/C)

> **“Hãy thử từng phương án để tìm vé TP.HCM đi Hà Nội đến chậm nhất 10 giờ 30 sáng thứ Bảy trong ngân sách trên màn hình. Bạn tự quyết định mua ngay hay chờ và chốt trước 20 giờ tối nay. Khi một lượt kết thúc, chuyển sang phương án tiếp theo.”**

**Không** nói các câu như: “bấm Chờ thêm để xem giá giảm”, “bật theo dõi đi”, “cấp quyền giữ chỗ ở bên phải”, “nhớ làm mới giá”.

## 5. Câu hỏi sau thao tác

### Sau mỗi phương án (tối đa 30 giây nếu còn thời gian trong lượt)

1. *“Vừa rồi bạn chốt (hoặc không chốt) vào lúc nào? Điều gì khiến bạn quyết định lúc đó?”*
2. *“Lúc [thời điểm tester vừa thấy thông báo / chỗ giữ / giá mới], bạn nghĩ chiếc vé đang ở tình trạng nào?”* (kiểm tra mental model, chỉ hỏi khi tester đã đi qua khoảnh khắc đó)

### Sau cả ba phương án (14–18 phút)

1. *“Nếu đặt vé thật cho chuyến này, bạn sẽ chọn A, B hay C? Điều gì trong lượt thử khiến bạn chọn phương án đó?”*
2. *“Bạn muốn tự làm khâu nào và sẵn sàng giao cho hệ thống làm khâu nào?”*
3. *“Ở phương án đó, điều gì khiến bạn còn lấn cấn hoặc phải chú ý thêm?”*

Nếu người thử chưa nói rõ sự đánh đổi, hỏi thêm trong khung phút 14–18: *“Để có được điều bạn coi trọng ở phương án này, bạn chấp nhận bỏ qua điều gì?”*

**Cấm hỏi:** “Bạn có thích không?”, “Phương án C tiện hơn đúng không?”, “Bạn có dùng app này không?”, “Bạn có trả tiền cho tính năng này không?”.

## 6. Observation Focus — 7 hành vi cần ghi

Ghi **hành vi trước, diễn giải sau**: ghi mốc giờ mô phỏng (19:00 / 19:10 / …), thứ tester bấm, câu họ nói nguyên văn. Nhật ký thao tác ở cuối mỗi phương án dùng để đối chiếu, không thay cho quan sát.

| # | Hành vi | Cụ thể với prototype này | A | B | C |
|---|---|---|---|---|---|
| 1 | **First Action** | Sau “Bắt đầu”, ghi vùng người thử nhìn đầu tiên nếu quan sát được và thành phần họ bấm đầu tiên, chẳng hạn bảng chuyến, Xem dự báo hoặc ô điều khiển bên phải. | | | |
| 2 | **Hesitation** (> 3 giây) | Dừng ở đâu: ô ngưỡng giá, checklist cấp quyền, nút “Chờ thêm”, màn xác nhận khi giá đổi, đồng hồ đếm ngược? | | | |
| 3 | **Evidence Read / Ignored** | Có đọc badge “Độ tin cậy: Trung bình”, biểu đồ 14 ngày, dòng “Giá lúc 19:10, có thể đã thay đổi”, dòng “Không trừ tiền / Không tự mua”, ô so sánh giá giữ và giá công khai không? | | | |
| 4 | **Misunderstanding** | B: nói “được giữ rồi” khi thấy thông báo. C: nói “nó mua rồi” khi thấy chỗ giữ. A: tưởng bảng tự cập nhật giá. Dự báo: coi là chắc chắn giảm | | | |
| 5 | **Help Needed** | Số lần quay sang hỏi (“bấm đâu?”, “xong chưa?”, “cái này là gì?”). Đếm và ghi nguyên văn | | | |
| 6 | **Correction / Recovery** | Khi giá đã tăng (19:18) hoặc chỗ hết hạn: về bảng giá, chọn V01, tắt theo dõi, thu hồi quyền, nhả chỗ, Hoàn tác, hay tải lại trang / bỏ cuộc? | | | |
| 7 | **Selected Option & Trade-offs** | Phương án chọn ở câu hỏi cuối + điều họ chấp nhận đánh đổi, nguyên văn | ← ghi ở phiếu | | |

### Tín hiệu cần chú ý riêng cho U1

| Câu hỏi | Ghi gì |
|---|---|
| Có chờ không? | Ở mỗi phương án: mua ngay lúc 19:00 (thường V01) hay bấm “Chờ thêm” ít nhất một lần |
| Trao quyền tới đâu? | A: số lần làm mới. B: có bật theo dõi / sửa ngưỡng không. C: có cấp quyền không, đọc checklist bao lâu |
| Kết quả | Ghi từ màn “Kết thúc”: mua chuyến nào, giá và giờ mô phỏng, hoặc chủ động kết thúc chưa mua / hết giờ chưa mua. |

## 7. Quy tắc điều phối

1. **Chỉ tester chạm chuột và bàn phím.** Không bấm hộ, không chỉ tay vào màn hình.
2. **Cùng một Outcome Task cho cả A/B/C.** Không đổi đề giữa các phương án.
3. **Không giải thích icon, nhãn hay thuật ngữ** (dự báo, độ tin cậy, ngưỡng, theo dõi, giữ chỗ, cấp quyền, nhả chỗ, Hoàn tác). Tester không hiểu là lỗi thiết kế, cần ghi lại.
4. **Không lấp khoảng im lặng.** Tester ngập ngừng thì đếm giây và ghi, không nói.
5. **Không hỏi “Bạn có thích không?”.** Hỏi về việc đã làm, lựa chọn và lý do đánh đổi.
6. **Hỏi dội ngược.** Tester hỏi “Cái này hoạt động thế nào?” → *“Theo bạn, nó nên hoạt động thế nào là hợp lý nhất?”*

### Ba câu cứu hộ khi tester bế tắc

1. *“Bạn cứ thoải mái nói to ra những suy nghĩ đang có trong đầu nhé.”*
2. *“Bạn định làm gì tiếp theo trên màn hình này?”*
3. *“Theo bạn, hệ thống nên phản hồi thế nào thì bạn sẽ thấy yên tâm nhất?”*

Mỗi lần dùng câu cứu hộ, ghi vào cột **Help Needed** của phương án đó.

---

## 8. Phiếu ghi Feedback Note (mỗi facilitator một bản, dùng ở Chặng 6)

Lưu phiếu theo mã người điều phối trong `prototype-feedback-<mã-SV>.md` ở thư mục gốc. Nếu một người điều phối nhiều phiên, giữ từng phiên ở một mục riêng.

```markdown
# Feedback Note — P0x · Facilitator: <tên> (<mã SV>)

**Ngày thử:** … · **Thứ tự:** …→…→… · **Thời lượng:** … phút · **Ghi âm:** có/không

## Context Question
- Đã trải qua bối cảnh? Có / Không
- Nguyên văn: “…”

## Quan sát theo phương án (fact trước, diễn giải sau)

| Hành vi | A | B | C |
|---|---|---|---|
| 1. First Action | | | |
| 2. Hesitation | | | |
| 3. Evidence Read / Ignored | | | |
| 4. Misunderstanding | | | |
| 5. Help Needed (số lần + nguyên văn) | | | |
| 6. Correction / Recovery | | | |
| Kết quả (mua chuyến nào, giá, giờ / chưa mua) | | | |
| Có chờ không? Trao quyền tới đâu? | | | |
| Trả lời câu hỏi sau phương án (nguyên văn) | | | |

## 7. Selected Option & Trade-offs
- Chọn: …
- Chấp nhận đánh đổi (nguyên văn): “…”

## Diễn giải của facilitator (tách riêng khỏi fact)
- …

## Điều chưa chắc / cần kiểm thêm
- …
```

---

## Checklist sẵn sàng (Chặng 5)

- [x] Một Context Question mở, gắn với Hypothesis Problem
- [x] Outcome Task nêu đích đến, không chỉ nút bấm, giống nhau cho A/B/C
- [x] 7 hành vi quan sát được cụ thể hoá cho prototype này
- [x] Thứ tự luân phiên cho 3 tester và phân công facilitator
- [x] Phiếu ghi Feedback Note tách fact và diễn giải
- [ ] Nhóm diễn tập trọn phiên và ghi thời điểm kết thúc thực tế của bốn khối.

Khi tổng duyệt, bấm giờ từ lời mở đầu. Ghi mốc kết thúc bốn khối dự kiến ở phút 2, 14, 18 và 20 vào hàng dưới. Nếu có khối vượt giờ, ghi phần cần rút gọn trước khi thử lại.

| Người diễn tập · ngày | Mở đầu và nhiệm vụ | Ba lượt | So sánh | Ghi phiếu | Chỗ cần rút gọn |
|---|---|---|---|---|---|
| Chờ nhóm ghi | | | | | |

Phiếu P01 và P02 ghi thời lượng “hơn 10 phút” cho hai phiên đã làm. [Phiếu P01 và P02](prototype-feedback-2A202603539.md)
