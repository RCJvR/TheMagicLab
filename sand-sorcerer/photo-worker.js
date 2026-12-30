/* Sand Sorcerer: deals a photo level in the background, so the page stays smooth. The sand picture
   comes in and the level goes out; both stay in this browser. */
'use strict';
const v = self.location.search;
importScripts('engine.js' + v, 'dealer.js' + v);
self.onmessage = e => {
  const { pic, plan, seed } = e.data;
  try { postMessage({ level: SandDealer.build(pic, plan, SandEngine.rng(seed), part => postMessage({ part })).level }); }
  catch (err) { postMessage({ error: String(err && err.message) }); }
};
