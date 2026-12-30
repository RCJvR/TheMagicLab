/* Sand Sorcerer: the sound. Meant to be calm and close up: soft grains, a jar that sings a little
   higher as it fills, small wooden and glass touches, and a warm thumb piano in a small room.
   Everything is made here, with no sound files. voice(ctx) builds it on any audio context, so a
   recording can be made too; player(on) looks after the real one. */
(function (root) {
  'use strict';
  const RATE = 44100, rnd = (() => { let a = 41; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();

  /* ---- the raw material, made once: two sand loops and the echo of a small room ---- */
  const stuff = {};
  // prepares one more part each time; true when all are ready
  function make() {
    const loop = (secs, fill) => [0, 1].map(side => {       // a loop with its seam blended away
      const n = secs * RATE | 0, f = RATE * 0.6 | 0, d = new Float32Array(n + f); fill(d, side);
      for (let i = 0; i < f; i++) { const t = i / f; d[i] = d[i] * Math.sqrt(t) + d[n + i] * Math.sqrt(1 - t); }
      return d.subarray(0, n);
    });
    // the body of the sand: soft, dark noise that breathes
    if (!stuff.bed) { stuff.bed = loop(7, d => {
      let a = 0, b = 0, c = 0, sway = 0.8, to = 0.8;
      for (let i = 0; i < d.length; i++) {
        const w = rnd() * 2 - 1; a = 0.997 * a + w * 0.03; b = 0.96 * b + w * 0.09; c = 0.72 * c + w * 0.12;
        if (i % 6000 === 0) to = 0.6 + rnd() * 0.4;
        sway += (to - sway) * 0.0002; d[i] = (a + b + c) * sway * 0.5;
      }
    }); return false; }
    // single grains: thousands of tiny ticks, most very soft, each with its own pitch and place
    const w1 = 5.3;
    if (!stuff.hits) { stuff.hits = Array.from({ length: Math.round(700 * (w1 + 0.6)) }, () => ({ t: rnd() * (w1 + 0.55), f: 1100 * 2 ** (rnd() * 2.5), v: 0.05 + 0.2 * rnd() ** 4, k: 420 + rnd() * 900, p: rnd() })); return false; }
    if (!stuff.grains) { stuff.grains = loop(w1, (d, side) => stuff.hits.forEach(h => {
      const s = h.t * RATE | 0, v = h.v * Math.sqrt(side ? h.p : 1 - h.p), n = Math.min(d.length - s, RATE * 6 / h.k | 0);
      const fade = Math.exp(-h.k / RATE), co = Math.cos(6.2832 * h.f / RATE) * fade, si = Math.sin(6.2832 * h.f / RATE) * fade;
      for (let i = 0, x = v, y = 0; i < n; i++) { d[s + i] += y * Math.min(1, i / 12); const q = x * co - y * si; y = x * si + y * co; x = q; }   // a dying ring, without a sine for each step
    })); return false; }
    if (!stuff.room) stuff.room = [0, 1].map(() => { const d = new Float32Array(RATE * 2.2 | 0); let l = 0; for (let i = 0; i < d.length; i++) { const t = i / RATE; l += ((rnd() * 2 - 1) - l) * (0.42 * Math.exp(-t * 1.6) + 0.05); d[i] = l * Math.exp(-t * 3) * Math.min(1, t / 0.012); } return d; });
    return true;
  }

  // a calm scale (D major pentatonic) from low to high
  const SCALE = [146.83, 164.81, 185, 220, 246.94, 293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.26];

  function voice(ctx) {
    while (!make());
    const { bed, grains, room } = stuff;
    const buffer = parts => { const b = ctx.createBuffer(2, parts[0].length, RATE); parts.forEach((d, i) => b.getChannelData(i).set(d)); return b; };
    const gain = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const filter = (type, f, q, db) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; if (db) b.gain.value = db; return b; };
    const pan = () => ctx.createStereoPanner ? ctx.createStereoPanner() : gain(1);

    /* the way out: nothing sharp, nothing sudden */
    const out = gain(1), soft = filter('lowpass', 9500, 0.5), calm = ctx.createDynamicsCompressor(), echo = ctx.createConvolver(), wet = gain(0.55);
    calm.threshold.value = -22; calm.ratio.value = 3; calm.attack.value = 0.02; calm.release.value = 0.3; calm.knee.value = 20;
    out.connect(soft).connect(calm).connect(ctx.destination);
    // an echo must have the sound card's own rate, which is often 48000
    const k = RATE / ctx.sampleRate, there = ctx.createBuffer(2, room[0].length / k | 0, ctx.sampleRate);
    room.forEach((d, i) => { const to = there.getChannelData(i); for (let j = 0; j < to.length; j++) { const x = j * k, a = x | 0; to[j] = d[a] + ((d[a + 1] || 0) - d[a]) * (x - a); } });
    try { echo.buffer = there; echo.connect(wet).connect(out); } catch (e) { /* no echo, but the rest still plays */ }
    const send = (node, much) => { const g = gain(much); node.connect(g).connect(echo); };

    /* the sand, always running, usually silent */
    const spin = (parts, f, v) => { const s = ctx.createBufferSource(), g = gain(v); s.buffer = buffer(parts); s.loop = true; s.connect(f).connect(g); s.start(); return g; };
    const dark = filter('lowpass', 900, 0.4), bright = filter('lowpass', 6800, 0.4), jar = filter('peaking', 420, 2.4, 8), side = pan(), flow = gain(0);
    const bedG = spin(bed, dark, 0.4), grainG = spin(grains, bright, 1.15);
    bedG.connect(jar); grainG.connect(jar); jar.connect(filter('highpass', 190, 0.5)).connect(flow).connect(side).connect(out); send(side, 0.16);
    let last = [-1, -1, -1];
    // much: 0 to 1, how much sand runs. at: -1 (left) to 1. full: how full the jar is, 0 to 1
    function sand(much, at, full) {
      const now = [Math.round(much * 60) / 60, Math.round(at * 20) / 20, Math.round(full * 40) / 40], t = ctx.currentTime;
      if (now[0] !== last[0]) {
        flow.gain.setTargetAtTime(now[0] * 0.42, t, now[0] > last[0] ? 0.14 : 0.4);     // comes in gently, trails off slowly
        dark.frequency.setTargetAtTime(650 + 1100 * now[0], t, 0.2);
      }
      if (now[1] !== last[1] && side.pan) side.pan.setTargetAtTime(now[1] * 0.6, t, 0.15);
      if (now[2] !== last[2]) jar.frequency.setTargetAtTime(360 * 2.6 ** now[2], t, 0.18);   // a filling jar rises in pitch
      last = now;
    }

    /* one soft sound: parts = [frequency, loudness, seconds] */
    function touch(parts, when, vol, at, wetness, rise) {
      const t = ctx.currentTime + 0.005 + (when || 0), g = gain(vol), p = pan();
      if (p.pan) p.pan.value = (at || 0) * 0.6;
      g.connect(p).connect(out); send(p, wetness);
      parts.forEach(([f, v, len, slide]) => {
        const o = ctx.createOscillator(), e = ctx.createGain(); o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len * 0.6);
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + (rise || 0.009)); e.gain.setTargetAtTime(0, t + (rise || 0.009), len / 4);
        o.connect(e).connect(g); o.start(t); o.stop(t + (rise || 0) + len * 1.8);
      });
    }
    // a brushed whisper of sand
    function brush(when, len, vol, f, at) {
      const t = ctx.currentTime + when, s = ctx.createBufferSource(), b = filter('bandpass', f, 0.7), e = gain(0), p = pan();
      if (p.pan) p.pan.value = (at || 0) * 0.6;
      s.buffer = brush.b || (brush.b = buffer(bed)); s.loop = true; b.frequency.setValueAtTime(f * 0.7, t); b.frequency.linearRampToValueAtTime(f * 1.2, t + len);
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + len * 0.45); e.gain.linearRampToValueAtTime(0, t + len);
      s.connect(b).connect(e).connect(p).connect(out); send(p, 0.3); s.start(t, rnd() * 5); s.stop(t + len + 0.05);
    }
    // thumb piano: a round tone, a little wood, a long tail in the room
    const pluck = (n, when, vol, at) => { const f = SCALE[Math.max(0, Math.min(SCALE.length - 1, n))]; touch([[f, 1, 1.9], [f * 2.01, 0.16, 0.9], [f * 5.4, 0.045, 0.16], [130, 0.22, 0.07]], when, vol, at, 0.75); };
    const bowl = (f, when, vol) => touch([[f, 1, 5], [f * 1.006, 0.7, 5], [f * 2.72, 0.12, 2.6]], when, vol, 0, 0.6, 0.35);
    const glass = (f, when, vol, at) => touch([[f, 0.5, 0.35], [f * 1.51, 0.22, 0.22], [230, 0.8, 0.07]], when, vol, at, 0.4);
    const TAP = {                                 // each kind of container feels different
      jar: (v, at) => glass(1180 + rnd() * 90, 0, v, at), flask: (v, at) => glass(1480 + rnd() * 110, 0, v, at),
      pail: (v, at) => touch([[172, 1, 0.12, 130], [340, 0.3, 0.07]], 0, v * 1.5, at, 0.25),
      cauldron: (v, at) => touch([[196, 0.7, 0.7], [311, 0.25, 0.45], [120, 0.7, 0.1]], 0, v * 1.1, at, 0.5)
    };
    let step = 5;
    return {
      sand,
      lift: (style, at) => (TAP[style] || TAP.jar)(0.05, at),
      land: (style, at) => (TAP[style] || TAP.jar)(0.075, at),
      // full: the cork goes in, then the melody wanders a step or two, never far
      filled(style, at) {
        if (style === 'jar' || style === 'flask') touch([[250, 1, 0.09, 430]], 0, 0.11, at, 0.3); else touch([[160, 1, 0.11, 120]], 0, 0.12, at, 0.3);
        step += [-2, -1, 1, 1, 2][(rnd() * 5) | 0]; if (step < 3) step = 5; if (step > 9) step = 7;
        pluck(step, 0.12, 0.115, at); pluck(step - 5, 0.15, 0.055, at);
      },
      no() { touch([[138, 1, 0.12, 110]], 0, 0.13, 0, 0.2); touch([[128, 1, 0.14, 104]], 0.13, 0.1, 0, 0.2); },
      melt: () => [0, 0.07, 0.17].forEach((d, i) => glass(1660 + i * 190, d, 0.028, i * 0.4 - 0.4)),
      won() { bowl(146.83, 0.1, 0.1); [3, 5, 7, 8, 10].forEach((n, i) => pluck(n, 0.35 + i * 0.24, 0.095 - i * 0.007, i * 0.3 - 0.6)); },
      jam() { bowl(110, 0, 0.12); },
      prize() { bowl(146.83, 0, 0.09); [5, 7, 8, 10, 11].forEach((n, i) => pluck(n, 0.1 + i * 0.17, 0.09, i * 0.35 - 0.7)); },
      buy() { pluck(5, 0, 0.12); pluck(8, 0.13, 0.11); },
      tool: () => pluck(6, 0, 0.1),
      sweep: () => [0, 0.3, 0.6].forEach((d, i) => brush(d, 0.42, 0.34, 1300, i - 1)),
      vanish() { brush(0, 1.3, 0.3, 1700, 0); [7, 8, 10].forEach((n, i) => pluck(n, 0.1 + i * 0.16, 0.08, i * 0.5 - 0.5)); }
    };
  }

  /* ---- the real thing: starts on a tap, and survives calls, lock screens and other apps ----
     Phones can stop the sound for good, so each tap asks for it back, and starts afresh if it claims
     to run while its clock stands still. */
  function player(on) {
    let ac = null, v = null, heard = [0, 0], woke = 0;
    const drop = () => { try { ac.close().catch(() => {}); } catch (e) { /* already closed */ } ac = v = null; };
    function wake() {
      if (!on()) return;
      const now = performance.now();
      if (ac && (ac.state === 'closed' || (now - heard[0] > 1000 && ac.currentTime === heard[1] && now - woke > 1000 && woke > heard[0]))) drop();
      if (!ac) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); v = voice(ac); }
      if (ac.currentTime !== heard[1]) heard = [now, ac.currentTime];
      if (ac.state !== 'running') ac.resume().catch(() => {});
      woke = now;
    }
    document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else if (on()) ac.resume().catch(() => {}); });
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, wake, { capture: true, passive: true }));   // phones only let these start sound
    const soon = window.requestIdleCallback || (f => setTimeout(f, 200)), bit = () => { if (!make()) soon(bit); }; soon(bit);        // ready before the first tap
    return {
      wake,
      sand(much, at, full) { if (v) v.sand(on() ? much : 0, at, full); },
      play(name, ...how) { if (v && on() && (ac.state === 'running' || performance.now() - woke < 500)) v[name](...how); }   // no pile of notes for later
    };
  }
  root.SandSound = { voice, player };
})(self);
