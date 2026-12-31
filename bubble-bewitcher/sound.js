/* Bubble Bewitcher: the sound. Soft round pops, a thumb piano and a small room, all made here with no sound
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
    const rate = ctx.sampleRate, room = ctx.createBuffer(2, rate * 1.7 | 0, rate), air = ctx.createBuffer(1, rate, rate);
    for (let c = 0; c < 2; c++) { const d = room.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { const t = i / rate; l += ((rnd() * 2 - 1) - l) * (0.4 * Math.exp(-t * 2) + 0.05); d[i] = l * Math.exp(-t * 3.6) * Math.min(1, t / 0.01); } }
    { const d = air.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l += ((rnd() * 2 - 1) - l) * 0.3; d[i] = l * Math.min(1, i / 900, (d.length - i) / 900); } }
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
    function breath(when, len, vol, from, to, at) {
      const t = ctx.currentTime + 0.004 + (when || 0), s = ctx.createBufferSource(), b = filter('bandpass', from, 0.9), e = gain(0);
      s.buffer = air; s.loop = true; b.frequency.setValueAtTime(from, t); b.frequency.exponentialRampToValueAtTime(to, t + len); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + len * 0.3); e.gain.linearRampToValueAtTime(0, t + len);
      s.connect(b).connect(e).connect(place(at, 0.25)); s.start(t, rnd() * 0.6); s.stop(t + len + 0.03);
    }
    const pluck = (n, when, vol, at) => { const f = SCALE[Math.max(0, Math.min(SCALE.length - 1, n))]; touch([[f, 1, 1.5], [f * 2.01, 0.16, 0.8], [f * 5.4, 0.04, 0.14]], when, vol, at, 0.7); };
    const bowl = (f, when, vol) => touch([[f, 1, 4], [f * 1.006, 0.7, 4], [f * 2.72, 0.12, 2]], when, vol, 0, 0.6, 0.25);
    return {
      launch: () => { breath(0, 0.2, 0.15, 500, 1400, 0); touch([[165, 1, 0.1, 112]], 0, 0.11, 0, 0.2); touch([[220, 0.7, 0.4], [441, 0.16, 0.2]], 0.008, 0.045, 0, 0.35); },     // a soft wooden knock and the string
      stick: at => touch([[330, 1, 0.07, 240], [660, 0.2, 0.04]], 0, 0.11, at, 0.3),
      // a run of round pops, each a little higher than the one before
      pop(count, at) {
        const n = Math.min(count, 14); for (let i = 0; i < n; i++) { const f = 300 * 1.075 ** i * (0.97 + rnd() * 0.06); touch([[f, 1, 0.075, f * 2.1], [f * 2.4, 0.12, 0.03]], i * 0.045, 0.15 * (1 - i * 0.03), (at || 0) + (rnd() - 0.5) * 0.4, 0.35); }
        pluck(4 + Math.min(4, count - 3), 0.05, 0.08, at);
      },
      drop: (i, at) => pluck(5 + [0, 2, 1, 3, 4, 3, 5, 6, 7][i % 9], 0, 0.075, at),
      swap: () => { touch([[420, 1, 0.07, 560]], 0, 0.09, -0.3, 0.3); touch([[560, 1, 0.07, 420]], 0.07, 0.08, 0, 0.3); },
      no: () => touch([[150, 1, 0.12, 118]], 0, 0.13, 0, 0.2),
      melt: at => [0, 0.05, 0.12].forEach((d, i) => touch([[1500 + i * 210, 0.5, 0.25], [2260 + i * 300, 0.2, 0.16]], d, 0.045, at, 0.5)),
      thunder: () => { breath(0, 0.9, 0.5, 260, 90, 0); touch([[74, 1, 0.7, 48]], 0, 0.2, 0, 0.5); [8, 10, 11].forEach((n, i) => pluck(n, i * 0.05, 0.05, i - 1)); },
      firefly: i => { pluck(9 + i % 4, 0.05, 0.09, 0.3); pluck(11 + i % 3, 0.17, 0.07, 0.5); },
      lance: () => { breath(0, 0.5, 0.42, 700, 2600, 0); pluck(8, 0.02, 0.09, 0); pluck(12, 0.1, 0.06, 0); },
      bomb: at => { touch([[120, 1, 0.45, 52], [61, 0.7, 0.5]], 0, 0.26, at, 0.5); breath(0, 0.6, 0.45, 900, 160, at); },
      drain: () => [12, 10, 9, 8, 6, 5].forEach((n, i) => pluck(n, i * 0.06, 0.07, i * 0.3 - 0.7)),
      sight: () => { pluck(7, 0, 0.09, 0); pluck(10, 0.1, 0.08, 0); },
      press: () => touch([[98, 1, 0.22, 74], [196, 0.3, 0.1]], 0, 0.2, 0, 0.4),
      curse: () => { bowl(110, 0, 0.08); bowl(116.5, 0.03, 0.05); },
      won: () => { bowl(146.83, 0, 0.1); [3, 5, 7, 8, 10, 12].forEach((n, i) => pluck(n, 0.15 + i * 0.17, 0.1, i * 0.28 - 0.7)); },
      lost: () => { bowl(110, 0, 0.12); pluck(3, 0.1, 0.07, 0); pluck(1, 0.36, 0.07, 0); },
      buy: () => { pluck(7, 0, 0.1); pluck(10, 0.11, 0.09); }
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
  root.BubbleSound = { voice, player };
})(self);
