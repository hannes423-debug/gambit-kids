/* Tests for Gambit-akatemia, the children's chess app.

     node tools/test.js        (npm test)

   1. js/rules.js is byte-for-byte the Rules layer of gambit-academy/index.html
      (checked when a gambit-academy checkout sits next to this one).
   2. The diagnostic layer never disagrees with Rules: a move is "legal" exactly
      when Rules allows it, and every refusal gets a real, checkable reason.
   3. Hand-made positions for each reason a child will meet.
   4. Dialogue data: unique ids, every reference resolves, every trigger the
      tutor fires has at least one Finnish line.
   5. Lessons: every exercise can actually be completed with legal moves. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const K = p => path.join(ROOT, 'js', p);

let pass = 0, fail = 0;
function ok(cond, msg){ if (cond) pass++; else { fail++; console.error('  FAIL ' + msg); } }
function section(t){ console.log('\n' + t); }

/* ---- load kids scripts into one context, the way the browser does ---- */
const ctx = { console, Math, Date, setTimeout, clearTimeout, module: undefined };
vm.createContext(ctx);
const load = (...files) => files.forEach(f => vm.runInContext(fs.readFileSync(K(f), 'utf8'), ctx, { filename: f }));
load('rules.js', 'diagnose.js');
const get = n => vm.runInContext(n, ctx);
const Rules = get('Rules'), Diagnose = get('Diagnose');

section('1. rules.js matches the Rules layer of gambit-academy');
if (!fs.existsSync(path.join(ROOT, '..', 'gambit-academy', 'index.html'))) console.log('  note: no ../gambit-academy checkout, skipped');
else {
  try { execFileSync('node', [path.join(__dirname, 'sync-rules.js'), '--check'], { stdio: 'pipe' }); ok(true); }
  catch (e){ ok(false, 'js/rules.js out of date: ' + e.stderr); }
}

section('2. Diagnose agrees with Rules on random positions');
function rng(seed){ return () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; }
const rand = rng(42);
let positions = 0, checked = 0;
const kindsSeen = {};
for (let game = 0; game < 30; game++){
  let pos = Rules.parse(Rules.START);
  for (let ply = 0; ply < 60; ply++){
    positions++;
    const white = pos.turn === 'w';
    for (let from = 0; from < 64; from++){
      const p = pos.board[from];
      if (!p || Rules.isW(p) !== white) continue;
      const legal = Rules.moves(pos, from);
      for (let to = 0; to < 64; to++){
        if (to === from) continue;
        const e = Diagnose.explain(pos, from, to);
        checked++;
        kindsSeen[e.kind] = (kindsSeen[e.kind] || 0) + 1;
        const isLegal = legal.indexOf(to) >= 0;
        if ((e.kind === 'legal') !== isLegal){ ok(false, 'legal mismatch ' + Rules.toFEN(pos) + ' ' + Rules.name(from) + Rules.name(to) + ' ' + e.kind); continue; }
        if (e.kind === 'unknown'){ ok(false, 'unknown reason ' + Rules.toFEN(pos) + ' ' + Rules.name(from) + Rules.name(to)); continue; }
        if (((e.kind === 'pinned' || e.kind === 'in_check') && !e.attackers) || (e.kind === 'king_attacked_square' && e.square === undefined)){
          ok(false, 'king-safety detail missing'); continue;
        }
        if (e.kind === 'pinned' || e.kind === 'in_check' || (e.kind === 'king_attacked_square' && Math.abs((to % 8) - (from % 8)) < 2)){
          /* king-safety refusals must be real: the move fits the piece, and after it the own king is attacked */
          const after = Rules.apply(pos, { from, to });
          if (!Rules.inCheck(after, white)) ok(false, e.kind + ' but king safe after ' + Rules.toFEN(pos) + ' ' + Rules.name(from) + Rules.name(to));
          if (!e.attackers || !e.attackers.length) ok(false, e.kind + ' without attackers');
        }
        if (e.kind === 'blocked' || e.kind === 'pawn_blocked'){
          if (!pos.board[e.blocker]) ok(false, 'blocker square empty');
        }
      }
    }
    for (const sqs of [Diagnose.movable(pos)]){
      const fromAll = new Set(Rules.allMoves(pos).map(m => m.from));
      ok(sqs.length === fromAll.size && sqs.every(s => fromAll.has(s)), 'movable() matches allMoves');
    }
    for (let from = 0; from < 64; from++){
      const p = pos.board[from];
      if (!p || Rules.isW(p) !== white) continue;
      const ex = Diagnose.examples(pos, from, 3);
      ok(ex.length <= 3, 'examples capped');
      const legal = Rules.moves(pos, from);
      ok(ex.every(x => legal.indexOf(x.sq) < 0), 'examples never mark a legal square red');
      const stuck = Diagnose.whyStuck(pos, from);
      ok((stuck === null) === (legal.length > 0), 'whyStuck only for pieces that cannot move');
    }
    const all = Rules.allMoves(pos);
    if (!all.length) break;
    pos = Rules.apply(pos, all[Math.floor(rand() * all.length)]);
  }
}
console.log('  ' + positions + ' positions, ' + checked + ' (from,to) pairs; kinds: ' + JSON.stringify(kindsSeen));

section('3. Reasons a child will meet');
const P = fen => Rules.parse(fen);
const I = Rules.idx;
function expect(fen, mv, kind, extra){
  const e = Diagnose.explain(P(fen), I(mv.slice(0,2)), I(mv.slice(2,4)));
  const good = e.kind === kind && Object.keys(extra || {}).every(k => JSON.stringify(e[k]) === JSON.stringify(extra[k]));
  ok(good, mv + ' in ' + fen + ' → ' + JSON.stringify(e) + ', wanted ' + kind + ' ' + JSON.stringify(extra || {}));
}
expect(Rules.START, 'a1a3', 'blocked', { blocker: I('a2'), blockerOwn: true });
expect(Rules.START, 'c1e3', 'blocked', { blocker: I('d2') });
expect(Rules.START, 'g1g3', 'wrong_pattern', { sub: 'knight_shape' });
expect(Rules.START, 'g1f3', 'legal');
expect(Rules.START, 'e2d3', 'pawn_capture_empty');
expect(Rules.START, 'e2e5', 'wrong_pattern', { sub: 'pawn_too_far' });
expect('8/8/8/8/4P3/8/8/4K2k w - - 0 1', 'e4e6', 'wrong_pattern', { sub: 'pawn_double_not_start' });
expect('8/8/8/8/4P3/8/8/4K2k w - - 0 1', 'e4e3', 'wrong_pattern', { sub: 'pawn_backwards' });
expect('8/8/8/8/4p3/4P3/8/4K2k w - - 0 1', 'e3e4', 'pawn_blocked', { blocker: I('e4'), blockerOwn: false });
expect('4k3/8/8/8/8/8/4P3/4K3 w - - 0 1', 'e1e2', 'own_piece');
/* pinned: the bishop on d2 shields the king from the rook... no — a bishop pinned on the e-file */
expect('4r2k/8/8/8/8/8/4B3/4K3 w - - 0 1', 'e2d3', 'pinned', { attackers: [I('e8')], king: I('e1') });
/* in check: a move that does not deal with the check */
expect('4r2k/8/8/8/8/8/P7/4K3 w - - 0 1', 'a2a3', 'in_check', { attackers: [I('e8')] });
/* the king cannot step onto an attacked square */
expect('3r3k/8/8/8/8/8/8/4K3 w - - 0 1', 'e1d1', 'king_attacked_square', { attackers: [I('d8')] });
/* castling */
expect('r3k2r/8/8/8/8/8/8/R3K1NR w KQkq - 0 1', 'e1g1', 'castle_blocked', { blocker: I('g1') });
expect('r3k2r/8/8/8/8/8/8/R3K2R w Qkq - 0 1', 'e1g1', 'castle_no_rights');
expect('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1g1', 'legal');
expect('r3k2r/8/8/8/8/5r2/8/R3K2R w KQkq - 0 1', 'e1g1', 'castle_through_attack', { square: I('f1') });
expect('r3k2r/8/8/8/8/4r3/8/R3K2R w KQkq - 0 1', 'e1g1', 'castle_in_check');
/* examples: rook boxed in by its own pawn shows the square beyond, not the whole file */
{
  const pos = P('4k3/8/8/8/8/8/P7/R3K3 w - - 0 1');
  const ex = Diagnose.examples(pos, I('a1'), 3);
  ok(ex.some(x => x.sq === I('a3') && x.kind === 'blocked'), 'rook example a3 blocked by a2: ' + JSON.stringify(ex));
  ok(!ex.some(x => x.sq === I('a5')), 'only the first square beyond the blocker');
}
{
  const pos = P('3r3k/8/8/8/8/8/8/4K3 w - - 0 1');
  const ex = Diagnose.examples(pos, I('e1'), 3);
  ok(ex.length && ex.every(x => x.kind === 'king_attacked_square'), 'king examples are attacked squares');
  ok(ex.some(x => x.sq === I('d1')) && ex.some(x => x.sq === I('d2')), 'king d1/d2 attacked by rook');
}
{
  const pos = P('4r2k/8/8/8/8/8/4B3/4K3 w - - 0 1');
  const st = Diagnose.whyStuck(pos, I('e2'));
  ok(st && st.kind === 'pinned', 'pinned bishop cannot move: ' + JSON.stringify(st));
}
{
  const s = Diagnose.status(P('7k/6Q1/6K1/8/8/8/8/8 b - - 0 1'));
  ok(s.check && s.mate, 'mate detected');
  const st = Diagnose.status(P('7k/8/6QK/8/8/8/8/8 b - - 0 1'));
  ok(st.stalemate && !st.check, 'stalemate detected');
}

/* Sections 4 and 5 load the browser-facing data files, if present. */
const hasDialogue = fs.existsSync(K('dialogue-fi.js'));
if (hasDialogue){
  section('4. Dialogue data');
  ctx.window = undefined;
  load("dialogue.js", "dialogue-fi.js", "learn-fi.js", "lessons.js");
  const Dialogue = get('Dialogue'), LESSONS = get('LESSONS');
  const entries = Dialogue.all('fi');
  const ids = entries.map(e => e.id);
  ok(new Set(ids).size === ids.length, 'dialogue ids are unique: ' + ids.filter((x, i) => ids.indexOf(x) !== i));
  ok(entries.every(e => e.language === 'fi' && e.text && e.expression && 'audio' in e && e.trigger), 'every entry has language, text, expression, audio, trigger');
  const EXPR = get('Dialogue.EXPRESSIONS');
  ok(entries.every(e => EXPR.indexOf(e.expression) >= 0), 'expressions are known: ' + entries.filter(e => EXPR.indexOf(e.expression) < 0).map(e => e.id));
  for (const trig of get('Dialogue.TRIGGERS')){
    ok(entries.some(e => e.trigger === trig), 'trigger has a Finnish line: ' + trig);
  }
  for (const t of ['p','n','b','r','q','k']){
    for (const trig of ['piece_touched','piece_moves','idle_selected']){
      ok(entries.some(e => e.trigger === trig && e.piece === t), trig + ' line for ' + t);
    }
  }
  const lessonRefs = [];
  LESSONS.forEach(l => l.steps.forEach(s => { (s.say ? [].concat(s.say) : []).forEach(id => lessonRefs.push(id)); if (s.done) lessonRefs.push(s.done); }));
  const missing = lessonRefs.filter(id => ids.indexOf(id) < 0);
  ok(!missing.length, 'every lesson line exists: ' + missing.join(', '));
  /* only the owl speaks: no line may introduce itself as a chess piece */
  const pieceVoice = entries.filter(e => /\b(minä olen|olen)\s+(sotilas|torni|lähetti|ratsu|kuningatar|kuningas)\b/i.test(e.text));
  ok(!pieceVoice.length, 'no piece speaks for itself: ' + pieceVoice.map(e => e.id).join(', '));

  /* recorded voice: every line has a clip, recorded for its current text */
  if (fs.existsSync(K('audio-fi.js'))){
    load('audio-fi.js');
    const man = get('Dialogue.audioManifest');
    const stale = entries.filter(e => man[e.id] && man[e.id].text !== e.text).map(e => e.id);
    ok(!stale.length, 'every recording matches its line\'s current text (re-record: ' + stale.join(', ') + ')');
    const unrecorded = entries.filter(e => !man[e.id]).map(e => e.id);
    if (unrecorded.length) console.log('  note: ' + unrecorded.length + ' lines use the device voice until recorded: ' + unrecorded.join(', '));
    const missingFile = Object.keys(man).filter(id => !fs.existsSync(path.join(__dirname, '..', 'assets', 'audio', man[id].file)));
    ok(!missingFile.length, 'every recording file exists: ' + missingFile.join(', '));
    ok(Object.keys(man).every(id => ids.indexOf(id) >= 0), 'no recording for a line that no longer exists');
    ok(Object.keys(man).every(id => man[id].dur > 0.3 && man[id].dur < 15), 'recordings have sensible lengths');
    const e0 = Object.assign({}, Dialogue.byId('move_good_1'), { text: 'Muutettu teksti' });
    ok(Dialogue.recording(e0) === null, 'an edited line does not play its old recording');
    ok(Dialogue.line('move_good_1').audio === man.move_good_1.file, 'a line resolves to its recording');
  }

  section('5. Every lesson exercise can be completed');
  for (const l of LESSONS){
    if (!l.piece) continue;
    const last = l.steps[l.steps.length - 1];
    ok(last.type === 'test', l.id + ': the lesson ends with a quiz');
    l.steps.filter(s => s.type === 'test').forEach(s => {
      const p = P(s.fen).board[I(s.piece)];
      ok(p && p === l.piece.toUpperCase(), l.id + ' quiz moves a white ' + l.piece);
      ok(s.stars.indexOf(s.piece) < 0, l.id + ' quiz: no star under the piece');
    });
  }
  for (const l of LESSONS){
    l.steps.forEach((s, n) => {
      if (s.type !== 'stars' && s.type !== 'test') return;
      const pos = P(s.fen);
      const from = I(s.piece);
      const goals = s.stars.map(I);
      /* BFS over (square, goals left) with the opponent standing still, as the lesson plays it */
      const start = from + '|' + goals.join(',');
      const seen = new Set([start]);
      let frontier = [{ pos, at: from, left: goals }];
      let solved = false, depth = 0;
      while (frontier.length && !solved && depth < 40){
        const next = [];
        for (const node of frontier){
          for (const to of Rules.moves(node.pos, node.at)){
            let after = Rules.apply(node.pos, { from: node.at, to });
            after.turn = 'w'; after.ep = -1;
            if (after.board[to].toLowerCase() !== node.pos.board[node.at].toLowerCase()) continue;   /* no promotion detours, as in the app */
            const left = node.left.filter(g => g !== to);
            if (!left.length){ solved = true; break; }
            const k = to + '|' + left.join(',') + '|' + Rules.toFEN(after);
            if (seen.has(k)) continue;
            seen.add(k);
            next.push({ pos: after, at: to, left });
          }
          if (solved) break;
        }
        frontier = next; depth++;
      }
      ok(solved, l.id + ' step ' + n + ' stars reachable');
      ok(pos.board[from] && Rules.isW(pos.board[from]), l.id + ' step ' + n + ' piece is white');
    });
  }
}

if (hasDialogue && fs.existsSync(K('learn.js'))){
  section('6. Learning subjects');
  load('learn.js');
  const Dialogue = get('Dialogue'), LearnData = get('LearnData'), SUBJECTS = get('SUBJECTS'), COLORS = get('COLORS'), STICKERS = get('STICKERS');
  const spr = n => fs.existsSync(path.join(ROOT, 'assets', 'sprites', n + '.png'));
  const missingLines = LearnData.lineIds().filter(id => !Dialogue.byId(id));
  ok(!missingLines.length, 'every learning line exists: ' + missingLines.join(', '));
  for (const s of SUBJECTS){
    ok(spr(s.icon), s.id + ' icon exists');
    if (s.sticker){
      ok(spr(s.sticker), s.id + ' sticker picture exists');
      ok(STICKERS.some(x => x.id === s.sticker), s.id + ' sticker is in the sticker book');
    }
  }
  const objs = new Set(), pics = new Set();
  const SHAPES = get('SHAPES'), LETTERS = get('LETTERS');
  const art = c => { if (c.obj) objs.add(c.obj); if (c.pic) pics.add(c.pic);
    return (c.obj && COLORS[c.color]) || (c.shape && SHAPES[c.shape] && COLORS[c.color]) || (c.letter && LETTERS.some(l => l.key === c.letter)) || (Array.isArray(c.seq) && c.seq.length) || (Array.isArray(c.sum) && c.sum.length === 3) || typeof c.word === 'string' || (typeof c.count === 'number' && (c.count === 0 || c.pic)) || c.pic || typeof c.num === 'number'; };
  let n = 0;
  for (const s of SUBJECTS.filter(x => x.levels)){
    for (const l of s.levels){
      ok(art(l.pic), l.id + ' has a picture on the path');
      for (let run = 0; run < 200; run++){          /* the tasks are random: try many */
        const T = LearnData.tasks(l);
        ok(T.length >= 4, l.id + ' has tasks');
        for (const t of T){
          n++;
          const keys = t.cards.map(c => c.key);
          ok(keys.indexOf(t.target) >= 0, l.id + ': the answer is among the cards');
          ok(new Set(keys).size === keys.length, l.id + ': no two cards are the same');
          ok(t.cards.every(art), l.id + ': every card can be drawn');
          if (t.prompt) ok(art(t.prompt), l.id + ': the prompt can be drawn');
          ok(t.say.concat(t.lead || [], t.after || [], t.afterAll || []).every(id => Dialogue.byId(id)), l.id + ': lines exist ' + t.say);
          if (t.name) ok(t.cards.every(c => Dialogue.byId(t.name(c.key))), l.id + ': every card can be named');
          if (t.after && /^num_/.test(t.after)) ok(t.after === 'num_' + t.target, l.id + ': the number said is the answer');
        }
        const firstAsk = T.findIndex(t => !t.meet);
        for (let k = firstAsk + 1; k < T.length; k++)
          ok(T[k].target !== T[k - 1].target || T[k].mix, l.id + ': the same answer is not asked twice in a row');
      }
    }
  }
  ok([...pics].every(spr), 'every picture card has a sprite: ' + [...pics].filter(p => !spr(p)));
  for (let run = 0; run < 300; run++){
    const num = SUBJECTS.find(x => x.id === 'numbers');
    for (const l of num.levels){
      for (const t of LearnData.tasks(l)){
        if (t.count) ok(t.prompt.count === t.target && t.target >= l.from && t.target <= l.to, l.id + ': the answer is how many things are shown');
        if (t.prompt && t.prompt.seq) ok(t.prompt.seq[2] + 1 === t.target, l.id + ': the answer comes next in the row');
        ok(t.cards.every(c => c.num >= 0 && c.num <= 10), l.id + ': numbers 0-10');
      }
    }
  }
  const { sumAudio } = require(K('audio-sums.js'));
  for (let run = 0; run < 300; run++){
    for (const l of SUBJECTS.find(x => x.id === 'math').levels){
      for (const t of LearnData.tasks(l)){
        const [x, op, y] = t.prompt.sum;
        ok((op === '+' ? x + y : x - y) === t.target, l.id + ': the answer is the sum');
        ok(t.target >= 0 && t.target <= l.max && x <= l.max && y >= 1, l.id + ': numbers stay within 0-' + l.max);
        ok(t.afterAll[4] === 'num_' + t.target, l.id + ': the owl reads the right sum');
        const sa = sumAudio[t.sumKey];
        ok(sa && fs.existsSync(path.join(ROOT, 'assets', 'audio', sa.file)) &&
           sa.text.toLowerCase().replace('.', '') === t.afterAll.map(id => Dialogue.byId(id).text.replace(/[.!]/g, '').toLowerCase()).join(' '),
           l.id + ': the joined clip for ' + t.sumKey + ' exists and says the sum');
      }
    }
  }
  for (let run = 0; run < 200; run++){
    for (const t of LearnData.tasks(SUBJECTS.find(x => x.id === 'numbers').levels.find(l => l.id === 'num8')))
      ok(t.prompt.pic === 'hand-' + t.target && spr(t.prompt.pic), 'num8: the hand shows the answer');
  }
  const WORDS = get('WORDS');
  ok(Object.keys(WORDS).every(w => spr('pic-' + w) && Dialogue.byId('word_' + w)), 'every word has its picture and its recording');
  ok(LETTERS.length === 29, 'the Finnish alphabet has 29 letters');
  for (const l of LETTERS.filter(x => x.pic)){
    const line = Dialogue.byId('abc_is_' + l.key);
    ok(line && line.text.toLowerCase().indexOf(l.word) >= 0, 'the picture of ' + l.ch + ' (' + l.word + ') is the word the owl says');
  }
  const sh = get('SHAPES');
  ok(sh.kolmio.corners === 3 && sh.nelio.sides === 4 && sh.ympyra.corners === 0, 'corner and side counts');
  ok([...objs].every(o => spr('tint-' + o)), 'every colourable object has a sprite: ' + [...objs].filter(o => !spr('tint-' + o)));
  ok(LearnData.stars(0) === 3 && LearnData.stars(3) === 2 && LearnData.stars(9) === 1, 'stars follow the mistakes');
  console.log('  ' + n + ' random tasks checked');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
