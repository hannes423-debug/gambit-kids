"use strict";
/* ===========================================================================
   LEARNING SUBJECTS: colours (built), shapes, ABC, numbers, maths, first words
   (coming), and chess (the existing lessons).

   Screens: #learn (the subjects), #path (one subject's levels), #quiz (a level).
   A level is a list of tasks; every task is "the owl asks, the child taps one
   of the cards". The owl's lines come from js/learn-fi.js by id.

   Colours are exact: the white tint-* sprites are coloured by the app (see
   .tint in css/kids.css), so "punainen" is always the same red.
   ========================================================================= */

const COLORS = {
  punainen:        { hex: '#E53935', name: 'punainen' },
  sininen:         { hex: '#1E66E5', name: 'sininen' },
  keltainen:       { hex: '#FFD21F', name: 'keltainen' },
  vihrea:          { hex: '#2EAD4B', name: 'vihreä' },
  oranssi:         { hex: '#FF8A1F', name: 'oranssi' },
  violetti:        { hex: '#8E44CC', name: 'violetti' },
  vaaleanpunainen: { hex: '#FF8FC0', name: 'vaaleanpunainen' },
  ruskea:          { hex: '#8B5A2B', name: 'ruskea' },
  musta:           { hex: '#333333', name: 'musta' },      /* not pure black: the object keeps its shape */
  valkoinen:       { hex: '#FFFFFF', name: 'valkoinen' },
  harmaa:          { hex: '#9AA0A6', name: 'harmaa' }
};
const TINT_OBJECTS = ['balloon', 'car', 'shirt', 'crayon', 'splat', 'pot', 'flower', 'umbrella'];
const MIXES = [
  { a: 'punainen', b: 'keltainen', is: 'oranssi' },
  { a: 'sininen', b: 'keltainen', is: 'vihrea' },
  { a: 'punainen', b: 'sininen', is: 'violetti' },
  { a: 'punainen', b: 'valkoinen', is: 'vaaleanpunainen' },
  { a: 'musta', b: 'valkoinen', is: 'harmaa' }
];

const SUBJECTS = [
  { id: 'colors',  title: 'Värit',     icon: 'sub-colors',  color: '#FF6F91', line: 'subj_colors',  sticker: 'st-colors',
    levels: [
      { id: 'col1', title: 'Perusvärit', icon: 'tint-balloon', tint: 'punainen', kind: 'learn', colors: ['punainen', 'sininen', 'keltainen', 'vihrea'], ask: 6, choices: 2 },
      { id: 'col2', title: 'Lisää värejä', icon: 'tint-splat', tint: 'oranssi', kind: 'learn', colors: ['oranssi', 'violetti', 'vaaleanpunainen', 'ruskea'], pool: 8, ask: 6, choices: 3 },
      { id: 'col3', title: 'Musta, valkoinen ja harmaa', icon: 'tint-shirt', tint: 'harmaa', kind: 'learn', colors: ['musta', 'valkoinen', 'harmaa'], pool: 11, ask: 8, choices: 3, more: true },
      { id: 'col4', title: 'Värit tavaroissa', icon: 'tint-car', tint: 'sininen', kind: 'things', ask: 8, choices: 4 },
      { id: 'col5', title: 'Värien sekoitus', icon: 'tint-pot', tint: 'violetti', kind: 'mix' }
    ] },
  { id: 'shapes',  title: 'Muodot',    icon: 'sub-shapes',  color: '#FFB020', line: 'subj_shapes',  soon: true },
  { id: 'abc',     title: 'Aakkoset',  icon: 'sub-abc',     color: '#4CAF50', line: 'subj_abc',     soon: true },
  { id: 'numbers', title: 'Numerot',   icon: 'sub-numbers', color: '#2F7BF6', line: 'subj_numbers', soon: true },
  { id: 'math',    title: 'Laskut',    icon: 'sub-math',    color: '#E8590C', line: 'subj_math',    soon: true },
  { id: 'words',   title: 'Sanat',     icon: 'sub-words',   color: '#9C36B5', line: 'subj_words',   soon: true },
  { id: 'chess',   title: 'Shakki',    icon: 'char-knight', color: '#7E3F15', line: 'subj_chess',   go: 'map' }
];

/* ---------- pure helpers (also used by tools/test.js) ---------- */
const LearnData = {
  rand: Math.random,
  pick(list){ return list[Math.floor(this.rand() * list.length)]; },
  shuffle(list){
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(this.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  /** `n` different items from `pool`, always including `must`. */
  choose(pool, n, must){
    const rest = this.shuffle(pool.filter(x => x !== must)).slice(0, n - 1);
    return this.shuffle(rest.concat([must]));
  },
  /** The tasks of a level, in order. A task is
      { say:[ids], target, cards:[{color, obj}], prompt?, after? } */
  tasks(level){
    const all = Object.keys(COLORS);
    const T = [];
    if (level.kind === 'learn'){
      /* meet each new colour on its own card, then the questions */
      level.colors.forEach(c => T.push({ meet: true, say: ['col_is_' + c], target: c, cards: [{ color: c, obj: this.pick(TINT_OBJECTS) }] }));
      const pool = level.pool ? all.slice(0, level.pool) : level.colors;
      let last = null;
      for (let k = 0; k < level.ask; k++){
        /* mostly the new colours, never the same answer twice in a row */
        const fresh = level.colors.filter(c => c !== last);
        const target = this.rand() < 0.75 ? this.pick(fresh) : this.pick(pool.filter(c => c !== last));
        last = target;
        const n = Math.min(pool.length, k < 2 ? 2 : level.choices);
        const obj = this.pick(TINT_OBJECTS);
        T.push({ say: ['col_ask_' + target], target, cards: this.choose(pool, n, target).map(c => ({ color: c, obj })) });
      }
      if (level.more) T[level.colors.length].lead = 'col_more';
    } else if (level.kind === 'things'){
      let last = null;
      for (let k = 0; k < level.ask; k++){
        const target = this.pick(all.filter(c => c !== last));
        last = target;
        const objs = this.shuffle(TINT_OBJECTS);
        const cols = this.choose(all, level.choices, target);
        if (k % 2 === 0){
          T.push({ say: ['col_ask_' + target], target, cards: cols.map((c, i) => ({ color: c, obj: objs[i] })) });
        } else {
          /* "find the thing with the same colour": the model is shown above the cards */
          T.push({ say: ['col_same'], target, prompt: { color: target, obj: objs[level.choices] },
                   cards: cols.map((c, i) => ({ color: c, obj: objs[i] })) });
        }
      }
      T[0].lead = 'col_things';
    } else if (level.kind === 'mix'){
      this.shuffle(MIXES).forEach(m => {
        const others = all.filter(c => c !== m.is && c !== m.a && c !== m.b);
        T.push({ say: ['col_mix_ask'], target: m.is, mix: m, after: 'col_mix_' + m.is,
                 cards: this.shuffle([m.is].concat(this.shuffle(others).slice(0, 2))).map(c => ({ color: c, obj: 'splat' })) });
      });
      T[0].lead = 'col_mix_intro';
    }
    return T;
  },
  /** Stars for a finished level: few mistakes = three stars. */
  stars(mistakes){ return mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1; },
  /** Every line id a level can use (tools/test.js checks they all exist). */
  lineIds(){
    const ids = ['hub_1', 'hub_2', 'show_1', 'idle_2', 'done_1', 'sticker_new', 'col_intro'];
    SUBJECTS.forEach(s => ids.push(s.line));
    Object.keys(COLORS).forEach(c => ids.push('col_is_' + c, 'col_ask_' + c));
    MIXES.forEach(m => ids.push('col_mix_' + m.is));
    ids.push('col_more', 'col_things', 'col_same', 'col_mix_intro', 'col_mix_ask');
    return ids;
  }
};

/* ---------- screens ---------- */
const Learn = {
  subject: null, level: null, tasks: [], i: 0, mistakes: 0, tries: 0, token: 0, busy: false, idleTimer: 0, nudges: 0, greeted: false,
  SPR: n => 'assets/sprites/' + n + '.png',

  /** Speak a line by id (or a random line of a trigger) and resolve when it
      has been heard: the clip's length, or a reading-time estimate. */
  say(idOrTrigger, opts){
    const e = Dialogue.byId(idOrTrigger) ? Dialogue.line(idOrTrigger) : Dialogue.pick(idOrTrigger);
    if (!e) return Promise.resolve();
    Tutor.say(e, Object.assign({ force: true }, opts || {}));
    const ms = e.dur ? e.dur * 1000 + 250 : Math.min(5000, 900 + e.text.length * 55);
    return new Promise(r => setTimeout(r, Voice.enabled ? ms : Math.min(ms, 1200)));
  },
  async sayAll(ids, tok){
    for (const id of ids){
      if (tok !== this.token) return false;
      await this.say(id);
    }
    return tok === this.token;
  },
  tint(c, obj, cls){
    const src = this.SPR('tint-' + obj);
    return '<span class="tint' + (cls ? ' ' + cls : '') + '"><span class="tint__c" style="background:' + COLORS[c].hex +
      ';-webkit-mask-image:url(' + src + ');mask-image:url(' + src + ')"></span><img src="' + src + '" alt=""></span>';
  },
  progress(id){ return (Store.d.learn || {})[id] || 0; },

  /* ----- the subjects ----- */
  renderHub(){
    $('#learnList').innerHTML = SUBJECTS.map(s => {
      const done = s.levels ? s.levels.filter(l => this.progress(l.id)).length : 0;
      const stars = s.levels ? ' <span class="subj__n">' + done + '/' + s.levels.length + '</span>' : '';
      return '<button class="subj' + (s.soon ? ' is-soon' : '') + '" data-subject="' + s.id + '" style="--c:' + s.color + '">' +
        '<img src="' + this.SPR(s.icon) + '" alt=""><span class="subj__t">' + s.title + stars + '</span>' +
        (s.soon ? '<span class="subj__soon">Tulossa</span>' : '') + '</button>';
    }).join('');
  },
  openSubject(id){
    const s = SUBJECTS.find(x => x.id === id);
    if (!s) return;
    if (s.soon) return Tutor.sayT('map_soon', {}, { force: true });
    if (s.go) return App.show(s.go);
    this.subject = s;
    App.show('path');
  },
  /* ----- one subject's levels ----- */
  renderPath(){
    const s = this.subject;
    $('#pathTitle').textContent = s.title;
    const next = (s.levels.find(l => !this.progress(l.id)) || {}).id;
    $('#pathList').innerHTML = s.levels.map((l, n) => {
      const got = this.progress(l.id);
      const stars = [0, 1, 2].map(k => '<img src="' + this.SPR('star') + '" alt="" class="' + (k < got ? '' : 'is-empty') + '">').join('');
      return '<button class="node' + (got ? ' is-done' : '') + (l.id === next ? ' is-next' : '') + '" data-level="' + l.id + '" style="--c:' + s.color + '">' +
        '<span class="node__pic node__pic--tint">' + this.tint(l.tint, l.icon.replace('tint-', '')) + '</span>' +
        '<span class="node__body"><span class="node__num">Taso ' + (n + 1) + '</span><br><span class="node__title">' + l.title + '</span>' +
        '<span class="node__stars">' + stars + '</span></span></button>';
    }).join('');
  },
  /* ----- a level ----- */
  start(levelId){
    const l = this.subject && this.subject.levels.find(x => x.id === levelId);
    if (!l) return;
    this.level = l;
    this.tasks = LearnData.tasks(l);
    this.i = 0; this.mistakes = 0;
    App.show('quiz');
    $('#quizTitle').textContent = l.title;
    this.task();
  },
  dots(){
    $('#quizDots').innerHTML = this.tasks.map((t, k) => '<i class="' + (k < this.i ? 'is-done' : k === this.i ? 'is-now' : '') + '"></i>').join('');
  },
  async task(){
    const tok = ++this.token;
    const t = this.tasks[this.i];
    this.tries = 0; this.nudges = 0; this.busy = true;
    this.dots();
    const pr = $('#quizPrompt');
    if (t.mix){
      pr.innerHTML = this.tint(t.mix.a, 'splat') + '<b class="qz__op">+</b>' + this.tint(t.mix.b, 'splat') +
        '<b class="qz__op">=</b><span class="qz__q">?</span>';
    } else if (t.prompt){
      pr.innerHTML = this.tint(t.prompt.color, t.prompt.obj, 'is-model');
    } else pr.innerHTML = '';
    pr.hidden = !t.mix && !t.prompt;
    const cards = $('#quizCards');
    cards.className = 'qz__cards qz__cards--' + t.cards.length;
    cards.innerHTML = t.cards.map((c, k) => '<button class="qz__card" data-pick="' + k + '" aria-label="' +
      COLORS[c.color].name + '">' + this.tint(c.color, c.obj) + '</button>').join('');
    const ids = [].concat(t.lead ? [t.lead] : [], t.say);
    if (this.i === 0 && this.level.id === 'col1') ids.unshift('col_intro');      /* "Opetellaan värejä yksi kerrallaan!" */
    this.busy = false;
    await this.sayAll(ids, tok);
    this.idle(tok);
  },
  idle(tok){
    clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(async () => {
      if (tok !== this.token || App.current !== 'quiz') return;
      this.nudges++;
      if (this.nudges >= 2) this.showAnswer();
      if (await this.sayAll(this.nudges === 1 ? ['idle_2'].concat(this.tasks[this.i].say) : ['show_1'], tok) && this.nudges < 3) this.idle(tok);
    }, 12000);
  },
  showAnswer(){
    const t = this.tasks[this.i];
    $$('#quizCards .qz__card').forEach((b, k) => b.classList.toggle('is-hint', t.cards[k].color === t.target));
  },
  async pick(k){
    if (this.busy) return;
    const t = this.tasks[this.i], c = t.cards[k];
    const btn = $$('#quizCards .qz__card')[k];
    if (!t || !c || !btn) return;
    const tok = ++this.token;
    clearTimeout(this.idleTimer);
    if (c.color === t.target){
      this.busy = true;
      btn.classList.add('is-right');
      $$('#quizCards .qz__card').forEach(b => { if (b !== btn) b.classList.add('is-out'); });
      if (t.after) await this.sayAll([t.after], tok);
      else await this.sayAll([t.meet ? 'learn_right' : (Math.random() < 0.2 ? 'learn_praise' : 'learn_right')], tok);
      if (tok !== this.token) return;
      this.i++;
      if (this.i >= this.tasks.length) return this.finish();
      return this.task();
    }
    /* wrong: name the colour that was tapped, then ask again */
    this.mistakes++; this.tries++;
    btn.classList.remove('is-wrong'); void btn.offsetWidth; btn.classList.add('is-wrong');
    const again = this.tries >= 2 ? (this.showAnswer(), ['show_1']) : t.say;
    if (await this.sayAll(['col_is_' + c.color].concat(again), tok)) this.idle(tok);
  },
  async finish(){
    const l = this.level, s = this.subject;
    const stars = LearnData.stars(this.mistakes);
    Store.d.learn = Store.d.learn || {};
    const first = !Store.d.learn[l.id];
    Store.d.learn[l.id] = Math.max(Store.d.learn[l.id] || 0, stars);
    Store.save();
    Store.addStars(first ? stars : 1);
    const all = s.levels.every(x => Store.d.learn[x.id]);
    const got = all && s.sticker ? Store.giveSticker(s.sticker) : false;
    this.dots();
    this.say(got ? 'sticker_new' : 'done_1', { sticky: true });
    const n = s.levels.indexOf(l);
    const nextLevel = s.levels[n + 1];
    const v = await Party.open({
      pic: got ? s.sticker : 'st-' + s.id, title: 'Hienoa!', stars,
      text: l.title + ' osattu!' + (got ? ' Uusi tarra tarrakirjaan.' : ''),
      buttons: nextLevel ? [{ label: 'Seuraava', cls: 'btn--green', value: 'next' }, { label: 'Tasot', cls: 'btn--ghost', value: 'path' }]
                         : [{ label: 'Valmis', cls: 'btn--green', value: 'path' }]
    });
    if (v === 'next' && nextLevel) this.start(nextLevel.id);
    else App.show('path', { noPush: true });
  },
  stop(){ this.token++; clearTimeout(this.idleTimer); },

  /* ----- screen hooks (App.enter / App.leave) ----- */
  enter(id){
    if (id === 'learn'){
      this.renderHub();
      this.say(this.greeted ? 'hub_2' : 'hub_1');
      this.greeted = true;
    }
    if (id === 'path' && this.subject){ this.renderPath(); this.say(this.subject.line); }
  },
  leave(id){ if (id === 'quiz') this.stop(); }
};
if (typeof module !== 'undefined') module.exports = { COLORS, MIXES, SUBJECTS, LearnData };
