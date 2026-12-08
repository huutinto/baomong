// Âm thanh ma mị, tự tạo bằng Web Audio (không cần file nhạc)
(function () {
  let ctx = null, master, musicBus, sfxBus, verb, started = false, ambTimers = [];
  const store = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v === '1'; } catch (e) { return d; } };
  const S = { music: store('bm-music', true), sfx: store('bm-sfx', true) };

  function impulse(sec, decay) {
    const len = ctx.sampleRate * sec, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return buf;
  }
  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination);
    verb = ctx.createConvolver(); verb.buffer = impulse(4.5, 2.6);
    const vg = ctx.createGain(); vg.gain.value = .55; verb.connect(vg); vg.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = S.music ? .5 : 0; musicBus.connect(master); musicBus.connect(verb);
    sfxBus = ctx.createGain(); sfxBus.gain.value = S.sfx ? .8 : 0; sfxBus.connect(master); sfxBus.connect(verb);
    return true;
  }
  const now = () => ctx.currentTime;
  function noiseBuf(sec) { const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }

  // ---------- Nhạc nền ----------
  function startMusic() {
    if (started || !ctx) return; started = true;
    const t = now();
    // Dàn drone trầm (âm giai ngũ cung buồn)
    [[55, 'sine', .22], [82.4, 'triangle', .08], [110.6, 'sine', .07], [164.8, 'sine', .035]].forEach(([f, type, v], i) => {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      o.type = type; o2.type = type; o.frequency.value = f; o2.frequency.value = f * 1.004;
      lp.type = 'lowpass'; lp.frequency.value = 420;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .05 + i * .03; lg.gain.value = v * .6; lfo.connect(lg); lg.connect(g.gain);
      g.gain.value = 0; g.gain.linearRampToValueAtTime(v, t + 6);
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(musicBus);
      o.start(); o2.start(); lfo.start();
    });
    // Gió hú
    const n = ctx.createBufferSource(); n.buffer = noiseBuf(4); n.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 6; bp.frequency.value = 500;
    const wl = ctx.createOscillator(), wg = ctx.createGain(); wl.frequency.value = .07; wg.gain.value = 320; wl.connect(wg); wg.connect(bp.frequency);
    const ng = ctx.createGain(); ng.gain.value = 0; ng.gain.linearRampToValueAtTime(.16, t + 8);
    const al = ctx.createOscillator(), ag = ctx.createGain(); al.frequency.value = .11; ag.gain.value = .08; al.connect(ag); ag.connect(ng.gain);
    n.connect(bp); bp.connect(ng); ng.connect(musicBus); n.start(); wl.start(); al.start();
    // Chuông gió, đàn bầu xa xa, quạ thỉnh thoảng
    const loop = (fn, min, max) => { const go = () => { ambTimers.push(setTimeout(() => { if (S.music) fn(); go(); }, (min + Math.random() * (max - min)) * 1000)); }; go(); };
    loop(() => windChime(), 6, 14);
    loop(() => danBau(), 14, 28);
    loop(() => crow(musicBus, .35), 25, 55);
    loop(() => whisper(musicBus), 30, 60);
  }
  const PENTA = [220, 247.5, 293.3, 330, 392, 440, 495, 586.6, 660];
  function bell(f, t, vol, dec, out) {
    [1, 2.76, 5.4, 8.93].forEach((m, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * m;
      env(g, t, .004, vol / (i * 1.8 + 1), dec / (i * .7 + 1)); o.connect(g); g.connect(out || sfxBus); o.start(t); o.stop(t + dec + .1);
    });
  }
  function windChime() { const t = now(); const k = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < k; i++) bell(PENTA[Math.floor(Math.random() * PENTA.length)] * 2, t + i * (.12 + Math.random() * .25), .05, 2.5, musicBus); }
  function danBau() { // tiếng đàn bầu: một nốt luyến cao độ
    const t = now(), f = PENTA[Math.floor(Math.random() * 5)], o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'triangle'; lp.type = 'lowpass'; lp.frequency.value = 1400;
    o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.12, t + .6); o.frequency.linearRampToValueAtTime(f * .94, t + 1.4); o.frequency.linearRampToValueAtTime(f, t + 2.2);
    const vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5; vg.gain.value = f * .012; vib.connect(vg); vg.connect(o.frequency);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + 3);
    o.connect(lp); lp.connect(g); g.connect(musicBus); o.start(t); vib.start(t); o.stop(t + 3.1); vib.stop(t + 3.1);
  }
  function whisper(out) {
    const t = now(), n = ctx.createBufferSource(); n.buffer = noiseBuf(2);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2; bp.frequency.setValueAtTime(2400, t); bp.frequency.linearRampToValueAtTime(1500, t + 1.6);
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.06, t + .5); g.gain.linearRampToValueAtTime(.0001, t + 1.8);
    const am = ctx.createOscillator(), amg = ctx.createGain(); am.frequency.value = 7; amg.gain.value = .03; am.connect(amg); amg.connect(g.gain);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    n.connect(bp); bp.connect(g); if (pan) { pan.pan.setValueAtTime(-1, t); pan.pan.linearRampToValueAtTime(1, t + 1.8); g.connect(pan); pan.connect(out); } else g.connect(out);
    n.start(t); am.start(t); n.stop(t + 2); am.stop(t + 2);
  }

  // ---------- Hiệu ứng ----------
  function crow(out, vol) {
    out = out || sfxBus; vol = vol || 1;
    const t0 = now(), k = 2 + Math.floor(Math.random() * 2);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null; if (pan) { pan.pan.value = Math.random() * 1.6 - .8; pan.connect(out); }
    for (let i = 0; i < k; i++) {
      const t = t0 + i * (.38 + Math.random() * .1), f = 420 + Math.random() * 120;
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(f * 1.25, t); o.frequency.exponentialRampToValueAtTime(f, t + .06); o.frequency.exponentialRampToValueAtTime(f * .72, t + .28);
      const rough = ctx.createOscillator(), rg = ctx.createGain(); rough.frequency.value = 38; rg.gain.value = 60; rough.connect(rg); rg.connect(o.frequency);
      const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 1350; f1.Q.value = 4;
      const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 2600; f2.Q.value = 5;
      const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5 * vol, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .32);
      o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g); g.connect(pan || out);
      o.start(t); rough.start(t); o.stop(t + .35); rough.stop(t + .35);
    }
  }
  function gong() {
    const t = now();
    [[73, .35, 6], [146.5, .12, 4.5], [219.7, .1, 3.5], [311, .06, 2.5], [97.9, .1, 5]].forEach(([f, v, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(f * 1.01, t); o.frequency.exponentialRampToValueAtTime(f, t + 1.5);
      env(g, t, .02, v, d); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + d + .2);
    });
    const n = ctx.createBufferSource(); n.buffer = noiseBuf(.3); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300;
    const g = ctx.createGain(); env(g, t, .005, .4, .25); n.connect(lp); lp.connect(g); g.connect(sfxBus); n.start(t);
  }
  function swish(vol) {
    const t = now(), n = ctx.createBufferSource(); n.buffer = noiseBuf(.4);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(600, t); bp.frequency.exponentialRampToValueAtTime(3500, t + .2);
    const g = ctx.createGain(); env(g, t, .03, .25 * (vol || 1), .2);
    n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + .4);
  }
  function deal(count) { for (let i = 0; i < Math.min(count || 6, 12); i++) setTimeout(() => swish(.6), i * 55); }
  function vision() { const t = now(); swish(.8); [659, 880, 1319].forEach((f, i) => bell(f, t + .15 + i * .09, .06, 2.2)); }
  function correct() {
    const t = now();
    [440, 554, 659, 880, 1109].forEach((f, i) => bell(f, t + i * .085, .09, 2.8));
    const n = ctx.createBufferSource(); n.buffer = noiseBuf(1.5); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 6000;
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t + .3); g.gain.linearRampToValueAtTime(.05, t + .5); g.gain.linearRampToValueAtTime(.0001, t + 1.5);
    n.connect(hp); hp.connect(g); g.connect(sfxBus); n.start(t + .3);
  }
  function wrong() {
    const t = now();
    [[110, 116.5], [164.8, 174.6]].forEach(([a, b]) => [a, b].forEach(f => {
      const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(); o.type = 'sawtooth'; lp.type = 'lowpass'; lp.frequency.value = 500;
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .8, t + 1.4);
      env(g, t, .02, .08, 1.4); o.connect(lp); lp.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 1.6);
    }));
    whisper(sfxBus);
  }
  function tick() { const t = now(), o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(1800, t); o.frequency.exponentialRampToValueAtTime(900, t + .04); env(g, t, .002, .06, .05); o.connect(g); g.connect(master); o.start(t); o.stop(t + .08); }
  function pop() { const t = now(), o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1100, t + .08); env(g, t, .005, .12, .12); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + .2); }
  function heartbeat() {
    const t = now();
    [0, .22].forEach((d, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(70, t + d); o.frequency.exponentialRampToValueAtTime(40, t + d + .15); env(g, t + d, .01, i ? .35 : .5, .18); o.connect(g); g.connect(master); o.start(t + d); o.stop(t + d + .3); });
  }
  function win() { const t = now(); gong(); [293, 370, 440, 587, 740, 880, 1175].forEach((f, i) => bell(f, t + .4 + i * .14, .08, 3.5)); setTimeout(() => S.sfx && windChime(), 1500); }
  function lose() { const t = now(); wrong(); setTimeout(() => crow(sfxBus, 1), 600); setTimeout(() => crow(sfxBus, .7), 1600);
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(65, t); o.frequency.exponentialRampToValueAtTime(41, t + 4); env(g, t, .3, .3, 4); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 4.5); }

  const safe = fn => (...a) => { if (!ctx || ctx.state !== 'running' || !S.sfx) return; try { fn(...a); } catch (e) { } };
  function unlock() {
    if (!init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    startMusic();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, unlock, { passive: true }));

  function set(key, val) {
    S[key] = val; try { localStorage.setItem('bm-' + key, val ? '1' : '0'); } catch (e) { }
    if (!ctx) return;
    const bus = key === 'music' ? musicBus : sfxBus, target = val ? (key === 'music' ? .5 : .8) : 0;
    bus.gain.cancelScheduledValues(now()); bus.gain.setTargetAtTime(target, now(), .3);
  }

  window.SFX = {
    state: S, set, unlock,
    crow: safe(() => crow(sfxBus, 1)), gong: safe(gong), deal: safe(deal), vision: safe(vision), correct: safe(correct), wrong: safe(wrong),
    tick: safe(tick), pop: safe(pop), heartbeat: safe(heartbeat), win: safe(win), lose: safe(lose), swish: safe(swish),
  };
})();
