# Lab ngày 19 — Team2 · Case 2: Săn vé tự động

**Tên nhóm:** Team2
**Case nghiên cứu:** Case 2 — Đặt vé du lịch: Săn vé tự động (kế thừa từ ngày 17)
**Thành viên:** Bùi Mạnh Linh (2A202603539) · Vũ Đức Thắng (2A202603601)

---

## Tiến độ

| Chặng | Đầu ra | Trạng thái |
|---|---|---|
| 1. Khoá giả thuyết | [Hypothesis Problem + bằng chứng + ẩn số](Chang1-KhoaGiaThuyet.md) | ✅ Qua Gate 1 |
| 2. Chọn ba Solution Options | [Option A/B/C + Comparison Contract + Distance Check](Chang2-SolutionOptions.md) | ✅ Qua Gate 2 về thiết kế |
| 3. Human–AI Design pass | [Human–AI Decision Table + Gate 3](Chang3-HumanAIDesign.md) | ✅ Qua Gate 3 |
| 4. Build ba micro-prototype | [Hướng dẫn + annotation + Gate 4](Chang4-Prototype.md) · [prototype/](prototype/index.html) | ✅ Sẵn sàng (chờ người ngoài nhóm bấm thử) |
| 5. Chuẩn bị test | [Test Prompt + Observation Focus + Quy tắc điều phối](Chang5-KichBanTest.md) | ✅ Đã soạn kịch bản |
| 6. Test với ba người | [Kế hoạch test + Group Synthesis + Gate 5](Chang6-KiemThuVaNextChange.md) · [feedback/](feedback/) | ⏳ Chờ chạy 3 phiên |

---

## Hypothesis Problem (đã khoá ở Chặng 1)

> Khi đặt vé máy bay cho một chuyến đi gắn với việc cố định (về quê, đi thi) và có thể chọn giữa hai ngày hoặc vài khung giờ, người tự đặt vé và ưu tiên chi phí gặp khó khi phải chọn chuyến rẻ nhất trong khung giờ khớp lịch và quyết định mua ngay hay chờ, bởi vì họ chỉ thấy giá ở đúng lúc đang xem và không biết giá sẽ tăng hay giảm, dẫn đến việc chốt ở lần xem đầu tiên và có thể trả cao hơn mức cần thiết hoặc phải nhận giờ bay kém thuận tiện hơn.

**Ẩn số trọng tâm cho buổi thử:** Khi có dự báo giá, có thông báo khi giá chạm ngưỡng hoặc có chỗ được giữ 15 phút, người đi có chịu chờ thay vì chốt ngay không, và họ trao quyền cho AI đến mức nào?

Chi tiết: [Chang1-KhoaGiaThuyet.md](Chang1-KhoaGiaThuyet.md) · AI hỗ trợ: [ai-support-log.md](ai-support-log.md)

---

## 4. Đóng góp của từng thành viên

### Bùi Mạnh Linh (2A202603539)

*Linh tự viết đoạn đóng góp: option phụ trách, phần đóng góp vào Human–AI Decision Table, việc hỗ trợ đồng đội.*

Sản phẩm Linh làm (đối chiếu với [ai-support-log.md](ai-support-log.md)):
- Chặng 1: [Hypothesis Problem](Chang1-KhoaGiaThuyet.md)
- Chặng 3: [Human–AI Decision Table](Chang3-HumanAIDesign.md)
- Chặng 4: mã nguồn 3 micro-prototype trong [prototype/](prototype/)
- Chặng 6: điều phối 2 phiên thử P01, P02 và viết phiếu ghi [prototype-feedback-2A202603539.md](prototype-feedback-2A202603539.md)

### Vũ Đức Thắng (2A202603601)

*Thắng điền.*

---

## 5. Dữ liệu kiểm thử & Bài học

### Phiên do Linh điều phối (P01, P02)

Chi tiết: [prototype-feedback-2A202603539.md](prototype-feedback-2A202603539.md)

| | P01 (A → B → C) | P02 (B → C → A) |
|---|---|---|
| **Có chờ không?** | A, B: không, mua V01 1.750.000 đ lúc 19:00 vì “đang gấp”. C: có, cấp quyền giữ chỗ và mua V02 1.590.000 đ | B: bật theo dõi, chờ tới khi có thông báo rồi mua V02. C: cấp quyền giữ chỗ, chờ tới khi được giữ rồi mua V02. A: mua V01 1.750.000 đ |
| **Breakdown chính** | Sau khi cấp quyền ở C: “Rồi sao nữa ta?”. Nhớ thời hạn giữ là 10 phút (thực tế 15) | “Cái AI giữ chỗ, nó là chỗ trên máy bay đúng không?” |
| **Option chọn** | B, nhưng ở lượt B không bật theo dõi | A, “đỡ thao tác hơn”, dù ở B và C đã mua được giá rẻ hơn |
| **Next Change đề xuất từ phiên** | Sau khi cấp quyền ở C, hiện trạng thái “Đang theo dõi V02 · sẽ giữ khi ≤ 1.600.000 đ · giữ 15 phút, chưa trừ tiền” | Ở màn kết quả, hiện “Rẻ hơn 160.000 đ so với giá lúc 19:00” |

### Phiên do Thắng điều phối (P03)


### Tổng hợp 3 phiên, Next Change và Still Unproven

Xem [Chang6-KiemThuVaNextChange.md](Chang6-KiemThuVaNextChange.md#4-group-feedback-synthesis-20-phút-điền-sau-3-phiên) *(cả nhóm hoàn thiện sau phiên P03)*.
