/* Horizons: who says what, and when. The sound itself comes from SFX.say (sfx2.js, file sfx_voc_<hero>.mp3, made by voice/build_voc.py).
 *   HZVoice.text(id, 'words on the screen')      says the line if the hero has spoken it: the words that are read are the words that are heard
 *   HZVoice.at(id, 'summon'|'level'|'gear'|'awaken'|'skillup'|'lobby')      one line for a moment in the menus. Gives seconds, or 0
 *   HZVoice.fight(event, game, time)              events of the fight engine. At most one line each 6 seconds, the same line again after 25 seconds
 * A hero without a table is silent. Nothing here can stop the game. */
(function () {
'use strict';
var T = {
  brisa: {
    text: {
      'Otta says soup fixes most things. I said, what about chains? She gave me a bigger bowl.': 'idle_3', "It's a floating harbour, Otta. That's my whole job.": 'otta_1', 'She let me win. It took me years to see it.': 'otta_2',
      'You lit it twice. Nobody calls the guard twice for good news.': 'summon_2', 'Brisa Vantar, Harbour Guard. You lit the lantern, so here I am. Where do I stand?': 'summon_1',
      "Hold fast, and good morning. Quay's walked, ropes are sound, nobody's gone over the edge.": 'greet_day', "Lamps are going up. Best hour of the watch. Don't tell the cadets I stopped to look.": 'greet_evening', "You're up late. So am I, so I can't complain. Here. You watch that side.": 'greet_night',
      'The wind has changed. No. Nothing. Keep walking.': 'idle_1', "The Churn's loud tonight. Good. Quiet nights, I count the children.": 'idle_4', "Lowbell leans, it's loud, and the bread comes out flat. Show me a better harbour. I'll wait.": 'home_1', "This is me resting. I'm standing still, aren't I?": 'home_3'
    },
    menu: { summon: ['summon_1'], test: ['greet_day', 'idle_4', 'otta_1'], level: ['level_up_2'], gear: ['equip_1'], awaken: ['awaken_1', 'awaken_3'], skillup: ['skillup_1'], won: ['victory_1'], boss: ['boss_1'], lost: ['defeat_1'] },
    greet: { dawn: 'greet_day', day: 'greet_day', gold: 'greet_evening', night: 'greet_night' }, home: { any: ['idle_1', 'home_1', 'home_3'], late: ['idle_4'], otta: ['idle_3', 'otta_1'] },
    skill: { 'Keel Cut': ['keel_1', 'keel_3'], Crosswind: ['crosswind_1', 'crosswind_2'], 'Squall Step': ['squall_1'], 'Sail Guard': ['sail_1'], Undertow: ['undertow_1', 'undertow_2'], Broadside: ['broadside_2'], 'Anchor Drop': ['anchor_1'], 'High Tide': ['tide_1'] },
    cut: ['ult_call', 'ult_call_2'], ult: ['ult_hit'], turn: ['counter_1', 'counter_2'], rise: ['revive_1'], back: ['revived_1'], down: ['down_1'], low: ['low_1'], hurt: ['hurt_1'], friend: ['ally_ult_1']
  }
};
var last = {}, next = 0, turn = {};
function X() { return window.SFX && window.SFX.say ? window.SFX : null; }
function one(id, list, o) {      // the lines of a list one after the other; a line that is not there yet is passed over
  var x = X(), i, k, d; if (!x || !list) return 0; var c = turn[id + list[0]] = (turn[id + list[0]] || 0) + 1;
  for (i = 0; i < list.length; i++) { k = list[(c + i) % list.length]; if (!x.has('say_' + id + '_' + k)) continue; d = x.say(id, k, o); if (d) return d; } return 0;
}
function words(id, key) { var q = T[id].text; for (var t in q) if (q[t] === key) return t; return ''; }
var V = window.HZVoice = {
  T: T, has: function (id) { return !!T[id]; },
  lines: function (id) { return T[id] ? Object.keys(T[id].text).filter(function (t) { var x = X(); return x && x.has('say_' + id + '_' + T[id].text[t]); }) : []; },
  text: function (id, words) { try { var k = T[id] && T[id].text[words], x = X(); return k && x ? x.say(id, k, { cut: true }) : 0; } catch (e) { return 0; } },
  greet: function (id, light) { var c = T[id], x = X(), k = c && c.greet && c.greet[light]; return k && x && x.has('say_' + id + '_' + k) ? words(id, k) : ''; },      // the greeting of the hour, as words
  home: function (id, light, own) { var c = T[id] && T[id].home, x = X(), L; if (!c || !x) return []; L = c.any.concat(light === 'day' || light === 'dawn' ? [] : c.late, own && own('otta') ? c.otta : []); return L.filter(function (k) { return x.has('say_' + id + '_' + k); }).map(function (k) { return words(id, k); }); },
  at: function (id, moment) { try { return T[id] ? one(id, T[id].menu[moment], { cut: true }) : 0; } catch (e) { return 0; } },
  start: function () { last = {}; next = 1.5; },
  ready: function (ids) { try { var x = X(); if (x && x.speaker) ids.forEach(function (id) { if (T[id]) x.speaker(id); }); } catch (e) {} },
  fight: function (e, g, t) {
    try {
      var h = e.hero != null ? g.heroes[e.hero] : null, id = h && h.id, L = null, who = id, o = null, gap = 6, must = false, i;
      if (e.k === 'cut') { L = T[id] && T[id].cut; must = true; }
      else if (e.k === 'ult') { L = T[id] && T[id].ult; must = true; if (!L) { for (i = 0; i < g.heroes.length; i++) if (!g.heroes[i].down && g.heroes[i] !== h && T[g.heroes[i].id] && T[g.heroes[i].id].friend) { who = g.heroes[i].id; L = T[who].friend; must = false; gap = 9; } } }
      else if (e.k === 'skill') L = T[id] && T[id].skill[e.name];
      else if (e.k === 'block' && e.inTime) { L = T[id] && T[id].turn; gap = 3; }
      else if (e.k === 'fall') { L = T[id] && T[id].down; gap = 1; }
      else if (e.k === 'rise') { if (T[id]) L = T[id].back; else for (i = 0; i < g.heroes.length; i++) if (!g.heroes[i].down && T[g.heroes[i].id]) { who = g.heroes[i].id; L = T[who].rise; } gap = 2; }
      else if (e.k === 'hurt' && h && T[id] && !h.down) { if (h.hp < h.hpMax * .28) L = T[id].low; else if (e.n > h.hpMax * .16) L = T[id].hurt; gap = 9; }
      if (!L) return 0; if (!must && t < next) return 0; var key = who + L[0]; if (!must && last[key] != null && t - last[key] < 25) return 0;
      var d = one(who, L, must ? { cut: true } : o); if (d) { last[key] = t; next = t + d + gap; } return d;
    } catch (x) { return 0; }
  }
};
})();
