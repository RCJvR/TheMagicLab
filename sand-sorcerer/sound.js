/* Sand Sorcerer: the sound. Meant to be calm and close up: grains that patter into glass, iron or
   plastic, small wooden and glass touches, and a warm thumb piano in a small room.
   Everything is made here, with no sound files. voice(ctx) builds it on any audio context, so a
   recording can be made too; player(on) looks after the real one. */
(function (root) {
  'use strict';
  const RATE = 44100, rnd = (() => { let a = 41; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();

  /* ---- what each container is made of ----
     modes: how it answers a shower of grains, as [pitch, loudness, seconds of ring]
     ring:  how it answers one bigger grain, as [times the note, loudness, seconds], on one of the notes
     apart: how much the grains differ in pitch, in octaves
     grains: how many a second in the shower
     rate:  bigger grains a second in a full pour. dull: how much sand inside quietens the ringing
     silk, patter, chime: loudness of the finest sand, the shower and the bigger grains */
  const MADE = {
    jar: { silk: 0.2, patter: 0.51, chime: 0.15, grains: 38, rate: 12, dull: 0.6, top: 5200, apart: 0.9,
      modes: [[1350, 1, 0.006], [2250, 0.6, 0.005], [3700, 0.25, 0.004]],
      notes: [1174.7, 1318.5, 1480, 1760, 1975.5, 2349.3], ring: [[1, 1, 0.1], [2.32, 0.28, 0.05], [3.9, 0.08, 0.02]] },
    flask: { silk: 0.18, patter: 0.425, chime: 0.10625, grains: 34, rate: 10, dull: 0.5, top: 6000, apart: 0.8,
      modes: [[2000, 1, 0.007], [3200, 0.4, 0.005], [4900, 0.14, 0.003]],
      notes: [1760, 1975.5, 2349.3, 2637, 2960], ring: [[1, 1, 0.2], [1.004, 0.5, 0.2], [2.6, 0.14, 0.07]] },
    cauldron: { silk: 0.168, patter: 0.527, chime: 0.09375, grains: 32, rate: 6, dull: 0.45, top: 4000, apart: 1.1,
      modes: [[560, 0.6, 0.02], [930, 0.8, 0.018], [1480, 0.7, 0.014], [2350, 0.4, 0.01]],
      notes: [293.7, 370, 440, 587.3, 740], ring: [[1, 0.55, 0.5], [1.007, 0.4, 0.5], [2.41, 0.5, 0.3], [3.86, 0.28, 0.18], [5.7, 0.12, 0.09]] },
    pail: { silk: 0.2, patter: 0.6375, chime: 0.09375, grains: 40, rate: 11, dull: 0.5, top: 4000, apart: 1,
      modes: [[330, 0.9, 0.012], [560, 0.8, 0.01], [980, 0.6, 0.007], [1750, 0.4, 0.004]],
      notes: [196, 220, 246.9, 293.7], ring: [[1, 1, 0.035], [1.9, 0.5, 0.02], [3.4, 0.2, 0.01]] }
  };

  /* ---- the raw material, made once ---- */
  const stuff = {};
  // grains falling at random, some bigger than the rest, each making the modes ring. No two grains are
  // alike, so they are shared among BANKS, each tuned a little apart: one tuning for all would whistle.
  // The last half second runs first as well, so the end of the loop flows into its start
  const BANKS = 7;
  function* shower(secs, rate, spread, modes, apart) {
    const n = secs * RATE | 0, lead = RATE / 2, two = [new Float32Array(n), new Float32Array(n)];
    for (let b = 0; b < BANKS; b++) {
      const hit = [new Float32Array(n), new Float32Array(n)], tune = 2 ** ((b / (BANKS - 1) - 0.5) * apart);
      for (let i = Math.round(secs * rate / BANKS); i--;) {
        const at = rnd() * n | 0, big = Math.min(3, Math.exp(spread * (rnd() + rnd() + rnd() + rnd() - 2) * 1.73)) * (rnd() < 0.5 ? -1 : 1), p = rnd();
        hit[0][at] += big * Math.sqrt(1 - p); hit[1][at] += big * Math.sqrt(p);
      }
      hit.forEach((h, side) => modes.forEach(([f, v, len], m) => {
        const d = two[side], w = 6.2832 * f * tune * (1 + 0.05 * Math.sin(b * 5 + m * 3)) / RATE, q = Math.exp(-1 / (len * RATE)), a = 2 * q * Math.cos(w), c = -q * q, g = v * Math.sin(w);
        for (let i = n - lead, y = 0, z = 0, x = 0, on = false; i < n; i++) {
          x += (h[i] - x) * 0.4 + 1e-15; const now = x * g + a * y + c * z; z = y; y = now;
          if (on) d[i] += now;                    // (the 1e-15 keeps numbers from getting so small that they are slow)
          else if (i === n - 1) { on = true; i = -1; }
        }
      }));
      yield;                                      // a rest, so that the picture keeps moving
    }
    let all = 0; two.forEach(d => { for (let i = 0; i < n; i++) all += d[i] * d[i]; });
    const even = 0.1 / Math.sqrt(all / n / 2); two.forEach(d => { for (let i = 0; i < n; i++) d[i] *= even; });   // all equally loud
    return two;
  }
  // the next slice of a shower; puts it in place when it is whole
  function slice(where, name, ...how) {
    const at = 'making ' + name; where[at] = where[at] || shower(...how);
    const next = where[at].next(); if (next.done) { where[name] = next.value; delete where[at]; }
    return false;
  }
  // prepares one more part each time; true when all are ready
  function make(style) {
    const m = MADE[style] || MADE.jar;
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
    // the finest sand: many tiny soft contacts, too short to have a pitch
    if (!stuff.silk) return slice(stuff, 'silk', 5.3, 1500, 0.9, [[2100, 1, 0.0004], [4300, 0.5, 0.0003]], 1);
    if (!m.shower) return slice(m, 'shower', 4.7, m.grains, 0.8, m.modes, m.apart);
    if (!stuff.room) stuff.room = [0, 1].map(() => { const d = new Float32Array(RATE * 2.2 | 0); let l = 0; for (let i = 0; i < d.length; i++) { const t = i / RATE; l += ((rnd() * 2 - 1) - l) * (0.42 * Math.exp(-t * 1.6) + 0.05); d[i] = l * Math.exp(-t * 3) * Math.min(1, t / 0.012); } return d; });
    return true;
  }

  // a calm scale (D major pentatonic) from low to high
  const SCALE = [146.83, 164.81, 185, 220, 246.94, 293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.26];

  function voice(ctx) {
    while (!make());
    const { bed, silk, room } = stuff;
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

    /* the sand: a quiet hush that never stops, and grains landing in whatever the container is made of */
    const spin = (parts, to, v) => { const s = ctx.createBufferSource(), g = gain(v); s.buffer = buffer(parts); s.loop = true; s.connect(g).connect(to); s.start(); return { s, g }; };
    const hush = filter('lowpass', 650, 0.4), quiet = gain(0), side = pan(), flow = gain(0), fine = filter('lowpass', 6000, 0.4), chimes = gain(1), ebb = gain(0.88);
    spin(bed, hush, 0.4); hush.connect(filter('highpass', 190, 0.5)).connect(quiet).connect(out);
    const silkG = spin(silk, fine, 0).g; fine.connect(flow); flow.connect(ebb).connect(side).connect(out); send(side, 0.14);
    chimes.connect(out); send(chimes, 0.4);
    [[0.17, 0.09], [0.071, 0.07]].forEach(([f, v]) => { const o = ctx.createOscillator(); o.frequency.value = f; o.connect(gain(v)).connect(ebb.gain); o.start(); });   // a pour is never quite even
    let last = [-1, -1, -1], m = null, patter = null, then = 0;
    function become(style) {                      // another container: its own shower and its own ring
      const t = ctx.currentTime;
      if (patter) { patter.g.gain.setTargetAtTime(0, t, 0.05); patter.s.stop(t + 0.4); }
      m = MADE[style] || MADE.jar; patter = spin(m.shower, flow, 0);
      patter.g.gain.setTargetAtTime(m.patter, t, 0.05); silkG.gain.setTargetAtTime(m.silk, t, 0.05); fine.frequency.setTargetAtTime(m.top, t, 0.05); last = [-1, -1, -1];
      if (!m.one) {
        const n = Math.max(...m.ring.map(q => q[2])) * 6 * RATE | 0, d = new Float32Array(n);
        m.ring.forEach(([f, v, len]) => { for (let i = 0; i < n; i++) d[i] += v * Math.exp(-i / RATE / len) * Math.sin(6.2832 * f * 440 * i / RATE) * Math.min(1, i / 60); });
        m.one = [d, d];
      }
      become.one = buffer(m.one);
    }
    // a bigger grain: one small clear touch, a little to the left or right
    function chime(much, at, full) {
      const s = ctx.createBufferSource(), g = gain(m.chime * (0.25 + 0.75 * rnd() ** 2) * (0.5 + 0.5 * much) * (1 - m.dull * full)), p = pan();
      s.buffer = become.one; s.playbackRate.value = m.notes[rnd() * m.notes.length | 0] / 440 * (0.99 + 0.02 * rnd()) * (1 + 0.12 * full);
      if (p.pan) p.pan.value = Math.max(-1, Math.min(1, at * 0.6 + rnd() * 0.6 - 0.3));
      s.connect(g).connect(p).connect(chimes); s.start(ctx.currentTime + 0.005 + rnd() * 0.05);
    }
    // much: 0 to 1, how much sand runs. at: -1 (left) to 1. full: how full the container is, 0 to 1
    function sand(much, at, full, style) {
      if ((style || 'jar') !== become.now && make(style)) become(become.now = style || 'jar');       // a slice a frame until it is ready
      if (!m) return;
      const now = [Math.round(much * 60) / 60, Math.round(at * 20) / 20, Math.round(full * 40) / 40], t = ctx.currentTime, run = Math.max(0, now[0] - 0.05);
      if (now[0] !== last[0]) {
        quiet.gain.setTargetAtTime(Math.min(1, much / 0.035) * 0.025, t, 0.3);
        flow.gain.setTargetAtTime(run * 0.32, t, now[0] > last[0] ? 0.1 : 0.25);     // comes in gently, trails off slowly
      }
      if (now[1] !== last[1] && side.pan) side.pan.setTargetAtTime(now[1] * 0.6, t, 0.15);
      if (now[2] !== last[2]) patter.s.playbackRate.setTargetAtTime(1 + 0.16 * now[2], t, 0.2);   // less empty space rings higher
      last = now;
      const gone = Math.min(0.05, t - then); then = t;
      if (run > 0 && rnd() < m.rate * Math.sqrt(run) * gone * (1 - 0.5 * full)) chime(run, at, full);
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
  function player(on, style) {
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
    const soon = window.requestIdleCallback || (f => setTimeout(f, 200)), bit = () => { if (!make(style && style())) soon(bit); }; soon(bit);        // ready before the first tap
    return {
      wake,
      sand(much, at, full, style) { if (v) v.sand(on() ? much : 0, at, full, style); },
      play(name, ...how) { if (v && on() && (ac.state === 'running' || performance.now() - woke < 500)) v[name](...how); }   // no pile of notes for later
    };
  }
  root.SandSound = { voice, player, MADE };
})(self);
