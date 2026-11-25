(function() {
  'use strict';

  var STAGE_FLOOR = 276;
  var STAGE_LEFT = 18;
  var STAGE_RIGHT = 222;
  var GRAVITY = 0.58;

  // Procedural Layered Vector/Pixel Fighter Renderer
  var GameRenderer = {
    drawFighterSprite: function(ctx, fData, x, y, facing, state, animFrame, hitFlash, specialActive) {
      ctx.save();
      ctx.translate(Math.round(x), Math.round(y));
      ctx.scale(facing, 1);

      var b = fData.body;
      var p = fData.palette;
      var w = b.width;
      var h = b.height;
      var breathe = Math.sin(animFrame * 0.14) * 1.5;
      var walkBob = (state === 'walk') ? Math.abs(Math.sin(animFrame * 0.35)) * 2.5 : 0;

      if (state === 'crouch') {
        h = Math.round(h * 0.68);
        breathe = 0;
      } else if (state === 'ko') {
        ctx.rotate(-Math.PI / 2);
        ctx.translate(8, 0);
      }

      // Ground Shadow
      if (state !== 'ko') {
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 2, w * 0.65, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Special Ability Aura Glow
      if (specialActive) {
        ctx.fillStyle = p.aura;
        ctx.globalAlpha = 0.35;
        ctx.fillRect(-w * 0.75, -h - 4, w * 1.5, h + 6);
        ctx.globalAlpha = 1.0;
      }

      var primary = hitFlash ? '#ffffff' : p.primary;
      var secondary = hitFlash ? '#ffffff' : p.secondary;
      var skin = hitFlash ? '#ffffff' : p.skin;
      var accent = hitFlash ? '#ffffff' : p.accent;

      // Legs (animated stride when walking)
      var legSwing = (state === 'walk') ? Math.sin(animFrame * 0.35) * 5 : 0;
      var legH = Math.round(h * 0.42);
      ctx.fillStyle = secondary;
      // Back leg
      ctx.fillRect(-w * 0.38 - legSwing, -legH, Math.round(w * 0.34), legH);
      // Front leg
      ctx.fillRect(w * 0.06 + legSwing, -legH, Math.round(w * 0.34), legH);

      // Boots
      ctx.fillStyle = '#111827';
      ctx.fillRect(-w * 0.40 - legSwing, -4, Math.round(w * 0.38), 4);
      ctx.fillRect(w * 0.06 + legSwing, -4, Math.round(w * 0.40), 4);

      // Torso
      var torsoH = Math.round(h * 0.38);
      var torsoY = -legH - torsoH + breathe - walkBob;
      ctx.fillStyle = primary;
      ctx.fillRect(-w * 0.46, torsoY, Math.round(w * 0.92), torsoH);

      // Belt / Chest Trim
      ctx.fillStyle = secondary;
      ctx.fillRect(-w * 0.46, torsoY + torsoH - 4, Math.round(w * 0.92), 4);
      if (b.build === 'heavy') {
        // Cyber core
        ctx.fillStyle = accent;
        ctx.fillRect(-3, torsoY + 5, 6, 6);
      }

      // Head
      var headSize = 11;
      var headY = torsoY - headSize;
      ctx.fillStyle = skin;
      ctx.fillRect(-5, headY, headSize, headSize);

      // Eyes
      ctx.fillStyle = (b.headgear === 'visor') ? accent : '#0f172a';
      ctx.fillRect(2, headY + 3, 3, 2);

      // Distinct Headgear per Fighter
      if (b.headgear === 'cap') {
        ctx.fillStyle = primary;
        ctx.fillRect(-6, headY - 2, 12, 4);
        ctx.fillRect(2, headY, 8, 2); // Cap brim
      } else if (b.headgear === 'headband') {
        ctx.fillStyle = secondary;
        ctx.fillRect(-6, headY + 1, 12, 3);
        ctx.fillRect(-9, headY + 2, 4, 6); // Trailing knot
      } else if (b.headgear === 'mask') {
        ctx.fillStyle = primary;
        ctx.fillRect(-6, headY - 2, 12, 5);
        ctx.fillRect(-5, headY + 5, 11, 6); // Ninja face mask
      } else if (b.headgear === 'visor') {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-6, headY - 2, 13, 5);
        ctx.fillStyle = accent;
        ctx.fillRect(1, headY + 2, 6, 3);
      } else if (b.headgear === 'hat') {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(-9, headY - 1, 18, 3);
        ctx.fillRect(-5, headY - 5, 10, 4);
      } else if (b.headgear === 'helmet') {
        ctx.fillStyle = secondary;
        ctx.fillRect(-6, headY - 3, 12, 5);
        ctx.fillRect(-6, headY - 6, 2, 4); // Horns
        ctx.fillRect(4, headY - 6, 2, 4);
      }

      // Arms & Attack Extensions
      ctx.fillStyle = skin;
      if (state === 'punch' || state === 'special') {
        // Extended Punch / Weapon Strike
        ctx.fillRect(2, torsoY + 3, Math.round(w * 0.85), 5);
        ctx.fillStyle = accent;
        ctx.fillRect(Math.round(w * 0.85), torsoY + 2, 6, 7);
        if (b.weapon === 'bat' || b.weapon === 'hammer') {
          ctx.fillStyle = '#92400e';
          ctx.fillRect(Math.round(w * 0.9), torsoY - 6, 4, 18);
        }
      } else if (state === 'kick') {
        // Extended High Kick
        ctx.fillStyle = secondary;
        ctx.fillRect(2, torsoY + torsoH - 5, Math.round(w * 0.95), 6);
        ctx.fillStyle = accent;
        ctx.fillRect(Math.round(w * 0.95), torsoY + torsoH - 6, 6, 7);
      } else if (state === 'block') {
        // Guard Arms Up
        ctx.fillStyle = accent;
        ctx.fillRect(3, torsoY - 2, 5, 13);
      } else {
        // Idle Guard Fist
        ctx.fillRect(3, torsoY + 4, 6, 6);
        ctx.fillRect(-w * 0.45, torsoY + 5, 5, 6);
      }

      ctx.restore();
    }
  };

  window.GameRenderer = GameRenderer;

  function createFighter(data, x, facing, isPlayer) {
    var s = data.stats;
    var maxHp = Math.round(140 + s.HP * 4.5);
    return {
      data: data,
      isPlayer: isPlayer,
      x: x,
      y: STAGE_FLOOR,
      vx: 0,
      vy: 0,
      facing: facing,
      grounded: true,
      crouching: false,
      blocking: false,
      maxHp: maxHp,
      hp: maxHp,
      charge: 0, // 0 to 100, persists across rounds in the same match
      state: 'idle',
      animFrame: 0,
      attackTimer: 0,
      attackType: null,
      attackHitApplied: false,
      hitTimer: 0,
      lastMove: null,
      activeSpecial: null,
      activeProjectile: null
    };
  }

  var CombatEngine = {
    p1: null,
    p2: null,
    round: 1,
    p1Wins: 0,
    p2Wins: 0,
    timer: 60,
    timerFrames: 0,
    phase: 'intro', // 'intro' | 'fight' | 'ko' | 'round_over'
    phaseTimer: 0,
    bannerText: '',
    bannerSub: '',
    shakeTimer: 0,
    shakeMag: 0,
    hitStop: 0,
    particles: [],
    popups: [],
    projectiles: [],
    difficulty: 'normal',

    startMatch: function(p1Data, p2Data, difficulty) {
      this.difficulty = difficulty || 'normal';
      this.round = 1;
      this.p1Wins = 0;
      this.p2Wins = 0;
      this.p1 = createFighter(p1Data, 64, 1, true);
      this.p2 = createFighter(p2Data, 176, -1, false);
      this.startRound();
    },

    startRound: function() {
      this.p1.x = 64;
      this.p1.y = STAGE_FLOOR;
      this.p1.vx = 0;
      this.p1.vy = 0;
      this.p1.facing = 1;
      this.p1.grounded = true;
      this.p1.hp = this.p1.maxHp;
      this.p1.state = 'idle';
      this.p1.attackTimer = 0;
      this.p1.hitTimer = 0;
      // Note: p1.charge and p2.charge intentionally carry over between rounds!

      this.p2.x = 176;
      this.p2.y = STAGE_FLOOR;
      this.p2.vx = 0;
      this.p2.vy = 0;
      this.p2.facing = -1;
      this.p2.grounded = true;
      this.p2.hp = this.p2.maxHp;
      this.p2.state = 'idle';
      this.p2.attackTimer = 0;
      this.p2.hitTimer = 0;

      this.timer = 60;
      this.timerFrames = 0;
      this.particles = [];
      this.popups = [];
      this.projectiles = [];
      this.shakeTimer = 0;
      this.hitStop = 0;

      this.phase = 'intro';
      this.phaseTimer = 75;
      this.bannerText = 'ROUND ' + this.round;
      this.bannerSub = 'READY...';
      if (window.BotAI) window.BotAI.reset();
    },

    spawnSparks: function(x, y, color, count) {
      for (var i = 0; i < count; i++) {
        var ang = Math.random() * Math.PI * 2;
        var spd = 1.5 + Math.random() * 3.5;
        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1,
          life: 14 + Math.floor(Math.random() * 10),
          color: color,
          size: 2 + Math.floor(Math.random() * 2)
        });
      }
    },

    spawnPopup: function(x, y, text, color) {
      this.popups.push({
        x: x,
        y: y,
        text: text,
        color: color,
        life: 36
      });
    },

    triggerSpecial: function(fighter, opponent, tierIdx) {
      var spec = fighter.data.specials[tierIdx];
      if (!spec || fighter.charge < spec.cost) return false;

      fighter.charge = Math.max(0, fighter.charge - spec.cost);
      fighter.state = 'special';
      fighter.attackType = 'sp' + (tierIdx + 1);
      fighter.activeSpecial = spec;
      fighter.attackHitApplied = false;

      if (tierIdx === 2) {
        // Ultimate Tier 3 dramatic hitstop + screen shake
        this.hitStop = 8;
        this.shakeTimer = 16;
        this.shakeMag = 4;
        this.spawnPopup(fighter.x, fighter.y - 62, spec.name + '!', spec.color);
      } else {
        this.spawnPopup(fighter.x, fighter.y - 56, spec.name, spec.color);
      }

      if (spec.type === 'projectile') {
        fighter.attackTimer = 16;
        this.projectiles.push({
          owner: fighter,
          x: fighter.x + fighter.facing * 16,
          y: fighter.y - 28,
          vx: fighter.facing * spec.speed,
          dmg: spec.dmg,
          color: spec.color,
          life: 65
        });
        fighter.attackHitApplied = true;
      } else if (spec.type === 'teleport') {
        fighter.attackTimer = 18;
        var targetX = opponent.x - fighter.facing * 24;
        fighter.x = Math.max(STAGE_LEFT, Math.min(STAGE_RIGHT, targetX));
        fighter.facing = (opponent.x > fighter.x) ? 1 : -1;
        this.spawnSparks(fighter.x, fighter.y - 25, spec.color, 10);
      } else if (spec.type === 'dash' || spec.type === 'ult_combo') {
        fighter.attackTimer = 22;
        fighter.vx = fighter.facing * spec.speed;
      } else if (spec.type === 'uppercut' || spec.type === 'ult_upper') {
        fighter.attackTimer = 20;
        if (fighter.grounded) {
          fighter.vy = -8.5;
          fighter.grounded = false;
        }
      } else {
        // Slam / Beam
        fighter.attackTimer = 22;
        this.shakeTimer = 10;
        this.shakeMag = 3;
      }
      return true;
    },

    applyDamage: function(attacker, defender, baseDmg, color, isSpecial) {
      var atkMult = 0.75 + (attacker.data.stats.ATK * 0.015);
      var defMult = 1.0 - (defender.data.stats.DEF * 0.011);
      var rawDmg = baseDmg * atkMult * defMult;

      var blocked = defender.blocking && defender.attackTimer === 0 && defender.hitTimer === 0;
      if (blocked) {
        rawDmg *= (0.25 - defender.data.stats.DEF * 0.004);
        if (rawDmg < 1) rawDmg = 1;
      }

      var finalDmg = Math.max(1, Math.round(rawDmg));
      defender.hp = Math.max(0, defender.hp - finalDmg);

      // Strict Damage-Based Ability Charge (modified by CHG stat, only when dealing damage)
      // Basic attacks charge meter; special moves do not refund themselves
      if (!isSpecial) {
        var chgMult = 0.8 + (attacker.data.stats.CHG * 0.028);
        var gained = finalDmg * 1.45 * chgMult;
        attacker.charge = Math.min(100, attacker.charge + gained);
      }

      // Knockback & Hit Flash
      var kb = blocked ? 2.2 : (isSpecial ? 5.5 : 3.2);
      defender.vx = attacker.facing * kb;

      if (!blocked) {
        defender.hitTimer = isSpecial ? 14 : 9;
        defender.state = 'hit';
        defender.attackTimer = 0;
        this.spawnSparks(defender.x, defender.y - 28, color, isSpecial ? 14 : 7);
        this.spawnPopup(defender.x, defender.y - 46, '-' + finalDmg, isSpecial ? color : '#ffffff');
        if (isSpecial) {
          this.shakeTimer = 8;
          this.shakeMag = 2.5;
        }
      } else {
        this.spawnSparks(defender.x, defender.y - 28, '#93c5fd', 5);
        this.spawnPopup(defender.x, defender.y - 46, 'BLOCK', '#93c5fd');
      }
    },

    updateFighter: function(f, opp, input) {
      f.animFrame++;

      if (f.hitTimer > 0) {
        f.hitTimer--;
        if (f.hitTimer === 0 && f.hp > 0) f.state = 'idle';
      }

      // Face opponent when idle/moving
      if (f.grounded && f.attackTimer === 0 && f.hitTimer === 0 && f.hp > 0) {
        f.facing = (opp.x >= f.x) ? 1 : -1;
      }

      // Active Attack Execution
      if (f.attackTimer > 0) {
        f.attackTimer--;
        if (!f.attackHitApplied && f.attackTimer <= 12) {
          var reach = 34;
          var dmg = 10;
          var col = '#facc15';
          var isSpec = false;

          if (f.attackType === 'punch') {
            reach = 34;
            dmg = 9;
            col = '#fef08a';
          } else if (f.attackType === 'kick') {
            reach = 40;
            dmg = 14;
            col = '#fb923c';
          } else if (f.activeSpecial) {
            reach = f.activeSpecial.range;
            dmg = f.activeSpecial.dmg;
            col = f.activeSpecial.color;
            isSpec = true;
          }

          var dist = Math.abs(opp.x - f.x);
          var inFront = (f.facing === 1 && opp.x >= f.x - 8) || (f.facing === -1 && opp.x <= f.x + 8);
          if (dist <= reach && inFront && opp.hp > 0) {
            this.applyDamage(f, opp, dmg, col, isSpec);
            f.attackHitApplied = true;
          }
        }
        if (f.attackTimer === 0) {
          f.state = 'idle';
          f.activeSpecial = null;
        }
      } else if (f.hitTimer === 0 && f.hp > 0 && this.phase === 'fight') {
        // Movement & Controls
        var spd = 1.6 + (f.data.stats.SPD * 0.065);
        f.crouching = !!input.down && f.grounded;

        // Back-block or Crouch-block detection
        var holdingBack = (f.facing === 1 && input.left) || (f.facing === -1 && input.right);
        f.blocking = holdingBack || f.crouching;

        if (!f.crouching) {
          if (input.left) {
            f.vx = -spd;
            if (f.grounded) f.state = 'walk';
          } else if (input.right) {
            f.vx = spd;
            if (f.grounded) f.state = 'walk';
          } else {
            f.vx *= 0.6;
            if (f.grounded) f.state = 'idle';
          }
        } else {
          f.vx *= 0.5;
          f.state = 'crouch';
        }

        // Jump
        if (input.up && f.grounded) {
          f.vy = -(7.8 + f.data.stats.SPD * 0.07);
          f.grounded = false;
          f.state = 'jump';
        }

        // Special Abilities (1, 3, 7/9)
        if (input.sp3 && f.charge >= 100) {
          this.triggerSpecial(f, opp, 2);
        } else if (input.sp2 && f.charge >= 66) {
          this.triggerSpecial(f, opp, 1);
        } else if (input.sp1 && f.charge >= 33) {
          this.triggerSpecial(f, opp, 0);
        } else if (input.punch) {
          f.state = 'punch';
          f.attackType = 'punch';
          f.attackTimer = 14;
          f.attackHitApplied = false;
          f.lastMove = 'punch';
        } else if (input.kick) {
          f.state = 'kick';
          f.attackType = 'kick';
          f.attackTimer = 18;
          f.attackHitApplied = false;
          f.lastMove = 'kick';
        }
      }

      // Physics & Gravity
      f.x += f.vx;
      f.vx *= 0.84;
      if (!f.grounded) {
        f.y += f.vy;
        f.vy += GRAVITY;
        if (f.y >= STAGE_FLOOR) {
          f.y = STAGE_FLOOR;
          f.vy = 0;
          f.grounded = true;
          if (f.hp > 0 && f.attackTimer === 0) f.state = 'idle';
        }
      }

      // Arena Wall Clamp
      if (f.x < STAGE_LEFT) f.x = STAGE_LEFT;
      if (f.x > STAGE_RIGHT) f.x = STAGE_RIGHT;
    },

    update: function(p1Input) {
      if (this.hitStop > 0) {
        this.hitStop--;
        return null;
      }

      if (this.shakeTimer > 0) this.shakeTimer--;

      // Update Particles
      for (var i = this.particles.length - 1; i >= 0; i--) {
        var pt = this.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.15;
        pt.life--;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }

      // Update Floating Damage Popups
      for (var j = this.popups.length - 1; j >= 0; j--) {
        var pop = this.popups[j];
        pop.y -= 0.55;
        pop.life--;
        if (pop.life <= 0) this.popups.splice(j, 1);
      }

      // Phase State Machine
      if (this.phase === 'intro') {
        this.phaseTimer--;
        if (this.phaseTimer === 30) {
          this.bannerText = 'FIGHT!';
          this.bannerSub = '';
        }
        if (this.phaseTimer <= 0) {
          this.phase = 'fight';
        }
        this.p1.animFrame++;
        this.p2.animFrame++;
        return null;
      }

      if (this.phase === 'fight') {
        // Round Countdown Timer (60 FPS)
        this.timerFrames++;
        if (this.timerFrames >= 60) {
          this.timerFrames = 0;
          if (this.timer > 0) this.timer--;
        }

        var botInput = window.BotAI ? window.BotAI.update(this.p2, this.p1, this.difficulty) : {};
        this.updateFighter(this.p1, this.p2, p1Input);
        this.updateFighter(this.p2, this.p1, botInput);

        // Pushbox separation so fighters don't overlap completely
        var dx = this.p2.x - this.p1.x;
        if (Math.abs(dx) < 16 && this.p1.grounded && this.p2.grounded) {
          var push = (16 - Math.abs(dx)) * 0.5;
          if (dx >= 0) {
            this.p1.x -= push;
            this.p2.x += push;
          } else {
            this.p1.x += push;
            this.p2.x -= push;
          }
        }

        // Projectiles
        for (var k = this.projectiles.length - 1; k >= 0; k--) {
          var pr = this.projectiles[k];
          pr.x += pr.vx;
          pr.life--;
          var target = (pr.owner === this.p1) ? this.p2 : this.p1;
          if (Math.abs(pr.x - target.x) < 16 && target.y >= pr.y - 25 && target.hp > 0) {
            this.applyDamage(pr.owner, target, pr.dmg, pr.color, true);
            this.projectiles.splice(k, 1);
            continue;
          }
          if (pr.life <= 0 || pr.x < 0 || pr.x > 240) {
            this.projectiles.splice(k, 1);
          }
        }

        // Check Round End (KO or Time Over)
        if (this.p1.hp <= 0 || this.p2.hp <= 0 || this.timer <= 0) {
          this.phase = 'ko';
          this.phaseTimer = 95;
          this.shakeTimer = 14;
          this.shakeMag = 3.5;

          if (this.p1.hp <= 0 && this.p2.hp <= 0) {
            this.bannerText = 'DOUBLE KO';
            this.bannerSub = 'DRAW ROUND';
          } else if (this.p2.hp <= 0 || (this.timer <= 0 && this.p1.hp > this.p2.hp)) {
            this.p2.state = (this.p2.hp <= 0) ? 'ko' : 'idle';
            this.p1Wins++;
            this.bannerText = (this.p2.hp <= 0) ? 'K.O.!' : 'TIME OVER';
            this.bannerSub = this.p1.data.name + ' WINS ROUND';
          } else {
            this.p1.state = (this.p1.hp <= 0) ? 'ko' : 'idle';
            this.p2Wins++;
            this.bannerText = (this.p1.hp <= 0) ? 'K.O.!' : 'TIME OVER';
            this.bannerSub = this.p2.data.name + ' WINS ROUND';
          }
        }
        return null;
      }

      if (this.phase === 'ko') {
        this.phaseTimer--;
        if (this.phaseTimer <= 0) {
          if (this.p1Wins >= 2 || this.p2Wins >= 2) {
            return {
              matchOver: true,
              playerWon: this.p1Wins >= 2
            };
          } else {
            this.round++;
            this.startRound();
          }
        }
      }

      return null;
    },

    render: function(ctx) {
      ctx.save();
      if (this.shakeTimer > 0) {
        var sx = (Math.random() - 0.5) * this.shakeMag * 2;
        var sy = (Math.random() - 0.5) * this.shakeMag * 2;
        ctx.translate(Math.round(sx), Math.round(sy));
      }

      // Retro Industrial Street / Arena Backdrop (240x320)
      var skyGrad = ctx.createLinearGradient(0, 0, 0, STAGE_FLOOR);
      skyGrad.addColorStop(0, '#0f172a');
      skyGrad.addColorStop(0.65, '#1e293b');
      skyGrad.addColorStop(1, '#334155');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 240, 320);

      // Distant City Skyline Silhouettes
      ctx.fillStyle = '#090d16';
      ctx.fillRect(10, 95, 36, 181);
      ctx.fillRect(54, 120, 44, 156);
      ctx.fillRect(110, 82, 38, 194);
      ctx.fillRect(158, 110, 42, 166);
      ctx.fillRect(204, 130, 30, 146);

      // Neon Arcade Sign Accent
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(116, 94, 26, 5);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(62, 132, 22, 4);

      // Asphalt Arena Floor
      ctx.fillStyle = '#181c24';
      ctx.fillRect(0, STAGE_FLOOR, 240, 320 - STAGE_FLOOR);
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(0, STAGE_FLOOR, 240, 2);

      // Hazard Stripes on Floor
      ctx.fillStyle = '#262c38';
      for (var sxPos = 0; sxPos < 240; sxPos += 24) {
        ctx.fillRect(sxPos, STAGE_FLOOR + 8, 12, 3);
      }

      // Render Fighters
      var p1State = (this.p1.blocking && this.p1.attackTimer === 0 && this.p1.hitTimer === 0 && this.p1.state !== 'crouch') ? 'block' : this.p1.state;
      var p2State = (this.p2.blocking && this.p2.attackTimer === 0 && this.p2.hitTimer === 0 && this.p2.state !== 'crouch') ? 'block' : this.p2.state;

      GameRenderer.drawFighterSprite(ctx, this.p1.data, this.p1.x, this.p1.y, this.p1.facing, p1State, this.p1.animFrame, this.p1.hitTimer > 0, !!this.p1.activeSpecial);
      GameRenderer.drawFighterSprite(ctx, this.p2.data, this.p2.x, this.p2.y, this.p2.facing, p2State, this.p2.animFrame, this.p2.hitTimer > 0, !!this.p2.activeSpecial);

      // Render Projectiles
      for (var i = 0; i < this.projectiles.length; i++) {
        var pr = this.projectiles[i];
        ctx.fillStyle = pr.color;
        ctx.beginPath();
        ctx.arc(Math.round(pr.x), Math.round(pr.y), 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(pr.x - 3), Math.round(pr.y - 2), 6, 4);
      }

      // Render Hit Sparks
      for (var p = 0; p < this.particles.length; p++) {
        var pt = this.particles[p];
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
      }

      // Render HUD (HP Bars, 3-Segment Charge Meters, Round Pips, Timer)
      this.renderHUD(ctx);

      // Render Floating Damage Numbers
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      for (var u = 0; u < this.popups.length; u++) {
        var pop = this.popups[u];
        ctx.fillStyle = '#000000';
        ctx.fillText(pop.text, Math.round(pop.x) + 1, Math.round(pop.y) + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, Math.round(pop.x), Math.round(pop.y));
      }

      // Round / KO Banner
      if (this.phase === 'intro' || this.phase === 'ko') {
        ctx.fillStyle = 'rgba(9, 11, 14, 0.78)';
        ctx.fillRect(0, 128, 240, 44);
        ctx.fillStyle = '#84cc16';
        ctx.fillRect(0, 128, 240, 2);
        ctx.fillRect(0, 170, 240, 2);

        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(this.bannerText, 120, 149);

        if (this.bannerSub) {
          ctx.font = 'bold 9px monospace';
          ctx.fillStyle = '#a3e635';
          ctx.fillText(this.bannerSub, 120, 163);
        }
      }

      ctx.restore();
    },

    renderHUD: function(ctx) {
      // Top HUD Backing
      ctx.fillStyle = 'rgba(9, 11, 14, 0.82)';
      ctx.fillRect(0, 0, 240, 38);

      // Names & Round Win Pips
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(this.p1.data.name, 6, 10);

      // P1 Round Pips
      ctx.fillStyle = this.p1Wins >= 1 ? '#84cc16' : '#334155';
      ctx.fillRect(54, 4, 6, 6);
      ctx.fillStyle = this.p1Wins >= 2 ? '#84cc16' : '#334155';
      ctx.fillRect(62, 4, 6, 6);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(this.p2.data.name, 234, 10);

      // P2 Round Pips
      ctx.fillStyle = this.p2Wins >= 1 ? '#84cc16' : '#334155';
      ctx.fillRect(180, 4, 6, 6);
      ctx.fillStyle = this.p2Wins >= 2 ? '#84cc16' : '#334155';
      ctx.fillRect(172, 4, 6, 6);

      // Center Timer
      ctx.textAlign = 'center';
      ctx.font = 'bold 14px monospace';
      ctx.fillStyle = this.timer <= 10 ? '#ef4444' : '#facc15';
      ctx.fillText(this.timer < 10 ? '0' + this.timer : '' + this.timer, 120, 22);

      // P1 HP Bar (drains right-to-left toward center)
      var p1HpPct = this.p1.hp / this.p1.maxHp;
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(6, 13, 96, 8);
      ctx.fillStyle = p1HpPct < 0.25 ? '#ef4444' : '#22c55e';
      var p1BarW = Math.round(96 * p1HpPct);
      ctx.fillRect(6 + (96 - p1BarW), 13, p1BarW, 8);

      // P2 HP Bar (drains left-to-right from center)
      var p2HpPct = this.p2.hp / this.p2.maxHp;
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(138, 13, 96, 8);
      ctx.fillStyle = p2HpPct < 0.25 ? '#ef4444' : '#22c55e';
      ctx.fillRect(138, 13, Math.round(96 * p2HpPct), 8);

      // 3-Segment Ability Charge Meters (Beneath HP Bars)
      this.drawChargeBar(ctx, 6, 24, 96, this.p1.charge, true);
      this.drawChargeBar(ctx, 138, 24, 96, this.p2.charge, false);
    },

    drawChargeBar: function(ctx, x, y, w, charge, alignRight) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x, y, w, 6);

      var fillW = Math.round((charge / 100) * w);
      var barColor = '#38bdf8';
      if (charge >= 100) barColor = '#e879f9';
      else if (charge >= 66) barColor = '#fb923c';
      else if (charge >= 33) barColor = '#facc15';

      ctx.fillStyle = barColor;
      if (alignRight) {
        ctx.fillRect(x + (w - fillW), y, fillW, 6);
      } else {
        ctx.fillRect(x, y, fillW, 6);
      }

      // 33% and 66% Segment Dividers
      ctx.fillStyle = '#090b0e';
      ctx.fillRect(x + Math.floor(w * 0.33), y, 1, 6);
      ctx.fillRect(x + Math.floor(w * 0.66), y, 1, 6);

      // Tier Readiness Indicator Text
      ctx.font = 'bold 7px monospace';
      ctx.fillStyle = barColor;
      if (alignRight) {
        ctx.textAlign = 'left';
        var lvl = charge >= 100 ? 'MAX [7/9]' : (charge >= 66 ? 'LV2 [3]' : (charge >= 33 ? 'LV1 [1]' : '0%'));
        ctx.fillText(lvl, x, y + 12);
      } else {
        ctx.textAlign = 'right';
        var lvl2 = charge >= 100 ? 'MAX' : (charge >= 66 ? 'LV2' : (charge >= 33 ? 'LV1' : '0%'));
        ctx.fillText(lvl2, x + w, y + 12);
      }
    }
  };

  window.CombatEngine = CombatEngine;
})();