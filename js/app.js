// Giao diện + điều phối phòng chơi
(function () {
  const D = window.GAME_DATA, E = window.Engine;
  const $app = document.getElementById('app');
  const CARD = {};
  ['char', 'loc', 'weap', 'vision'].forEach(c => D[c].forEach(x => { CARD[x.id] = Object.assign({ cat: c }, x); }));
  const RATIO = { char: 'r23', loc: 'r32', weap: 'r11', vision: 'r23' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Ảnh: ưu tiên file trong assets/, nếu không có thì dùng link Higgsfield ----------
  const SHEET = {};
  Object.entries(D.sheets).forEach(([k, s]) => SHEET[k] = s.remote);
  function probeLocal() {
    return new Promise(res => {
      const img = new Image();
      img.onload = () => { Object.entries(D.sheets).forEach(([k, s]) => SHEET[k] = s.local); res(true); };
      img.onerror = () => res(false);
      img.src = D.sheets.char1.local + '?probe=' + Date.now();
      setTimeout(() => res(false), 2500);
    });
  }
  const RATIO_NUM = { r23: 2 / 3, r32: 3 / 2, r11: 1 };
  function art(id, extra = '') {
    const c = CARD[id]; if (!c) return '';
    const sh = D.sheets[c.sheet], W = sh.w || 2048, H = sh.h || 2048, R = RATIO_NUM[RATIO[c.cat]];
    const [x0, x1, y0, y1] = c.box || [c.col / c.n, (c.col + 1) / c.n, c.row / c.n, (c.row + 1) / c.n];
    const cw = (x1 - x0) * W, ch = (y1 - y0) * H;
    const s = Math.max(1 / cw, (1 / R) / ch); // phủ kín khung, cắt phần thừa ở giữa
    const left = -(x0 * W * s - (1 - cw * s) / 2), top = -(y0 * H * s - (1 / R - ch * s) / 2) * R;
    return `<div class="art ${RATIO[c.cat]} ${extra}"><img src="${SHEET[c.sheet]}" onerror="this.onerror=null;this.src='${sh.remote}'" style="width:${(W * s * 100).toFixed(3)}%;left:${(left * 100).toFixed(3)}%;top:${(top * 100).toFixed(3)}%" alt="" draggable="false"></div>`;
  }

  // ---------- Trạng thái client ----------
  const ss = window.sessionStorage;
  let pid = ss.getItem('bm-pid'); if (!pid) { pid = 'p' + Math.random().toString(36).slice(2, 9); ss.setItem('bm-pid', pid); }
  const app = {
    screen: 'home', name: localStorage.getItem('bm-name') || '', code: '', isHost: false,
    net: null, lobby: null, V: null, status: '', remaining: null, localEnd: null,
    ui: { sel: [], zoom: null, rules: false, slot: null, lastHour: 0, seenVis: {} },
  };
  let host = null; // chỉ có ở máy chủ phòng

  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600); }
  // ---------- Hiệu ứng ----------
  const seenAnim = new Set();
  function once(key, cls) { if (seenAnim.has(key)) return ''; seenAnim.add(key); return cls; }
  function banner(title, sub) {
    const b = document.createElement('div'); b.className = 'banner';
    b.innerHTML = `<div class="banner-in"><div class="banner-t">${esc(title)}</div>${sub ? `<div class="banner-s">${esc(sub)}</div>` : ''}</div>`;
    document.body.appendChild(b); setTimeout(() => b.remove(), 2600); SFX.gong();
  }
  const FX = (function () {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = document.createElement('canvas'); cv.id = 'fx'; document.body.prepend(cv);
    const ctx = cv.getContext('2d'); let W, H, dots = [];
    function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
    size(); addEventListener('resize', size);
    const N = reduce ? 0 : (innerWidth < 700 ? 16 : 34);
    for (let i = 0; i < N; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .6, vx: (Math.random() - .5) * .25, vy: -Math.random() * .3 - .05, p: Math.random() * 6.28, hue: Math.random() < .7 ? 45 : 170 });
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.x += d.vx + Math.sin(d.p) * .15; d.y += d.vy; d.p += .02;
        if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
        const a = .35 + Math.sin(d.p * 2) * .3;
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 6);
        g.addColorStop(0, `hsla(${d.hue},90%,70%,${a})`); g.addColorStop(1, `hsla(${d.hue},90%,60%,0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 6, 0, 6.29); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    if (N) requestAnimationFrame(tick);
    function burst(win) {
      if (reduce) return;
      for (let i = 0; i < (win ? 70 : 40); i++) {
        const e = document.createElement('div'); e.className = win ? 'petal' : 'ember';
        e.style.left = Math.random() * 100 + 'vw'; e.style.animationDelay = Math.random() * 1.6 + 's';
        e.style.animationDuration = 3 + Math.random() * 3 + 's'; e.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
        document.body.appendChild(e); setTimeout(() => e.remove(), 8000);
      }
      if (!win) { const v = document.createElement('div'); v.className = 'vignette'; document.body.appendChild(v); setTimeout(() => v.remove(), 4000); }
    }
    return { burst };
  })();

  // ---------- Nghiêng 3D theo chuột ----------
  (function () {
    const root = document.documentElement;
    let raf = 0, last = null, cur = null;
    const fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.addEventListener('pointermove', e => { last = e; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
    document.addEventListener('pointerleave', () => { if (cur) reset(cur); cur = null; });
    function reset(el) { el.classList.remove('tilting'); ['--rx', '--ry'].forEach(v => el.style.removeProperty(v)); }
    function apply() {
      raf = 0; if (!last) return;
      root.style.setProperty('--mx', ((last.clientX / innerWidth) - .5).toFixed(3));
      root.style.setProperty('--my', ((last.clientY / innerHeight) - .5).toFixed(3));
      if (!fine) return;
      const el = last.target && last.target.closest ? last.target.closest('.tilt') : null;
      if (cur && cur !== el) reset(cur);
      cur = el; if (!el) return;
      const r = el.getBoundingClientRect(), k = +(el.dataset.tilt || 1);
      const x = (last.clientX - r.left) / r.width, y = (last.clientY - r.top) / r.height;
      el.style.setProperty('--rx', ((.5 - y) * 18 * k).toFixed(2) + 'deg');
      el.style.setProperty('--ry', ((x - .5) * 22 * k).toFixed(2) + 'deg');
      el.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      el.classList.add('tilting');
    }
  })();

  // ---------- Chat ----------
  function chatAllowed() {
    const V = app.V;
    if (!V || V.phase === 'end') return { ok: true };
    if (V.me === V.ghost) return { ok: false, why: 'Oan hồn không được nói chuyện 🤐' };
    if (V.phase === 'final') return { ok: false, why: 'Giấc mộng chung: không bàn bạc 🤫' };
    return { ok: true };
  }
  function chatFeed() {
    const L = app.lobby || {}, chat = (L.chat || []).map(m => ({ ...m, k: 'c' }));
    const sys = app.V ? app.V.log.map(l => ({ t: l.t, text: l.text, k: 's' })) : [];
    return chat.concat(sys).sort((a, b) => a.t - b.t).slice(-120);
  }
  function colorOf(pidX) { const V = app.V; const p = V && V.psy.find(x => x.id === pidX); if (p) return p.color; if (V && V.ghost === pidX) return '#ff8f7a'; return '#d9ad55'; }
  function chatBox() {
    const feed = chatFeed(), allow = chatAllowed();
    const n = (app.lobby && app.lobby.chat || []).length;
    if (app.ui.chatOpen || window.innerWidth > 980) app.ui.chatSeen = n;
    const items = feed.map(m => m.k === 's'
      ? `<div class="cm sys">${esc(m.text)}</div>`
      : `<div class="cm ${m.pid === pid ? 'mine' : ''} ${once('cm' + m.t + m.pid, 'pop')}"><b style="color:${colorOf(m.pid)}">${esc(m.name)}</b><span>${esc(m.text)}</span></div>`).join('') || '<div class="cm sys">Chưa có tin nhắn. Chào mọi người đi!</div>';
    return `<div class="chat-box">
      <div class="chat-head"><span>💬 Trò chuyện</span><button class="iconbtn chat-close" id="chatClose">✕</button></div>
      <div class="chat-list">${items}</div>
      ${allow.ok ? `<div class="chat-quick">${['👍', '😂', '😱', '🤔', '👻', '🙏'].map(e => `<button data-emo="${e}">${e}</button>`).join('')}</div>
      <form class="chat-form" id="chatForm"><input id="chatIn" maxlength="200" autocomplete="off" placeholder="Nhắn cho cả phòng..."><button class="btn small red" type="submit">Gửi</button></form>`
      : `<div class="chat-lock">${allow.why}</div>`}
    </div>`;
  }
  function chatFab() {
    const n = (app.lobby && app.lobby.chat || []).length, unread = Math.max(0, n - (app.ui.chatSeen || 0));
    return `<button class="chat-fab" id="chatFab">💬${unread ? `<span class="dotn">${unread > 9 ? '9+' : unread}</span>` : ''}</button>`;
  }
  function bindChat() {
    const f = document.getElementById('chatForm');
    if (f) f.onsubmit = (e) => { e.preventDefault(); const i = document.getElementById('chatIn'); const t = i.value.trim(); if (!t) return; i.value = ''; app.ui.chatJump = true; send({ type: 'chat', text: t }); };
    document.querySelectorAll('[data-emo]').forEach(b => b.onclick = () => { app.ui.chatJump = true; send({ type: 'chat', text: b.dataset.emo }); });
    const fab = document.getElementById('chatFab'); if (fab) fab.onclick = () => { app.ui.chatOpen = true; app.ui.chatJump = true; render(); setTimeout(() => { const i = document.getElementById('chatIn'); if (i) i.focus(); }, 50); };
    const cc = document.getElementById('chatClose'); if (cc) cc.onclick = () => { app.ui.chatOpen = false; render(); };
  }

  function genCode() { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)]; return s; }

  // ================= HOST =================
  function hostSave() { try { localStorage.setItem('bm-host-' + host.code, JSON.stringify({ players: host.players.map(p => ({ id: p.id, name: p.name })), settings: host.settings, game: host.game, hostId: host.hostId, chat: host.chat.slice(-60), t: Date.now() })); localStorage.setItem('bm-last-host', host.code); } catch (e) { } }
  function hostLoad(code) { try { const s = JSON.parse(localStorage.getItem('bm-host-' + code)); if (s && Date.now() - s.t < 6 * 3600e3) return s; } catch (e) { } return null; }

  function startHost(code, restore) {
    host = { code, players: [], settings: { difficulty: 'normal', timerSec: 120, ghostId: pid, deck: 'clear', board: 'auto' }, game: null, hostId: pid, chat: [] };
    if (restore) { host.players = restore.players.map(p => ({ ...p, connId: null, online: p.id === pid })); host.settings = Object.assign({ deck: 'clear', board: 'auto' }, restore.settings); host.game = restore.game; host.chat = restore.chat || []; }
    else host.players.push({ id: pid, name: app.name, connId: null, online: true });
    const me = host.players.find(p => p.id === pid); if (me) me.online = true;
    app.isHost = true; app.code = code; app.screen = 'room';
    app.status = 'Đang mở phòng...';
    host.net = Net.host(code, {
      onReady() { app.status = ''; hostBroadcast(); },
      onStatus(s) { app.status = s; render(); },
      onError(s) { app.status = s; render(); },
      onOpen() { },
      onMessage(connId, msg) { hostHandle(connId, msg); },
      onClose(connId) { const p = host.players.find(p => p.connId === connId); if (p) { p.online = false; p.connId = null; hostBroadcast(); } },
    });
    history.replaceState(null, '', '?room=' + code + (Net.isLocal ? '&local=1' : ''));
    clearInterval(host.tick);
    host.tick = setInterval(() => {
      const S = host.game;
      if (S && S.phase === 'psychic' && S.timerEnd && Date.now() >= S.timerEnd) { E.act(S, pid, { type: 'timeout' }); hostBroadcast(); }
      if (S && S.phase === 'final' && S.final && S.final.stageEnd && Date.now() >= S.final.stageEnd) { E.act(S, pid, { type: 'finalTimeout' }); hostBroadcast(); }
    }, 500);
    hostBroadcast();
  }

  function lobbyInfo() {
    return { code: host.code, hostId: host.hostId, settings: host.settings, started: !!host.game, chat: host.chat.slice(-80), players: host.players.map(p => ({ id: p.id, name: p.name, online: p.online })) };
  }
  function hostSendTo(p) {
    const S = host.game;
    host.seqc = ((host.seqc || 0) + 1) % 1000;
    const msg = { t: 'state', seq: Date.now() * 1000 + host.seqc, lobby: lobbyInfo(), view: S ? E.viewFor(S, p.id) : null, remaining: S && S.timerEnd ? S.timerEnd - Date.now() : null };
    if (p.id === pid) receive(msg);
    else if (p.connId) host.net.send(p.connId, msg);
  }
  function hostBroadcast() { if (!host) return; host.players.forEach(hostSendTo); hostSave(); }

  function hostHandle(connId, msg) {
    if (!msg || !msg.pid) return;
    let p = host.players.find(p => p.id === msg.pid);
    if (msg.t === 'hello') {
      if (!p) {
        if (host.game) { host.net.send(connId, { t: 'err', msg: 'Ván đang chơi, không vào thêm được.', fatal: true }); return; }
        if (host.players.length >= 7) { host.net.send(connId, { t: 'err', msg: 'Phòng đã đủ 7 người.', fatal: true }); return; }
        p = { id: msg.pid, name: (msg.name || 'Khách').slice(0, 18), connId, online: true };
        host.players.push(p);
      } else { p.connId = connId; p.online = true; if (msg.name && !host.game) p.name = msg.name.slice(0, 18); }
      hostBroadcast(); return;
    }
    if (!p) return;
    p.connId = connId; p.online = true;
    if (msg.t === 'act') hostAct(p.id, msg.a, connId);
  }

  function hostAct(who, a, connId) {
    let err = null;
    if (a.type === 'chat') {
      const text = String(a.text || '').trim().slice(0, 200);
      const S = host.game, pl = host.players.find(p => p.id === who);
      if (!text || !pl) err = null;
      else if (S && S.phase !== 'end' && who === S.ghost) err = 'Oan hồn không được nói chuyện!';
      else if (S && S.phase === 'final') err = 'Giấc mộng chung: không được bàn bạc!';
      else { host.chat.push({ pid: who, name: pl.name, text, t: Date.now() }); if (host.chat.length > 200) host.chat.splice(0, host.chat.length - 200); }
    } else if (a.type === 'leave') {
      if (!host.game) host.players = host.players.filter(p => p.id !== who);
    } else if (a.type === 'kick' && who === host.hostId && !host.game) {
      host.players = host.players.filter(p => p.id !== a.id || p.id === host.hostId);
    } else if (['setGhost', 'setDiff', 'setTimer', 'setDeck', 'setBoard', 'start', 'toLobby', 'randomGhost'].includes(a.type)) {
      if (who !== host.hostId) err = 'Chỉ chủ phòng mới chỉnh được';
      else if (a.type === 'setGhost') host.settings.ghostId = a.id;
      else if (a.type === 'randomGhost') host.settings.ghostId = host.players[Math.floor(Math.random() * host.players.length)].id;
      else if (a.type === 'setDiff') host.settings.difficulty = a.v;
      else if (a.type === 'setTimer') host.settings.timerSec = a.v;
      else if (a.type === 'setDeck' && E.DECKS[a.v]) host.settings.deck = a.v;
      else if (a.type === 'setBoard' && E.BOARDS[a.v]) host.settings.board = a.v;
      else if (a.type === 'toLobby') host.game = null;
      else if (a.type === 'start') {
        if (host.players.length < 2) err = 'Cần ít nhất 2 người (1 Oan hồn + 1 Người đọc mộng)';
        else {
          if (!host.players.some(p => p.id === host.settings.ghostId)) host.settings.ghostId = host.players[0].id;
          host.game = E.newGame(D, host.players, host.settings.ghostId, host.settings);
        }
      }
    } else if (host.game) {
      if (a.type === 'next' && who === host.hostId) a.host = true;
      err = E.act(host.game, who, a);
    }
    if (err) { if (who === pid) toast(err); else if (connId) host.net.send(connId, { t: 'err', msg: err }); }
    hostBroadcast();
  }

  // ================= CLIENT =================
  function startClient(code) {
    app.isHost = false; app.code = code; app.screen = 'room'; app.status = 'Đang kết nối phòng ' + code + '...';
    render();
    app.net = Net.join(code, {
      onOpen() { app.status = ''; app.net.send({ t: 'hello', pid, name: app.name }); render(); },
      onMessage(msg) {
        if (msg.t === 'state') receive(msg);
        else if (msg.t === 'err') { toast(msg.msg); if (msg.fatal) { app.screen = 'home'; app.status = msg.msg; app.net.destroy(); render(); } }
      },
      onStatus(s) { app.status = s; render(); },
      onError(s) { app.screen = 'home'; app.status = s; render(); },
    });
    history.replaceState(null, '', '?room=' + code + (Net.isLocal ? '&local=1' : ''));
  }
  function send(a) {
    if (app.isHost) hostAct(pid, a, null);
    else if (app.net) app.net.send({ t: 'act', pid, a });
  }
  function soundEvents(prev, V) {
    const meP = V.psy.find(p => p.id === V.me), meQ = prev.psy.find(p => p.id === V.me);
    if (V.phase === 'reveal' && prev.phase !== 'reveal' && V.results) {
      const mine = V.results.list.find(r => r.id === V.me);
      const ok = mine ? mine.ok : V.results.list.some(r => r.ok);
      setTimeout(() => ok ? SFX.correct() : SFX.wrong(), 450);
    }
    if (meP && meQ && meP.visions.length > meQ.visions.length) SFX.vision();
    if (V.hand && prev.hand) { const added = V.hand.filter(c => !prev.hand.includes(c)).length; if (added) SFX.deal(added); }
    if (prev.crows != null && V.crows < prev.crows) SFX.crow();
    if (V.final && V.final.cards && prev.final && V.final.stage > (prev.final.stage || 0)) SFX.vision();
    if (prev.phase === 'ghost' && V.phase === 'psychic') SFX.swish();
  }
  let lastChatN = -1;
  function chatSound(L) {
    const n = (L && L.chat || []).length;
    if (lastChatN >= 0 && n > lastChatN) { const m = L.chat[n - 1]; if (m && m.pid !== pid) SFX.pop(); }
    lastChatN = n;
  }
  function receive(msg) {
    if (msg.seq) { if (app.lastSeq && msg.seq < app.lastSeq) return; app.lastSeq = msg.seq; }
    const prev = app.V;
    chatSound(msg.lobby);
    app.lobby = msg.lobby; app.V = msg.view;
    app.localEnd = msg.remaining != null ? Date.now() + msg.remaining : null;
    app.finalEnd = msg.view && msg.view.final && msg.view.final.remain != null ? Date.now() + msg.view.final.remain : null;
    const V = app.V;
    if (V) {
      if (V.hand) app.ui.sel = app.ui.sel.filter(c => V.hand.includes(c));
      if (!prev && V.phase === 'ghost' && V.hour === 1) banner('Đêm rằm', 'Oan hồn bắt đầu báo mộng');
      if (prev && prev.hour !== V.hour && V.phase === 'ghost') banner('Nén nhang thứ ' + V.hour, V.hour === 7 ? 'Nén nhang cuối cùng!' : 'Oan hồn gửi giấc mộng');
      if (prev) soundEvents(prev, V);
      else if (V.phase === 'ghost') SFX.deal(12);
      if (prev && prev.phase !== V.phase) {
        if (V.phase === 'psychic' && V.me !== V.ghost) toast('Đến lượt cắm nhang!');
        if (V.phase === 'final') banner('Giấc mộng chung', 'Tìm ra hung thủ thật sự');
        if (V.phase === 'end') { banner(V.win ? 'Siêu thoát' : 'Vất vưởng', V.win ? 'Hung thủ đã lộ diện' : 'Oan hồn chưa được giải'); FX.burst(V.win); V.win ? SFX.win() : SFX.lose(); }
        if (V.phase === 'ghost' && V.me === V.ghost) toast('Lượt ' + V.hour + ': gửi giấc mộng');
      }
    }
    render();
  }

  // ================= RENDER =================
  // Giữ chữ đang gõ, vị trí cuộn khi vẽ lại
  function render() {
    const act = document.activeElement, keep = { id: act && act.id, win: window.scrollY, sc: {} };
    const ci = document.getElementById('chatIn'); if (ci) { keep.chat = ci.value; keep.ss = ci.selectionStart; keep.se = ci.selectionEnd; }
    ['.side-scroll', '.hand', '.chat-list'].forEach(q => { const el = document.querySelector(q); if (el) keep.sc[q] = { top: el.scrollTop, left: el.scrollLeft, bottom: el.scrollHeight - el.scrollTop - el.clientHeight < 40 }; });
    renderInner();
    const ci2 = document.getElementById('chatIn');
    if (ci2 && keep.chat != null) { ci2.value = keep.chat; }
    if (keep.id) { const el = document.getElementById(keep.id); if (el && el.focus) { el.focus({ preventScroll: true }); if (el === ci2 && keep.ss != null) try { el.setSelectionRange(keep.ss, keep.se); } catch (e) { } } }
    Object.entries(keep.sc).forEach(([q, v]) => { const el = document.querySelector(q); if (!el) return; el.scrollLeft = v.left; el.scrollTop = (q === '.chat-list' && (v.bottom || app.ui.chatJump)) ? el.scrollHeight : v.top; });
    const cl = document.querySelector('.chat-list'); if (cl && (!keep.sc['.chat-list'] || app.ui.chatJump)) cl.scrollTop = cl.scrollHeight;
    app.ui.chatJump = false;
    if (Math.abs(window.scrollY - keep.win) > 2) window.scrollTo(0, keep.win);
    document.body.classList.toggle('chat-open', !!app.ui.chatOpen);
    const sc = document.querySelector('.sound-ctl'), tb = document.querySelector('.topbar');
    if (sc) { if (tb) { tb.insertBefore(sc, tb.querySelector('#rulesBtn')); sc.classList.add('in-bar'); } else if (sc.parentNode !== document.body) { document.body.appendChild(sc); sc.classList.remove('in-bar'); } }
  }
  function renderInner() {
    if (app.screen === 'home') return renderHome();
    if (!app.V || app.V.phase == null) return renderLobby();
    renderGame();
  }

  function renderHome() {
    document.body.classList.remove('has-dock', 'ghost-dock');
    const params = new URLSearchParams(location.search);
    const roomParam = (params.get('room') || '').toUpperCase();
    const lastHost = localStorage.getItem('bm-last-host');
    const canResume = lastHost && hostLoad(lastHost) && (!roomParam || roomParam === lastHost);
    $app.innerHTML = `
    <div class="home">
      <div class="cover" style="background-image:url('${SHEET.cover}')"></div>
      <div class="home-box tilt" data-tilt=".25">
        <div class="logo">Báo Mộng</div>
        <div class="tagline">Oan hồn phủ Hội đồng · board game suy luận hợp tác</div>
        <div class="form-card">
          <label>Tên của bạn</label>
          <input id="nm" maxlength="18" placeholder="Ví dụ: Tín" value="${esc(app.name)}">
          ${roomParam ? `
            <label>Mã phòng</label>
            <input id="cd" maxlength="5" value="${esc(roomParam)}" style="text-transform:uppercase;letter-spacing:4px">
            <div style="margin-top:14px"><button class="btn red" style="width:100%" id="join">Vào phòng</button></div>
            ${canResume ? `<div class="or">hoặc</div><button class="btn" style="width:100%" id="resume">Mở lại phòng ${esc(lastHost)} (tôi là chủ phòng)</button>` : ''}
          ` : `
            <div style="margin-top:14px"><button class="btn red" style="width:100%" id="create">Tạo phòng mới</button></div>
            <div class="or">hoặc vào phòng của bạn bè</div>
            <div class="row"><input id="cd" class="grow" maxlength="5" placeholder="MÃ PHÒNG" style="text-transform:uppercase;letter-spacing:4px"><button class="btn" id="join">Vào</button></div>
            ${canResume ? `<div class="or">hoặc</div><button class="btn ghosty" style="width:100%" id="resume">Mở lại phòng ${esc(lastHost)} vừa chơi</button>` : ''}
          `}
          <div class="status-line">${esc(app.status)}</div>
        </div>
        <div class="home-links"><a id="rulesLink">Luật chơi</a></div>
        ${(!Net.isLocal && typeof mqtt === 'undefined') ? '<div class="status-line">Không tải được thư viện kết nối (kiểm tra mạng rồi tải lại trang).</div>' : ''}
      </div>
    </div>${rulesModal()}`;
    const nm = document.getElementById('nm');
    const getName = () => { const v = nm.value.trim(); if (!v) { toast('Nhập tên trước đã'); nm.focus(); return null; } app.name = v; localStorage.setItem('bm-name', v); return v; };
    const c = document.getElementById('create'); if (c) c.onclick = () => { if (getName()) startHost(genCode()); };
    const j = document.getElementById('join'); if (j) j.onclick = () => { if (!getName()) return; const code = document.getElementById('cd').value.trim().toUpperCase(); if (code.length < 4) return toast('Nhập mã phòng'); startClient(code); };
    const r = document.getElementById('resume'); if (r) r.onclick = () => { if (getName()) { const s = hostLoad(lastHost); pid = s.hostId; ss.setItem('bm-pid', pid); startHost(lastHost, s); } };
    document.getElementById('rulesLink').onclick = () => { app.ui.rules = true; render(); };
    bindRules();
  }

  function renderLobby() {
    document.body.classList.remove('has-dock', 'ghost-dock');
    const L = app.lobby;
    if (!L) { $app.innerHTML = `<div class="lobby"><h2>Báo Mộng</h2><p class="muted">${esc(app.status || 'Đang kết nối...')}</p><button class="btn small ghosty" id="back">Quay lại</button></div>`; document.getElementById('back').onclick = goHome; return; }
    const amHost = L.hostId === pid, S = L.settings;
    const link = location.origin + location.pathname + '?room=' + L.code + (Net.isLocal ? '&local=1' : '');
    $app.innerHTML = `
    <div class="lobby-wrap"><div class="lobby">
      <h2 class="${once('lobbyh', 'rise')}">Phòng chờ</h2>
      <div class="code-box"><span class="muted">Mã phòng</span><span class="code">${esc(L.code)}</span>
        <button class="btn small" id="copy">Sao chép link mời</button></div>
      ${app.status ? `<p class="gold">${esc(app.status)}</p>` : ''}
      ${amHost ? `<p class="muted" style="font-size:13.5px">📌 Bạn là chủ phòng: cả ván chơi chạy trên máy bạn. Nếu dùng điện thoại, sau khi gửi link xong hãy <b>quay lại ngay trang này</b> và giữ màn hình sáng. Rời trang lâu thì phòng sẽ tạm ngưng, quay lại là chạy tiếp.</p>` : ''}
      <div class="panel">
        <h3>Người chơi (${L.players.length}/7)</h3>
        <div class="plist">
          ${L.players.map(p => `
            <div class="pitem ${p.id === S.ghostId ? 'ghost' : ''}">
              <span class="dot ${p.online ? '' : 'off'}"></span>
              <span class="grow"><b>${esc(p.name)}</b> ${p.id === pid ? '<span class="muted">(bạn)</span>' : ''} ${p.id === L.hostId ? '<span class="muted">· chủ phòng</span>' : ''}</span>
              <span class="role-tag ${p.id === S.ghostId ? 'ghost' : ''}">${p.id === S.ghostId ? '👻 Oan hồn' : '🔮 Đọc mộng'}</span>
              ${amHost && p.id !== S.ghostId ? `<button class="btn small ghosty" data-ghost="${p.id}">Làm Oan hồn</button>` : ''}
              ${amHost && p.id !== L.hostId ? `<button class="iconbtn" data-kick="${p.id}" title="Mời ra">✕</button>` : ''}
            </div>`).join('')}
        </div>
        ${amHost ? `<div style="margin-top:10px"><button class="btn small ghosty" id="rg">🎲 Chọn Oan hồn ngẫu nhiên</button></div>` : ''}
      </div>
      <div class="panel">
        <h3>Thiết lập</h3>
        <div class="row wrap" style="margin-bottom:12px"><span style="min-width:110px">Độ khó</span>
          <div class="seg">${Object.entries(E.DIFF).map(([k, d]) => `<button ${amHost ? '' : 'disabled'} data-diff="${k}" class="${S.difficulty === k ? 'on' : ''}">${d.label}</button>`).join('')}</div>
          <span class="muted" style="font-size:13px">${E.DIFF[S.difficulty].label}: mỗi loại bày thêm ${E.DIFF[S.difficulty].extra} lá gây nhiễu, Oan hồn có ${E.DIFF[S.difficulty].crows} con quạ</span></div>
        <div class="row wrap" style="margin-bottom:12px"><span style="min-width:110px">Số lá trên bàn</span>
          <div class="seg">${['auto', '8', '12', '16', '20'].map(k => [k, E.BOARDS[k]]).map(([k, l]) => `<button ${amHost ? '' : 'disabled'} data-board="${k}" class="${String(S.board || 'auto') === k ? 'on' : ''}">${l}</button>`).join('')}</div>
          <span class="muted" style="font-size:13px">${(() => { const n = Math.max(1, L.players.length - 1), b = +S.board; const k = Math.min(20, b ? Math.max(b, n + 1) : n + E.DIFF[S.difficulty].extra); return `Mỗi loại bày ${k} / 20 lá` + (b ? '' : ` (${n} người đọc mộng + ${E.DIFF[S.difficulty].extra} lá nhiễu)`); })()}</span></div>
        <div class="row wrap" style="margin-bottom:12px"><span style="min-width:110px">Bộ lá mộng</span>
          <div class="seg">${Object.entries(E.DECKS).map(([k, l]) => `<button ${amHost ? '' : 'disabled'} data-deck="${k}" class="${(S.deck || 'clear') === k ? 'on' : ''}">${l}</button>`).join('')}</div>
          <span class="muted" style="font-size:13px">${{ close: '60 lá, mỗi lá gợi ý thẳng 1 nhân vật, địa điểm hoặc hung khí', clear: '108 lá: trộn bộ Dễ (48 lá) với bộ Rất dễ (60 lá), nên chọn', mix: 'Trộn cả 3 bộ, 171 lá', abstract: '63 lá siêu thực, khó đoán nhất' }[S.deck || 'clear']}</span></div>
        <div class="row wrap"><span style="min-width:110px">Đồng hồ cát</span>
          <div class="seg">${[[60, '1 phút'], [120, '2 phút'], [180, '3 phút'], [0, 'Không giới hạn']].map(([v, l]) => `<button ${amHost ? '' : 'disabled'} data-timer="${v}" class="${S.timerSec === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      </div>
      <div class="row wrap">
        ${amHost ? `<button class="btn red" id="start" ${L.players.length < 2 ? 'disabled' : ''}>Bắt đầu đêm rằm</button>` : '<span class="muted">Chờ chủ phòng bắt đầu...</span>'}
        <button class="btn ghosty" id="rulesBtn">Luật chơi</button>
        <button class="btn ghosty" id="leave">Rời phòng</button>
      </div>
    </div><div class="lobby-chat">${chatBox()}</div></div>${chatFab()}${rulesModal()}`;
    $app.querySelectorAll('[data-board]').forEach(b => b.onclick = () => send({ type: 'setBoard', v: b.dataset.board }));
    $app.querySelectorAll('[data-deck]').forEach(b => b.onclick = () => send({ type: 'setDeck', v: b.dataset.deck }));
    bindChat();
    document.getElementById('copy').onclick = () => { if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) { navigator.share({ title: 'Báo Mộng', text: 'Vào phòng ' + L.code + ' chơi Báo Mộng nè', url: link }).catch(() => { }); return; } navigator.clipboard && navigator.clipboard.writeText(link).then(() => toast('Đã sao chép link mời')).catch(() => prompt('Link mời:', link)); };
    $app.querySelectorAll('[data-ghost]').forEach(b => b.onclick = () => send({ type: 'setGhost', id: b.dataset.ghost }));
    $app.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => send({ type: 'kick', id: b.dataset.kick }));
    $app.querySelectorAll('[data-diff]').forEach(b => b.onclick = () => send({ type: 'setDiff', v: b.dataset.diff }));
    $app.querySelectorAll('[data-timer]').forEach(b => b.onclick = () => send({ type: 'setTimer', v: +b.dataset.timer }));
    const rg = document.getElementById('rg'); if (rg) rg.onclick = () => send({ type: 'randomGhost' });
    const st = document.getElementById('start'); if (st) st.onclick = () => send({ type: 'start' });
    document.getElementById('rulesBtn').onclick = () => { app.ui.rules = true; render(); };
    document.getElementById('leave').onclick = () => { send({ type: 'leave' }); goHome(); };
    bindRules();
  }

  function goHome() {
    try { app.net && app.net.destroy(); } catch (e) { }
    if (host) { try { host.net.destroy(); } catch (e) { } clearInterval(host.tick); host = null; }
    app.net = null; app.V = null; app.lobby = null; app.isHost = false; app.screen = 'home'; app.status = '';
    history.replaceState(null, '', location.pathname + (Net.isLocal ? '?local=1' : ''));
    render();
  }

  const pname = (id) => { const p = (app.V && app.V.players || []).find(p => p.id === id); return p ? p.name : '?'; };
  const initials = (id) => { const V = app.V; const i = V ? V.psy.findIndex(p => p.id === id) : -1; const ch = (pname(id).trim()[0] || '?').toUpperCase(); return i >= 0 ? ch + (i + 1) : ch; };

  function hoursBar(V) {
    let h = '';
    for (let i = 1; i <= E.HOURS; i++) h += `<div class="incense ${i < V.hour ? 'burnt' : ''} ${i === V.hour ? 'now' : ''}" title="Lượt ${i}"></div>`;
    return `<div class="hours" title="7 nén nhang = 7 lượt">${h}</div><div><div class="muted" style="font-size:11px">LƯỢT</div><b style="font-size:20px">${Math.min(V.hour, 7)}/7</b></div>`;
  }

  function phaseText(V) {
    const amGhost = V.me === V.ghost, me = V.psy.find(p => p.id === V.me);
    const waiting = V.psy.filter(p => p.stage < 3 && !p.given).map(p => `<span style="color:${p.color}">${esc(pname(p.id))}</span>`).join(', ');
    if (V.phase === 'ghost') return amGhost ? `<b>Bạn là Oan hồn.</b> Chọn 1 hoặc nhiều lá mộng bên dưới rồi bấm <b>Gửi mộng</b> ở khung của từng người. Còn chờ: ${waiting}` : `Oan hồn đang gửi giấc mộng... Còn chờ: ${waiting}`;
    if (V.phase === 'psychic') {
      if (amGhost) return `Người đọc mộng đang đoán. <b>Oan hồn không được nói gì!</b>`;
      if (me && me.stage < 3) return me.locked ? `Bạn đã chốt. Chờ người khác...` : `Hãy chọn 1 lá <b>${E.CAT_NAME[E.CATS[me.stage]]}</b> trên bàn để cắm nhang, đặt linh cảm ✓/✗ cho người khác, rồi bấm <b>Chốt</b>.`;
      return me && me.locked ? 'Bạn đã chốt. Chờ người khác...' : 'Bạn đã xong phần mình. Hãy đặt linh cảm ✓/✗ cho người khác rồi bấm <b>Chốt</b>.';
    }
    if (V.phase === 'reveal') return 'Kết quả lượt này.';
    return '';
  }

  function boardCard(V, id, cat) {
    const me = V.psy.find(p => p.id === V.me);
    const owner = V.psy.find(p => p.found.includes(id));
    const myCat = me && me.stage < 3 && E.CATS[me.stage] === cat;
    const pickable = V.phase === 'psychic' && myCat && !owner && !me.locked;
    const guessers = V.phase === 'psychic' || V.phase === 'reveal' ? V.psy.filter(p => p.guess === id && p.stage < 3 + (V.phase === 'reveal' ? 1 : 0)) : [];
    const shownGuessers = V.phase === 'reveal' ? (V.results ? V.results.list.filter(r => r.guess === id).map(r => V.psy.find(p => p.id === r.id)) : []) : guessers;
    let badges = shownGuessers.map(p => `<span class="badge" style="background:${p.color}" title="Nhang của ${esc(pname(p.id))}">${esc(initials(p.id))}</span>`).join('');
    if (V.assign) Object.entries(V.assign).forEach(([psyId, a]) => { if (a[cat] === id) { const p = V.psy.find(x => x.id === psyId); badges += `<span class="badge target" style="border-color:${p.color}" title="Đáp án của ${esc(pname(psyId))}">◎${esc(initials(psyId))}</span>`; } });
    const gk = V.log[0] ? V.log[0].t : 0;
    const dealIdx = (V.board[cat].indexOf(id)) + E.CATS.indexOf(cat) * 4;
    const deal = once('b' + gk + id, 'deal');
    return `<div style="${deal ? `animation-delay:${dealIdx * 45}ms` : ''}" class="${deal} bcard tilt ${pickable ? 'pickable' : ''} ${me && me.guess === id && V.phase === 'psychic' ? 'mine' : ''} ${owner ? 'taken' : ''}" ${pickable ? `data-guess="${id}"` : ''}>
      ${art(id)}
      <div class="badges">${badges}</div>
      <button class="zoom-btn" data-zoom="${id}" title="Phóng to">⤢</button>
      ${owner ? `<div class="found-mark ${once('fm' + id + owner.id, 'stamp')}" style="border-color:${owner.color};color:${owner.color}">${esc(pname(owner.id))}</div>` : ''}
      <div class="cname">${esc(CARD[id].name)}</div>
    </div>`;
  }

  function psyPanel(V, p) {
    const amGhost = V.me === V.ghost, isMe = p.id === V.me, me = V.psy.find(x => x.id === V.me);
    const steps = E.CATS.map((c, i) => {
      if (p.found[i]) return `<div class="step done">${E.CAT_NAME[c]}<br><b>${esc(CARD[p.found[i]].name)}</b></div>`;
      return `<div class="step ${i === p.stage ? 'cur' : ''}">${E.CAT_NAME[c]}<br>${i === p.stage ? 'đang tìm' : '...'}</div>`;
    }).join('');
    const vis = p.visions.map((v, i) => `<div class="vthumb tilt ${v.hour === V.hour ? 'new' : ''} ${once('vt' + p.id + v.id + v.hour, 'flipin')}" style="animation-delay:${i * 60}ms" data-zoom="${v.id}">${art(v.id)}</div>`).join('') || '<span class="muted" style="font-size:12.5px">Chưa có giấc mộng</span>';
    let guess = '';
    if (V.phase === 'psychic' && p.stage < 3) guess = p.guess ? `🕯️ Nhang cắm vào: <b>${esc(CARD[p.guess].name)}</b> ${p.locked ? '· <span class="gold">đã chốt</span>' : ''}` : '<span class="muted">Chưa cắm nhang</span>';
    else if (V.phase === 'psychic' && p.stage >= 3) guess = p.locked ? '<span class="gold">đã chốt</span>' : '';
    const betsOn = V.bets[p.id] || {};
    const betChips = Object.entries(betsOn).map(([b, k]) => { const bp = V.psy.find(x => x.id === b); return `<span class="badge" style="background:${bp.color}" title="${esc(pname(b))} đoán ${k === 'yes' ? 'ĐÚNG' : 'SAI'}">${k === 'yes' ? '✓' : '✗'}</span>`; }).join('');
    let betUI = '';
    if (V.phase === 'psychic' && me && !isMe && p.stage < 3 && !me.locked) {
      const mine = betsOn[me.id];
      betUI = `<span class="muted" style="font-size:12.5px">Linh cảm:</span>
        <button class="bet-btn yes ${mine === 'yes' ? 'on' : ''}" data-bet="${p.id}" data-kind="${mine === 'yes' ? '' : 'yes'}">✓ đúng</button>
        <button class="bet-btn no ${mine === 'no' ? 'on' : ''}" data-bet="${p.id}" data-kind="${mine === 'no' ? '' : 'no'}">✗ sai</button>`;
    }
    let give = '';
    if (amGhost && V.phase === 'ghost' && p.stage < 3) {
      give = p.given ? `<div class="muted" style="margin-top:8px;font-size:13px">✔ Đã gửi mộng lượt này</div>` :
        `<button class="btn small red give-btn" data-give="${p.id}" ${app.ui.sel.length ? '' : 'disabled'}>Gửi ${app.ui.sel.length || ''} lá mộng cho ${esc(pname(p.id))}</button>`;
    }
    let secret = '';
    if (amGhost && V.assign) { const a = V.assign[p.id]; secret = `<div style="font-size:12px;margin-top:6px" class="muted">Đáp án: ${E.CATS.map((c, i) => `<span style="${i === p.stage ? 'color:var(--gold2);font-weight:700' : ''}">${esc(CARD[a[c]].name)}</span>`).join(' · ')}</div>`; }
    return `<div class="psy ${isMe ? 'me' : ''}" style="--c:${p.color}">
      <div class="psy-head"><span class="psy-name">${esc(pname(p.id))}${isMe ? ' (bạn)' : ''}</span>${p.stage >= 3 ? '<span class="chip">✔ xong</span>' : ''}</div>
      <div class="psy-meta"><span>✨ Linh cảm: <b>${p.level}</b></span><span>Token: ✓${p.yes} ✗${p.no}</span></div>
      <div class="steps">${steps}</div>
      <div class="visions">${p.stage < 3 ? vis : ''}</div>
      ${guess ? `<div class="psy-guess">${guess}</div>` : ''}
      ${(betChips || betUI) ? `<div class="bets">${betChips}${betUI}</div>` : ''}
      ${secret}${give}
    </div>`;
  }

  function renderGame() {
    const V = app.V;
    if (V.phase === 'final' || V.phase === 'end') return renderFinal(V);
    const amGhost = V.me === V.ghost, me = V.psy.find(p => p.id === V.me);
    const focusCat = me && me.stage < 3 ? E.CATS[me.stage] : null;
    const myPanelFirst = V.psy.slice().sort((a, b) => (b.id === V.me) - (a.id === V.me));
    document.body.classList.toggle('has-dock', amGhost || !!me);
    document.body.classList.toggle('ghost-dock', amGhost);
    $app.innerHTML = `
    <div class="game">
      <div class="topbar">
        <div class="brand">Báo Mộng</div>
        ${hoursBar(V)}
        <div class="phase-text">${phaseText(V)}</div>
        <div class="timer" id="timer"></div>
        ${me && V.phase === 'psychic' ? `<button class="btn ${me.locked ? 'ghosty' : 'red pulse'}" id="lock">${me.locked ? 'Bỏ chốt' : 'Chốt'}</button>` : ''}
        <span class="me-tag">${amGhost ? '👻 Oan hồn' : '🔮 Người đọc mộng'}</span>
        <button class="iconbtn" id="rulesBtn" title="Luật chơi">?</button>
      </div>
      <div class="board">
        ${E.CATS.map(c => `
          <div class="cat ${focusCat === c ? 'focus' : ''}">
            <div class="cat-head"><h3>${E.CAT_NAME[c]}</h3>${focusCat === c ? '<span class="gold" style="font-size:13px">← bạn đang tìm loại này</span>' : ''}</div>
            <div class="cards ${c}">${V.board[c].map(id => boardCard(V, id, c)).join('')}</div>
          </div>`).join('')}
      </div>
      <div class="side">
        <div class="side-scroll">
          ${myPanelFirst.map(p => psyPanel(V, p)).join('')}
          ${app.isHost ? '<button class="btn small ghosty" id="endGame">Kết thúc ván, về phòng chờ</button>' : ''}
        </div>
        ${chatBox()}
      </div>
    </div>
    ${amGhost ? ghostDock(V) : (me ? psyDock(V, me) : '')}
    ${chatFab()}
    ${V.phase === 'reveal' ? revealModal(V) : ''}
    ${zoomModal()}${rulesModal()}`;
    bindGame(V);
    bindChat();
    tickTimer();
  }

  function ghostDock(V) {
    const canAct = V.phase === 'ghost';
    return `<div class="dock"><div class="dock-inner">
      <div class="grow" style="min-width:0">
        <div class="dock-note">Tay bài của Oan hồn (${V.hand.length}) · chọn lá rồi bấm "Gửi" ở khung người nhận · bấm ⤢ để xem to · bộ bài còn ${V.deckCount}</div>
        <div class="hand">${V.hand.map((id, i) => `<div class="hcard tilt ${app.ui.sel.includes(id) ? 'sel' : ''} ${once('h' + id, 'deal')}" style="animation-delay:${i * 50}ms" data-hand="${id}">${art(id)}<button class="zoom-btn" data-zoom="${id}">⤢</button></div>`).join('')}</div>
      </div>
      <div class="dock-actions">
        ${canAct ? `<div class="dock-note">Gửi ${app.ui.sel.length ? '<b class="gold">' + app.ui.sel.length + ' lá</b>' : ''} cho:</div>
        <div class="quick-give">${V.psy.filter(p => p.stage < 3).map(p => p.given
          ? `<span class="qg done" style="--c:${p.color}">✔ ${esc(pname(p.id))}</span>`
          : `<button class="qg" style="--c:${p.color}" data-give="${p.id}" ${app.ui.sel.length ? '' : 'disabled'}>→ ${esc(pname(p.id))} <small>${E.CAT_NAME[E.CATS[p.stage]]}</small></button>`).join('')}</div>` : '<div class="dock-note">Chờ Người đọc mộng đoán...</div>'}
        <button class="btn small" id="crow" ${canAct && V.crows > 0 && app.ui.sel.length ? '' : 'disabled'}>🐦‍⬛ Quạ: đổi lá đã chọn (còn ${V.crows})</button>
        <button class="btn small ghosty" id="clearSel" ${app.ui.sel.length ? '' : 'disabled'}>Bỏ chọn</button>
      </div>
    </div></div>`;
  }

  // Thanh dưới cùng cho Người đọc mộng (xem giấc mộng của mình khi đang chọn lá trên bàn)
  function psyDock(V, me) {
    if (me.stage >= 3) return '';
    const cat = E.CAT_NAME[E.CATS[me.stage]];
    return `<div class="dock psy-dock"><div class="dock-inner">
      <div class="grow" style="min-width:0">
        <div class="dock-note">Giấc mộng của bạn · đang tìm <b class="gold">${cat}</b>${me.guess && V.phase === 'psychic' ? ` · nhang ở <b>${esc(CARD[me.guess].name)}</b>` : ''}</div>
        <div class="hand">${me.visions.map(v => `<div class="hcard tilt ${v.hour === V.hour ? 'newv' : ''}" data-zoom="${v.id}">${art(v.id)}</div>`).join('') || '<span class="muted">Chưa có giấc mộng, chờ Oan hồn...</span>'}</div>
      </div>
    </div></div>`;
  }

  function revealModal(V) {
    const R = V.results; if (!R) return '';
    const amGhost = V.me === V.ghost;
    const rows = R.list.map(r => {
      const p = V.psy.find(x => x.id === r.id);
      const bets = Object.entries(R.bets[r.id] || {}).map(([b, k]) => { const ok = (k === 'yes') === r.ok; return `<span class="chip" style="border:1px solid ${V.psy.find(x => x.id === b).color}">${esc(pname(b))} ${k === 'yes' ? '✓' : '✗'} ${ok ? '+1✨' : ''}</span>`; }).join(' ');
      return `<div class="res-row ${once('rr' + R.hour + r.id, 'slidein')}" style="animation-delay:${R.list.indexOf(r) * 180 + 200}ms"><div class="mini">${r.guess ? art(r.guess) : '<div class="cardback" style="font-size:20px">?</div>'}</div>
        <div class="grow"><b style="color:${p.color}">${esc(pname(r.id))}</b> · ${E.CAT_NAME[r.cat]}: ${r.guess ? esc(CARD[r.guess].name) : '<i>không cắm nhang</i>'}<br>
        ${r.ok ? '<span class="res-ok stampin">ĐÚNG RỒI!</span>' : '<span class="res-no shake">Sai, giữ lại giấc mộng để đoán tiếp.</span>'}
        <div style="margin-top:4px">${bets}</div></div></div>`;
    }).join('');
    const canNext = amGhost || app.isHost;
    const allDone = V.psy.every(p => p.stage >= 3);
    return `<div class="overlay ${once('rov' + R.hour, 'fadein')}"><div class="modal ${once('rmd' + R.hour, 'zoomin')}">
      <h2>Lượt ${R.hour} · Lời phán</h2>${rows}
      <div style="text-align:center;margin-top:14px">${canNext ? `<button class="btn red" id="next">${allDone ? 'Đến giấc mộng chung' : (V.hour >= 7 ? 'Xem kết cục' : 'Sang lượt ' + (V.hour + 1))}</button>` : '<span class="muted">Chờ Oan hồn bấm tiếp tục...</span>'}</div>
    </div></div>`;
  }

  function zoomModal() {
    const id = app.ui.zoom; if (!id) return '';
    const c = CARD[id];
    return `<div class="overlay fadein" id="zoomOv"><div class="modal zoom-modal"><div class="zoom-float"><div class="tilt zoom-card" data-tilt="1.3">${art(id)}</div></div>${c.name ? `<div class="zoom-cap">${esc(c.name)}</div>${c.desc ? `<div class="muted" style="text-align:center">${esc(c.desc)}</div>` : ''}` : ''}</div></div>`;
  }

  function rulesModal() {
    if (!app.ui.rules) return '';
    return `<div class="overlay" id="rulesOv"><div class="modal rules">
      <h2>Luật chơi Báo Mộng</h2>
      <p>Đêm rằm tháng Bảy, cô hầu Liên của phủ Hội đồng chết không rõ nguyên do. Hồn cô không nói được, chỉ có thể <b>báo mộng</b> bằng những hình ảnh kỳ lạ. Một nhóm người đọc mộng phải giải mã để tìm ra kẻ đã hại cô.</p>
      <h3>Vai trò</h3>
      <ul><li><b>Oan hồn (1 người):</b> biết hết đáp án, nhưng <b>tuyệt đối không được nói</b>. Chỉ gửi lá mộng (tranh) để gợi ý.</li>
      <li><b>Người đọc mộng (1 đến 6 người):</b> mỗi người có riêng 1 bộ đáp án gồm Nhân vật, Địa điểm, Hung khí. Tất cả cùng phe với Oan hồn.</li></ul>
      <h3>Giai đoạn 1: Tìm mộng của mình (7 lượt)</h3>
      <ul><li>Oan hồn chọn lá mộng trên tay, gửi cho từng người để gợi ý món họ đang tìm (đầu tiên là Nhân vật, rồi Địa điểm, cuối cùng Hung khí).</li>
      <li>Người đọc mộng bàn bạc thoải mái, rồi <b>cắm nhang</b> vào lá mình đoán trên bàn và bấm Chốt.</li>
      <li><b>Linh cảm:</b> đặt ✓ (nghĩ người kia đoán đúng) hoặc ✗ (đoán sai) cho người khác. Đúng thì +1 linh cảm. Token được hoàn lại sau lượt 3.</li>
      <li>Đoán đúng thì sang món tiếp theo. Đoán sai thì giữ lại các lá mộng cũ và nhận thêm lá mới ở lượt sau.</li>
      <li><b>Quạ:</b> Oan hồn có vài con quạ, mỗi con cho phép bỏ các lá đang chọn và bốc lại.</li>
      <li>Hết 7 lượt mà còn người chưa tìm đủ 3 món thì cả nhóm thua. Xong sớm thì mỗi lượt dư được +1 linh cảm.</li></ul>
      <h3>Giai đoạn 2: Giấc mộng chung</h3>
      <ul><li>Các bộ 3 của mọi người được xếp thành nhóm có số. Oan hồn bí mật chọn 1 nhóm là hung thủ thật, rồi chọn 3 lá mộng (1 gợi ý nhân vật, 1 địa điểm, 1 hung khí). Ba lá được xáo trộn.</li>
      <li>Lá lật dần. Người linh cảm thấp phải bỏ phiếu sau lá 1, người trung bình sau lá 2, người cao nhất được xem cả 3 lá. Giai đoạn này <b>không được bàn bạc</b>.</li>
      <li>Nhóm nhiều phiếu nhất là lựa chọn chung (hòa thì người linh cảm cao nhất quyết). Đúng hung thủ: cả nhóm thắng!</li></ul>
      <div style="text-align:center;margin-top:14px"><button class="btn" id="closeRules">Đã hiểu</button></div>
    </div></div>`;
  }
  function bindRules() {
    const ov = document.getElementById('rulesOv'); if (!ov) return;
    ov.onclick = (e) => { if (e.target === ov || e.target.id === 'closeRules') { app.ui.rules = false; render(); } };
  }

  function bindGame(V) {
    $app.querySelectorAll('[data-zoom]').forEach(el => el.onclick = (e) => { e.stopPropagation(); app.ui.zoom = el.dataset.zoom; render(); });
    const zo = document.getElementById('zoomOv'); if (zo) zo.onclick = () => { app.ui.zoom = null; render(); };
    $app.querySelectorAll('[data-guess]').forEach(el => el.onclick = () => send({ type: 'guess', card: el.dataset.guess }));
    $app.querySelectorAll('[data-bet]').forEach(el => el.onclick = () => send({ type: 'bet', target: el.dataset.bet, kind: el.dataset.kind || null }));
    $app.querySelectorAll('[data-hand]').forEach(el => el.onclick = () => {
      const id = el.dataset.hand;
      if (V.phase === 'final' && app.ui.slot) { const slot = app.ui.slot, i = E.CATS.indexOf(slot); app.ui.slot = E.CATS.slice(i + 1).find(c => !V.final.picks[c]) || null; send({ type: 'finalPick', slot, card: id }); return; }
      app.ui.sel = app.ui.sel.includes(id) ? app.ui.sel.filter(x => x !== id) : app.ui.sel.concat(id); render();
    });
    $app.querySelectorAll('[data-give]').forEach(el => el.onclick = () => { send({ type: 'give', to: el.dataset.give, cards: app.ui.sel }); app.ui.sel = []; });
    const on = (id, f) => { const el = document.getElementById(id); if (el) el.onclick = f; };
    on('crow', () => { SFX.crow(); send({ type: 'crow', cards: app.ui.sel }); app.ui.sel = []; });
    on('clearSel', () => { app.ui.sel = []; render(); });
    on('lock', () => send({ type: 'lock' }));
    on('next', () => send({ type: 'next' }));
    on('rulesBtn', () => { app.ui.rules = true; render(); });
    on('endGame', () => { if (confirm('Kết thúc ván này và quay về phòng chờ?')) send({ type: 'toLobby' }); });
    bindRules();
  }

  function tickTimer() {
    const el = document.getElementById('timer'); if (!el) return;
    if (!app.localEnd || !app.V || app.V.phase !== 'psychic') { el.textContent = ''; return; }
    const s = Math.max(0, Math.ceil((app.localEnd - Date.now()) / 1000));
    el.textContent = `⏳ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    el.classList.toggle('low', s <= 15);
    if (s <= 10 && s > 0 && s !== tickTimer.last) { tickTimer.last = s; SFX.heartbeat(); }
  }
  function tickFinal() {
    const el = document.getElementById('finalTimer'); if (!el) return;
    if (!app.finalEnd || !app.V || app.V.phase !== 'final') { el.textContent = ''; return; }
    const s = Math.max(0, Math.ceil((app.finalEnd - Date.now()) / 1000));
    el.innerHTML = `⏳ Lá ${app.V.final.stage}: còn <b>${s}</b> giây`;
    el.classList.toggle('low', s <= 10);
    if (s <= 10 && s > 0 && s !== tickFinal.last) { tickFinal.last = s; SFX.heartbeat(); }
  }
  setInterval(tickTimer, 250);
  setInterval(tickFinal, 250);

  // ---------- Giai đoạn cuối ----------
  function groupCard(V, g, opts = {}) {
    const lbl = id => `<div>${art(id)}<div class="lbl">${esc(CARD[id].name)}</div></div>`;
    const owner = V.psy.find(p => p.id === g.owner);
    return `<div data-tilt=".35" class="group tilt ${opts.pick ? 'pick' : ''} ${opts.sel ? 'sel' : ''}" ${opts.pick ? `data-group="${g.no}"` : ''}>
      <div class="row"><span class="gno">Nhóm ${g.no}</span><span class="grow"></span>${opts.tag || ''}</div>
      <div class="trio">${lbl(g.char)}${lbl(g.loc)}${lbl(g.weap)}</div>
      <div class="muted" style="font-size:12px;margin-top:6px">Mộng của <span style="color:${owner.color}">${esc(pname(g.owner))}</span></div>
      ${opts.extra || ''}
    </div>`;
  }

  function renderFinal(V) {
    const F = V.final, amGhost = V.me === V.ghost, me = V.psy.find(p => p.id === V.me);
    let body = '';
    if (V.phase === 'end') {
      const truth = F ? F.culprit : null;
      body = `<div class="end-banner ${V.win ? 'win' : 'lose'} ${once('endb' + (V.log[0] ? V.log[0].t : ''), 'zoomin')}"><h2>${V.win ? 'Oan hồn siêu thoát' : 'Oan hồn còn vất vưởng'}</h2><p>${esc(V.endReason || '')}</p></div>`;
      if (F && F.cards) {
        body += `<div class="panel"><h3>Giấc mộng chung</h3><div class="shared">${F.cards.map(c => `<div class="slot">${art(c)}</div>`).join('')}</div></div>`;
        body += `<div class="groups">${F.groups.map(g => {
          const votes = Object.entries(F.votes || {}).filter(([, n]) => n === g.no).map(([id]) => `<span class="badge" style="background:${V.psy.find(p => p.id === id).color}">${esc(initials(id))}</span>`).join('');
          return groupCard(V, g, { sel: g.no === truth, tag: g.no === truth ? '<span class="res-no">HUNG THỦ</span>' : (g.no === F.chosen ? '<span class="muted">nhóm được chọn</span>' : ''), extra: `<div class="vote-tally">${votes}</div>` });
        }).join('')}</div>`;
      } else if (V.assign) {
        body += `<div class="panel"><h3>Đáp án của từng người</h3>${V.psy.map(p => `<div style="margin:4px 0"><b style="color:${p.color}">${esc(pname(p.id))}</b>: ${E.CATS.map(c => esc(CARD[V.assign[p.id][c]].name)).join(' · ')}</div>`).join('')}</div>`;
      }
      body += `<div class="row wrap" style="justify-content:center;margin-top:18px">${app.isHost ? '<button class="btn red" id="again">Về phòng chờ, chơi ván mới</button>' : '<span class="muted">Chờ chủ phòng mở ván mới...</span>'}</div>`;
    } else if (!F.cards) {
      if (amGhost) {
        const slots = E.CATS.map(c => `<div class="slot ${app.ui.slot === c ? 'active' : ''}" data-slot="${c}" style="cursor:pointer">${F.picks[c] ? art(F.picks[c]) : '<div class="cardback">+</div>'}<div class="slot-lbl">Gợi ý ${E.CAT_NAME[c]}</div></div>`).join('');
        body = `<div class="panel"><h3>Chọn hung thủ thật</h3><p class="muted">1) Bấm vào nhóm là hung thủ. 2) Bấm từng ô bên dưới rồi chọn lá mộng trên tay cho ô đó. 3) Xác nhận.</p>
          <div class="groups">${F.groups.map(g => groupCard(V, g, { pick: true, sel: F.culprit === g.no })).join('')}</div>
          <div class="shared">${slots}</div>
          <div style="text-align:center"><button class="btn red" id="fconfirm" ${F.culprit && E.CATS.every(c => F.picks[c]) ? '' : 'disabled'}>Gửi giấc mộng chung</button></div></div>`;
      } else {
        body = `<div class="panel"><h3>Oan hồn đang chuẩn bị giấc mộng chung...</h3><p class="muted">Các nhóm nghi phạm. Chỉ một nhóm là hung thủ thật.</p>
          <div class="groups">${F.groups.map(g => groupCard(V, g)).join('')}</div></div>`;
      }
    } else {
      const myTier = me ? F.tiers[me.id] : null;
      const canVote = me && myTier === F.stage && !(me.id in F.votes);
      const myVote = me && F.votes[me.id];
      const abstained = me && (me.id in F.votes) && !F.votes[me.id];
      const tierTxt = me ? `Linh cảm của bạn: <b>${me.level}</b>, bạn được xem <b>${myTier}</b> lá trước khi bỏ phiếu.` : 'Bạn là Oan hồn, chỉ quan sát.';
      const shared = F.cards.map((c, i) => `<div class="slot ${i === F.stage - 1 ? 'active' : ''} ${c ? once('sh' + c, 'flipin') : ''}">${c ? art(c) + '<button class="zoom-btn" data-zoom="' + c + '">⤢</button>' : '<div class="cardback">🏮</div>'}<div class="slot-lbl">Lá ${i + 1}</div></div>`).join('');
      const voted = (F.voted || []).map(id => `<span class="chip" style="border:1px solid ${V.psy.find(p => p.id === id).color}">${esc(pname(id))} đã bầu</span>`).join(' ');
      body = `<div class="panel"><h3>Giấc mộng chung</h3><p>${tierTxt} <b>Không bàn bạc!</b> Mỗi lượt bỏ phiếu có ${E.FINAL_SEC} giây.</p>
        ${amGhost ? `<p class="gold">Game đã bốc ngẫu nhiên hung thủ là <b>Nhóm ${F.culprit}</b> và chọn 3 lá mộng gợi ý. Bạn chỉ quan sát.</p>` : ''}
        <div class="final-timer" id="finalTimer"></div>
        <div class="shared" style="position:relative">${shared}</div>
        <p style="text-align:center">${canVote ? '<b class="gold">Đến lượt bạn: bấm vào nhóm bạn tin là hung thủ.</b>' : myVote ? `Bạn đã bầu Nhóm ${myVote}.` : abstained ? 'Bạn đã hết giờ, không bỏ phiếu.' : (me ? 'Chưa đến lượt bạn bầu, hãy xem kỹ các lá mộng.' : '')}</p>
        <div style="text-align:center;margin-bottom:10px">${voted}</div>
        <div class="groups">${F.groups.map(g => groupCard(V, g, { pick: canVote, sel: myVote === g.no || (amGhost && F.culprit === g.no) })).join('')}</div></div>`;
    }
    $app.innerHTML = `<div class="game"><div class="topbar"><div class="brand">Báo Mộng</div>${hoursBar(V)}<div class="phase-text">${V.phase === 'end' ? 'Kết cục' : '<b>Giấc mộng chung</b>: tìm ra hung thủ thật sự'}</div><span class="me-tag">${amGhost ? '👻 Oan hồn' : '🔮 Người đọc mộng'}</span><button class="iconbtn" id="rulesBtn">?</button></div>
      <div class="final-wrap"><div class="final">${body}</div><div class="side final-side">${chatBox()}</div></div></div>${chatFab()}
      ${amGhost && V.phase === 'final' && !F.cards ? finalDock(V) : ''}${zoomModal()}${rulesModal()}`;
    document.body.classList.toggle('has-dock', amGhost && V.phase === 'final' && !F.cards);
    document.body.classList.toggle('ghost-dock', amGhost && V.phase === 'final' && !F.cards);
    bindGame(V); bindChat();
    $app.querySelectorAll('[data-group]').forEach(el => el.onclick = () => {
      const g = +el.dataset.group;
      if (!F.cards) send({ type: 'finalPick', group: g });
      else if (confirm('Bỏ phiếu cho Nhóm ' + g + '? Không đổi lại được.')) send({ type: 'vote', group: g });
    });
    $app.querySelectorAll('[data-slot]').forEach(el => el.onclick = () => { app.ui.slot = el.dataset.slot; render(); });
    const ns = document.getElementById('noSlot'); if (ns) ns.onclick = () => { app.ui.slot = null; render(); };
    const fc = document.getElementById('fconfirm'); if (fc) fc.onclick = () => send({ type: 'finalConfirm' });
    const ag = document.getElementById('again'); if (ag) ag.onclick = () => send({ type: 'toLobby' });
  }

  function finalDock(V) {
    const F = V.final;
    return `<div class="dock"><div class="dock-inner"><div class="grow" style="min-width:0">
      <div class="dock-note">${app.ui.slot ? `Chọn lá cho ô <b class="gold">Gợi ý ${E.CAT_NAME[app.ui.slot]}</b>` : 'Bấm vào một ô gợi ý ở trên, rồi chọn lá trên tay'}</div>
      <div class="hand">${V.hand.map(id => { const used = E.CATS.find(c => F.picks[c] === id); return `<div class="hcard tilt ${used ? 'sel' : ''} ${app.ui.sel.includes(id) ? 'sel' : ''}" data-hand="${id}">${art(id)}${used ? `<div class="slotlbl">${E.CAT_NAME[used]}</div>` : ''}<button class="zoom-btn" data-zoom="${id}">⤢</button></div>`; }).join('')}</div></div>
      <div class="dock-actions">
        <button class="btn small ghosty" id="noSlot" ${app.ui.slot ? '' : 'disabled'}>Chế độ chọn lá để đổi</button>
        <button class="btn small" id="crow" ${V.crows > 0 && app.ui.sel.length ? '' : 'disabled'}>🐦‍⬛ Quạ: đổi lá đã chọn (còn ${V.crows})</button>
      </div>
    </div></div>`;
  }

  // ---------- Nút âm thanh ----------
  (function () {
    const box = document.createElement('div'); box.className = 'sound-ctl';
    const draw = () => { box.innerHTML = `<button data-snd="music" class="${SFX.state.music ? 'on' : ''}" title="Nhạc nền">${SFX.state.music ? '🎵' : '🔇'}<span>Nhạc</span></button><button data-snd="sfx" class="${SFX.state.sfx ? 'on' : ''}" title="Hiệu ứng">${SFX.state.sfx ? '🔊' : '🔈'}<span>Hiệu ứng</span></button>`; };
    draw(); document.body.appendChild(box);
    box.addEventListener('click', e => { const b = e.target.closest('[data-snd]'); if (!b) return; SFX.unlock(); const k = b.dataset.snd; SFX.set(k, !SFX.state[k]); draw(); });
    document.addEventListener('pointerdown', e => { if (e.target.closest('.btn, .qg, .tilt, .bet-btn, .seg button, .iconbtn, [data-group]')) setTimeout(SFX.tick, 0); }, true);
  })();

  // ---------- Khởi động ----------
  probeLocal().then(() => render());
  render();
})();
