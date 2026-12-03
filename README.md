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
