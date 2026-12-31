/* Merge Mage: the rules. A ring holds up to 18 atoms. Two that match join when a plus lands between them, and if the
   atoms on either side of the new one match as well, the chain goes on */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.MergeEngine = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const MAX = 18, TOP = 118, EASE = { plus: 0.17, every: 120, most: 4, climb: 45 };
  class Game {
    constructor(seed, saved, base) {                // base: how many elements lie below the row this game starts from
      Object.assign(this, { ring: [], hand: null, seed: (seed || 1) >>> 0, id: 1, turns: 0, score: 0, best: 1, plusAgo: 0, minusAgo: 0, over: false, base: base || 0, bag: [] }, saved || {});
      if (!saved) { for (let i = 0; i < 6; i++) this.ring.push(this.item('atom', this.base + 1 + (this.rnd() * 3 | 0))); this.best = Math.max(...this.ring.map(q => q.n)); this.draw(); }
    }
    rnd() { let t = this.seed = (this.seed + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    item(k, n) { return { id: this.id++, k, n: n || 0 }; }
    pack() { const { ring, hand, seed, id, turns, score, best, plusAgo, minusAgo, over, base } = this; return { ring, hand, seed, id, turns, score, best, plusAgo, minusAgo, over, base }; }
    atoms() { return this.ring.filter(q => q.k === 'atom'); }

    // the longer a game lasts, the wider the spread of atoms that arrive
    spread() { return 3 + Math.min(EASE.most, Math.floor(this.turns / EASE.every)); }
    draw() {                                     // what comes next: a plus at least every fifth turn, now and then a helper
      if (this.bag.length) { const [k, n] = this.bag.shift(); return (this.hand = this.item(k, n)); }
      const atoms = this.atoms(), roll = this.rnd(); this.plusAgo++; this.minusAgo++;
      if (this.plusAgo > 4 || this.rnd() < EASE.plus) { this.plusAgo = 0; return (this.hand = this.item('plus')); }
      if (atoms.length > 3) {
        if (this.minusAgo > 20 || (this.minusAgo > 8 && roll < 0.05)) { this.minusAgo = 0; return (this.hand = this.item('minus')); }
        if (this.score > 600 && roll > 0.985) return (this.hand = this.item('dark'));
        if (this.score > 1200 && roll > 0.965) return (this.hand = this.item('copy'));
      }
      const low = this.base + 1 + Math.floor(this.turns / EASE.climb), left = atoms.filter(q => q.n < low);      // a small atom left behind can still find its match
      return (this.hand = this.item('atom', left.length && this.rnd() < 0.22 ? left[this.rnd() * left.length | 0].n : Math.min(TOP, low + (this.rnd() * this.spread() | 0))));
    }

    canPlace() { return !this.over && ['atom', 'plus', 'dark'].includes(this.hand.k); }
    canPick(i) { const q = this.ring[i]; return !this.over && !!q && (this.hand.k === 'minus' || (this.hand.k === 'copy' && q.k === 'atom')); }
    // every step comes back with the ring as it stands after it, so it can be shown one at a time
    place(gap) {
      if (!this.canPlace()) return null;
      const q = { id: this.hand.id, k: this.hand.k, n: this.hand.n }, out = []; this.ring.splice(gap, 0, q); out.push({ t: 'put', id: q.id, ring: this.shot() });
      this.settle(out); this.turns++; if (this.ring.length > MAX) this.over = true; else this.draw(); return out;
    }
    pick(i) {                                    // minus lifts an atom off the ring, copy makes another like it
      if (!this.canPick(i)) return null;
      const q = this.ring[i], out = []; if (this.hand.k === 'copy') { this.hand = this.item('atom', q.n); return [{ t: 'copy', id: q.id, ring: this.shot() }]; }
      this.ring.splice(i, 1); this.hand = { id: q.id, k: q.k, n: q.n, taken: q.k === 'atom' }; out.push({ t: 'take', id: q.id, ring: this.shot() }); this.settle(out); return out;
    }
    turnToPlus() { if (this.over || !this.hand.taken) return false; this.hand = this.item('plus'); return true; }

    shot() { return this.ring.map(q => ({ id: q.id, k: q.k, n: q.n })); }
    settle(out) {
      for (let again = true; again;) {
        again = false;
        for (let i = 0; i < this.ring.length && !again; i++) { const q = this.ring[i]; if (q.k !== 'atom' && this.ring.length > 2 && this.fits(i)) { this.join(i, out); again = true; } }
      }
    }
    sides(i) { const n = this.ring.length; return [this.ring[(i - 1 + n) % n], this.ring[(i + 1) % n]]; }
    fits(i) { const [a, b] = this.sides(i); return this.ring[i].k === 'dark' || (a.k === 'atom' && b.k === 'atom' && a.n === b.n); }
    join(i, out) {
      const mid = this.ring[i];
      for (let link = 1; this.ring.length > 2; link++) {
        const at = this.ring.indexOf(mid), [a, b] = this.sides(at); if (link > 1 && !(a.k === 'atom' && b.k === 'atom' && a.n === b.n)) break;
        const n = mid.k === 'dark' ? Math.max(a.n, b.n) + 3 : mid.k === 'plus' ? a.n + 1 : a.n >= mid.n ? a.n + 2 : mid.n + 1, gain = Math.round(Math.max(1, n - this.base) * (1 + link * 0.5));
        mid.k = 'atom'; mid.n = Math.min(TOP, n); this.ring = this.ring.filter(q => q !== a && q !== b); this.score += gain; this.best = Math.max(this.best, mid.n);
        out.push({ t: 'join', id: mid.id, gone: [a.id, b.id], n: mid.n, link, gain, ring: this.shot() });
      }
    }
  }
  return { Game, MAX, TOP, EASE };
});
