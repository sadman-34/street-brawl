(function() {
  'use strict';

  var canvas = document.getElementById('game-canvas');
  var ctx = canvas.getContext('2d');
  var Input = window.InputManager;
  var Engine = window.CombatEngine;
  var Roster = window.ROSTER;

  var State = {
    screen: 'TITLE', // 'TITLE' | 'DIFFICULTY' | 'SELECT' | 'FIGHT' | 'PAUSE' | 'VICTORY'
    titleIdx: 0,
    diffIdx: 1,
    sectionIdx: 0,   // 0: NORMAL (6), 1: SPECIAL ANIME (15), 2: SPECIAL FOOTBALL (10)
    selIdx: 0,       // Index within the active section's list
    pauseIdx: 0,
    difficulty: 'normal',
    p1Fighter: null,
    p2Fighter: null,
    playerWon: false,
    tick: 0
  };

  var DIFFS = [
    { id: 'easy',   label: 'EASY',   desc: 'SLOW BOT • <15% BLOCK' },
    { id: 'normal', label: 'NORMAL', desc: 'TACTICAL • ~50% BLOCK' },
    { id: 'hard',   label: 'HARD',   desc: 'LETHAL AI • ~85% BLOCK' }
  ];

  var SECTIONS = [
    { id: 'normal',   label: 'NORMAL',  badge: '6',  special: false },
    { id: 'anime',    label: 'ANIME',   badge: '15', special: true },
    { id: 'football', label: 'LEGENDS', badge: '10', special: true }
  ];

  function getSectionFighters(secIdx) {
    var cat = SECTIONS[secIdx].id;
    var list = [];
    for (var i = 0; i < Roster.length; i++) {
      if (Roster[i].category === cat) list.push(Roster[i]);
    }
    return list;
  }

  function boot() {
    Input.init();
    var bootEl = document.getElementById('boot-screen');
    if (bootEl) {
      if (window.DIRECT_BOOT) {
        bootEl.classList.add('fade-out');
      } else {
        setTimeout(function() {
          bootEl.classList.add('fade-out');
        }, 350);
      }
    }
    requestAnimationFrame(loop);
  }

  function pickNonMirrorOpponent(chosenFighter) {
    var pool = [];
    for (var i = 0; i < Roster.length; i++) {
      if (Roster[i].id !== chosenFighter.id) pool.push(Roster[i]);
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function update() {
    State.tick++;

    if (State.screen === 'TITLE') {
      if (Input.consume('up') || Input.consume('down')) {
        State.titleIdx = (State.titleIdx === 0) ? 1 : 0;
      }
      if (Input.consume('punch') || Input.consume('softLeft')) {
        if (State.titleIdx === 0) {
          State.screen = 'DIFFICULTY';
        } else {
          Input.cycleMode();
        }
      }
    } else if (State.screen === 'DIFFICULTY') {
      if (Input.consume('up')) {
        State.diffIdx = (State.diffIdx + 2) % 3;
      }
      if (Input.consume('down')) {
        State.diffIdx = (State.diffIdx + 1) % 3;
      }
      if (Input.consume('punch') || Input.consume('softLeft')) {
        State.difficulty = DIFFS[State.diffIdx].id;
        State.screen = 'SELECT';
      }
      if (Input.consume('softRight')) {
        State.screen = 'TITLE';
      }
    } else if (State.screen === 'SELECT') {
      var list = getSectionFighters(State.sectionIdx);

      // Switch between 1. NORMAL and 2. SPECIAL (ANIME / LEGENDS) sections
      if (Input.consume('up') || Input.consume('sp1')) {
        State.sectionIdx = (State.sectionIdx + 2) % 3;
        State.selIdx = 0;
      }
      if (Input.consume('down') || Input.consume('sp2')) {
        State.sectionIdx = (State.sectionIdx + 1) % 3;
        State.selIdx = 0;
      }

      // Cycle fighters within the active section
      if (Input.consume('left')) {
        State.selIdx = (State.selIdx + list.length - 1) % list.length;
      }
      if (Input.consume('right')) {
        State.selIdx = (State.selIdx + 1) % list.length;
      }
      if (Input.consume('kick') || Input.consume('sp3')) {
        // Quick jump +3 (next page)
        State.selIdx = (State.selIdx + 3) % list.length;
      }

      if (Input.consume('punch') || Input.consume('softLeft')) {
        State.p1Fighter = list[State.selIdx];
        State.p2Fighter = pickNonMirrorOpponent(State.p1Fighter);
        Engine.startMatch(State.p1Fighter, State.p2Fighter, State.difficulty);
        State.screen = 'FIGHT';
      }
      if (Input.consume('softRight')) {
        State.screen = 'DIFFICULTY';
      }
    } else if (State.screen === 'FIGHT') {
      if (Input.consume('softLeft')) {
        State.pauseIdx = 0;
        State.screen = 'PAUSE';
        Input.clearFrame();
        return;
      }
      var p1Input = {
        left:  !!Input.keys.left,
        right: !!Input.keys.right,
        up:    !!Input.keys.up,
        down:  !!Input.keys.down,
        punch: Input.consume('punch'),
        kick:  Input.consume('kick'),
        sp1:   Input.consume('sp1'),
        sp2:   Input.consume('sp2'),
        sp3:   Input.consume('sp3')
      };
      var res = Engine.update(p1Input);
      if (res && res.matchOver) {
        State.playerWon = res.playerWon;
        State.screen = 'VICTORY';
      }
    } else if (State.screen === 'PAUSE') {
      if (Input.consume('up') || Input.consume('down')) {
        State.pauseIdx = (State.pauseIdx + 1) % 3;
      }
      if (Input.consume('punch') || Input.consume('softLeft')) {
        if (State.pauseIdx === 0) {
          State.screen = 'FIGHT';
        } else if (State.pauseIdx === 1) {
          Input.cycleMode();
        } else {
          State.screen = 'TITLE';
        }
      }
      if (Input.consume('softRight')) {
        State.screen = 'FIGHT';
      }
    } else if (State.screen === 'VICTORY') {
      if (Input.consume('punch') || Input.consume('softLeft')) {
        State.screen = 'SELECT';
      }
      if (Input.consume('softRight')) {
        State.screen = 'TITLE';
      }
    }

    Input.clearFrame();
  }

  function render() {
    ctx.fillStyle = '#090b0e';
    ctx.fillRect(0, 0, 240, 320);

    if (State.screen === 'TITLE') {
      renderTitle();
    } else if (State.screen === 'DIFFICULTY') {
      renderDifficulty();
    } else if (State.screen === 'SELECT') {
      renderSelect();
    } else if (State.screen === 'FIGHT') {
      Engine.render(ctx);
    } else if (State.screen === 'PAUSE') {
      Engine.render(ctx);
      renderPause();
    } else if (State.screen === 'VICTORY') {
      renderVictory();
    }
  }

  function findById(id) {
    for (var i = 0; i < Roster.length; i++) {
      if (Roster[i].id === id) return Roster[i];
    }
    return Roster[0];
  }

  function renderTitle() {
    ctx.fillStyle = '#11161f';
    ctx.fillRect(12, 18, 216, 76);
    ctx.strokeStyle = '#84cc16';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 18, 216, 76);

    ctx.textAlign = 'center';
    ctx.font = 'bold 22px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('STREET BRAWL', 120, 48);

    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#a3e635';
    ctx.fillText('31 FIGHTERS • NORMAL + ANIME + LEGENDS', 120, 68);

    ctx.font = '8px monospace';
    ctx.fillStyle = '#facc15';
    ctx.fillText('93 CUSTOM 2D SPECIAL ANIMATIONS', 120, 82);

    // Showcase Goku vs Messi on Title Screen
    window.GameRenderer.drawFighterSprite(ctx, findById('goku'), 76, 174, 1, 'idle', State.tick, false, true);
    window.GameRenderer.drawFighterSprite(ctx, findById('messi'), 164, 174, -1, 'idle', State.tick + 12, false, true);

    var opts = [
      'ARCADE VS CPU',
      'CTRL: ' + Input.getModeLabel()
    ];
    for (var i = 0; i < opts.length; i++) {
      var y = 208 + i * 28;
      var active = (State.titleIdx === i);
      ctx.fillStyle = active ? '#84cc16' : '#161b24';
      ctx.fillRect(22, y - 15, 196, 22);
      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = active ? '#090d05' : '#e5e7eb';
      ctx.fillText((active ? '▶ ' : '') + opts[i], 120, y);
    }

    ctx.font = '8px monospace';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('[5/ENTER] SELECT   [*] MODE', 120, 304);
  }

  function renderDifficulty() {
    ctx.textAlign = 'center';
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#84cc16';
    ctx.fillText('SELECT DIFFICULTY', 120, 36);

    for (var i = 0; i < DIFFS.length; i++) {
      var d = DIFFS[i];
      var y = 74 + i * 64;
      var sel = (State.diffIdx === i);

      ctx.fillStyle = sel ? '#1a2614' : '#12161f';
      ctx.fillRect(20, y, 200, 50);
      ctx.strokeStyle = sel ? '#84cc16' : '#2a323d';
      ctx.lineWidth = sel ? 2 : 1;
      ctx.strokeRect(20, y, 200, 50);

      ctx.font = 'bold 13px monospace';
      ctx.fillStyle = sel ? '#a3e635' : '#f3f4f6';
      ctx.fillText((sel ? '▶ ' : '') + d.label, 120, y + 21);

      ctx.font = '8px monospace';
      ctx.fillStyle = '#9ca3af';
      ctx.fillText(d.desc, 120, y + 37);
    }

    ctx.font = '8px monospace';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('[5] CONFIRM   [#] BACK', 120, 304);
  }

  function renderSelect() {
    var list = getSectionFighters(State.sectionIdx);
    var f = list[State.selIdx];
    var isSpecialSec = SECTIONS[State.sectionIdx].special;

    // Top Header: Section 1 (NORMAL) vs Section 2 & 3 (SPECIAL: ANIME / LEGENDS)
    ctx.textAlign = 'left';
    ctx.font = 'bold 7px monospace';
    ctx.fillStyle = !isSpecialSec ? '#a3e635' : '#6b7280';
    ctx.fillText('1:NORMAL', 8, 11);

    ctx.textAlign = 'right';
    ctx.fillStyle = isSpecialSec ? '#facc15' : '#6b7280';
    ctx.fillText('2:★ SPECIAL ROSTER ★', 232, 11);

    // 3 Side-by-Side Section Tabs (Left = Normal, Middle & Right = Special Box)
    // Special outer gold glow container around Anime + Legends
    ctx.strokeStyle = isSpecialSec ? '#facc15' : '#334155';
    ctx.lineWidth = 1;
    ctx.strokeRect(83, 14, 151, 22);

    var tabRects = [
      { x: 6,   w: 72,  idx: 0 }, // NORMAL [6]
      { x: 85,  w: 72,  idx: 1 }, // ★ ANIME [15]
      { x: 160, w: 72,  idx: 2 }  // ★ LEGENDS [10]
    ];

    ctx.textAlign = 'center';
    for (var t = 0; t < tabRects.length; t++) {
      var tr = tabRects[t];
      var sec = SECTIONS[tr.idx];
      var activeTab = (State.sectionIdx === tr.idx);

      if (sec.special) {
        ctx.fillStyle = activeTab ? '#facc15' : '#1c1917';
        ctx.fillRect(tr.x, 16, tr.w, 18);
        ctx.font = 'bold 7px monospace';
        ctx.fillStyle = activeTab ? '#090d05' : '#fde047';
        ctx.fillText('★' + sec.label + '(' + sec.badge + ')', tr.x + tr.w / 2, 28);
      } else {
        ctx.fillStyle = activeTab ? '#84cc16' : '#131820';
        ctx.fillRect(tr.x, 15, tr.w, 20);
        ctx.strokeStyle = activeTab ? '#a3e635' : '#2b3340';
        ctx.strokeRect(tr.x, 15, tr.w, 20);
        ctx.font = 'bold 7px monospace';
        ctx.fillStyle = activeTab ? '#090d05' : '#d1d5db';
        ctx.fillText(sec.label + '(' + sec.badge + ')', tr.x + tr.w / 2, 28);
      }
    }

    // 3-Slot Carousel Strip for Active Section + Page Indicator
    var page = Math.floor(State.selIdx / 3);
    var totalPages = Math.ceil(list.length / 3);
    var startIdx = page * 3;

    for (var slot = 0; slot < 3; slot++) {
      var itemIdx = startIdx + slot;
      var bx = 8 + slot * 76;
      var by = 41;
      if (itemIdx < list.length) {
        var item = list[itemIdx];
        var sel = (itemIdx === State.selIdx);

        ctx.fillStyle = sel ? (isSpecialSec ? '#292112' : '#1e2918') : '#12161f';
        ctx.fillRect(bx, by, 72, 26);
        ctx.strokeStyle = sel ? (isSpecialSec ? '#facc15' : '#84cc16') : '#2b3340';
        ctx.lineWidth = sel ? 2 : 1;
        ctx.strokeRect(bx, by, 72, 26);

        ctx.font = 'bold 8px monospace';
        ctx.fillStyle = sel ? (isSpecialSec ? '#fde047' : '#a3e635') : '#d1d5db';
        ctx.fillText(item.name, bx + 36, by + 16);
      } else {
        ctx.fillStyle = '#0d1016';
        ctx.fillRect(bx, by, 72, 26);
      }
    }

    // Carousel Pagination Bar
    ctx.font = '7px monospace';
    ctx.fillStyle = isSpecialSec ? '#facc15' : '#9ca3af';
    ctx.fillText('◀ [4/6] FIGHTER ' + (State.selIdx + 1) + '/' + list.length + ' (PG ' + (page + 1) + '/' + totalPages + ') ▶', 120, 77);

    // Selected Fighter Live Preview & 100-Point Stat Card
    ctx.fillStyle = isSpecialSec ? '#141218' : '#11161f';
    ctx.fillRect(10, 82, 220, 206);
    ctx.strokeStyle = isSpecialSec ? '#facc15' : f.palette.accent;
    ctx.lineWidth = isSpecialSec ? 1.5 : 1;
    ctx.strokeRect(10, 82, 220, 206);

    // Special Section Corner Stars
    if (isSpecialSec) {
      ctx.font = 'bold 8px monospace';
      ctx.fillStyle = '#facc15';
      ctx.textAlign = 'right';
      ctx.fillText('★ SPECIAL EDITION ★', 224, 93);
    }

    // Live Animated Sprite Preview
    window.GameRenderer.drawFighterSprite(ctx, f, 44, 166, 1, 'idle', State.tick, false, isSpecialSec);

    ctx.textAlign = 'left';
    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(f.name, 78, 102);

    ctx.font = '7px monospace';
    ctx.fillStyle = f.palette.accent;
    ctx.fillText(f.title + ' • 100 PTS', 78, 113);

    // 5 Stat Bars
    var keys = ['HP', 'ATK', 'SPD', 'DEF', 'CHG'];
    for (var k = 0; k < keys.length; k++) {
      var sy = 125 + k * 12;
      var val = f.stats[keys[k]];
      ctx.fillStyle = '#9ca3af';
      ctx.fillText(keys[k], 78, sy);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('' + val, 102, sy);

      ctx.fillStyle = '#1f2937';
      ctx.fillRect(120, sy - 6, 100, 6);
      ctx.fillStyle = f.palette.accent;
      ctx.fillRect(120, sy - 6, Math.min(100, Math.round((val / 35) * 100)), 6);
    }

    // 3 Special Abilities Box
    ctx.fillStyle = '#19202c';
    ctx.fillRect(16, 188, 208, 94);
    for (var spIdx = 0; spIdx < f.specials.length; spIdx++) {
      var sp = f.specials[spIdx];
      var py = 201 + spIdx * 29;
      var keyHint = spIdx === 0 ? '[1]' : (spIdx === 1 ? '[3]' : '[7/9]');
      ctx.font = 'bold 8px monospace';
      ctx.fillStyle = '#facc15';
      ctx.fillText(keyHint + ' ' + sp.cost + '%', 21, py);
      ctx.fillStyle = sp.color;
      ctx.fillText(sp.name, 72, py);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(sp.desc, 21, py + 10);
    }

    ctx.textAlign = 'center';
    ctx.font = '7px monospace';
    ctx.fillStyle = '#a3e635';
    ctx.fillText('[2/8] SECTION  [4/6] HERO  [5] FIGHT  [#] BACK', 120, 306);
  }

  function renderPause() {
    ctx.fillStyle = 'rgba(7, 9, 12, 0.85)';
    ctx.fillRect(24, 84, 192, 148);
    ctx.strokeStyle = '#84cc16';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 84, 192, 148);

    ctx.textAlign = 'center';
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#84cc16';
    ctx.fillText('GAME PAUSED', 120, 108);

    var items = [
      'RESUME MATCH',
      Input.getModeLabel(),
      'QUIT TO TITLE'
    ];
    for (var i = 0; i < items.length; i++) {
      var y = 136 + i * 26;
      var sel = (State.pauseIdx === i);
      ctx.fillStyle = sel ? '#84cc16' : '#161b24';
      ctx.fillRect(36, y - 13, 168, 19);
      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = sel ? '#090d05' : '#e5e7eb';
      ctx.fillText((sel ? '▶ ' : '') + items[i], 120, y);
    }
  }

  function renderVictory() {
    var winner = State.playerWon ? State.p1Fighter : State.p2Fighter;
    ctx.textAlign = 'center';

    ctx.font = 'bold 18px monospace';
    ctx.fillStyle = State.playerWon ? '#84cc16' : '#ef4444';
    ctx.fillText(State.playerWon ? 'VICTORY!' : 'DEFEAT', 120, 44);

    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(winner.name + ' WINS THE MATCH', 120, 64);

    window.GameRenderer.drawFighterSprite(ctx, winner, 120, 168, 1, 'idle', State.tick, false, true);

    ctx.fillStyle = '#131820';
    ctx.fillRect(24, 190, 192, 54);
    ctx.font = '9px monospace';
    ctx.fillStyle = '#a3e635';
    ctx.fillText('FINAL SCORE: ' + Engine.p1Wins + ' - ' + Engine.p2Wins, 120, 210);
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('DIFFICULTY: ' + State.difficulty.toUpperCase(), 120, 228);

    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#facc15';
    ctx.fillText('[5/ENTER] FIGHT AGAIN', 120, 276);
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('[#] MAIN MENU', 120, 294);
  }

  function loop() {
    update();
    render();
    requestAnimationFrame(loop);
  }

  boot();
})();
