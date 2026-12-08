// Luật chơi (chạy trên máy chủ phòng). Không phụ thuộc giao diện, có thể test bằng Node.
(function (root) {
  const CATS = ['char', 'loc', 'weap'];
  const CAT_NAME = { char: 'Nhân vật', loc: 'Địa điểm', weap: 'Hung khí' };
  const BOARDS = { auto: 'Theo độ khó', 8: '8 lá', 12: '12 lá', 16: '16 lá', 20: 'Tất cả 20' };
  const DECKS = { close: 'Rất dễ', clear: 'Dễ + Rất dễ', mix: 'Trộn tất cả', abstract: 'Trừu tượng' };
  const FINAL_SEC = 60;
  const DECK_SETS = { close: ['close'], clear: ['clear', 'close'], mix: ['clear', 'close', 'abstract'], abstract: ['abstract'] };
  const DIFF = {
    easy: { label: 'Dễ', extra: 1, crows: 3 },
    normal: { label: 'Vừa', extra: 2, crows: 2 },
    hard: { label: 'Khó', extra: 3, crows: 1 },
  };
  const HAND = 7, HOURS = 7;
  const COLORS = ['#e4572e', '#29b6a8', '#f2c14e', '#9b5de5', '#4ea8de', '#f78fb3'];

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function tokensFor(n) { return n <= 1 ? 0 : n <= 3 ? 4 : n <= 4 ? 5 : 6; }

  function log(S, text) { S.log.push({ t: Date.now(), text }); if (S.log.length > 80) S.log.shift(); }
  function name(S, id) { const p = S.players.find(p => p.id === id); return p ? p.name : '?'; }

  function draw(S) {
    while (S.hand.length < HAND) {
      if (!S.deck.length) {
        if (!S.discard.length) break;
        S.deck = shuffle(S.discard); S.discard = [];
      }
      S.hand.push(S.deck.pop());
    }
  }

  function newGame(data, players, ghostId, opts) {
    const diff = DIFF[opts.difficulty] ? opts.difficulty : 'normal';
    const psychics = players.filter(p => p.id !== ghostId);
    const n = psychics.length;
    if (n < 1) throw new Error('Cần ít nhất 1 Người đọc mộng');
    const maxK = Math.min(data.char.length, data.loc.length, data.weap.length);
    const fixed = +opts.board;
    const k = Math.min(maxK, fixed ? Math.max(fixed, n + 1) : n + DIFF[diff].extra);
    const board = {}, assign = {};
    psychics.forEach(p => assign[p.id] = {});
    CATS.forEach(c => {
      board[c] = shuffle(data[c].map(x => x.id)).slice(0, k);
      const pick = shuffle(board[c]);
      psychics.forEach((p, i) => assign[p.id][c] = pick[i]);
    });
    const T = tokensFor(n);
    const S = {
      v: 1, phase: 'ghost', hour: 1, difficulty: diff,
      timerSec: opts.timerSec || 0, timerEnd: null,
      players: players.map(p => ({ id: p.id, name: p.name })),
      ghost: ghostId,
      psy: psychics.map((p, i) => ({ id: p.id, color: COLORS[i % COLORS.length], stage: 0, found: [], visions: [], level: 0, guess: null, locked: false, yes: T, no: T, given: false })),
      bets: {}, board, assign,
      deck: shuffle(data.vision.filter(v => (DECK_SETS[opts.deck] || DECK_SETS.clear).includes(v.set || 'abstract')).map(v => v.id)), discard: [], hand: [],
      crows: DIFF[diff].crows, results: null, final: null, log: [],
      hints: data.vision.filter(v => v.hint).reduce((m, v) => { (m[v.hint] = m[v.hint] || []).push(v.id); return m; }, {}),
      pool: data.vision.filter(v => (v.set || 'abstract') !== 'abstract').map(v => v.id),
    };
    draw(S);
    log(S, 'Đêm rằm tháng Bảy. Oan hồn bắt đầu báo mộng...');
    return S;
  }

  const P = (S, id) => S.psy.find(p => p.id === id);
  const active = (S) => S.psy.filter(p => p.stage < 3);

  function startPsychicPhase(S) {
    S.phase = 'psychic';
    S.bets = {};
    S.psy.forEach(p => { p.guess = null; p.locked = false; });
    S.timerEnd = S.timerSec ? Date.now() + S.timerSec * 1000 : null;
    log(S, `Lượt ${S.hour}: Người đọc mộng cắm nhang đoán.`);
  }

  function resolve(S) {
    const results = [];
    active(S).forEach(p => {
      const cat = CATS[p.stage];
      const ok = !!p.guess && p.guess === S.assign[p.id][cat];
      results.push({ id: p.id, cat, guess: p.guess, ok });
    });
    // Linh cảm
    Object.keys(S.bets).forEach(target => {
      const r = results.find(r => r.id === target);
      if (!r) return;
      Object.entries(S.bets[target]).forEach(([bettor, kind]) => {
        const b = P(S, bettor); if (!b) return;
        if ((kind === 'yes') === r.ok) b.level++;
      });
    });
    results.forEach(r => {
      const p = P(S, r.id);
      if (r.ok) {
        p.found.push(r.guess); p.stage++;
        S.discard.push(...p.visions.map(v => v.id)); p.visions = [];
        log(S, `${name(S, p.id)} đoán đúng ${CAT_NAME[r.cat].toLowerCase()}!`);
      } else {
        log(S, `${name(S, p.id)} đoán sai ${CAT_NAME[r.cat].toLowerCase()}.`);
      }
    });
    S.results = { hour: S.hour, list: results, bets: S.bets };
    S.phase = 'reveal'; S.timerEnd = null;
  }

  function nextHour(S) {
    if (S.hour === 3) { // hoàn lại token linh cảm sau lượt 3
      const T = tokensFor(S.psy.length); S.psy.forEach(p => { p.yes = T; p.no = T; });
    }
    if (!active(S).length) {
      const bonus = HOURS - S.hour;
      if (bonus > 0) { S.psy.forEach(p => p.level += bonus); log(S, `Xong sớm! Mọi người được cộng ${bonus} linh cảm.`); }
      return startFinal(S);
    }
    if (S.hour >= HOURS) {
      S.phase = 'end'; S.win = false; S.endReason = 'Hết 7 lượt mà vẫn còn người chưa tìm ra mộng của mình. Oan hồn mãi không siêu thoát...';
      log(S, 'Thất bại.'); return;
    }
    S.hour++;
    S.phase = 'ghost'; S.results = null;
    S.psy.forEach(p => { p.given = false; p.guess = null; p.locked = false; });
    log(S, `Lượt ${S.hour} bắt đầu. Oan hồn gửi giấc mộng.`);
  }

  function tiers(S) {
    // Hạng linh cảm: cao nhất xem 3 lá, giữa xem 2, thấp nhất xem 1
    const lv = S.psy.map(p => p.level).sort((a, b) => b - a);
    const n = lv.length; const t = {};
    S.psy.forEach(p => {
      const rank = lv.indexOf(p.level); // vị trí đầu tiên => hòa thì lấy hạng cao
      const frac = rank / n;
      t[p.id] = frac < 1 / 3 ? 3 : frac < 2 / 3 ? 2 : 1;
    });
    if (n === 1) t[S.psy[0].id] = 3;
    return t;
  }

  function startFinal(S) {
    S.phase = 'final';
    draw(S);
    const groups = shuffle(S.psy.map(p => p.id)).map((id, i) => ({ no: i + 1, owner: id, char: S.assign[id].char, loc: S.assign[id].loc, weap: S.assign[id].weap }));
    const culprit = groups[Math.floor(Math.random() * groups.length)];
    const used = new Set(), picks = {};
    CATS.forEach(c => {
      const target = culprit[c];
      let opts = (S.hints[target] || []).filter(id => !used.has(id));
      if (!opts.length) opts = (S.pool.length ? S.pool : S.deck.concat(S.discard, S.hand)).filter(id => !used.has(id));
      picks[c] = opts[Math.floor(Math.random() * opts.length)]; used.add(picks[c]);
    });
    S.hand = S.hand.filter(id => !used.has(id)); S.deck = S.deck.filter(id => !used.has(id)); S.discard = S.discard.filter(id => !used.has(id));
    S.final = { groups, culprit: culprit.no, picks, cards: shuffle(CATS.map(c => picks[c])), stage: 1, tiers: tiers(S), votes: {}, stageEnd: null };
    log(S, 'Mọi giấc mộng đã sáng tỏ. Số phận đã chọn ra hung thủ, giấc mộng chung bắt đầu. Không được bàn bạc!');
    advanceFinal(S);
  }

  function advanceFinal(S) {
    const F = S.final;
    while (F.stage <= 3) {
      const need = S.psy.filter(p => F.tiers[p.id] === F.stage && !(p.id in F.votes));
      if (F.stage >= 1 && need.length) { if (!F.stageEnd || F.stageFor !== F.stage) { F.stageEnd = Date.now() + FINAL_SEC * 1000; F.stageFor = F.stage; } return; }
      if (F.stage === 3) break;
      F.stage++;
    }
    // Kiểm phiếu
    const count = {};
    Object.values(F.votes).forEach(g => { if (g) count[g] = (count[g] || 0) + 1; });
    F.stageEnd = null;
    const max = Math.max(0, ...Object.values(count));
    let top = Object.keys(count).filter(g => count[g] === max).map(Number);
    if (top.length > 1) {
      // hòa: người linh cảm cao nhất trong số đã bầu cho các nhóm hòa quyết định
      let best = null;
      S.psy.forEach(p => { if (top.includes(F.votes[p.id]) && (!best || p.level > best.level)) best = p; });
      top = [F.votes[best.id]];
    }
    F.chosen = top[0] || null;
    S.win = F.chosen === F.culprit;
    S.phase = 'end';
    S.endReason = S.win ? 'Hung thủ đã bị vạch mặt. Oan hồn được siêu thoát!' : 'Đoán nhầm người. Oan hồn vẫn còn vất vưởng trong phủ...';
    log(S, S.win ? 'Chiến thắng!' : 'Thất bại.');
  }

  // ----- Xử lý hành động -----
  function act(S, pid, a) {
    const isGhost = pid === S.ghost;
    const me = P(S, pid);
    switch (a.type) {
      case 'give': {
        if (!isGhost || S.phase !== 'ghost') return 'Không phải lượt của Oan hồn';
        const t = P(S, a.to);
        if (!t || t.stage >= 3) return 'Người này đã xong';
        const cards = (a.cards || []).filter(c => S.hand.includes(c));
        if (!cards.length) return 'Chọn ít nhất 1 lá mộng';
        S.hand = S.hand.filter(c => !cards.includes(c));
        cards.forEach(c => t.visions.push({ id: c, hour: S.hour }));
        t.given = true;
        log(S, `Oan hồn gửi ${cards.length} giấc mộng cho ${name(S, t.id)}.`);
        draw(S);
        if (active(S).every(p => p.given)) startPsychicPhase(S);
        return null;
      }
      case 'crow': {
        if (!isGhost || !['ghost', 'final'].includes(S.phase)) return 'Không dùng quạ lúc này';
        if (S.phase === 'final' && S.final.cards) return 'Đã chọn xong';
        if (S.crows <= 0) return 'Hết quạ';
        const cards = (a.cards || []).filter(c => S.hand.includes(c));
        if (!cards.length) return 'Chọn lá muốn đổi';
        S.hand = S.hand.filter(c => !cards.includes(c));
        S.discard.push(...cards); S.crows--;
        if (S.final) CATS.forEach(c => { if (cards.includes(S.final.picks[c])) S.final.picks[c] = null; });
        draw(S);
        log(S, `Một con quạ bay qua... Oan hồn đổi ${cards.length} lá mộng.`);
        return null;
      }
      case 'guess': {
        if (S.phase !== 'psychic' || !me || me.stage >= 3 || me.locked) return 'Không thể đoán lúc này';
        const cat = CATS[me.stage];
        if (!S.board[cat].includes(a.card)) return 'Lá này không thuộc loại cần đoán';
        if (S.psy.some(p => p.found.includes(a.card))) return 'Lá này đã có chủ';
        me.guess = a.card; return null;
      }
      case 'bet': {
        if (S.phase !== 'psychic' || !me || me.locked) return 'Không thể đặt linh cảm lúc này';
        const t = P(S, a.target);
        if (!t || t.id === pid || t.stage >= 3) return 'Không đặt cho người này được';
        S.bets[t.id] = S.bets[t.id] || {};
        const prev = S.bets[t.id][pid];
        if (prev) me[prev]++;
        delete S.bets[t.id][pid];
        if (a.kind === 'yes' || a.kind === 'no') {
          if (me[a.kind] <= 0) { if (prev) { me[prev]--; S.bets[t.id][pid] = prev; } return 'Hết token này'; }
          me[a.kind]--; S.bets[t.id][pid] = a.kind;
        }
        return null;
      }
      case 'lock': {
        if (S.phase !== 'psychic' || !me) return 'Không thể chốt lúc này';
        if (me.stage < 3 && !me.guess) return 'Hãy cắm nhang vào một lá trước';
        me.locked = !me.locked || !!a.force;
        if (S.psy.every(p => p.locked)) resolve(S);
        return null;
      }
      case 'timeout': {
        if (S.phase === 'psychic' && S.timerEnd && Date.now() >= S.timerEnd - 300) { resolve(S); }
        return null;
      }
      case 'next': {
        if (S.phase !== 'reveal') return null;
        if (!isGhost && !a.host) return 'Oan hồn (hoặc chủ phòng) bấm tiếp tục';
        nextHour(S); return null;
      }
      case 'finalPick': {
        if (!isGhost || S.phase !== 'final' || S.final.cards) return 'Không thể chọn lúc này';
        const F = S.final;
        if (a.group != null) { if (!F.groups.some(g => g.no === a.group)) return 'Nhóm không hợp lệ'; F.culprit = a.group; }
        if (a.slot && CATS.includes(a.slot)) {
          if (a.card && !S.hand.includes(a.card)) return 'Lá không có trên tay';
          CATS.forEach(c => { if (F.picks[c] === a.card) F.picks[c] = null; });
          F.picks[a.slot] = a.card || null;
        }
        return null;
      }
      case 'finalConfirm': {
        if (!isGhost || S.phase !== 'final' || S.final.cards) return 'Không thể xác nhận';
        const F = S.final;
        if (!F.culprit || CATS.some(c => !F.picks[c])) return 'Chọn nhóm hung thủ và đủ 3 lá mộng';
        F.cards = shuffle(CATS.map(c => F.picks[c]));
        S.hand = S.hand.filter(c => !F.cards.includes(c));
        F.stage = 1;
        log(S, 'Giấc mộng chung bắt đầu hiện ra. Không được bàn bạc!');
        advanceFinal(S); return null;
      }
      case 'finalTimeout': {
        const F = S.final;
        if (S.phase !== 'final' || !F || !F.stageEnd || Date.now() < F.stageEnd - 300) return null;
        S.psy.forEach(p => { if (F.tiers[p.id] === F.stage && !(p.id in F.votes)) { F.votes[p.id] = 0; log(S, `${name(S, p.id)} hết giờ, không bỏ phiếu.`); } });
        advanceFinal(S); return null;
      }
      case 'vote': {
        if (S.phase !== 'final' || !S.final.cards || !me) return 'Chưa đến lúc bầu';
        const F = S.final;
        if (F.tiers[pid] !== F.stage) return 'Chưa đến lượt bạn bầu';
        if (pid in F.votes) return 'Bạn đã bầu';
        if (!F.groups.some(g => g.no === a.group)) return 'Nhóm không hợp lệ';
        F.votes[pid] = a.group;
        log(S, `${name(S, pid)} đã bỏ phiếu.`);
        advanceFinal(S); return null;
      }
    }
    return 'Hành động lạ';
  }

  // Ẩn thông tin bí mật theo từng người xem
  function viewFor(S, pid) {
    const V = JSON.parse(JSON.stringify(S));
    V.deckCount = S.deck.length; delete V.deck; delete V.discard; delete V.hints; delete V.pool;
    if (V.final && S.final.stageEnd) V.final.remain = S.final.stageEnd - Date.now();
    V.me = pid;
    if (S.phase === 'end') return V;
    if (pid !== S.ghost) {
      delete V.assign; delete V.hand;
      V.handCount = S.hand.length;
      if (V.final) {
        delete V.final.culprit; delete V.final.picks;
        if (V.final.cards) V.final.cards = V.final.cards.map((c, i) => (i < V.final.stage ? c : null));
        V.final.voted = Object.keys(V.final.votes);
        const mine = S.final.votes[pid]; V.final.votes = mine ? { [pid]: mine } : {};
      }
    } else if (V.final) {
      V.final.voted = Object.keys(V.final.votes);
    }
    return V;
  }

  const api = { BOARDS, DECKS, FINAL_SEC, CATS, CAT_NAME, DIFF, HOURS, COLORS, newGame, act, viewFor, tiers };
  if (typeof module !== 'undefined') module.exports = api; else root.Engine = api;
})(this);
