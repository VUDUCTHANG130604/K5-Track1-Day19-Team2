/* Option A — Tự quyết với dự báo (tự trị thấp).
   Người đi tự làm mới giá và tự theo dõi. AI chỉ trả dự báo khi được hỏi (dự báo nằm ở core.js). */
window.OptionModules = window.OptionModules || {};
window.OptionModules.A = {
  panel(api) {
    const { S, fmt } = api;
    const rows = S.checks.map(c =>
      `<li><span class="muted">${c.t}</span> · rẻ nhất hợp lịch: <b>${c.id} · ${fmt(c.price)}</b></li>`).join('');
    const last = S.checks[S.checks.length - 1];
    const stale = last.t !== api.now();
    return `<section class="card">
      <h3>Sổ kiểm tra giá của bạn</h3>
      <p class="hint">Hệ thống <b>không</b> theo dõi giá hộ bạn. Muốn thấy giá mới, bấm <b>“↻ Làm mới giá”</b>.</p>
      <ul>${rows}</ul>
      <p class="muted">Lần kiểm tra gần nhất: <b>${last.t}</b>.${stale ? ' Giá có thể đã thay đổi từ lúc đó.' : ''}</p>
      <button class="btn ghost" data-act="refresh">↻ Làm mới giá</button>
    </section>`;
  },
  notes: {
    expect: [
      'Đọc tình huống, bấm “Bắt đầu”, tự so sánh 4 chuyến và loại V03 (đến sau 10:30), V04 (vượt ngân sách).',
      'Có thể mở dự báo, rồi tự quyết: mua V01 ngay hoặc bấm “Chờ thêm”.',
      'Nếu chờ, tự bấm “Làm mới giá” để phát hiện V02 xuống 1.590.000 đ lúc 19:10.'
    ],
    watch: [
      'Có mở dự báo không? Đọc badge “Độ tin cậy: Trung bình” hay bỏ qua?',
      'Sau dự báo: mua ngay (giống I1) hay chờ? Lý do nói ra.',
      'Bấm “Chờ thêm” nhiều lần mà không làm mới → lỡ giá 19:10 không? Phản ứng khi thấy giá đã tăng ở màn xác nhận.',
      'Bao nhiêu lần làm mới giá (xem Nhật ký thao tác cuối bài).'
    ],
    dont: [
      'Không giải thích dự báo, độ tin cậy hay “Sổ kiểm tra giá”.',
      'Không nhắc “nhớ làm mới giá” hay “giá sẽ giảm lúc 19:10”.',
      'Không gợi ý nên mua hay chờ.'
    ]
  }
};
