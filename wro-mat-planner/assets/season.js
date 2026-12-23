// WRO Game Mat Planner — seasons, mats and per-mat storage
// Loaded first on every planner page. Exposes: window.WRO_SEASON
//
// Each page says which mat it is on its <body> tag:
//   <body data-season="2026" data-category="senior">
//
// ---- Adding a new season's mat ----
// 1. Copy the closest existing page, e.g. elementary.html ->
//    elementary-2027.html (keep the 2026 page; people still use it). Set
//    data-season on <body>, then update the title, description, canonical
//    and og: tags, heading, lead text, mat <img>, dimensions, footer, and the
//    links to the other two age groups (point them at the same season).
//    Don't start from index.html unless the new game really has the Mosaic
//    Masters steps in it -- its extra step options and fields are that game's.
// 2. Save the official printing file as a flat, top-down JPG about 2000-2600 px
//    wide, e.g. img/gamemat-elementary-2027.jpg. The simulated line follower
//    reads its pixels, so no photos and no perspective.
// 3. Write assets/zones-elementary-2027.js: WRO_MAT (width/height in mm -- the
//    page takes its shape and coordinates from these), WRO_ZONES and
//    WRO_ROBOT_PROFILES.
// 4. Optional: a scoring file setting WRO_SCORING (see scoring-senior.js), and
//    a game file setting WRO_GAME for objects the robot moves (the header of
//    game-senior.js lists what it has to provide). Without them the page
//    simply has no scoring panel or game steps. Copy the matching HTML from
//    index.html too: #scoringPanel for scoring; <g id="elementsLayer"> in the
//    #measureSvg, plus options and fields in the add-step row, for a game.
// 5. Add the mat to MATS below. Links between seasons appear by themselves.
// 6. Add the page to sitemap.xml and scripts/seo-build.py.

window.WRO_SEASON = (function() {
  'use strict';

  const MATS = [
    { season: '2026', category: 'elementary', page: 'elementary.html', name: 'Robot Rockstars' },
    { season: '2026', category: 'junior',     page: 'junior.html',     name: 'Heritage Heroes' },
    { season: '2026', category: 'senior',     page: 'index.html',      name: 'Mosaic Masters' },
  ];

  const { season, category } = document.body.dataset;
  if (!season || !category) throw new Error('WRO planner: <body> needs data-season and data-category');

  // Every mat keeps its own route, measurements, saved paths and score.
  // (Saved robots are deliberately shared: the same robot runs on any mat.)
  function key(name) { return `wro${season}-${category}-${name}`; }

  // Until the seasons were split, all three 2026 pages shared one set of keys.
  // Nothing recorded which mat that work was for, so each 2026 page takes its
  // own copy the first time it opens. The old entries are left where they are.
  function adoptSharedSaves() {
    if (season !== '2026') return;
    const copy = (oldKey, name, convert) => {
      if (localStorage.getItem(key(name)) !== null) return;
      const raw = localStorage.getItem(oldKey);
      if (raw !== null) localStorage.setItem(key(name), convert ? convert(raw) : raw);
    };
    try {
      copy('wro2026-gamemat-planner', 'measurements');
      copy('wro2026-saved-paths', 'saved-paths');
      if (category === 'senior') {
        copy('wro2026-scoring-state', 'scoring');
        copy('wro2026-program', 'program');
      } else {
        // A route with mosaic steps in it can only be a Senior one, so the
        // other mats keep just the robot settings from it.
        const SENIOR_STEPS = ['pickupTool', 'deliverTool', 'pickupTile', 'placeTile', 'settleCement'];
        copy('wro2026-program', 'program', raw => {
          const old = JSON.parse(raw);
          const isSenior = (old.steps || []).some(s => SENIOR_STEPS.includes(s.type));
          return isSenior ? JSON.stringify({ config: old.config }) : raw;
        });
      }
    } catch { /* storage blocked or unreadable: start empty */ }
  }
  adoptSharedSaves();

  // Links to this category's mat in other seasons, once there are any.
  function addSeasonLinks() {
    const nav = document.querySelector('.nav-right');
    if (!nav) return;
    MATS.filter(m => m.category === category && m.season !== season)
      .sort((a, b) => b.season.localeCompare(a.season))
      .forEach(m => {
        const a = document.createElement('a');
        a.className = 'nav-pill';
        a.href = m.page;
        a.textContent = `${m.season} mat`;
        a.title = m.name;
        nav.insertBefore(a, nav.firstChild);
      });
  }
  addSeasonLinks();

  return { season, category, MATS, key, filePrefix: `wro${season}-${category}` };
})();
