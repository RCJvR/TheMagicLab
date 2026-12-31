/* Merge Mage: the sound. Glass set down softly, a thumb piano and a small room, all made here with no sound
   files. voice(ctx) works on any audio context, so a recording can be made; player(on) looks after the real one. */
(function (root) {
  'use strict';
  let seed = 77; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const SCALE = [146.83, 164.81, 185, 220, 246.94, 293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.26, 739.99, 880];     // D major pentatonic

  function voice(ctx) {
    const gain = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const filter = (type, f, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; return b; };
    const out = gain(1), calm = ctx.createDynamicsCompressor(), echo = ctx.createConvolver(), wet = gain(0.5);
    calm.threshold.value = -20; calm.ratio.value = 3; calm.attack.value = 0.01; calm.release.value = 0.25;
    out.connect(filter('lowpass', 8000, 0.5)).connect(calm).connect(ctx.destination);
    const rate = ctx.sampleRate, room = ctx.createBuffer(2, rate * 1.7 | 0, rate);
    for (let c = 0; c < 2; c++) { const d = room.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { const t = i / rate; l += ((rnd() * 2 - 1) - l) * (0.4 * Math.exp(-t * 2) + 0.05); d[i] = l * Math.exp(-t * 3.6) * Math.min(1, t / 0.01); } }
    echo.buffer = room; echo.connect(wet).connect(out);

    const place = (at, wetness) => { const p = ctx.createStereoPanner ? ctx.createStereoPanner() : gain(1); if (p.pan) p.pan.value = Math.max(-1, Math.min(1, at || 0)) * 0.6; p.connect(out); const g = gain(wetness); p.connect(g).connect(echo); return p; };
    // parts = [frequency, loudness, seconds, frequency it slides to]
    function touch(parts, when, vol, at, wetness, rise) {
      const t = ctx.currentTime + 0.004 + (when || 0), g = gain(vol), up = rise || 0.005; g.connect(place(at, wetness));
      parts.forEach(([f, v, len, slide]) => {
        const o = ctx.createOscillator(), e = ctx.createGain(); o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len * 0.5);
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + up); e.gain.setTargetAtTime(0, t + up, len / 4); o.connect(e).connect(g); o.start(t); o.stop(t + up + len * 1.8);
      });
    }
    const pluck = (n, when, vol, at) => { const f = SCALE[Math.max(0, Math.min(SCALE.length - 1, n))]; touch([[f, 1, 1.5], [f * 2.01, 0.16, 0.8], [f * 5.4, 0.04, 0.14]], when, vol, at, 0.7); };
    const bowl = (f, when, vol) => touch([[f, 1, 4], [f * 1.006, 0.7, 4], [f * 2.72, 0.12, 2]], when, vol, 0, 0.6, 0.25);
    return {
      put: () => { touch([[392, 1, 0.09, 330], [1180, 0.12, 0.05]], 0, 0.1, 0, 0.35); },
      lift: () => touch([[330, 1, 0.1, 480], [990, 0.1, 0.05]], 0, 0.09, 0, 0.35),
      turn: () => { touch([[440, 1, 0.09, 620]], 0, 0.08, 0, 0.35); pluck(9, 0.05, 0.05, 0); },
      no: () => touch([[150, 1, 0.12, 118]], 0, 0.11, 0, 0.2),
      // two atoms meet, then a note that climbs with every link of the chain
      join: link => { const n = 4 + Math.min(8, link); touch([[240 * 1.08 ** link, 1, 0.1, 400 * 1.08 ** link]], 0, 0.11, 0, 0.35); pluck(n, 0.03, 0.1, 0); if (link > 1) pluck(n - 2, 0.05, 0.05, link % 2 ? 0.4 : -0.4); if (link > 3) pluck(n + 1, 0.12, 0.05, 0); },
      found: () => [7, 9, 11].forEach((n, i) => pluck(n, 0.12 + i * 0.1, 0.06, i * 0.4 - 0.4)),
      full: () => touch([[98, 1, 0.3, 80], [196, 0.25, 0.14]], 0, 0.13, 0, 0.4),
      over: () => { bowl(146.83, 0, 0.11); [8, 6, 5, 3].forEach((n, i) => pluck(n, 0.2 + i * 0.2, 0.08, i * 0.3 - 0.45)); }
    };
  }

  /* phones can stop the sound for good, so each tap asks for it back, and starts afresh if its clock stands still */
  function player(on) {
    let ac = null, v = null, heard = [0, 0], woke = 0;
    function wake() {
      if (!on()) return;
      const now = performance.now();
      if (ac && (ac.state === 'closed' || (now - heard[0] > 1000 && ac.currentTime === heard[1] && now - woke > 1000 && woke > heard[0]))) { try { ac.close().catch(() => {}); } catch (e) { /* already closed */ } ac = v = null; }
      if (!ac) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); v = voice(ac); }
      if (ac.currentTime !== heard[1]) heard = [now, ac.currentTime];
      if (ac.state !== 'running') ac.resume().catch(() => {});
      woke = now;
    }
    document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else if (on()) ac.resume().catch(() => {}); });
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, wake, { capture: true, passive: true }));
    return { wake, play(name, ...how) { if (v && on() && (ac.state === 'running' || performance.now() - woke < 500)) v[name](...how); } };
  }
  root.MergeSound = { voice, player };
})(self);
