"use strict";
/* ===========================================================================
   LEARNING SUBJECTS: colours, shapes, the ABC, numbers, maths and first
   words, and chess (the existing lessons).

   Screens: #learn (the subjects), #path (one subject's levels), #quiz (a level).
   A level is a list of tasks; every task is "the owl asks, the child taps one
   of the cards". The owl's lines come from js/learn-fi.js by id.

   A card is one of
     { key, color, obj }    a white tint-* sprite painted in an exact colour
     { key, shape, color }  a shape the app draws (SVG), so it is always exact
     { key, pic }           a picture sprite (pic-*)
     { key, num }           a big digit
     { key, letter, pic? }  a big letter (with the picture of its word)
     { count, pic, num? }   that many things to count (a digit too on a "meet" card)
     { seq }                a row of numbers ending in "?"
     { sum:[a,op,b], look } a sum, drawn with things, digits, or both
     { word, pic? }         a written word (under its picture on a "meet" card)
   and the task's `target` is the key of the right card.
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

/* Shapes, drawn on a 100 × 100 grid. `obj` is a familiar thing with that
   shape (a picture sprite); corners and sides are counted in the last level. */
const SHAPES = {
  ympyra:      { name: 'ympyrä', svg: '<circle cx="50" cy="50" r="40"/>', obj: 'pic-kello', corners: 0 },
  nelio:       { name: 'neliö', svg: '<rect x="14" y="14" width="72" height="72" rx="2"/>', obj: 'pic-lahja', corners: 4, sides: 4 },
  kolmio:      { name: 'kolmio', svg: '<polygon points="50,10 92,86 8,86"/>', obj: 'pic-pizza', corners: 3, sides: 3 },
  suorakulmio: { name: 'suorakulmio', svg: '<rect x="5" y="27" width="90" height="46" rx="2"/>', obj: 'pic-ovi', corners: 4, sides: 4 },
  soikio:      { name: 'soikio', svg: '<ellipse cx="50" cy="50" rx="29" ry="42"/>', obj: 'pic-muna', corners: 0 },
  tahti:       { name: 'tähti', svg: '<polygon points="50,6 61,38 95,38 67,58 78,91 50,71 22,91 33,58 5,38 39,38"/>', obj: 'pic-meritahti' },
  sydan:       { name: 'sydän', obj: 'pic-tyyny', ask: 'sh_ask_sydan', svg: '<path d="M50 88 C20 66 6 50 6 32 C6 18 17 9 29 9 C39 9 46 15 50 23 C54 15 61 9 71 9 C83 9 94 18 94 32 C94 50 80 66 50 88 Z"/>' },
  vinonelio:   { name: 'vinoneliö', obj: 'pic-leija', ask: 'sh_ask_vinonelio', svg: '<polygon points="50,5 85,50 50,95 15,50"/>', corners: 4, sides: 4 }
};
/* The Finnish alphabet. `key` is the id part of its lines (abc_is_<key>,
   abc_ask_<key>); `pic` is the picture of a word that starts with it ("K niin
   kuin kissa"). The rare letters (C Q W X Z Å) have no picture. */
const LETTERS = [
  { key: 'a', ch: 'A', pic: 'pic-apina', word: 'apina' }, { key: 'b', ch: 'B', pic: 'pic-banaani', word: 'banaani' },
  { key: 'c', ch: 'C' }, { key: 'd', ch: 'D', pic: 'pic-dinosaurus', word: 'dinosaurus' },
  { key: 'e', ch: 'E', pic: 'pic-etana', word: 'etana' }, { key: 'f', ch: 'F', pic: 'pic-flamingo', word: 'flamingo' },
  { key: 'g', ch: 'G', pic: 'pic-gorilla', word: 'gorilla' }, { key: 'h', ch: 'H', pic: 'pic-hiiri', word: 'hiiri' },
  { key: 'i', ch: 'I', pic: 'pic-iglu', word: 'iglu' }, { key: 'j', ch: 'J', pic: 'pic-janis', word: 'jänis' },
  { key: 'k', ch: 'K', pic: 'pic-kissa', word: 'kissa' }, { key: 'l', ch: 'L', pic: 'pic-lehma', word: 'lehmä' },
  { key: 'm', ch: 'M', pic: 'pic-mansikka', word: 'mansikka' }, { key: 'n', ch: 'N', pic: 'pic-norsu', word: 'norsu' },
  { key: 'o', ch: 'O', pic: 'pic-omena', word: 'omena' }, { key: 'p', ch: 'P', pic: 'pic-pallo', word: 'pallo' },
  { key: 'q', ch: 'Q' }, { key: 'r', ch: 'R', pic: 'pic-rapu', word: 'rapu' },
  { key: 's', ch: 'S', pic: 'pic-siili', word: 'siili' }, { key: 't', ch: 'T', pic: 'pic-tiikeri', word: 'tiikeri' },
  { key: 'u', ch: 'U', pic: 'pic-ufo', word: 'ufo' }, { key: 'v', ch: 'V', pic: 'pic-vene', word: 'vene' },
  { key: 'w', ch: 'W' }, { key: 'x', ch: 'X' },
  { key: 'y', ch: 'Y', pic: 'pic-yksisarvinen', word: 'yksisarvinen' }, { key: 'z', ch: 'Z' },
  { key: 'aa', ch: 'Å' }, { key: 'ae', ch: 'Ä', pic: 'pic-ampari', word: 'ämpäri' }, { key: 'oe', ch: 'Ö', pic: 'pic-otokka', word: 'ötökkä' }
];
const LETTER = {};
LETTERS.forEach(l => { LETTER[l.key] = l; });
/* First words: the key is the id part of its line (word_<key>). Horse
   (all 24 recorded words have their picture). */
const WORDS = {
  kissa: 'KISSA', koira: 'KOIRA', hevonen: 'HEVONEN', hiiri: 'HIIRI', janis: 'JÄNIS', lehma: 'LEHMÄ', kala: 'KALA', ankka: 'ANKKA', siili: 'SIILI',
  omena: 'OMENA', banaani: 'BANAANI', mansikka: 'MANSIKKA', talo: 'TALO', auto: 'AUTO', pallo: 'PALLO', kuu: 'KUU',
  aurinko: 'AURINKO', puu: 'PUU', kukka: 'KUKKA', kenka: 'KENKÄ', hattu: 'HATTU', kirja: 'KIRJA', vene: 'VENE', iglu: 'IGLU'
};
const WORD_ASK = { kissa: 'words_cat', koira: 'words_dog', mansikka: 'words_strawberry' };   /* own questions for these */
/* Things to count (picture sprites). */
const COUNT_PICS = ['pic-omena', 'pic-mansikka', 'pic-ankka', 'pic-kala', 'pic-kukka', 'pic-pallo', 'pic-otokka', 'pic-meritahti'];
const PIC_NAMES = { 'pic-kello': 'kello', 'pic-lahja': 'lahjapaketti', 'pic-pizza': 'pizzapala', 'pic-ovi': 'ovi', 'pic-muna': 'muna', 'pic-meritahti': 'meritähti' };
const SHAPE_COLORS = ['punainen', 'sininen', 'keltainen', 'vihrea', 'oranssi', 'violetti', 'vaaleanpunainen'];
const NUM_WORDS = ['nolla', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän', 'kymmenen'];

const SUBJECTS = [
  { id: 'colors',  title: 'Värit',     icon: 'sub-colors',  color: '#FF6F91', line: 'subj_colors',  sticker: 'st-colors',
    levels: [
      { id: 'col1', title: 'Perusvärit', pic: { color: 'punainen', obj: 'balloon' }, kind: 'learn', colors: ['punainen', 'sininen', 'keltainen', 'vihrea'], ask: 6, choices: 2, first: 'col_intro' },
      { id: 'col2', title: 'Lisää värejä', pic: { color: 'oranssi', obj: 'splat' }, kind: 'learn', colors: ['oranssi', 'violetti', 'vaaleanpunainen', 'ruskea'], pool: 8, ask: 6, choices: 3 },
      { id: 'col3', title: 'Musta, valkoinen ja harmaa', pic: { color: 'harmaa', obj: 'shirt' }, kind: 'learn', colors: ['musta', 'valkoinen', 'harmaa'], pool: 11, ask: 8, choices: 3, more: true },
      { id: 'col4', title: 'Värit tavaroissa', pic: { color: 'sininen', obj: 'car' }, kind: 'things', ask: 8, choices: 4 },
      { id: 'col5', title: 'Värien sekoitus', pic: { color: 'violetti', obj: 'pot' }, kind: 'mix' }
    ] },
  { id: 'shapes',  title: 'Muodot',    icon: 'sub-shapes',  color: '#FFB020', line: 'subj_shapes',  sticker: 'st-shapes',
    levels: [
      { id: 'sh1', title: 'Ympyrä, neliö ja kolmio', pic: { shape: 'kolmio', color: 'punainen' }, kind: 'shapes', shapes: ['ympyra', 'nelio', 'kolmio'], ask: 6, choices: 3, first: 'sh_intro' },
      { id: 'sh2', title: 'Lisää muotoja', pic: { shape: 'soikio', color: 'sininen' }, kind: 'shapes', shapes: ['suorakulmio', 'soikio', 'tahti'], pool: 6, ask: 6, choices: 3 },
      { id: 'sh3', title: 'Sydän ja vinoneliö', pic: { shape: 'sydan', color: 'vaaleanpunainen' }, kind: 'shapes', shapes: ['sydan', 'vinonelio'], pool: 8, ask: 8, choices: 4 },
      { id: 'sh4', title: 'Muodot tavaroissa', pic: { pic: 'pic-lahja' }, kind: 'objects', ask: 6, choices: 3 },
      { id: 'sh5', title: 'Kulmat ja sivut', pic: { shape: 'nelio', color: 'vihrea' }, kind: 'count', ask: 6 }
    ] },
  { id: 'abc',     title: 'Aakkoset',  icon: 'sub-abc',     color: '#4CAF50', line: 'subj_abc',     sticker: 'st-abc',
    levels: [
      { id: 'abc1', title: 'A B C D E', pic: { letter: 'a' }, kind: 'letters', letters: ['a', 'b', 'c', 'd', 'e'], first: ['abc_intro', 'abc_listen'] },
      { id: 'abc2', title: 'F G H I J', pic: { letter: 'f' }, kind: 'letters', letters: ['f', 'g', 'h', 'i', 'j'], first: ['abc_names'] },
      { id: 'abc3', title: 'K L M N O', pic: { letter: 'k' }, kind: 'letters', letters: ['k', 'l', 'm', 'n', 'o'] },
      { id: 'abc4', title: 'P Q R S T', pic: { letter: 'p' }, kind: 'letters', letters: ['p', 'q', 'r', 's', 't'] },
      { id: 'abc5', title: 'U V W X Y', pic: { letter: 'u' }, kind: 'letters', letters: ['u', 'v', 'w', 'x', 'y'] },
      { id: 'abc6', title: 'Z Å Ä Ö', pic: { letter: 'oe' }, kind: 'letters', letters: ['z', 'aa', 'ae', 'oe'] },
      { id: 'abc7', title: 'Alkukirjain', pic: { pic: 'pic-kissa' }, kind: 'firstLetter', ask: 8, choices: 3 },
      { id: 'abc8', title: 'Sama kirjain', pic: { letter: 'm' }, kind: 'sameLetter', ask: 8, choices: 4 }
    ] },
  { id: 'numbers', title: 'Numerot',   icon: 'sub-numbers', color: '#2F7BF6', line: 'subj_numbers', sticker: 'st-numbers',
    levels: [
      { id: 'num1', title: '1 2 3', pic: { num: 1 }, kind: 'numbers', nums: [1, 2, 3], ask: 6, first: ['num_intro'] },
      { id: 'num2', title: '4 5 6', pic: { num: 4 }, kind: 'numbers', nums: [4, 5, 6], ask: 6 },
      { id: 'num3', title: '7 8 9 10', pic: { num: 7 }, kind: 'numbers', nums: [7, 8, 9, 10], ask: 8 },
      { id: 'num4', title: 'Nolla', pic: { num: 0 }, kind: 'numbers', nums: [0], ask: 6, all: true },
      { id: 'num5', title: 'Lasketaan yhdessä', pic: { count: 3, pic: 'pic-omena' }, kind: 'counting', from: 1, to: 5, ask: 6, along: 3, lead: ['num_count'] },
      { id: 'num6', title: 'Laske itse', pic: { count: 6, pic: 'pic-ankka' }, kind: 'counting', from: 0, to: 10, ask: 6, along: 0, lead: ['num_all'] },
      { id: 'num7', title: 'Mikä seuraavaksi?', pic: { seq: [1, 2, 3] }, kind: 'next', ask: 6 },
      { id: 'num8', title: 'Sormilla', pic: { pic: 'hand-3' }, kind: 'fingers', ask: 6 }
    ] },
  { id: 'math',    title: 'Laskut',    icon: 'sub-math',    color: '#E8590C', line: 'subj_math',    sticker: 'st-math', done: 'math_done',
    levels: [
      { id: 'm1', title: 'Yhteenlasku', pic: { pic: 'pic-kori' }, kind: 'sum', op: '+', max: 5, look: 'pics', ask: 6, first: ['math_add_intro', 'math_add_explain'] },
      { id: 'm2', title: 'Plus-laskut', pic: { sum: [1, '+', 1] }, kind: 'sum', op: '+', max: 10, look: 'both', ask: 6, first: ['math_plus_explain'], opener: { a: 1, b: 1, say: 'math_1p1' } },
      { id: 'm3', title: 'Vähennyslasku', pic: { pic: 'pic-omena' }, kind: 'sum', op: '-', max: 5, look: 'pics', ask: 6, first: ['math_sub_intro', 'math_sub_explain'] },
      { id: 'm4', title: 'Miinus-laskut', pic: { sum: [2, '-', 1] }, kind: 'sum', op: '-', max: 10, look: 'both', ask: 6, first: ['math_minus_explain'], opener: { a: 2, b: 1, say: 'math_2m1' } },
      { id: 'm5', title: 'Sekaisin', pic: { sum: [3, '+', 2] }, kind: 'sum', op: 'mix', max: 10, look: 'digits', ask: 8, first: ['math_look'] }
    ] },
  { id: 'words',   title: 'Sanat',     icon: 'sub-words',   color: '#9C36B5', line: 'subj_words',   sticker: 'st-words',
    levels: [
      { id: 'w1', title: 'Eläimet', pic: { pic: 'pic-koira' }, kind: 'words', words: ['kissa', 'koira', 'hiiri', 'janis', 'lehma', 'hevonen'], ask: 7, first: ['words_intro', 'words_listen_look'] },
      { id: 'w2', title: 'Lisää sanoja', pic: { pic: 'pic-mansikka' }, kind: 'words', words: ['kala', 'ankka', 'siili', 'omena', 'banaani', 'mansikka'], ask: 6 },
      { id: 'w3', title: 'Ulkona', pic: { pic: 'pic-aurinko' }, kind: 'words', words: ['talo', 'auto', 'pallo', 'kuu', 'aurinko', 'puu', 'kukka'], ask: 7 },
      { id: 'w4', title: 'Tavaroita', pic: { pic: 'pic-hattu' }, kind: 'words', words: ['kenka', 'hattu', 'kirja', 'vene', 'iglu'], ask: 6 },
      { id: 'w5', title: 'Lue sana', pic: { word: 'KALA' }, kind: 'read', ask: 8, first: ['words_read'] },
      { id: 'w6', title: 'Mikä sana?', pic: { word: 'KUU' }, kind: 'pickWord', ask: 8 }
    ] },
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
  /** A series of answers: mostly the level's new items, never the same twice in a row. */
  targets(fresh, pool, n){
    const out = [];
    let last = null;
    for (let k = 0; k < n; k++){
      const t = this.rand() < 0.75 && fresh.some(x => x !== last) ? this.pick(fresh.filter(x => x !== last)) : this.pick(pool.filter(x => x !== last));
      out.push(t); last = t;
    }
    return out;
  },
  /** The tasks of a level, in order. A task is
      { say:[ids], target, cards:[...], meet?, lead?, prompt?, mix?, after?, name? }
      `name(key)` gives the line that names a card the child tapped by mistake. */
  tasks(level){
    const T = this['gen_' + level.kind](level);
    if (level.first) T[0].lead = [].concat(level.first, T[0].lead || []);
    return T;
  },
  gen_learn(level){
    const all = Object.keys(COLORS);
    const name = k => 'col_is_' + k;
    const T = level.colors.map(c => ({ meet: true, say: [name(c)], target: c, cards: [{ key: c, color: c, obj: this.pick(TINT_OBJECTS) }] }));
    const pool = level.pool ? all.slice(0, level.pool) : level.colors;
    this.targets(level.colors, pool, level.ask).forEach((target, k) => {
      const obj = this.pick(TINT_OBJECTS);
      const n = Math.min(pool.length, k < 2 ? 2 : level.choices);
      T.push({ say: ['col_ask_' + target], target, name, cards: this.choose(pool, n, target).map(c => ({ key: c, color: c, obj })) });
    });
    if (level.more) T[level.colors.length].lead = ['col_more'];
    return T;
  },
  gen_things(level){
    const all = Object.keys(COLORS);
    const T = [];
    this.targets(all, all, level.ask).forEach((target, k) => {
      const objs = this.shuffle(TINT_OBJECTS);
      const cards = this.choose(all, level.choices, target).map((c, i) => ({ key: c, color: c, obj: objs[i] }));
      if (k % 2 === 0) T.push({ say: ['col_ask_' + target], target, cards, name: c => 'col_is_' + c });
      /* "find the thing with the same colour": the model is shown above the cards */
      else T.push({ say: ['col_same'], target, cards, name: c => 'col_is_' + c, prompt: { color: target, obj: objs[level.choices] } });
    });
    T[0].lead = ['col_things'];
    return T;
  },
  gen_mix(){
    const all = Object.keys(COLORS);
    const T = this.shuffle(MIXES).map(m => {
      const others = all.filter(c => c !== m.is && c !== m.a && c !== m.b);
      return { say: ['col_mix_ask'], target: m.is, mix: m, after: 'col_mix_' + m.is, name: c => 'col_is_' + c,
               cards: this.shuffle([m.is].concat(this.shuffle(others).slice(0, 2))).map(c => ({ key: c, color: c, obj: 'splat' })) };
    });
    T[0].lead = ['col_mix_intro'];
    return T;
  },
  shapeCard(s){ return { key: s, shape: s, color: this.pick(SHAPE_COLORS) }; },
  gen_shapes(level){
    const all = Object.keys(SHAPES);
    const name = k => 'sh_is_' + k;
    const T = level.shapes.map(s => ({ meet: true, say: [name(s)], target: s, cards: [this.shapeCard(s)] }));
    const pool = level.pool ? all.slice(0, level.pool) : level.shapes;
    this.targets(level.shapes, pool, level.ask).forEach((target, k) => {
      const n = Math.min(pool.length, k < 2 ? 2 : level.choices);
      /* all cards in one colour, so only the shape tells them apart */
      const color = this.pick(SHAPE_COLORS);
      T.push({ say: ['sh_ask_' + target], target, name, cards: this.choose(pool, n, target).map(s => ({ key: s, shape: s, color })) });
    });
    return T;
  },
  gen_objects(level){
    const withObj = Object.keys(SHAPES).filter(s => SHAPES[s].obj);
    const T = this.targets(withObj, withObj, level.ask).map(target => ({
      say: [SHAPES[target].ask || 'sh_obj_' + target], target,
      prompt: { shape: target, color: this.pick(SHAPE_COLORS) },
      cards: this.choose(withObj, level.choices, target).map(s => ({ key: s, pic: SHAPES[s].obj }))
    }));
    T[0].lead = ['sh_things'];
    return T;
  },
  gen_count(level){
    /* "how many corners / sides": the shape above, digits as the cards; the
       right answer is said as a number word ("Kolme.") */
    const counted = Object.keys(SHAPES).filter(s => SHAPES[s].corners !== undefined);
    const T = [];
    let lastN = null;
    for (let k = 0; k < level.ask; k++){
      const sides = k % 2 === 1;
      const count = s => sides ? SHAPES[s].sides : SHAPES[s].corners;
      const pool = counted.filter(s => count(s) !== undefined && count(s) !== lastN);   /* a new answer every time */
      const s = this.pick(pool);
      const n = count(s);
      lastN = n;
      const nums = this.choose([0, 3, 4, 5], 3, n);
      T.push({ say: [sides ? 'sh_sides' : 'sh_corners'], target: n, prompt: { shape: s, color: this.pick(SHAPE_COLORS) },
               after: 'num_' + n, cards: nums.map(x => ({ key: x, num: x })) });
    }
    return T;
  },
  /* ----- the ABC ----- */
  gen_letters(level){
    /* meet each letter with its picture, then "Missä on koo?" among the level's
       letters and, now and then, letters from earlier levels */
    const name = k => 'abc_is_' + k;
    const T = level.letters.map(k => ({ meet: true, say: [name(k)], target: k, cards: [{ key: k, letter: k, pic: LETTER[k].pic }] }));
    const upto = LETTERS.findIndex(l => l.key === level.letters[level.letters.length - 1]) + 1;
    const pool = LETTERS.slice(0, upto).map(l => l.key);
    this.targets(level.letters, level.letters, level.ask || 6).forEach((target, k) => {
      const mine = level.letters.filter(x => x !== target);
      const older = pool.filter(x => level.letters.indexOf(x) < 0);
      const others = this.shuffle(mine).slice(0, k < 2 ? 1 : 2).concat(k >= 3 && older.length ? [this.pick(older)] : []);
      T.push({ say: ['abc_ask_' + target], target, name, cards: this.shuffle([target].concat(others)).map(x => ({ key: x, letter: x })) });
    });
    T[level.letters.length].lead = ['abc_find'];
    return T;
  },
  gen_firstLetter(level){
    /* a picture above; which letter does its word start with? */
    const withPic = LETTERS.filter(l => l.pic).map(l => l.key);
    const T = this.targets(withPic, withPic, level.ask).map(target => ({
      say: ['abc_first'], target, prompt: { pic: LETTER[target].pic }, after: 'abc_is_' + target, name: k => 'abc_is_' + k,
      cards: this.choose(withPic, level.choices, target).map(x => ({ key: x, letter: x }))
    }));
    return T;
  },
  gen_sameLetter(level){
    /* a letter above; find the same one among letters that look alike */
    const LOOKALIKE = [['b', 'd', 'p', 'r'], ['m', 'n', 'w', 'v'], ['o', 'q', 'c', 'oe'], ['a', 'ae', 'aa', 'h'], ['e', 'f', 'l', 't'],
                       ['u', 'v', 'y', 'w'], ['k', 'x', 'z', 'y'], ['i', 'j', 'l', 't'], ['s', 'z', 'g', 'c']];
    const all = LETTERS.map(l => l.key);
    const T = this.targets(all, all, level.ask).map(target => {
      const group = LOOKALIKE.find(g => g.indexOf(target) >= 0) || [];
      const near = this.shuffle(group.filter(x => x !== target)).slice(0, level.choices - 1);
      const fill = this.shuffle(all.filter(x => x !== target && near.indexOf(x) < 0)).slice(0, level.choices - 1 - near.length);
      return { say: ['abc_same'], target, prompt: { letter: target }, name: k => 'abc_is_' + k,
               cards: this.shuffle([target].concat(near, fill)).map(x => ({ key: x, letter: x })) };
    });
    return T;
  },
  /* ----- numbers ----- */
  /** Three different numbers 0–10 including `n`, mostly its neighbours. */
  near(n, lo, hi){
    const near = [n - 1, n + 1, n - 2, n + 2].filter(x => x >= lo && x <= hi);
    return this.shuffle([n].concat(this.shuffle(near).slice(0, 2)));
  },
  gen_numbers(level){
    const name = k => 'num_is_' + k;
    const T = level.nums.map(n => ({ meet: true, say: n === 0 ? [name(n), 'num_zero'] : [name(n)], target: n,
      cards: [{ key: n, num: n, count: n, pic: n === 0 ? 'pic-kori' : this.pick(COUNT_PICS) }] }));
    const top = Math.max.apply(null, level.nums);
    const pool = level.all ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : Array.from({ length: top }, (_, i) => i + 1);
    this.targets(level.nums, pool, level.ask).forEach((target, k) => {
      const mine = level.nums.filter(x => x !== target);
      const older = pool.filter(x => level.nums.indexOf(x) < 0 && x !== target);
      const others = this.shuffle(mine).slice(0, 2).concat(this.shuffle(older)).slice(0, k < 2 ? 1 : 2);
      T.push({ say: ['num_ask_' + target], target, name, cards: this.shuffle([target].concat(others)).map(x => ({ key: x, num: x })) });
    });
    return T;
  },
  gen_counting(level){
    /* things to count above, digits below; in the first tasks the owl counts
       along ("yksi, kaksi, kolme"), later it counts only when the child misses */
    const range = [];
    for (let x = level.from; x <= level.to; x++) range.push(x);
    const T = this.targets(range, range, level.ask).map((n, k) => {
      const along = k < level.along;
      return { say: [along ? 'num_touch' : 'num_howmany'], target: n, count: true, countFirst: along,
               lead: along && k === 0 ? ['num_one_by_one'] : null,
               prompt: { count: n, pic: n === 0 ? 'pic-kori' : this.pick(COUNT_PICS) },
               after: 'num_' + n, cards: this.near(n, level.from, level.to).map(x => ({ key: x, num: x })) };
    });
    T[0].lead = level.lead.concat(T[0].lead || []);
    return T;
  },
  gen_fingers(level){
    /* a hand shows one to five fingers: how many? */
    const range = [1, 2, 3, 4, 5];
    const T = this.targets(range, range, level.ask).map(n => ({
      say: ['num_howmany'], target: n, prompt: { pic: 'hand-' + n }, after: 'num_' + n,
      cards: this.near(n, 1, 5).map(x => ({ key: x, num: x }))
    }));
    T[0].lead = ['math_fingers'];
    return T;
  },
  gen_next(level){
    let last = null;
    const T = [];
    for (let k = 0; k < level.ask; k++){
      let s;
      do { s = Math.floor(this.rand() * 8); } while (s + 3 === last);
      const n = s + 3;
      last = n;
      T.push({ say: ['math_next'], target: n, prompt: { seq: [s, s + 1, s + 2] }, after: 'num_' + n,
               cards: this.near(n, 0, 10).map(x => ({ key: x, num: x })) });
    }
    return T;
  },
  /* ----- maths ----- */
  /** One sum: { a, op, b, r }, with every number 0–max and no negatives. */
  sum(op, max, lo){
    for (;;){
      if (op === '+'){
        const a = 1 + Math.floor(this.rand() * (max - 1)), b = 1 + Math.floor(this.rand() * (max - a));
        if (a + b <= max && a + b >= (lo || 2)) return { a, op, b, r: a + b };
      } else {
        const a = 2 + Math.floor(this.rand() * (max - 1)), b = 1 + Math.floor(this.rand() * (a - 1));
        if (b < a && a <= max) return { a, op, b, r: a - b };
      }
    }
  },
  gen_sum(level){
    const T = [];
    let last = null;
    for (let k = 0; k < level.ask; k++){
      const op = level.op === 'mix' ? (k % 2 ? '-' : '+') : level.op;
      let s;
      if (k === 0 && level.opener) s = { a: level.opener.a, op, b: level.opener.b, r: op === '+' ? level.opener.a + level.opener.b : level.opener.a - level.opener.b };
      else do { s = this.sum(op, level.max); } while (s.r === last);
      last = s.r;
      const pics = level.look === 'pics';
      const ask = k === 0 && level.opener ? level.opener.say
        : op === '+' ? (pics ? 'math_add_total' : this.pick(['math_add_ask', 'math_touch']))
                     : (pics ? 'math_sub_left' : this.pick(['math_sub_left_2', 'math_touch']));
      T.push({ say: [ask], target: s.r, sumKey: s.a + (op === '+' ? 'p' : 'm') + s.b, prompt: { sum: [s.a, op, s.b], look: level.look, pic: this.pick(COUNT_PICS) },
               /* then the whole sum out loud: "kaksi plus kolme on yhtä kuin viisi" */
               afterAll: ['num_' + s.a, op === '+' ? 'word_plus' : 'word_minus', 'num_' + s.b, 'word_equals', 'num_' + s.r],
               cards: this.near(s.r, 0, level.max).map(x => ({ key: x, num: x })) });
    }
    if (level.op !== 'mix') T[Math.min(2, T.length - 1)].lead = [level.op === '+' ? 'math_add_go' : 'math_sub_go'];
    else T[3].lead = ['math_fingers'];
    return T;
  },
  /* ----- first words ----- */
  gen_words(level){
    /* meet each word (its picture and the word written under it), then
       "listen and find the picture" */
    const name = k => 'word_' + k;
    const T = level.words.map(w => ({ meet: true, say: [name(w)], target: w, cards: [{ key: w, pic: 'pic-' + w, word: WORDS[w] }] }));
    this.targets(level.words, level.words, level.ask).forEach((target, k) => {
      T.push({ say: [WORD_ASK[target] || name(target)], target, name,
               cards: this.choose(level.words, k < 2 ? 2 : 3, target).map(w => ({ key: w, pic: 'pic-' + w })) });
    });
    T[level.words.length].lead = ['words_find'];
    return T;
  },
  gen_read(level){
    /* a written word: which picture is it? (read first, then hear it) */
    const all = Object.keys(WORDS).filter(w => WORDS[w].length <= 5);
    return this.targets(all, all, level.ask).map((target, k) => ({
      say: [k % 2 ? 'words_match' : 'words_reads'], target, prompt: { word: WORDS[target] }, after: 'word_' + target, read: true,
      cards: this.choose(all, 3, target).map(w => ({ key: w, pic: 'pic-' + w }))
    }));
  },
  gen_pickWord(level){
    /* a picture: which of the written words is it? */
    const all = Object.keys(WORDS);
    return this.targets(all, all, level.ask).map(target => {
      /* look-alike words when possible: the same first letter or length */
      const alike = this.shuffle(all.filter(w => w !== target && (WORDS[w][0] === WORDS[target][0] || WORDS[w].length === WORDS[target].length)));
      const others = alike.concat(this.shuffle(all.filter(w => w !== target && alike.indexOf(w) < 0))).slice(0, 2);
      return { say: ['words_what'], target, prompt: { pic: 'pic-' + target }, after: 'word_' + target, read: true,
               cards: this.shuffle([target].concat(others)).map(w => ({ key: w, word: WORDS[w] })) };
    });
  },
  /** Stars for a finished level: few mistakes = three stars. */
  stars(mistakes){ return mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1; },
  /** Every line id the levels can use (tools/test.js checks they all exist). */
  lineIds(){
    const ids = ['hub_1', 'hub_2', 'show_1', 'idle_2', 'done_1', 'sticker_new', 'col_intro', 'sh_intro'];
    SUBJECTS.forEach(s => ids.push(s.line));
    Object.keys(COLORS).forEach(c => ids.push('col_is_' + c, 'col_ask_' + c));
    MIXES.forEach(m => ids.push('col_mix_' + m.is));
    ids.push('col_more', 'col_things', 'col_same', 'col_mix_intro', 'col_mix_ask');
    Object.keys(SHAPES).forEach(s => { ids.push('sh_is_' + s, 'sh_ask_' + s); if (SHAPES[s].obj && !SHAPES[s].ask) ids.push('sh_obj_' + s); });
    ids.push('sh_things', 'sh_corners', 'sh_sides', 'num_0', 'num_3', 'num_4', 'num_5');
    LETTERS.forEach(l => ids.push('abc_is_' + l.key, 'abc_ask_' + l.key));
    ids.push('abc_intro', 'abc_listen', 'abc_names', 'abc_find', 'abc_first', 'abc_same');
    for (let n = 0; n <= 10; n++) ids.push('num_' + n, 'num_is_' + n, 'num_ask_' + n);
    ids.push('num_intro', 'num_zero', 'num_count', 'num_one_by_one', 'num_touch', 'num_howmany', 'num_all', 'math_next');
    ids.push('math_add_intro', 'math_add_explain', 'math_add_total', 'math_plus_explain', 'word_plus', 'word_equals', 'math_add_go', 'math_add_ask',
             'math_sub_intro', 'math_sub_explain', 'math_sub_left', 'math_minus_explain', 'word_minus', 'math_sub_go', 'math_sub_left_2',
             'math_look', 'math_touch', 'math_1p1', 'math_2m1', 'math_fingers', 'math_done');
    Object.keys(WORDS).forEach(w => ids.push('word_' + w));
    ids.push('words_intro', 'words_listen_look', 'words_find', 'words_cat', 'words_dog', 'words_strawberry', 'words_read', 'words_reads',
             'words_match', 'words_what', 'words_letters', 'words_you_read', 'words_can_read');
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
    return this.speak(e, opts);
  },
  /** Show and speak an entry; resolve when the clip has really ended (not
      on a timer, which cut lines short while a clip was still loading),
      then leave a short breath before the next line. */
  speak(e, opts){
    if (!e) return Promise.resolve();
    Tutor.say(e, Object.assign({ force: true }, opts || {}));
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const est = e.dur ? e.dur * 1000 + 250 : Math.min(5000, 900 + e.text.length * 55);
    if (!Voice.enabled) return wait(Math.min(est, 1200));
    if (e.audio && e.dur && Voice.current) return Voice.whenDone(e.dur * 1000 + 3000).then(() => wait(200));
    return wait(est);
  },
  /** The joined clip for a sum ("kaksi plus kolme on yhtä kuin viisi"). */
  sumLine(key){
    const a = typeof sumAudio !== 'undefined' && sumAudio[key];
    return a ? { id: 'sum_' + key, text: a.text, audio: a.file, dur: a.dur, expression: 'happy', priority: 4, learn: true } : null;
  },
  /** Fetch the level's recorded lines before they are needed. */
  preload(){
    const files = [];
    const add = id => { const e = Dialogue.byId(id) && Dialogue.line(id); if (e && e.audio) files.push(e.audio); };
    this.tasks.forEach(t => {
      [].concat(t.lead || [], t.say || [], t.after || []).forEach(add);
      const s = t.sumKey && this.sumLine(t.sumKey);
      if (s) files.push(s.audio); else (t.afterAll || []).forEach(add);
    });
    Voice.preload(files);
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
  shape(s, c){
    return '<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><g fill="' + COLORS[c].hex +
      '" stroke="#3B2A1A" stroke-width="4.5" stroke-linejoin="round">' + SHAPES[s].svg + '</g></svg>';
  },
  /** Any card or picture: a tinted object, a shape, a sprite or a digit. */
  art(c){
    if (c.letter) return this.letterArt(c);
    if (c.sum) return this.sumArt(c);
    if (c.word && !c.pic) return '<span class="word">' + c.word + '</span>';
    if (c.word && c.pic) return '<span class="wordcard"><img class="lpic" src="' + this.SPR(c.pic) + '" alt=""><span class="word word--sm">' + c.word + '</span></span>';
    if (c.seq) return '<span class="seq">' + c.seq.map(x => '<b>' + x + '</b>').join('') + '<b class="seq__q">?</b></span>';
    if (c.count !== undefined) return (c.num !== undefined ? '<span class="numcard"><span class="digit">' + c.num + '</span>' : '') +
      this.counted(c.count, c.pic) + (c.num !== undefined ? '</span>' : '');
    if (c.shape) return this.shape(c.shape, c.color);
    if (c.obj) return this.tint(c.color, c.obj);
    if (c.pic) return '<img class="lpic" src="' + this.SPR(c.pic) + '" alt="">';
    if (c.num !== undefined) return '<span class="digit">' + c.num + '</span>';
    return '';
  },
  /** A sum: things (look 'pics'), digits with things under them ('both'), or digits only. */
  sumArt(c){
    const [a, op, b] = c.sum, look = c.look || 'digits', minus = op === '-';
    const opSign = '<b class="qz__op">' + (minus ? '−' : '+') + '</b>', eq = '<b class="qz__op">=</b><span class="qz__q">?</span>';
    if (look === 'pics' && !minus) return '<span class="eq">' + this.counted(a, c.pic) + opSign + this.counted(b, c.pic) + eq + '</span>';
    if (look === 'pics'){
      /* b of the a things are leaving: faded and crossed out */
      const imgs = Array.from({ length: a }, (_, k) => '<img src="' + this.SPR(c.pic) + '" alt=""' + (k >= a - b ? ' class="is-gone"' : '') + '>').join('');
      return '<span class="eq"><span class="cnt cnt--' + a + '">' + imgs + '</span>' + eq + '</span>';
    }
    const col = (n, gone) => '<span class="eq__n"><b class="n">' + n + '</b>' + (look === 'both' ? this.counted(n, c.pic) : '') + '</span>';
    return '<span class="eq eq--num">' + col(a) + opSign + col(b) + eq + '</span>';
  },
  counted(n, pic){
    if (!n) return '<span class="cnt cnt--0"><img src="' + this.SPR('pic-kori') + '" alt=""></span>';
    return '<span class="cnt cnt--' + n + '">' + Array.from({ length: n }, () => '<img src="' + this.SPR(pic) + '" alt="">').join('') + '</span>';
  },
  /** The owl counts the things above out loud, lighting each one in turn. */
  async countAloud(tok){
    const imgs = $$('#quizPrompt .cnt img');
    if (!imgs.length || $('#quizPrompt .cnt--0')) return tok === this.token;
    imgs.forEach(im => im.classList.remove('is-on'));
    for (let k = 0; k < imgs.length; k++){
      if (tok !== this.token) return false;
      imgs[k].classList.add('is-on');
      await this.say('num_' + (k + 1));
    }
    return tok === this.token;
  },
  letterArt(c){
    return '<span class="glyph' + (c.pic ? ' glyph--pic' : '') + '"><b>' + LETTER[c.letter].ch + '</b>' +
      (c.pic ? '<img class="lpic" src="' + this.SPR(c.pic) + '" alt="">' : '') + '</span>';
  },
  label(c){
    if (c.letter) return LETTER[c.letter].ch;
    if (c.shape) return SHAPES[c.shape].name;
    if (c.obj) return COLORS[c.color].name;
    if (c.num !== undefined) return NUM_WORDS[c.num];
    return PIC_NAMES[c.pic] || '';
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
        '<span class="node__pic node__pic--art">' + this.art(l.pic) + '</span>' +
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
    this.preload();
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
    this.tries = 0; this.nudges = 0;
    this.dots();
    const pr = $('#quizPrompt');
    if (t.mix){
      pr.innerHTML = this.tint(t.mix.a, 'splat') + '<b class="qz__op">+</b>' + this.tint(t.mix.b, 'splat') +
        '<b class="qz__op">=</b><span class="qz__q">?</span>';
    } else if (t.prompt){
      pr.innerHTML = this.art(t.prompt);
    } else pr.innerHTML = '';
    pr.hidden = !t.mix && !t.prompt;
    const cards = $('#quizCards');
    cards.className = 'qz__cards qz__cards--' + t.cards.length;
    cards.innerHTML = t.cards.map((c, k) => '<button class="qz__card' + (c.num !== undefined ? ' qz__card--num' : '') + '" data-pick="' + k +
      '" aria-label="' + this.label(c) + '">' + this.art(c) + '</button>').join('');
    this.busy = false;
    if (t.countFirst){
      if (!await this.sayAll([].concat(t.lead || []), tok) || !await this.countAloud(tok)) return;
      if (await this.sayAll(t.say, tok)) this.idle(tok);
      return;
    }
    await this.sayAll([].concat(t.lead || [], t.say), tok);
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
    $$('#quizCards .qz__card').forEach((b, k) => b.classList.toggle('is-hint', t.cards[k].key === t.target));
  },
  async pick(k){
    if (this.busy) return;
    const t = this.tasks[this.i], c = t && t.cards[k];
    const btn = $$('#quizCards .qz__card')[k];
    if (!c || !btn) return;
    const tok = ++this.token;
    clearTimeout(this.idleTimer);
    if (c.key === t.target){
      this.busy = true;
      btn.classList.add('is-right');
      $$('#quizCards .qz__card').forEach(b => { if (b !== btn) b.classList.add('is-out'); });
      const joined = t.sumKey && Voice.enabled && this.sumLine(t.sumKey);
      if (joined){ await this.speak(joined); await this.sayAll(['learn_right'], tok); }
      else if (t.afterAll) await this.sayAll(t.afterAll.concat(['learn_right']), tok);
      else if (t.after) await this.sayAll([t.after].concat(t.cards.length > 1 && (t.after.startsWith('num_') || t.read) ? [t.read && Math.random() < 0.4 ? 'words_you_read' : 'learn_right'] : []), tok);
      else await this.sayAll([!t.meet && Math.random() < 0.2 ? 'learn_praise' : 'learn_right'], tok);
      if (tok !== this.token) return;
      this.i++;
      if (this.i >= this.tasks.length) return this.finish();
      return this.task();
    }
    /* wrong: name what was tapped (when there is a line for it), then ask again */
    this.mistakes++; this.tries++;
    btn.classList.remove('is-wrong'); void btn.offsetWidth; btn.classList.add('is-wrong');
    const again = this.tries >= 2 ? (this.showAnswer(), ['show_1']) : t.say;
    if (t.count){
      /* a counting task: count them together, then ask again */
      if (!await this.sayAll(['num_count'], tok) || !await this.countAloud(tok)) return;
      if (await this.sayAll(again, tok)) this.idle(tok);
      return;
    }
    const named = t.name ? [t.name(c.key)] : t.read ? ['words_letters'] : ['learn_wrong'];
    if (await this.sayAll(named.concat(again), tok)) this.idle(tok);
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
    this.say(got ? 'sticker_new' : (s.done || 'done_1'), { sticky: true });
    const nextLevel = s.levels[s.levels.indexOf(l) + 1];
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
if (typeof module !== 'undefined') module.exports = { COLORS, MIXES, SHAPES, LETTERS, COUNT_PICS, WORDS, SUBJECTS, LearnData };
