/* Phần dùng chung (70%) cho cả ba option: bối cảnh, dữ liệu giả lập, đồng hồ mô phỏng,
   bảng chuyến bay, dự báo AI, màn xác nhận mua và màn kết quả.
   Phần riêng (30%) nằm trong option-a.js / option-b.js / option-c.js. */
(function () {
  'use strict';

  const P = new URLSearchParams(location.search);
  const OPT = (P.get('opt') || 'A').toUpperCase();
  const rawOrder = (P.get('order') || '').toUpperCase();
  const ORDER = /^[ABC]{3}$/.test(rawOrder) ? rawOrder : '';
  const IDX = Math.min(2, Math.max(0, parseInt(P.get('i') || '0', 10) || 0));
  const NOTES = P.get('notes') === '1';

  // ---- Data fixture (dữ liệu mô phỏng, giống hệt nhau ở A/B/C) ----
  const FX = {
    steps: ['19:00', '19:10', '19:18', '19:25', '20:00'],
    budget: 1850000,
    target: 1600000,
    latestArrival: '10:30',
    flights: [
      { id: 'V01', day: 'T6', dayLabel: 'Thứ Sáu', dep: '19:00', arr: '21:10', seats: 5, holdable: false,
        prices: [1750000, 1750000, 1750000, 1750000, 1750000] },
      { id: 'V02', day: 'T7', dayLabel: 'Thứ Bảy', dep: '06:15', arr: '08:25', seats: 3, holdable: true,
        prices: [1800000, 1590000, 1890000, 1890000, 1890000] },
      { id: 'V03', day: 'T7', dayLabel: 'Thứ Bảy', dep: '09:10', arr: '11:20', seats: 4, holdable: false,
        prices: [1390000, 1390000, 1390000, 1390000, 1390000] },
      { id: 'V04', day: 'T6', dayLabel: 'Thứ Sáu', dep: '20:00', arr: '22:10', seats: 6, holdable: false,
        prices: [1930000, 1930000, 1930000, 1930000, 1930000] }
    ],
    // Lịch sử giá 14 ngày (mô phỏng) — căn cứ hiển thị cho dự báo
    history: [1950000, 1890000, 1920000, 1860000, 1800000, 1750000, 1820000,
              1690000, 1640000, 1720000, 1780000, 1610000, 1700000, 1800000]
  };

  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const toHM = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const fmt = n => n.toLocaleString('vi-VN') + ' đ';

  const S = {
    step: 0, seenStep: 0, view: 'intro', sel: null, ref: null,
    outcome: null, forecastAt: null, checks: [], log: []
  };

  const Opt = (window.OptionModules || {})[OPT] || {};

  const api = {
    S, FX, OPT, fmt, toMin, toHM,
    now: () => FX.steps[S.step],
    nowMin: () => toMin(FX.steps[S.step]),
    flight: id => FX.flights.find(f => f.id === id),
    price: (f, step) => f.prices[step === undefined ? S.step : step],
    fits: f => f.day === 'T6'
      ? toMin(f.dep) >= toMin('18:00') && toMin(f.dep) <= toMin('22:00')
      : toMin(f.dep) >= toMin('06:00') && toMin(f.arr) <= toMin(FX.latestArrival),
    flightLine: f => `<b>${f.id}</b> · ${f.dayLabel} ${f.dep} → ${f.arr}`,
    log, render, toast, openConfirm, refresh
  };

  function log(msg) {
    S.log.push({ t: api.now(), msg });
  }

  function cheapestFit(step) {
    const list = FX.flights.filter(api.fits).sort((a, b) => api.price(a, step) - api.price(b, step));
    return list[0];
  }

  function refresh({ automatic = false } = {}) {
    S.seenStep = S.step;
    if (automatic) {
      log('Hệ thống làm mới bảng giá');
      return;
    }
    const f = cheapestFit(S.step);
    S.checks.push({ t: api.now(), id: f.id, price: api.price(f) });
    log('Làm mới bảng giá');
  }

  function openConfirm(id, ref) {
    S.sel = id;
    S.ref = ref || null;
    S.view = 'confirm';
    log(`Mở màn xác nhận ${id}`);
    render();
  }

  // ---- Toast + Undo ----
  let toastTimer = null;
  function toast(msg, undoFn) {
    const old = document.querySelector('.toast');
    if (old) old.remove();
    clearTimeout(toastTimer);
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>${msg}</span>` + (undoFn ? '<button type="button">Hoàn tác</button>' : '');
    document.body.appendChild(el);
    if (undoFn) el.querySelector('button').onclick = () => { el.remove(); clearTimeout(toastTimer); undoFn(); };
    toastTimer = setTimeout(() => el.remove(), 5000);
  }

  // ---- Views ----
  function topbar() {
    const prog = ORDER ? ` · ${IDX + 1}/3` : '';
    return `<header class="topbar">
      <span class="brand">✈ Đặt vé · TP.HCM → Hà Nội</span>
      <span class="opt-badge">Phương án ${OPT}${prog}</span>
      <span>
        <button class="btn ghost small" data-act="reset">↺ Làm lại phương án này</button>
        <a class="btn ghost small" href="${homeHref()}">⌂ Màn bắt đầu</a>
      </span>
    </header>`;
  }

  function homeHref() { return 'index.html' + (NOTES ? '?notes=1' : ''); }

  function contextCard(full) {
    if (full) {
      return `<section class="card">
        <h2>Tình huống</h2>
        <p>Hôm nay là <b>tối thứ Năm, 19:00</b>. Bạn cần bay một chiều <b>TP.HCM → Hà Nội</b> để đi thi lúc <b>13:00 thứ Bảy</b>.</p>
        <ul>
          <li>Bạn có thể bay <b>tối thứ Sáu (18:00–22:00)</b> hoặc <b>sáng thứ Bảy (từ 06:00)</b>, nhưng phải <b>đến Hà Nội trước 10:30 thứ Bảy</b>.</li>
          <li>Ngân sách tối đa <b>1.850.000 đ</b>. Bạn mong mua được khoảng <b>1.600.000 đ</b>.</li>
          <li>Bạn cần quyết định <b>trước 20:00 tối nay</b>.</li>
        </ul>
        <h2>Nhiệm vụ</h2>
        <p>Hãy đặt vé như bạn sẽ làm thật. Bạn có thể mua ngay hoặc chờ.</p>
        <p class="muted">Thời gian trong bài là giờ mô phỏng: bấm <b>“⏩ Chờ thêm”</b> để thời gian trôi tới mốc tiếp theo.
        Mọi chuyến bay, giá vé và thanh toán đều là giả lập, không có tiền thật.</p>
        <button class="btn" data-act="start">Bắt đầu</button>
      </section>`;
    }
    return `<section class="card task">
      <h3>Nhiệm vụ của bạn</h3>
      <ul>
        <li>Một chiều TP.HCM → Hà Nội, đi thi 13:00 thứ Bảy</li>
        <li>Bay tối T6 (18:00–22:00) hoặc sáng T7 (từ 06:00), <b>đến trước 10:30 T7</b></li>
        <li>Ngân sách tối đa <b>1.850.000 đ</b> · mong muốn khoảng 1.600.000 đ</li>
        <li>Quyết định <b>trước 20:00</b></li>
      </ul>
    </section>`;
  }

  function clockBar() {
    const last = S.step === FX.steps.length - 1;
    const next = last ? '' : FX.steps[S.step + 1];
    return `<div class="clock">
      <span>🕖 Giờ mô phỏng: <b>Thứ Năm ${api.now()}</b> · Hạn quyết định: 20:00</span>
      <span>
        <button class="btn small" data-act="wait" ${last ? 'disabled' : ''}>⏩ Chờ thêm (tới ${next})</button>
        <button class="btn small" data-act="finish-without-buy">Kết thúc lượt · chưa mua</button>
      </span>
    </div>`;
  }

  function sparkline(vals) {
    const w = 280, h = 64, pad = 6;
    const min = Math.min(...vals), max = Math.max(...vals);
    const pts = vals.map((v, i) => {
      const x = pad + i * (w - 2 * pad) / (vals.length - 1);
      const y = pad + (max - v) * (h - 2 * pad) / (max - min);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    return `<svg width="${w}" height="${h}" role="img" aria-label="Lịch sử giá 14 ngày">
      <polyline fill="none" stroke="#1d4ed8" stroke-width="2" points="${pts}"/></svg>
      <div class="muted">14 ngày qua: thấp nhất ${fmt(min)} · cao nhất ${fmt(max)}</div>`;
  }

  function forecastBlock() {
    if (!S.forecastAt) {
      return `<section class="card"><button class="btn ghost" data-act="forecast">✨ Xem dự báo giá (AI)</button>
        <span class="muted">Dự đoán dựa trên lịch sử giá, không phải cam kết.</span></section>`;
    }
    return `<section class="card forecast">
      <div class="table-head"><h3>✨ Dự báo giá (AI)</h3><span class="badge warn">Độ tin cậy: Trung bình</span></div>
      <p>Một chuyến hợp lịch <b>có thể</b> xuống gần <b>1.600.000 đ</b> trước 20:00. Giá cũng có thể giữ nguyên hoặc tăng.</p>
      ${sparkline(FX.history)}
      <p class="muted">Căn cứ: lịch sử giá chặng TP.HCM → Hà Nội cùng thứ trong tuần (dữ liệu mô phỏng).
      Dự báo lúc <b>${S.forecastAt}</b>, không tự cập nhật. Đây không phải cam kết về giá.</p>
      <button class="btn ghost small" data-act="forecast-close">Đóng dự báo</button>
    </section>`;
  }

  function flightTable() {
    const rows = FX.flights.map(f => `<tr>
        <td><b>${f.id}</b></td>
        <td>${f.dayLabel}</td>
        <td>${f.dep} → ${f.arr}</td>
        <td class="num">${fmt(api.price(f, S.seenStep))}</td>
        <td>${f.seats}</td>
        <td>${f.seats > 0
          ? `<button class="btn small" data-act="select" data-id="${f.id}">Chọn</button>`
          : '<span class="muted">Hết chỗ</span>'}</td>
      </tr>`).join('');
    return `<section class="card">
      <div class="table-head">
        <h3>Chuyến bay TP.HCM → Hà Nội · 1 hành khách</h3>
        <span><span class="muted">Giá cập nhật lúc <b>${FX.steps[S.seenStep]}</b></span>
        <button class="btn ghost small" data-act="refresh">↻ Làm mới giá</button></span>
      </div>
      <table>
        <thead><tr><th>Chuyến</th><th>Ngày</th><th>Giờ bay</th><th>Tổng giá</th><th>Chỗ còn</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="muted">Tổng giá đã gồm thuế phí.</p>
    </section>`;
  }

  function mainView() {
    return `${clockBar()}
      ${Opt.banner ? Opt.banner(api) : ''}
      <div class="grid">
        <div>${contextCard(false)}${flightTable()}${forecastBlock()}</div>
        <div>${Opt.panel ? Opt.panel(api) : ''}</div>
      </div>`;
  }

  function confirmView() {
    const f = api.flight(S.sel);
    const cur = api.price(f);
    const hold = Opt.holdFor ? Opt.holdFor(f.id, api) : null;
    const pay = hold ? hold.price : cur;
    const soldOut = !hold && f.seats <= 0;
    const fits = api.fits(f);
    const inBudget = pay <= FX.budget;
    let change = '';
    if (S.ref && S.ref.price !== cur && !hold) {
      const up = cur > S.ref.price;
      change = `<div class="banner ${up ? 'warn' : 'ok'}">Giá ${f.id} đã ${up ? 'tăng' : 'giảm'} ${fmt(Math.abs(cur - S.ref.price))} so với ${S.ref.label.toLowerCase()}.
        ${up && cur > FX.budget ? '<b>Giá hiện tại vượt ngân sách 1.850.000 đ.</b>' : ''}</div>`;
    }
    return `${clockBar()}
      <section class="card">
        <h2>Xác nhận chuyến bay</h2>
        <p>${api.flightLine(f)} · 1 hành khách · Còn ${f.seats} chỗ</p>
        ${change}
        <div class="compare">
          ${S.ref ? `<div><span class="muted">${S.ref.label}</span><br><b>${fmt(S.ref.price)}</b></div>` : ''}
          <div><span class="muted">Giá công khai hiện tại (${api.now()})</span><br><b>${fmt(cur)}</b></div>
          ${hold ? `<div class="hold"><span class="muted">Giá đang giữ cho bạn · đến ${hold.until}</span><br><b>${fmt(hold.price)}</b></div>` : ''}
        </div>
        <ul class="checklist">
          <li>Đúng chặng TP.HCM → Hà Nội, một chiều</li>
          <li class="${fits ? '' : 'no'}">${fits ? 'Hợp khung giờ và đến trước 10:30 thứ Bảy' : 'Không hợp khung giờ hoặc đến sau 10:30 thứ Bảy'}</li>
          <li class="${inBudget ? '' : 'no'}">${inBudget ? 'Trong ngân sách 1.850.000 đ' : 'Vượt ngân sách 1.850.000 đ'}</li>
        </ul>
        ${soldOut ? '<p class="banner warn">Chuyến bay đã hết chỗ.</p>' : ''}
        <button class="btn" data-act="buy"${soldOut ? ' disabled' : ''}>Xác nhận mua · ${fmt(pay)}</button>
        <button class="btn ghost" data-act="back">← Về bảng giá</button>
        <p class="muted">Mua giả lập, không trừ tiền thật.</p>
      </section>`;
  }

  function nextNav() {
    const notes = NOTES ? '&notes=1' : '';
    if (ORDER && IDX < 2) {
      const nx = ORDER[IDX + 1];
      return `<a class="btn" href="app.html?opt=${nx}&order=${ORDER}&i=${IDX + 1}${notes}">Sang phương án tiếp theo (${nx}) →</a>`;
    }
    return `<a class="btn" href="${homeHref()}">${ORDER ? 'Hoàn tất · về màn bắt đầu' : '⌂ Về màn bắt đầu'}</a>`;
  }

  function resultView() {
    const o = S.outcome;
    let body;
    if (o.type === 'buy') {
      const f = api.flight(o.id);
      body = `<div class="banner ok"><b>Bạn đã xác nhận mua (giả lập)</b></div>
        <p>${api.flightLine(f)} · <b>${fmt(o.price)}</b> · xác nhận lúc ${o.at}${o.viaHold ? ' · dùng chỗ đã giữ' : ''}</p>
        <ul class="checklist">
          <li class="${api.fits(f) ? '' : 'no'}">${api.fits(f) ? 'Hợp khung giờ, đến trước 10:30' : 'Không hợp khung giờ'}</li>
          <li class="${o.price <= FX.budget ? '' : 'no'}">${o.price <= FX.budget ? 'Trong ngân sách' : 'Vượt ngân sách'}</li>
        </ul>`;
    } else if (o.type === 'decline') {
      body = `<div class="banner info"><b>Bạn đã kết thúc lượt lúc ${o.at}.</b> Bạn chưa mua vé trong phương án này.</div>`;
    } else {
      body = `<div class="banner warn"><b>Đã 20:00 · hết thời gian quyết định.</b> Bạn chưa mua vé trong phương án này.</div>`;
    }
    const logRows = S.log.map(l => `<div>[${l.t}] ${l.msg}</div>`).join('');
    return `<section class="card">
        <h2>Kết thúc phương án ${OPT}</h2>
        ${body}
        ${nextNav()}
        <button class="btn ghost" data-act="reset">↺ Làm lại phương án này</button>
      </section>
      <section class="card">
        <details><summary>Nhật ký thao tác (dành cho người điều phối)</summary>
          <div class="log">${logRows}</div></details>
      </section>`;
  }

  function notesPanel() {
    if (!NOTES || !Opt.notes) return '';
    const n = Opt.notes;
    const li = arr => '<ul>' + arr.map(x => `<li>${x}</li>`).join('') + '</ul>';
    return `<aside class="notes">
      <h3>THÔNG TIN KIỂM THỬ · OPTION ${OPT}</h3>
      <p class="muted">Chỉ người điều phối xem. Tắt bằng cách bỏ <code>notes=1</code> khỏi đường link.</p>
      <h4>Kỳ vọng hành vi của tester</h4>${li(n.expect)}
      <h4>Điểm nóng cần quan sát</h4>${li(n.watch)}
      <h4>Cấm giải thích mớm lời</h4>${li(n.dont)}
    </aside>`;
  }

  function render() {
    document.title = `Phương án ${OPT} · Đặt vé`;
    document.body.classList.toggle('with-notes', NOTES && !!Opt.notes);
    let view;
    if (S.view === 'intro') view = contextCard(true);
    else if (S.view === 'confirm') view = confirmView();
    else if (S.view === 'result') view = resultView();
    else view = mainView();
    document.getElementById('app').innerHTML = topbar() + `<main class="wrap">${view}</main>` + notesPanel();
  }

  // ---- Actions ----
  function finish(outcome, message) {
    S.outcome = outcome;
    log(message);
    if (Opt.onFinish) Opt.onFinish(api);
    S.view = 'result';
  }

  function advance() {
    if (S.step >= FX.steps.length - 1) return;
    S.step++;
    log(`Chờ thêm → ${api.now()}`);
    if (Opt.onTick) Opt.onTick(api);
    if (S.step === FX.steps.length - 1 && !S.outcome) {
      finish({ type: 'timeout' }, 'Hết giờ, chưa mua');
    }
  }

  const coreActions = {
    start() { S.view = 'main'; log('Bắt đầu'); },
    reset() { location.reload(); },
    wait() { advance(); },
    'finish-without-buy'() {
      if (S.view !== 'main' && S.view !== 'confirm') return;
      finish({ type: 'decline', at: api.now() }, 'Chủ động kết thúc lượt, chưa mua');
    },
    refresh() { refresh(); },
    forecast() { S.forecastAt = api.now(); log('Mở dự báo giá'); },
    'forecast-close'() { S.forecastAt = null; log('Đóng dự báo giá'); },
    select(el) {
      const f = api.flight(el.dataset.id);
      S.sel = f.id;
      S.ref = { label: `Giá trong bảng (cập nhật lúc ${FX.steps[S.seenStep]})`, price: api.price(f, S.seenStep) };
      S.view = 'confirm';
      log(`Chọn ${f.id} từ bảng giá (giá trong bảng ${fmt(S.ref.price)})`);
    },
    back() { S.view = 'main'; log('Quay lại bảng giá'); },
    buy() {
      if (S.view !== 'confirm') return;
      const f = api.flight(S.sel);
      const hold = Opt.holdFor ? Opt.holdFor(f.id, api) : null;
      if (!hold && f.seats <= 0) return;
      const price = hold ? hold.price : api.price(f);
      finish({ type: 'buy', id: f.id, price, at: api.now(), viaHold: !!hold }, `Xác nhận mua ${f.id} · ${fmt(price)}`);
    }
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    if (coreActions[act]) coreActions[act](el);
    else if (Opt.actions && Opt.actions[act]) Opt.actions[act](el, api);
    else return;
    render();
  });

  document.addEventListener('change', e => {
    const el = e.target.closest('[data-input]');
    if (!el || !Opt.inputs || !Opt.inputs[el.dataset.input]) return;
    Opt.inputs[el.dataset.input](el.value, api);
    render();
  });

  // ---- Init ----
  const f0 = cheapestFit(0);
  S.checks.push({ t: FX.steps[0], id: f0.id, price: api.price(f0, 0) });
  if (Opt.init) Opt.init(api);
  render();
})();
