// Lớp mạng: PeerJS (online, mỗi người một máy) hoặc BroadcastChannel (?local=1, thử nhiều tab trên cùng máy)
(function () {
  const PREFIX = 'baomong-v1-';
  const isLocal = new URLSearchParams(location.search).has('local');

  function makeId() { return Math.random().toString(36).slice(2, 10); }

  // ---------- Chế độ local (BroadcastChannel) ----------
  function localHost(code, handlers) {
    const ch = new BroadcastChannel(PREFIX + code);
    const conns = new Set();
    ch.onmessage = (e) => {
      const d = e.data;
      if (d.to !== 'host') return;
      if (d.kind === 'open') { conns.add(d.from); ch.postMessage({ to: d.from, kind: 'opened' }); handlers.onOpen && handlers.onOpen(d.from); }
      else if (d.kind === 'msg') handlers.onMessage(d.from, d.msg);
      else if (d.kind === 'close') { conns.delete(d.from); handlers.onClose && handlers.onClose(d.from); }
    };
    setTimeout(() => handlers.onReady && handlers.onReady(), 0);
    return {
      send(connId, msg) { ch.postMessage({ to: connId, kind: 'msg', msg }); },
      destroy() { ch.close(); }
    };
  }
  function localClient(code, handlers) {
    const ch = new BroadcastChannel(PREFIX + code);
    const me = makeId();
    let opened = false;
    ch.onmessage = (e) => {
      const d = e.data;
      if (d.to !== me) return;
      if (d.kind === 'opened') { if (!opened) { opened = true; handlers.onOpen(); } }
      else if (d.kind === 'msg') handlers.onMessage(d.msg);
    };
    const tryOpen = () => { if (!opened) { ch.postMessage({ to: 'host', from: me, kind: 'open' }); setTimeout(tryOpen, 800); } };
    tryOpen();
    setTimeout(() => { if (!opened) handlers.onError && handlers.onError('Không tìm thấy phòng ' + code); }, 6000);
    window.addEventListener('beforeunload', () => ch.postMessage({ to: 'host', from: me, kind: 'close' }));
    return {
      send(msg) { ch.postMessage({ to: 'host', from: me, kind: 'msg', msg }); },
      destroy() { ch.close(); }
    };
  }

  // ---------- Chế độ PeerJS ----------
  function peerHost(code, handlers) {
    let peer, destroyed = false, attempts = 0;
    const conns = new Map();
    function start() {
      peer = new Peer(PREFIX + code, { debug: 1 });
      peer.on('open', () => { attempts = 0; handlers.onReady && handlers.onReady(); });
      peer.on('connection', (conn) => {
        const id = conn.connectionId || makeId();
        conn.on('open', () => { conns.set(id, conn); handlers.onOpen && handlers.onOpen(id); });
        conn.on('data', (msg) => handlers.onMessage(id, msg));
        conn.on('close', () => { conns.delete(id); handlers.onClose && handlers.onClose(id); });
        conn.on('error', () => { conns.delete(id); handlers.onClose && handlers.onClose(id); });
      });
      peer.on('disconnected', () => { if (!destroyed) setTimeout(() => { try { peer.reconnect(); } catch (e) {} }, 1500); });
      peer.on('error', (err) => {
        if (err.type === 'unavailable-id' && attempts < 8) {
          // Mã phòng còn bị giữ (vd vừa tải lại trang). Thử lại sau vài giây.
          attempts++; peer.destroy(); setTimeout(start, 2500);
          handlers.onStatus && handlers.onStatus('Đang giữ lại mã phòng... (' + attempts + ')');
        } else if (err.type === 'unavailable-id') {
          handlers.onError && handlers.onError('Mã phòng đang được dùng. Hãy tạo phòng mới.');
        } else if (err.type === 'peer-unavailable') {
          /* bỏ qua */
        } else {
          handlers.onStatus && handlers.onStatus('Lỗi mạng: ' + err.type);
        }
      });
    }
    start();
    return {
      send(connId, msg) { const c = conns.get(connId); if (c && c.open) c.send(msg); },
      destroy() { destroyed = true; peer && peer.destroy(); }
    };
  }
  function peerClient(code, handlers) {
    let peer, conn, opened = false, destroyed = false;
    function connect() {
      conn = peer.connect(PREFIX + code, { reliable: true });
      conn.on('open', () => { opened = true; handlers.onOpen(); });
      conn.on('data', (msg) => handlers.onMessage(msg));
      conn.on('close', () => { if (!destroyed) { handlers.onStatus && handlers.onStatus('Mất kết nối, đang nối lại...'); setTimeout(connect, 2000); } });
    }
    peer = new Peer({ debug: 1 });
    peer.on('open', connect);
    peer.on('disconnected', () => { if (!destroyed) setTimeout(() => { try { peer.reconnect(); } catch (e) {} }, 1500); });
    peer.on('error', (err) => {
      if (err.type === 'peer-unavailable') {
        if (!opened) handlers.onError && handlers.onError('Không tìm thấy phòng ' + code + '. Kiểm tra lại mã.');
        else setTimeout(connect, 3000);
      } else handlers.onStatus && handlers.onStatus('Lỗi mạng: ' + err.type);
    });
    return {
      send(msg) { if (conn && conn.open) conn.send(msg); },
      destroy() { destroyed = true; peer && peer.destroy(); }
    };
  }

  window.Net = {
    isLocal,
    host: (code, h) => (isLocal || typeof Peer === 'undefined' ? localHost : peerHost)(code, h),
    join: (code, h) => (isLocal || typeof Peer === 'undefined' ? localClient : peerClient)(code, h),
  };
})();
