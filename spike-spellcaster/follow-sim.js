/* A small robot that follows the left edge of a line, for the lessons in Spike Spellcaster (lessons.js). No page needed:
   scripts/check-spike-lessons.js checks that it really does what the lessons say. Places in px, 4 px is 1 cm, as on the mats. */
const FollowSim = (() => {
  const WIDTH = 24, SPOT = 9, FRONT = 18, BASE = 44, TARGET = 50, LATE = 4;
  const TRACKS = {
    straight: x => 100,
    bends: x => 105 + 42 * Math.sin((x - 60) / 70) * Math.min(1, Math.max(0, (x - 60) / 120)),
  };
  // The left edge of the line as a row of points; black is to the right of it
  function edge(name) { const f = TRACKS[name], out = []; for (let x = 0; x <= 760; x += 2) out.push([x, f(x)]); return out; }
  // How far a point is from the edge: more than 0 is out on the white, less than 0 is on the black
  function offset(pts, x, y, near) {
    let best = 1e9, at = 0;
    for (let i = Math.max(1, near - 40); i < Math.min(pts.length, near + 60); i++) { const d = (pts[i][0] - x) ** 2 + (pts[i][1] - y) ** 2; if (d < best) { best = d; at = i; } }
    const [ax, ay] = pts[Math.max(0, at - 1)], [bx, by] = pts[Math.min(pts.length - 1, at + 1)], n = Math.hypot(bx - ax, by - ay);
    return { d: -((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / n, at };
  }
  // 5 on black, 95 on white, and in between on an edge, because the spot of light covers a bit of both
  const part = d => Math.max(0, Math.min(1, 0.5 + d / (2 * SPOT)));
  const reflection = d => Math.round(5 + 90 * Math.max(part(d), part(-d - WIDTH)));
  /* o.steer(error, sum, change) gives the steering, -100 to 100. o: track, speed (px a second), ahead (how far the sensor is in front of the wheels), weak: the right motor's loss, y: start beside the edge
     change is how much the error changed in 1/20 s. Answers the path, the errors and how it went. */
  function run(o) {
    const lo = o.black ?? 5, hi = o.white ?? 95, AHEAD = o.ahead ?? FRONT, pts = edge(o.track || 'bends'), dt = 1 / 60, log = []; let x = 40, y = pts[20][1] + (o.y || 0), h = 0, near = 25, l = 0, r = 0, sum = 0, steer = 0, lost = false, t = 0;
    const past = [], eyes = [];
    for (; t < 30 && x < 700; t += dt) {
      eyes.push([x, y, h]); const [ex, ey, eh] = eyes[Math.max(0, eyes.length - 1 - LATE)];   // what it sees is already a moment old
      const s = offset(pts, ex + AHEAD * Math.cos(eh), ey + AHEAD * Math.sin(eh), near); near = s.at;
      const light = Math.round(lo + (hi - lo) * (reflection(s.d) - 5) / 90), e = light - (o.target ?? TARGET); past.push(e);
      if (Math.abs(s.d + WIDTH / 2) > 50) { lost = true; break; }
      sum += e * dt; const change = e - (past[past.length - 4] ?? e);
      steer = Math.max(-100, Math.min(100, o.steer(e, sum, change)));
      const wl = steer >= 0 ? 1 : 1 + 2 * steer / 100, wr = steer >= 0 ? 1 - 2 * steer / 100 : 1;   // the outer wheel drives at full speed
      l += (wl * o.speed - l) * 0.16; r += (wr * o.speed * (1 - (o.weak || 0)) - r) * 0.16;          // motors need a moment to change speed
      h += (l - r) / BASE * dt; x += (l + r) / 2 * Math.cos(h) * dt; y += (l + r) / 2 * Math.sin(h) * dt;
      log.push({ t, x, y, h, e, light, steer, sx: x + AHEAD * Math.cos(h), sy: y + AHEAD * Math.sin(h) });
    }
    const late = log.slice(log.length >> 1), mean = (a, f) => a.reduce((n, p) => n + f(p), 0) / Math.max(1, a.length);
    let swings = 0; for (let i = 1; i < log.length; i++) if (log[i].e * log[i - 1].e < 0) swings++;
    return { log, lost, time: t, off: mean(log, p => Math.abs(p.e)), offset: mean(late, p => p.e), swings, jerk: mean(log.slice(1).map((p, i) => Math.abs(p.steer - log[i].steer)), p => p) };
  }
  const pid = (kp, ki = 0, kd = 0) => (e, sum, change) => kp * e + ki * sum + kd * change;
  const zigzag = turn => e => e > 0 ? turn : -turn;
  return { run, pid, zigzag, edge, offset, reflection, WIDTH, SPOT, TARGET };
})();
if (typeof module !== 'undefined') module.exports = FollowSim;
