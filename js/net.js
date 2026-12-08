// Lớp mạng.
// Online: chuyển tin qua máy chủ MQTT công cộng (WebSocket), chạy được trên mọi mạng (Wi-Fi, 4G, công ty),
// không cần kết nối trực tiếp giữa các máy. Kết nối song song 2 máy chủ để dự phòng, tin trùng sẽ được lọc.
// Thử trên 1 máy: thêm ?local=1 vào link, mở nhiều tab.
(function () {
  const PREFIX = 'baomong-v2/';
  const BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt',
  ];
  const isLocal = new URLSearchParams(location.search).has('local');
  const rid = () => Math.random().toString(36).slice(2, 10);

  // ---------- Bus: gửi/nhận theo "kênh" ----------
  function localBus(onMsg, onStatus) {
    const ch = new BroadcastChannel('baomong-local');
    ch.onmessage = (e) => onMsg(e.data.topic, e.data.payload);
    setTimeout(() => onStatus('ok', 1), 0);
    return {
      sub() { }, pub(topic, payload) { ch.postMessage({ topic, payload }); },
      close() { ch.close(); },
    };
  }

  function mqttBus(onMsg, onStatus) {
    const subs = new Set();
    const clients = [];
    if (typeof mqtt === 'undefined') { setTimeout(() => onStatus('nolib', 0), 0); return { sub() { }, pub() { }, close() { } }; }
    const count = () => clients.filter(c => c.connected).length;
    BROKERS.forEach(url => {
      let c;
      try {
        c = mqtt.connect(url, { clientId: 'bm_' + rid(), clean: true, keepalive: 30, reconnectPeriod: 2500, connectTimeout: 8000 });
      } catch (e) { return; }
      clients.push(c);
      c.on('connect', () => { subs.forEach(t => c.subscribe(t, { qos: 0 })); onStatus('ok', count()); });
      c.on('close', () => onStatus(count() ? 'ok' : 'down', count()));
      c.on('error', () => { });
      c.on('message', (topic, buf) => { try { onMsg(topic, JSON.parse(buf.toString())); } catch (e) { } });
    });
    // Điện thoại tạm dừng trang khi chuyển app. Quay lại thì nối lại ngay, không chờ.
    const wake = () => { if (document.visibilityState === 'visible') clients.forEach(c => { if (!c.connected && !c.disconnecting) { try { c.reconnect(); } catch (e) { } } }); };
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('online', wake);
    window.addEventListener('pageshow', wake);
    return {
      sub(t) { subs.add(t); clients.forEach(c => c.connected && c.subscribe(t, { qos: 0 })); },
      pub(t, payload) { const s = JSON.stringify(payload); clients.forEach(c => c.connected && c.publish(t, s, { qos: 0 })); },
      close() { clients.forEach(c => { try { c.end(true); } catch (e) { } }); },
    };
  }

  function makeBus(onMsg, onStatus) {
    const seen = new Set(), order = [];
    const handler = (topic, p) => {
      if (!p || !p.mid || seen.has(p.mid)) return; // lọc tin trùng
      seen.add(p.mid); order.push(p.mid); if (order.length > 800) seen.delete(order.shift());
      onMsg(topic, p);
    };
    return (isLocal ? localBus : mqttBus)(handler, onStatus);
  }

  // ---------- Chủ phòng ----------
  function host(code, h) {
    const base = PREFIX + code;
    const conns = new Set();
    let ready = false;
    const bus = makeBus((topic, p) => {
      if (topic !== base + '/host' && !(isLocal && p.to === 'host' && p.room === code)) return;
      if (p.kind === 'open') { conns.add(p.from); send(p.from, null, 'opened'); h.onOpen && h.onOpen(p.from); }
      else if (p.kind === 'msg') { conns.add(p.from); h.onMessage(p.from, p.msg); }
      else if (p.kind === 'close') { conns.delete(p.from); h.onClose && h.onClose(p.from); }
    }, (st, n) => {
      if (st === 'ok') { bus.pub(base + '/all', { mid: rid(), room: code, to: 'all', kind: 'hostup' }); }
      if (st === 'ok' && !ready) { ready = true; h.onReady && h.onReady(); }
      else if (st === 'nolib') h.onError && h.onError('Không tải được thư viện kết nối. Kiểm tra mạng rồi tải lại trang.');
      else if (st === 'down') h.onStatus && h.onStatus('Mất kết nối mạng, đang thử lại...');
      else if (st === 'ok') h.onStatus && h.onStatus('');
    });
    bus.sub(base + '/host');
    function send(connId, msg, kind) {
      bus.pub(base + '/c/' + connId, { mid: rid(), room: code, to: connId, kind: kind || 'msg', msg });
    }
    return { send: (connId, msg) => send(connId, msg), destroy: () => bus.close() };
  }

  // ---------- Người vào phòng ----------
  function join(code, h) {
    const base = PREFIX + code;
    const me = rid();
    let opened = false, gotAny = false, timer = null, tries = 0;
    const bus = makeBus((topic, p) => {
      if (isLocal && p.room !== code) return;
      if (p.to === me && p.kind === 'opened') { gotAny = true; if (!opened) { opened = true; h.onOpen(); } }
      else if (p.to === me && p.kind === 'msg') { gotAny = true; h.onMessage(p.msg); }
      else if (p.to === 'all' && p.kind === 'hostup') { opened = false; tries = 0; knock(); } // chủ phòng vừa mở lại / nối lại
    }, (st) => {
      if (st === 'ok') knock();
      else if (st === 'nolib') h.onError && h.onError('Không tải được thư viện kết nối. Kiểm tra mạng rồi tải lại trang.');
      else if (st === 'down') h.onStatus && h.onStatus('Mất kết nối mạng, đang thử lại...');
    });
    bus.sub(base + '/c/' + me);
    bus.sub(base + '/all');
    function knock() {
      clearTimeout(timer);
      if (opened) return;
      bus.pub(base + '/host', { mid: rid(), room: code, to: 'host', from: me, kind: 'open' });
      tries++;
      if (tries === 8 && !gotAny) h.onStatus && h.onStatus('Đang chờ chủ phòng ' + code + '... Nếu chủ phòng dùng điện thoại, nhờ họ mở lại trang game (đừng để ở app khác). Bạn cứ để nguyên trang này, sẽ tự vào khi chủ phòng quay lại.');
      timer = setTimeout(knock, 1500);
    }
    window.addEventListener('beforeunload', () => bus.pub(base + '/host', { mid: rid(), room: code, to: 'host', from: me, kind: 'close' }));
    return {
      send(msg) { bus.pub(base + '/host', { mid: rid(), room: code, to: 'host', from: me, kind: 'msg', msg }); },
      destroy() { clearTimeout(timer); bus.close(); },
    };
  }

  window.Net = { isLocal, host, join };
})();
