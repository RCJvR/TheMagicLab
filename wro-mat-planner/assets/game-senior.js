// WRO 2026 Senior "Mosaic Masters" — the game itself
// Everything the route planner needs to know about tiles, cement, tools and
// the mosaic frame. Depends on WRO_ZONES (zones-senior.js) and WRO_ELEMENTS
// (elements-senior.js) being loaded first, and index.html for its form fields.
//
// program.js and app.js know nothing about any particular game; they call
// window.WRO_GAME if a page sets it. Another season's game file provides:
//   loadSettings(saved)      settings kept with the route, from saved or {}
//   describeStep(step)       text for one of its steps, else null. This is also
//                            what gets exported, so parseNote must read it back
//   parseNote(note)          the step that text describes, else null
//   readStepFields(type)     a new step's fields, read from the page's form
//   createInventory()        where every object is before the run
//   applyStep(inv, step, settings)   move objects for one step
//   initControls({ h, settings, onChange })   wire up its own controls
//   drawFixed(el, parent)    objects that never move, drawn once
//   render({ svg, layer, inv, pose, footprint })   everything that moves
//   updateScore(score, inv)  fill in the scoring-panel items it can work out

window.WRO_GAME = (function() {
  'use strict';

  const E = window.WRO_ELEMENTS;
  const SLOTS = E.frameSlots.length;
  const COLOUR_HEX = { white: '#e9edf5', green: '#22c55e', blue: '#3b82f6', yellow: '#facc15' };
  // Real-world sizes (1 LEGO stud = 8mm): mosaic tile = 4x4 plate (32x32mm),
  // cement = 1x6 plate (48x8mm), tools = exactly their pickup pad's footprint
  // (elements-senior.js).
  const TILE_MM = 32;
  const CEMENT_MM = { w: 48, h: 8 };

  // 12 frame slots, each 'empty' (not configured) or a tile colour -- the
  // real layout is set by a paper pattern placed under the frame each
  // round, so this has to be entered per practice run, not hardcoded.
  function loadSettings(saved) {
    const p = saved.mosaicPattern;
    return { mosaicPattern: Array.isArray(p) && p.length === SLOTS ? p : new Array(SLOTS).fill('empty') };
  }

  // ---- steps ----
  function toolName(toolId) {
    const t = E.tools.find(t => t.id === toolId);
    return t ? t.name : toolId;
  }
  function toolIdByName(name) {
    const t = E.tools.find(t => t.name === name);
    return t ? t.id : name;
  }
  function describeStep(step) {
    switch (step.type) {
      case 'pickupTool':   return `Pick up ${toolName(step.toolId)}`;
      case 'deliverTool':  return `Deliver ${toolName(step.toolId)}`;
      case 'pickupTile':   return `Pick up ${step.colour} tile`;
      case 'placeTile':    return `Place tile in frame slot ${step.slot + 1}`;
      case 'settleCement': return `Settle ${step.count}× ${step.colour} cement`;
      default:             return null;
    }
  }
  function parseNote(note) {
    const colourAlt = E.TILE_COLOURS.join('|');
    let n;
    if ((n = note.match(new RegExp(`^Pick up (${colourAlt}) tile$`)))) return { type: 'pickupTile', colour: n[1] };
    if ((n = note.match(/^Place tile in frame slot (\d+)$/))) return { type: 'placeTile', slot: parseInt(n[1], 10) - 1 };
    if ((n = note.match(new RegExp(`^Settle (\\d+)\\u00d7 (${colourAlt}) cement$`)))) return { type: 'settleCement', count: parseInt(n[1], 10), colour: n[2] };
    if ((n = note.match(/^Pick up (.+)$/))) return { type: 'pickupTool', toolId: toolIdByName(n[1]) };
    if ((n = note.match(/^Deliver (.+)$/))) return { type: 'deliverTool', toolId: toolIdByName(n[1]) };
    return null;
  }
  function readStepFields(type) {
    const value = id => document.getElementById(id).value;
    switch (type) {
      case 'pickupTool':
      case 'deliverTool':  return { toolId: value('stepTool') };
      case 'pickupTile':   return { colour: value('stepTileColour') };
      case 'placeTile':    return { slot: parseInt(value('stepFrameSlot'), 10) || 0 };
      case 'settleCement': return {
        colour: value('stepCementColour'),
        count: Math.max(1, Math.min(10, parseInt(value('stepCementCount'), 10) || 1)),
      };
      default:             return {};
    }
  }

  // ---- inventory: which tiles/cement/tools have been picked up, are being
  // carried, or delivered/settled ----
  function createInventory() {
    const tilePool = {}, cementLoose = {}, cementSettled = {}, toolsAtPad = {};
    E.TILE_COLOURS.forEach(c => { tilePool[c] = 6; });
    E.CEMENT_COLOURS.forEach(c => { cementLoose[c] = 10; cementSettled[c] = 0; });
    E.tools.forEach(t => { toolsAtPad[t.id] = true; });
    return {
      tilePool, cementLoose, cementSettled, toolsAtPad,
      toolsDelivered: {},
      frameSlots: new Array(SLOTS).fill(null), // null | { colour, correct: true|false|null }
      carrying: [], // { type:'tile', colour } | { type:'tool', id }
    };
  }
  function applyStep(inv, step, settings) {
    if (step.type === 'pickupTile') {
      if (inv.tilePool[step.colour] > 0) {
        inv.tilePool[step.colour]--;
        inv.carrying.push({ type: 'tile', colour: step.colour });
      }
    } else if (step.type === 'placeTile') {
      if (inv.frameSlots[step.slot] == null) {
        const want = settings.mosaicPattern[step.slot];
        // Prefer a carried tile matching the target slot's colour -- a
        // grabber that lifts 6 same-colour tiles at once usually carries
        // more than a single slot needs, so leftovers from an earlier
        // colour batch can still be sitting in `carrying` when a later
        // batch starts placing. Falls back to FIFO (oldest first) when the
        // slot's colour isn't known yet (pattern not set) or no carried
        // tile matches, same as the old colour-blind behaviour.
        let ci = want !== 'empty' ? inv.carrying.findIndex(c => c.type === 'tile' && c.colour === want) : -1;
        if (ci === -1) ci = inv.carrying.findIndex(c => c.type === 'tile');
        if (ci !== -1) {
          const item = inv.carrying.splice(ci, 1)[0];
          const correct = want === 'empty' ? null : (want === item.colour);
          inv.frameSlots[step.slot] = { colour: item.colour, correct };
        }
      }
    } else if (step.type === 'pickupTool') {
      if (inv.toolsAtPad[step.toolId]) {
        inv.toolsAtPad[step.toolId] = false;
        inv.carrying.push({ type: 'tool', id: step.toolId });
      }
    } else if (step.type === 'deliverTool') {
      const ci = inv.carrying.findIndex(c => c.type === 'tool' && c.id === step.toolId);
      if (ci !== -1) {
        inv.carrying.splice(ci, 1);
        inv.toolsDelivered[step.toolId] = true;
      }
    } else if (step.type === 'settleCement') {
      const n = Math.min(step.count, inv.cementLoose[step.colour]);
      inv.cementLoose[step.colour] -= n;
      inv.cementSettled[step.colour] += n;
    }
  }

  // ---- mosaic frame pattern configurator ----
  function initControls({ h, settings, onChange }) {
    const patternToggle = document.getElementById('mosaicPatternToggle');
    const patternBox = document.getElementById('mosaicPatternBox');
    const patternGrid = document.getElementById('mosaicPatternGrid');
    const CYCLE = ['empty', 'white', 'green', 'blue', 'yellow'];

    patternToggle.style.display = '';
    function renderPatternGrid() {
      patternGrid.innerHTML = '';
      settings.mosaicPattern.forEach((colour, i) => {
        const btn = h('button', {
          type: 'button', class: 'mosaic-slot', 'data-colour': colour,
          title: `Slot ${i + 1}: ${colour === 'empty' ? 'not set' : colour} — click to cycle`,
        }, patternGrid);
        btn.textContent = colour === 'empty' ? String(i + 1) : '';
        btn.addEventListener('click', () => {
          settings.mosaicPattern[i] = CYCLE[(CYCLE.indexOf(colour) + 1) % CYCLE.length];
          renderPatternGrid();
          onChange();
        });
      });
    }
    renderPatternGrid();
    patternToggle.addEventListener('click', () => {
      patternBox.style.display = patternBox.style.display === 'none' ? '' : 'none';
    });

    // Rolls a fresh layout the same way the real event does -- a paper
    // pattern swapped in before the run -- rather than making you click
    // through 12 slots by hand every practice attempt.
    document.getElementById('mosaicPatternRandomBtn').addEventListener('click', () => {
      const colours = E.TILE_COLOURS;
      settings.mosaicPattern = settings.mosaicPattern.map(() => colours[Math.floor(Math.random() * colours.length)]);
      renderPatternGrid();
      onChange();
    });

    const frameSlotSel = document.getElementById('stepFrameSlot');
    E.frameSlots.forEach((slot, i) => h('option', { value: String(i), text: `Slot ${i + 1}` }, frameSlotSel));
  }

  // ---- drawing ----
  // The 3D-printed mosaic frame: the physical object itself, not just its
  // mount zone -- traced from the official 3D-print file, see
  // elements-senior.js. Its shape never changes; render() draws the coloured
  // tile that's landed in a pocket on top of this.
  function drawFixed(el, parent) {
    const frameLayer = el('g', { class: 'frame-layer' }, parent);
    el('rect', {
      class: 'frame-body',
      x: E.frameOuter.x, y: E.frameOuter.y, width: E.frameOuter.w, height: E.frameOuter.h, rx: 10,
    }, frameLayer);
    const pocketHalf = E.FRAME_POCKET_MM / 2;
    E.frameSlots.forEach(slot => {
      el('rect', {
        class: 'frame-pocket',
        x: slot.x - pocketHalf, y: slot.y - pocketHalf,
        width: E.FRAME_POCKET_MM, height: E.FRAME_POCKET_MM, rx: 3,
      }, frameLayer);
    });
  }

  function carriedItemSize(item) {
    if (item.type === 'tile') return { w: TILE_MM, h: TILE_MM };
    const tool = E.tools.find(t => t.id === item.id);
    return tool ? { w: tool.w, h: tool.h } : { w: 24, h: 24 };
  }
  function render({ svg, layer, inv, pose, footprint }) {
    const half = TILE_MM / 2;

    E.TILE_COLOURS.forEach(colour => {
      const positions = E.tiles.filter(t => t.colour === colour);
      positions.slice(0, inv.tilePool[colour]).forEach(p => {
        svg('rect', {
          x: p.x - half, y: p.y - half, width: TILE_MM, height: TILE_MM, rx: 2,
          class: 'elem-tile', fill: COLOUR_HEX[colour],
        }, layer);
      });
    });

    E.CEMENT_COLOURS.forEach(colour => {
      const positions = E.cement.filter(c => c.colour === colour);
      positions.forEach((p, i) => {
        const settled = i < inv.cementSettled[colour];
        svg('rect', {
          x: p.x - CEMENT_MM.w / 2, y: p.y - CEMENT_MM.h / 2, width: CEMENT_MM.w, height: CEMENT_MM.h, rx: 1.5,
          class: `elem-cement ${settled ? 'elem-cement-settled' : 'elem-cement-loose'}`,
          fill: COLOUR_HEX[colour],
        }, layer);
      });
    });

    E.tools.forEach(tool => {
      const carried = inv.carrying.some(c => c.type === 'tool' && c.id === tool.id);
      if (carried) return;
      const delivered = inv.toolsDelivered[tool.id];
      let x = tool.x, y = tool.y;
      if (delivered) {
        const zone = window.WRO_ZONES.find(z => z.id === tool.target);
        if (zone) { x = zone.centre.x; y = zone.centre.y; }
      }
      const cls = `elem-tool${delivered ? ' elem-tool-delivered' : ''}`;
      if (tool.shape === 'polygon') {
        svg('polygon', {
          points: tool.points.map(p => `${x + p.x},${y + p.y}`).join(' '),
          class: cls,
        }, layer);
      } else {
        svg('rect', {
          x: x - tool.w / 2, y: y - tool.h / 2, width: tool.w, height: tool.h, rx: 4,
          class: cls,
        }, layer);
      }
    });

    inv.frameSlots.forEach((filled, i) => {
      if (!filled) return;
      const slot = E.frameSlots[i];
      const correctness = filled.correct === true ? 'correct' : filled.correct === false ? 'incorrect' : 'unknown';
      svg('rect', {
        x: slot.x - half, y: slot.y - half, width: TILE_MM, height: TILE_MM, rx: 3,
        class: `elem-frame-tile elem-frame-tile-${correctness}`, fill: COLOUR_HEX[filled.colour],
      }, layer);
    });

    // Whatever the robot is carrying, in a row along its left side.
    if (pose && inv.carrying.length) {
      const rad = pose.heading * Math.PI / 180;
      const fwd = { x: Math.sin(rad), y: -Math.cos(rad) };
      const right = { x: Math.cos(rad), y: Math.sin(rad) };
      const sizes = inv.carrying.map(carriedItemSize);
      const maxW = Math.max(...sizes.map(s => s.w));
      const out = footprint.w / 2 + maxW / 2 + 14;
      const totalAlong = sizes.reduce((s, sz) => s + sz.h, 0) + (sizes.length - 1) * 6;
      let cursor = -totalAlong / 2;
      inv.carrying.forEach((item, i) => {
        const sz = sizes[i];
        const along = cursor + sz.h / 2;
        cursor += sz.h + 6;
        const px = pose.x - right.x * out + fwd.x * along;
        const py = pose.y - right.y * out + fwd.y * along;
        const colour = item.type === 'tile' ? COLOUR_HEX[item.colour] : '#cbd5e1';
        svg('rect', { x: px - sz.w / 2, y: py - sz.h / 2, width: sz.w, height: sz.h, rx: 2, class: 'elem-carried', fill: colour }, layer);
      });
    }
  }

  // Only touches the fields the simulation understands -- the barrier bonus
  // checkboxes (which it doesn't model) stay fully under manual control.
  function updateScore(score, inv) {
    E.tools.forEach(t => { score[t.scoringId] = inv.toolsDelivered[t.id] ? 'full' : 'none'; });
    const checked = inv.frameSlots.filter(slot => slot && slot.correct != null);
    score.mosaic_correct = checked.filter(slot => slot.correct).length;
    score.mosaic_incorrect = checked.length - score.mosaic_correct;
    E.CEMENT_COLOURS.forEach(c => { score['cement_' + c] = inv.cementSettled[c]; });
  }

  return {
    loadSettings, describeStep, parseNote, readStepFields,
    createInventory, applyStep, initControls, drawFixed, render, updateScore,
  };
})();
