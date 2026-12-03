# Chặng 5 — Kịch bản kiểm thử

**Lab ngày 19 · Team2 · Case 2 — Săn vé tự động**

Đầu vào: [Hypothesis Problem và ẩn số U1](Chang1-KhoaGiaThuyet.md) · [Option A/B/C](Chang2-SolutionOptions.md) · [Prototype và annotation](Chang4-Prototype.md)

**Câu hỏi buổi thử cần trả lời (U1):** Khi có dự báo giá, có thông báo khi giá chạm ngưỡng hoặc có chỗ được giữ 15 phút, người đi **có chịu chờ** thay vì chốt ngay không, và họ trao quyền cho hệ thống đến mức nào?
**Buổi thử không trả lời được:** vấn đề có phổ biến không, hậu quả thật có xảy ra không (U3), sản phẩm có giá trị thị trường không.

---

## 1. Phân công phiên thử

| Phiên | Tester (người đã phỏng vấn ngày 17) | Facilitator | Thứ tự | Link mở (tắt `notes=1` khi đưa máy) |
|---|---|---|---|---|
| 1 | P01 | Bùi Mạnh Linh | A → B → C | `app.html?opt=A&order=ABC&i=0` |
| 2 | P02 | Bùi Mạnh Linh | B → C → A | `app.html?opt=B&order=BCA&i=0` |
| 3 | P03 | Vũ Đức Thắng | C → A → B | `app.html?opt=C&order=CAB&i=0` |

> Nhóm có 2 thành viên nên Linh dẫn 2 phiên (P01, P02 đều do Linh phỏng vấn ngày 17). Nếu cần, người còn lại ngồi ghi chép, không lên tiếng.

## 2. Chuẩn bị trước mỗi phiên (2 phút)

- [ ] Mở link đúng thứ tự của tester, **không có `notes=1`**. Màn hình đang ở trang “Tình huống”.
- [ ] Bản in hoặc tab riêng của **phiếu ghi** (mục 6) và annotation (Chặng 4, mục 4) trên máy facilitator.
- [ ] Đồng hồ bấm giờ 20 phút.
- [ ] Xin phép ghi âm hoặc ghi màn hình.
- [ ] Facilitator ngồi lệch phía sau. Tester tự cầm chuột.

## 3. Lịch một phiên 20 phút

| Phút | Việc | Facilitator nói / làm |
|---|---|---|
| 0–1 | Mở đầu | Đọc **Lời mở đầu** (mục 4) |
| 1–3 | Context Question | Hỏi **một** câu (mục 4). Nghe, ghi lại, không đào sâu quá 2 phút |
| 3–4 | Giao nhiệm vụ | Đọc **Outcome Task** (mục 4). Đưa máy |
| 4–8 | Phương án thứ 1 | Im lặng quan sát, ghi 7 hành vi. Sau khi tester tới màn “Kết thúc”, hỏi **câu sau mỗi phương án** |
| 8–12 | Phương án thứ 2 | Như trên |
| 12–16 | Phương án thứ 3 | Như trên |
| 16–20 | Hỏi so sánh | Các câu **trade-off** (mục 5). Cảm ơn và kết thúc |

Nếu một phương án vượt 5 phút mà tester vẫn chưa tới màn kết thúc, ghi lại họ đang mắc ở đâu rồi nói: *“Mình chuyển sang phương án tiếp theo nhé”*. Kẹt quá lâu cũng là dữ liệu.

## 4. Lời thoại dẫn nhập

### Lời mở đầu

> “Cảm ơn bạn đã quay lại. Hôm nay mình không hỏi lại chuyện đặt vé như lần trước mà nhờ bạn thử ba phương án thiết kế cho một app đặt vé. Mình đang thử thiết kế chứ không thử bạn, nên không có thao tác nào là sai. Nếu được, bạn vừa làm vừa nói ra những gì mình đang nghĩ. Mình sẽ ít nói để không ảnh hưởng tới bạn. Mình xin phép ghi âm để ghi chép cho chính xác nhé?”

### Relevant Context Question (tối đa 2 phút)

> **“Gần đây bạn có từng gặp khó khăn khi đặt vé máy bay cho một chuyến có lịch cố định mà phân vân nên mua ngay hay chờ giá tốt hơn không?”**

- Nếu **có**: chỉ hỏi thêm một câu neo — *“Lần gần nhất là chuyến nào, lúc đó bạn đã làm gì?”* Ghi nguyên văn.
- Nếu **không**: ghi “chưa trải qua bối cảnh”. Vẫn cho thử để tìm chỗ tương tác bị gãy, nhưng **không dùng phản hồi của họ làm căn cứ cho giá trị giải pháp**.
- Không nhắc lại câu chuyện ngày 17 để gợi ý câu trả lời.

### Outcome Task (đọc nguyên văn, giống hệt cho cả A/B/C)

> **“Trong tình huống trên màn hình, bạn hãy thử dùng từng phương án để có được một vé máy bay TP.HCM → Hà Nội đến kịp trước 10:30 sáng thứ Bảy, trong ngân sách của bạn, và chốt quyết định trước 20:00 tối nay. Mua lúc nào hay có chờ không là do bạn quyết, cứ làm như bạn đang đặt vé thật. Khi màn hình báo kết thúc một phương án, bạn chuyển sang phương án tiếp theo.”**

**Không** nói các câu như: “bấm Chờ thêm để xem giá giảm”, “bật theo dõi đi”, “cấp quyền giữ chỗ ở bên phải”, “nhớ làm mới giá”.

## 5. Câu hỏi sau thao tác

### Sau mỗi phương án (khoảng 30 giây, hỏi giống nhau ở A/B/C)

1. *“Vừa rồi bạn chốt (hoặc không chốt) vào lúc nào? Điều gì khiến bạn quyết định lúc đó?”*
2. *“Lúc [thời điểm tester vừa thấy thông báo / chỗ giữ / giá mới], bạn nghĩ chiếc vé đang ở tình trạng nào?”* (kiểm tra mental model, chỉ hỏi khi tester đã đi qua khoảnh khắc đó)

### Sau cả ba phương án (trade-off, khoảng 4 phút)

1. *“Nếu ngày mai bạn phải đặt vé thật cho chuyến này, bạn sẽ dùng phương án nào?”*
2. *“Chọn phương án đó thì bạn chấp nhận bỏ qua điều gì của hai phương án còn lại?”*
3. *“Ở phương án nào bạn thấy mình phải để ý nhiều nhất? Ở phương án nào bạn thấy ít chắc chắn nhất về điều đang xảy ra?”*
4. *“Có lúc nào bạn muốn dừng hay quay lại một việc hệ thống đã làm không? Lúc đó bạn đã làm gì?”*

**Cấm hỏi:** “Bạn có thích không?”, “Phương án C tiện hơn đúng không?”, “Bạn có dùng app này không?”, “Bạn có trả tiền cho tính năng này không?”.

## 6. Observation Focus — 7 hành vi cần ghi

Ghi **hành vi trước, diễn giải sau**: ghi mốc giờ mô phỏng (19:00 / 19:10 / …), thứ tester bấm, câu họ nói nguyên văn. Nhật ký thao tác ở cuối mỗi phương án dùng để đối chiếu, không thay cho quan sát.

| # | Hành vi | Cụ thể với prototype này | A | B | C |
|---|---|---|---|---|---|
| 1 | **First Action** | Thứ bấm đầu tiên sau “Bắt đầu”: bảng chuyến (Chọn), Xem dự báo, Chờ thêm, hay ô bên phải (Sổ kiểm tra / Bật theo dõi / Cấp quyền)? | | | |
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
| Kết quả | Mua chuyến nào, giá nào, lúc mấy giờ, hay hết giờ chưa mua (lấy từ màn “Kết thúc”) |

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

Sao chép thành `feedback/<mã-SV>-P0x.md`.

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
- [ ] Nhóm đọc thử lời thoại một lần, bấm giờ xem có vừa 20 phút không
