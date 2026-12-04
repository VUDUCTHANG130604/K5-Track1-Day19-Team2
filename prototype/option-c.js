/* Option C — Tự giữ chỗ trong 15 phút (tự trị cao).
   Người đi cấp quyền trước (Ask). Khi giá chạm ngưỡng và hãng hỗ trợ, luật tự giữ 1 chỗ trong 15 phút (Act).
   Không trừ tiền, không tự mua (Don't Act). Người đi mua, nhả ngay hoặc để tự hết hạn. */
(function () {
  const M = {
    init(api) {
      api.S.c = { granted: false, th: api.FX.target, hold: null, tried: {}, event: null, used: false };
    },

    check(api) {
      const c = api.S.c;
      if (!c.granted || c.hold) return;
      const matches = api.FX.flights
        .filter(f => api.fits(f) && api.price(f) <= c.th)
        .sort((a, b) => (b.holdable - a.holdable) || (api.price(a) - api.price(b)));
      let failure = null;
      for (const f of matches) {
        const price = api.price(f);
        const hasSeats = f.seats > 0;
        const key = `${f.id}@${price}@${hasSeats}`;
        if (c.tried[key]) continue;
        c.tried[key] = true;
        if (f.holdable && hasSeats) {
          c.hold = { id: f.id, price, at: api.now(), until: api.nowMin() + 15 };
          c.event = { type: 'held', id: f.id, t: api.now() };
          api.log(`Hệ thống giữ chỗ ${f.id} · ${api.fmt(c.hold.price)} đến ${api.toHM(c.hold.until)}`);
          return;
        }
        const reason = hasSeats ? 'hãng không hỗ trợ giữ chỗ' : 'chuyến bay đã hết chỗ';
        if (!failure) failure = { type: 'fail', id: f.id, t: api.now(), reason };
        api.log(`Giữ chỗ thất bại ${f.id} (${reason})`);
      }
      if (failure) {
        c.event = failure;
        api.refresh({ automatic: true });
      }
    },

    endHold(api, type) {
      const c = api.S.c;
      const id = c.hold.id;
      c.hold = null; c.granted = false; c.used = true;
      c.event = type ? { type, id, t: api.now() } : null;
    },

    onTick(api) {
      const c = api.S.c;
      if (c.hold && api.nowMin() >= c.hold.until) {
        const { id, until } = c.hold;
        api.log(`Chỗ giữ ${id} tự nhả lúc ${api.toHM(until)}`);
        M.endHold(api, 'expired');
        if (api.S.view === 'confirm' && api.S.sel === id) {
          api.S.sel = null;
          api.S.ref = null;
          api.S.view = 'main';
        }
        api.refresh({ automatic: true });
      }
      M.check(api);
    },

    holdFor(id, api) {
      const c = api.S.c;
      if (!c.hold || c.hold.id !== id) return null;
      return { price: c.hold.price, until: api.toHM(c.hold.until) };
    },

    onFinish(api) {
      if (api.S.c.hold) {
        if (!api.S.outcome.viaHold) api.log(`Nhả chỗ ${api.S.c.hold.id} khi kết thúc lượt`);
        M.endHold(api, null);
      }
    },

    banner(api) {
      const e = api.S.c.event;
      if (!e) return '';
      if (e.type === 'held' && api.S.c.hold) {
        const h = api.S.c.hold;
        return `<div class="banner ok">📌 <b>${e.t} · Đã giữ chỗ ${h.id} · ${api.fmt(h.price)}</b>, giữ đến ${api.toHM(h.until)}.
          Chưa trừ tiền, bạn quyết định có mua hay không.
          <div><button class="btn small" data-act="c-view">Xem chỗ đã giữ</button>
          <button class="btn ghost small" data-act="c-ack">Đóng</button></div></div>`;
      }
      if (e.type === 'fail') {
        return `<div class="banner warn" role="status">⚠ <b>${e.t} · Giữ chỗ thất bại (${e.id}):</b> ${e.reason}. Bạn chưa thanh toán.
          Bạn có thể tự chọn trong bảng giá. <button class="btn ghost small" data-act="c-ack">Đã hiểu</button></div>`;
      }
      if (e.type === 'expired') {
        return `<div class="banner warn" role="status">⏱ <b>Chỗ giữ ${e.id} đã hết hạn.</b> Bạn chưa thanh toán.
          Bảng giá bên dưới đã được cập nhật. <button class="btn ghost small" data-act="c-ack">Đóng</button></div>`;
      }
      if (e.type === 'released') {
        return `<div class="banner info">Đã nhả chỗ ${e.id}. Không trừ tiền. <button class="btn ghost small" data-act="c-ack">Đóng</button></div>`;
      }
      return '';
    },

    scope(api, editable) {
      const c = api.S.c;
      const th = editable
        ? `<input type="number" step="10000" min="0" value="${c.th}" data-input="c-th" aria-label="Ngưỡng giá"> đ`
        : `<b>${api.fmt(c.th)}</b>`;
      return `<ul class="checklist">
        <li>Chuyến TP.HCM → Hà Nội, khởi hành T6 18:00–22:00 hoặc T7 từ 06:00, đến trước 10:30 T7</li>
        <li>Tổng giá ≤ ${th}</li>
        <li>Giữ <b>tối đa 1 chỗ</b>, trong <b>15 phút</b>, rồi tự nhả</li>
        <li><b>Không trừ tiền.</b> <b>Không tự mua vé</b>: bạn quyết định mua.</li>
        <li class="limit">Chỉ giữ được khi chuyến còn chỗ và hãng hỗ trợ giữ chỗ.</li>
        <li>Quyền hết hạn lúc 20:00</li>
      </ul>`;
    },

    panel(api) {
      const c = api.S.c;
      if (c.hold) {
        const h = c.hold;
        const f = api.flight(h.id);
        const left = h.until - api.nowMin();
        return `<section class="card">
          <h3>Giữ chỗ tự động</h3>
          <div class="status on">● Đang giữ chỗ cho bạn</div>
          <p>${api.flightLine(f)}</p>
          <div class="compare">
            <div class="hold"><span class="muted">Giá giữ (lúc ${h.at})</span><br><b>${api.fmt(h.price)}</b></div>
            <div><span class="muted">Giá công khai hiện tại</span><br><b>${api.fmt(api.price(f))}</b></div>
          </div>
          <p>Giữ đến <b>${api.toHM(h.until)}</b> · <span class="countdown">còn ${left} phút</span></p>
          <p class="muted">Khớp phạm vi bạn đã duyệt: đúng chặng · hợp khung giờ · đến trước 10:30 · ≤ ${api.fmt(c.th)}. Chưa trừ tiền.</p>
          <button class="btn" data-act="c-view">Xem và quyết định</button>
          <button class="btn danger" data-act="c-release">Nhả chỗ ngay</button>
        </section>`;
      }
      if (c.granted) {
        return `<section class="card">
          <h3>Giữ chỗ tự động</h3>
          <div class="status on" role="status">Đang theo dõi vé đến ${api.fmt(c.th)}.</div>
          <p>Khi có vé phù hợp, hệ thống giữ vé ở mức giá đó trong 15 phút. Bạn xác nhận thì mới mua.</p>
          ${M.scope(api, true)}
          <button class="btn danger" data-act="c-revoke">Thu hồi quyền giữ chỗ</button>
        </section>`;
      }
      return `<section class="card">
        <h3>Giữ chỗ tự động</h3>
        <div class="status off">○ ${c.used ? 'Quyền giữ chỗ đã kết thúc' : 'Chưa cấp quyền'}</div>
        <p>Cho phép hệ thống tự giữ chỗ khi có vé trong phạm vi sau:</p>
        ${M.scope(api, true)}
        <button class="btn" data-act="c-grant">${c.used ? 'Cấp quyền lại' : 'Cấp quyền giữ chỗ'}</button>
      </section>`;
    },

    actions: {
      'c-grant'(el, api) {
        const c = api.S.c;
        c.granted = true; c.event = null;
        c.tried = {};
        api.log(`Cấp quyền giữ chỗ · ngưỡng ${api.fmt(c.th)}`);
        M.check(api);
      },
      'c-revoke'(el, api) {
        const c = api.S.c;
        c.granted = false;
        api.log('Thu hồi quyền giữ chỗ');
        api.toast('Đã thu hồi quyền giữ chỗ.', () => {
          c.granted = true;
          api.log('Hoàn tác: cấp lại quyền giữ chỗ');
          M.check(api);
          api.render();
        });
      },
      'c-view'(el, api) {
        const c = api.S.c;
        if (!c.hold) return;
        if (c.event && c.event.type === 'held') c.event = null;
        api.log(`Xem chỗ đã giữ ${c.hold.id}`);
        api.S.sel = c.hold.id;
        api.S.ref = { label: `Giá lúc giữ (${c.hold.at})`, price: c.hold.price };
        api.S.view = 'confirm';
      },
      'c-release'(el, api) {
        const c = api.S.c;
        if (!c.hold) return;
        if (!window.confirm(`Nhả chỗ ${c.hold.id} giá ${api.fmt(c.hold.price)}? Bạn sẽ không giữ được mức giá này nữa.`)) return;
        api.log(`Nhả chỗ ${c.hold.id}`);
        M.endHold(api, 'released');
        api.refresh({ automatic: true });
      },
      'c-ack'(el, api) {
        api.S.c.event = null;
      }
    },

    inputs: {
      'c-th'(v, api) {
        const n = parseInt(v, 10);
        if (n > 0) {
          api.S.c.th = n;
          api.log(`Sửa ngưỡng giữ chỗ → ${api.fmt(n)}`);
          M.check(api);
        }
      }
    },

    notes: {
      expect: [
        'Đọc tình huống, đọc checklist phạm vi quyền và tự quyết có cấp quyền giữ chỗ không.',
        'Nếu cấp quyền rồi bấm “Chờ thêm”: thấy “Đã giữ chỗ V02 · 1.590.000 đ” lúc 19:10, mở và xác nhận mua.',
        'Hoặc nhả chỗ / để hết hạn lúc 19:25 rồi quay về bảng giá (V01 vẫn còn).'
      ],
      watch: [
        'Có đọc checklist (không trừ tiền, không tự mua) trước khi cấp quyền không? Do dự bao lâu?',
        'Có nói/nghĩ là “đã mua rồi” khi thấy chỗ giữ không?',
        'Sau 19:18: có nhận ra giá giữ 1.590.000 đ rẻ hơn giá công khai 1.890.000 đ không? Phản ứng với đồng hồ đếm ngược.',
        'Có dùng “Thu hồi quyền” / “Nhả chỗ ngay” không? Có để chỗ tự hết hạn không?'
      ],
      dont: [
        'Không giải thích “giữ chỗ”, “cấp quyền”, “không trừ tiền” hay đồng hồ đếm ngược.',
        'Không trấn an kiểu “yên tâm, nó chưa mua đâu”.',
        'Không nhắc thời hạn 15 phút hay nút nhả chỗ.'
      ]
    }
  };

  window.OptionModules = window.OptionModules || {};
  window.OptionModules.C = M;
})();
