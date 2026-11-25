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
    diffIdx: 1,      // 0: EASY, 1: NORMAL, 2: HARD
    selIdx: 0,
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

  function pickNonMirrorOpponent(playerIdx) {
    var pool = [];
    for (var i = 0; i < Roster.length; i++) {
      if (i !== playerIdx) pool.push(Roster[i]);
    }
    var randIdx = Math.floor(Math.random() * pool.length);
    return pool[randIdx];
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
      if (Input.consume('left')) {
        State.selIdx = (State.selIdx + Roster.length - 1) % Roster.length;
      }
      if (Input.consume('right')) {
        State.selIdx = (State.selIdx + 1) % Roster.length;
      }
      if (Input.consume('up')) {
        State.selIdx = (State.selIdx + Roster.length - 3) % Roster.length;
      }
      if (Input.consume('down')) {
        State.selIdx = (State.selIdx + 3) % Roster.length;
      }
      if (Input.consume('punch') || Input.consume('softLeft')) {
        State.p1Fighter = Roster[State.selIdx];
        // Strictly select CPU from the remaining 5 fighters (No Mirror Matches)
        State.p2Fighter = pickNonMirrorOpponent(State.selIdx);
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

  function renderTitle() {
    // Stylized Arcade Title Header
    ctx.fillStyle = '#11161f';
    ctx.fillRect(12, 22, 216, 82);
    ctx.strokeStyle = '#84cc16';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 22, 216, 82);

    ctx.textAlign = 'center';
    ctx.font = 'bold 24px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('STREET BRAWL', 120, 56);

    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#84cc16';

    ctx.font = '9px monospace';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('6 FIGHTERS • 100-PT BALANCE', 120, 94);

    // Showcase Two Fighters on Title
    window.GameRenderer.drawFighterSprite(ctx, Roster[0], 78, 174, 1, 'idle', State.tick, false, false);
    window.GameRenderer.drawFighterSprite(ctx, Roster[2], 162, 174, -1, 'idle', State.tick + 15, false, false);

    // Menu Options
    var opts = [
      'ARCADE VS CPU',
      'CTRL: ' + Input.getModeLabel()
    ];
    for (var i = 0; i < opts.length; i++) {
      var y = 206 + i * 28;
      var active = (State.titleIdx === i);
      ctx.fillStyle = active ? '#84cc16' : '#161b24';
      ctx.fillRect(22, y - 15, 196, 22);
      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = active ? '#090d05' : '#e5e7eb';
      ctx.fillText((active ? '▶ ' : '') + opts[i], 120, y);
    }

    // Bottom Softkey / Keypad Hint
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
    var f = Roster[State.selIdx];

    ctx.textAlign = 'center';
    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = '#84cc16';
    ctx.fillText('CHOOSE YOUR FIGHTER', 120, 20);

    // 3x2 Roster Grid
    for (var i = 0; i < Roster.length; i++) {
      var col = i % 3;
      var row = Math.floor(i / 3);
      var bx = 14 + col * 72;
      var by = 30 + row * 36;
      var active = (i === State.selIdx);

      ctx.fillStyle = active ? '#1e2918' : '#131820';
      ctx.fillRect(bx, by, 68, 32);
      ctx.strokeStyle = active ? '#84cc16' : '#2b3340';
      ctx.lineWidth = active ? 2 : 1;
      ctx.strokeRect(bx, by, 68, 32);

      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = active ? '#a3e635' : '#d1d5db';
      ctx.fillText(Roster[i].name, bx + 34, by + 19);
    }

    // Selected Fighter Live Preview & 100-Point Stat Breakdown
    ctx.fillStyle = '#11161f';
    ctx.fillRect(12, 108, 216, 182);
    ctx.strokeStyle = f.palette.accent;
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 108, 216, 182);

    // Sprite Preview on Left
    window.GameRenderer.drawFighterSprite(ctx, f, 48, 184, 1, 'idle', State.tick, false, false);

    ctx.textAlign = 'left';
    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(f.name, 84, 124);

    ctx.font = '8px monospace';
    ctx.fillStyle = f.palette.accent;
    ctx.fillText(f.title + ' (100 PTS)', 84, 135);

    // 5 Stat Bars
    var keys = ['HP', 'ATK', 'SPD', 'DEF', 'CHG'];
    for (var k = 0; k < keys.length; k++) {
      var sy = 146 + k * 12;
      var val = f.stats[keys[k]];
      ctx.fillStyle = '#9ca3af';
      ctx.fillText(keys[k], 84, sy);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('' + val, 108, sy);

      ctx.fillStyle = '#1f2937';
      ctx.fillRect(126, sy - 6, 92, 6);
      ctx.fillStyle = f.palette.accent;
      ctx.fillRect(126, sy - 6, Math.round((val / 35) * 92), 6);
    }

    // 3 Special Abilities Summary
    ctx.fillStyle = '#19202c';
    ctx.fillRect(18, 210, 204, 72);
    for (var spIdx = 0; spIdx < f.specials.length; spIdx++) {
      var sp = f.specials[spIdx];
      var py = 223 + spIdx * 21;
      var keyHint = spIdx === 0 ? '[1]' : (spIdx === 1 ? '[3]' : '[7/9]');
      ctx.font = 'bold 8px monospace';
      ctx.fillStyle = '#facc15';
      ctx.fillText(keyHint + ' ' + sp.cost + '%', 23, py);
      ctx.fillStyle = '#f3f4f6';
      ctx.fillText(sp.name, 74, py);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#9ca3af';
      ctx.fillText(sp.desc, 23, py + 9);
    }

    ctx.textAlign = 'center';
    ctx.font = '8px monospace';
    ctx.fillStyle = '#a3e635';
    ctx.fillText('[5/ENTER] LOCK IN   [#] BACK', 120, 306);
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