/* Option B — Theo dõi và báo giá (tự trị trung bình).
   Luật theo dõi chạy thay người đi và gửi thông báo khi giá chạm ngưỡng. Người đi tự mở, kiểm tra và mua. */
(function () {
  const M = {
    init(api) {
      api.S.b = { on: false, everOn: false, th: api.FX.target, since: null, sent: {}, notes: [] };
    },

    check(api) {
      const b = api.S.b;
      if (!b.on) return;
      api.FX.flights.forEach(f => {
        const p = api.price(f);
        const key = f.id + '@' + p;
        if (api.fits(f) && p <= b.th && !b.sent[key]) {
          b.sent[key] = true;
          b.notes.unshift({ id: f.id, price: p, th: b.th, t: api.now(), status: 'new' });
          api.log(`Hệ thống gửi thông báo: ${f.id} ${api.fmt(p)}`);
        }
      });
    },

    onTick(api) { M.check(api); },

    noticeCard(api, n, i) {
      const f = api.flight(n.id);
      const btns = n.status === 'dismissed'
        ? '<span class="muted">Đã bỏ qua</span> '
        : '';
      return `<div class="notice ${n.status === 'new' ? 'new' : ''}">
        <div class="notice-h">🔔 ${n.t} · Giá chạm ngưỡng của bạn</div>
        <div>${api.flightLine(f)} · <b>${api.fmt(n.price)}</b> ≤ ${api.fmt(n.th)}</div>
        <div class="muted">Khớp: đúng chặng · hợp khung giờ · đến trước 10:30 · dưới ngưỡng.
          <b>Giá lúc ${n.t}</b>, có thể đã thay đổi.</div>
        ${btns}<button class="btn small" data-act="b-open" data-n="${i}">Mở</button>
        ${n.status === 'new' ? `<button class="btn ghost small" data-act="b-dismiss" data-n="${i}">Bỏ qua</button>` : ''}
      </div>`;
    },

    banner(api) {
      const b = api.S.b;
      const i = b.notes.findIndex(n => n.status === 'new');
      if (i < 0) return '';
      return `<div class="banner info"><span class="badge info">Thông báo mới</span>${M.noticeCard(api, b.notes[i], i)}</div>`;
    },

    rule(api) {
      const b = api.S.b;
      return `<div class="rule">Báo khi có chuyến <b>TP.HCM → Hà Nội</b>, khởi hành <b>T6 18:00–22:00</b> hoặc <b>T7 từ 06:00</b>,
        đến trước <b>10:30 T7</b>, tổng giá ≤
        <input type="number" step="10000" min="0" value="${b.th}" data-input="b-th" aria-label="Ngưỡng giá"> đ.
        Theo dõi đến <b>20:00</b>.</div>`;
    },

    panel(api) {
      const b = api.S.b;
      const limits = `<ul class="checklist">
          <li class="limit">Thông báo chỉ báo giá, <b>không giữ chỗ</b>.</li>
          <li class="limit">Giá có thể thay đổi trước khi bạn mở thông báo.</li>
        </ul>`;
      if (!b.on) {
        return `<section class="card">
          <h3>Theo dõi giá</h3>
          <div class="status off">○ ${b.everOn ? 'Đã tắt theo dõi' : 'Chưa bật theo dõi'}</div>
          ${M.rule(api)}${limits}
          <button class="btn" data-act="b-on">Bật theo dõi</button>
          ${M.list(api)}
        </section>`;
      }
      return `<section class="card">
        <h3>Theo dõi giá</h3>
        <div class="status on">● Đang theo dõi từ ${b.since} · đến 20:00</div>
        ${M.rule(api)}${limits}
        <button class="btn danger" data-act="b-off">Tắt theo dõi</button>
        ${M.list(api)}
      </section>`;
    },

    list(api) {
      const b = api.S.b;
      if (!b.everOn) return '';
      const items = b.notes.length
        ? b.notes.map((n, i) => M.noticeCard(api, n, i)).join('')
        : '<p class="muted">Chưa có thông báo.</p>';
      return `<h4>Thông báo</h4>${items}`;
    },

    actions: {
      'b-on'(el, api) {
        const b = api.S.b;
        b.on = true; b.everOn = true; b.since = api.now();
        api.log(`Bật theo dõi · ngưỡng ${api.fmt(b.th)}`);
        M.check(api);
      },
      'b-off'(el, api) {
        const b = api.S.b;
        b.on = false;
        api.log('Tắt theo dõi');
        api.toast('Đã tắt theo dõi giá.', () => {
          b.on = true;
          api.log('Hoàn tác: bật lại theo dõi');
          M.check(api);
          api.render();
        });
      },
      'b-open'(el, api) {
        const n = api.S.b.notes[+el.dataset.n];
        n.status = 'opened';
        api.log(`Mở thông báo ${n.id} (báo lúc ${n.t})`);
        api.S.sel = n.id;
        api.S.ref = { label: `Giá lúc báo (${n.t})`, price: n.price };
        api.S.view = 'confirm';
      },
      'b-dismiss'(el, api) {
        const n = api.S.b.notes[+el.dataset.n];
        n.status = 'dismissed';
        api.log(`Bỏ qua thông báo ${n.id}`);
      }
    },

    inputs: {
      'b-th'(v, api) {
        const n = parseInt(v, 10);
        if (n > 0) {
          api.S.b.th = n;
          api.log(`Sửa ngưỡng theo dõi → ${api.fmt(n)}`);
          M.check(api);
        }
      }
    },

    notes: {
      expect: [
        'Đọc tình huống, thấy ô “Theo dõi giá” và tự quyết có bật theo dõi không.',
        'Nếu bật rồi bấm “Chờ thêm”: thấy thông báo lúc 19:10, bấm “Mở”, xác nhận mua V02 1.590.000 đ.',
        'Nếu chờ tiếp qua 19:18 mới mở: thấy giá đã lên 1.890.000 đ (vượt ngân sách) và quay về bảng giá.'
      ],
      watch: [
        'Có bật theo dõi không, có sửa ngưỡng không? Hay mua V01 ngay?',
        'Khi thông báo hiện: mở ngay hay tiếp tục chờ? Có hiểu nhầm thông báo = đã giữ vé không (nói “được giữ rồi”…)?',
        'Có đọc dòng “Giá lúc 19:10, có thể đã thay đổi” và hai dòng giới hạn không?',
        'Phản ứng khi giá đã tăng ở màn xác nhận: thất vọng, quay về bảng, chọn V01?'
      ],
      dont: [
        'Không giải thích “ngưỡng”, “theo dõi” hay thông báo khác gì giữ chỗ.',
        'Không nhắc bật theo dõi, không nhắc mở thông báo nhanh.',
        'Không giải thích nút “Tắt theo dõi” / “Hoàn tác”.'
      ]
    }
  };

  window.OptionModules = window.OptionModules || {};
  window.OptionModules.B = M;
})();
