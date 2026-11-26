(function() {
  'use strict';

  var STAGE_FLOOR = 276;
  var STAGE_LEFT = 18;
  var STAGE_RIGHT = 222;
  var GRAVITY = 0.58;

  // Procedural Layered Vector/Pixel Fighter Renderer
  var GameRenderer = {
    drawFighterSprite: function(ctx, fData, x, y, facing, state, animFrame, hitFlash, specialActive, ghostAlpha) {
      ctx.save();
      if (typeof ghostAlpha === 'number') {
        ctx.globalAlpha = ghostAlpha;
      }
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
      if (state !== 'ko' && typeof ghostAlpha !== 'number') {
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 2, w * 0.65, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Special Ability Aura Glow
      if (specialActive && typeof ghostAlpha !== 'number') {
        ctx.fillStyle = p.aura;
        ctx.globalAlpha = 0.32 + Math.sin(animFrame * 0.6) * 0.12;
        ctx.fillRect(-w * 0.85, -h - 6, w * 1.7, h + 8);
        ctx.globalAlpha = 1.0;
      }

      var primary = hitFlash ? '#ffffff' : p.primary;
      var secondary = hitFlash ? '#ffffff' : p.secondary;
      var skin = hitFlash ? '#ffffff' : p.skin;
      var accent = hitFlash ? '#ffffff' : p.accent;

      // Legs
      var legSwing = (state === 'walk') ? Math.sin(animFrame * 0.35) * 5 : 0;
      var legH = Math.round(h * 0.42);
      ctx.fillStyle = secondary;
      ctx.fillRect(-w * 0.38 - legSwing, -legH, Math.round(w * 0.34), legH);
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
        ctx.fillStyle = accent;
        ctx.fillRect(-3, torsoY + 5, 6, 6);
      }

      // Head
      var headSize = 11;
      var headY = torsoY - headSize;
      ctx.fillStyle = skin;
      ctx.fillRect(-5, headY, headSize, headSize);

      // Eyes
      ctx.fillStyle = (b.headgear === 'visor' || specialActive) ? accent : '#0f172a';
      ctx.fillRect(2, headY + 3, 3, 2);

      // Distinct Headgear
      if (b.headgear === 'cap') {
        ctx.fillStyle = primary;
        ctx.fillRect(-6, headY - 2, 12, 4);
        ctx.fillRect(2, headY, 8, 2);
      } else if (b.headgear === 'headband') {
        ctx.fillStyle = secondary;
        ctx.fillRect(-6, headY + 1, 12, 3);
        ctx.fillRect(-9, headY + 2, 4, 6);
      } else if (b.headgear === 'mask') {
        ctx.fillStyle = primary;
        ctx.fillRect(-6, headY - 2, 12, 5);
        ctx.fillRect(-5, headY + 5, 11, 6);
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
        ctx.fillRect(-6, headY - 6, 2, 4);
        ctx.fillRect(4, headY - 6, 2, 4);
      }

      // Arms & Attack Extensions
      ctx.fillStyle = skin;
      if (state === 'punch' || state === 'special') {
        ctx.fillRect(2, torsoY + 3, Math.round(w * 0.85), 5);
        ctx.fillStyle = accent;
        ctx.fillRect(Math.round(w * 0.85), torsoY + 2, 6, 7);
        if (b.weapon === 'bat' || b.weapon === 'hammer') {
          ctx.fillStyle = '#92400e';
          ctx.fillRect(Math.round(w * 0.9), torsoY - 6, 4, 18);
        }
      } else if (state === 'kick') {
        ctx.fillStyle = secondary;
        ctx.fillRect(2, torsoY + torsoH - 5, Math.round(w * 0.95), 6);
        ctx.fillStyle = accent;
        ctx.fillRect(Math.round(w * 0.95), torsoY + torsoH - 6, 6, 7);
      } else if (state === 'block') {
        ctx.fillStyle = accent;
        ctx.fillRect(3, torsoY - 2, 5, 13);
      } else {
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
      charge: 100,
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
    phase: 'intro',
    phaseTimer: 0,
    bannerText: '',
    bannerSub: '',
    shakeTimer: 0,
    shakeMag: 0,
    hitStop: 0,
    darknessTimer: 0,
    flashAlpha: 0,
    flashColor: '#ffffff',
    particles: [],
    popups: [],
    projectiles: [],
    afterimages: [],
    specialEffects: [],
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
      this.p1.activeSpecial = null;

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
      this.p2.activeSpecial = null;

      this.timer = 60;
      this.timerFrames = 0;
      this.particles = [];
      this.popups = [];
      this.projectiles = [];
      this.afterimages = [];
      this.specialEffects = [];
      this.shakeTimer = 0;
      this.hitStop = 0;
      this.darknessTimer = 0;
      this.flashAlpha = 0;

      this.phase = 'intro';
      this.phaseTimer = 75;
      this.bannerText = 'ROUND ' + this.round;
      this.bannerSub = 'READY...';
      if (window.BotAI) window.BotAI.reset();
    },

    spawnSparks: function(x, y, color, count) {
      for (var i = 0; i < count; i++) {
        var ang = Math.random() * Math.PI * 2;
        var spd = 1.5 + Math.random() * 4.2;
        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          life: 14 + Math.floor(Math.random() * 12),
          color: color,
          size: 2 + Math.floor(Math.random() * 2)
        });
      }
    },

    spawnAfterimage: function(fighter, color) {
      this.afterimages.push({
        data: fighter.data,
        x: fighter.x,
        y: fighter.y,
        facing: fighter.facing,
        state: fighter.state,
        animFrame: fighter.animFrame,
        tint: color || fighter.data.palette.accent,
        life: 10,
        maxLife: 10
      });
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

    spawnSpecialFX: function(fxType, fighter, opponent, spec, startX, startY) {
      var dur = 26;
      if (fxType.indexOf('ult') !== -1 || fxType === 'kenji_dragon' || fxType === 'kira_storm' ||
          fxType === 'goro_meltdown' || fxType === 'volt_judgment' || fxType === 'shao_wrath') {
        dur = 36;
      }
      this.specialEffects.push({
        fx: fxType,
        owner: fighter,
        target: opponent,
        facing: fighter.facing,
        startX: startX,
        startY: startY,
        targetX: opponent.x,
        targetY: opponent.y,
        color: spec.color,
        accent: fighter.data.palette.accent,
        life: dur,
        maxLife: dur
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

      var startX = fighter.x;
      var startY = fighter.y;

      // Dramatic Screen Flash & Darkened Arena for Tier 2 & Tier 3 Specials
      if (tierIdx === 2) {
        this.hitStop = 8;
        this.shakeTimer = 18;
        this.shakeMag = 4.5;
        this.darknessTimer = 38;
        this.flashAlpha = 0.65;
        this.flashColor = spec.color;
        this.spawnPopup(fighter.x, fighter.y - 64, spec.name + '!', spec.color);
        this.spawnSparks(fighter.x, fighter.y - 28, spec.color, 18);
      } else if (tierIdx === 1) {
        this.flashAlpha = 0.3;
        this.flashColor = spec.color;
        this.spawnPopup(fighter.x, fighter.y - 58, spec.name, spec.color);
      } else {
        this.spawnPopup(fighter.x, fighter.y - 54, spec.name, spec.color);
      }

      if (spec.type === 'projectile') {
        fighter.attackTimer = 16;
        this.projectiles.push({
          owner: fighter,
          fx: spec.fx,
          x: fighter.x + fighter.facing * 16,
          y: fighter.y - 28,
          vx: fighter.facing * spec.speed,
          dmg: spec.dmg,
          color: spec.color,
          age: 0,
          life: 68
        });
        this.spawnSpecialFX(spec.fx + '_cast', fighter, opponent, spec, startX, startY);
        fighter.attackHitApplied = true;
      } else if (spec.type === 'teleport') {
        fighter.attackTimer = 20;
        this.spawnAfterimage(fighter, spec.color);
        this.spawnSparks(fighter.x, fighter.y - 26, spec.color, 12);
        var targetX = opponent.x - fighter.facing * 24;
        fighter.x = Math.max(STAGE_LEFT, Math.min(STAGE_RIGHT, targetX));
        fighter.facing = (opponent.x >= fighter.x) ? 1 : -1;
        this.spawnAfterimage(fighter, spec.color);
        this.spawnSparks(fighter.x, fighter.y - 26, spec.color, 12);
        this.spawnSpecialFX(spec.fx, fighter, opponent, spec, startX, startY);
      } else if (spec.type === 'dash' || spec.type === 'ult_combo') {
        fighter.attackTimer = (tierIdx === 2) ? 28 : 22;
        fighter.vx = fighter.facing * spec.speed;
        this.spawnSpecialFX(spec.fx, fighter, opponent, spec, startX, startY);
      } else if (spec.type === 'uppercut' || spec.type === 'ult_upper') {
        fighter.attackTimer = (tierIdx === 2) ? 26 : 20;
        if (fighter.grounded) {
          fighter.vy = (tierIdx === 2) ? -10.2 : -8.5;
          fighter.grounded = false;
        }
        fighter.vx = fighter.facing * (spec.speed || 1.5);
        this.spawnSpecialFX(spec.fx, fighter, opponent, spec, startX, startY);
      } else {
        // Slam / Beam
        fighter.attackTimer = (tierIdx === 2) ? 28 : 22;
        this.shakeTimer = (tierIdx === 2) ? 20 : 12;
        this.shakeMag = (tierIdx === 2) ? 4.5 : 3.2;
        this.spawnSpecialFX(spec.fx, fighter, opponent, spec, startX, startY);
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

      if (!isSpecial) {
        var chgMult = 0.8 + (attacker.data.stats.CHG * 0.028);
        var gained = finalDmg * 1.45 * chgMult;
        attacker.charge = Math.min(100, attacker.charge + gained);
      }

      var kb = blocked ? 2.2 : (isSpecial ? 6.0 : 3.2);
      defender.vx = attacker.facing * kb;

      if (!blocked) {
        defender.hitTimer = isSpecial ? 15 : 9;
        defender.state = 'hit';
        defender.attackTimer = 0;
        this.spawnSparks(defender.x, defender.y - 28, color, isSpecial ? 16 : 7);
        this.spawnPopup(defender.x, defender.y - 46, '-' + finalDmg, isSpecial ? color : '#ffffff');
        if (isSpecial) {
          this.shakeTimer = 10;
          this.shakeMag = 3.0;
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

      if (f.grounded && f.attackTimer === 0 && f.hitTimer === 0 && f.hp > 0) {
        f.facing = (opp.x >= f.x) ? 1 : -1;
      }

      // Active Attack Execution
      if (f.attackTimer > 0) {
        // Spawn afterimages during fast special moves
        if (f.activeSpecial && f.attackTimer % 3 === 0) {
          this.spawnAfterimage(f, f.activeSpecial.color);
        }

        f.attackTimer--;
        if (!f.attackHitApplied && f.attackTimer <= 14) {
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
          var inFront = (f.facing === 1 && opp.x >= f.x - 10) || (f.facing === -1 && opp.x <= f.x + 10);
          // Full-radius slam hits around Goro-X even slightly behind
          if (f.activeSpecial && f.activeSpecial.fx === 'goro_meltdown') {
            inFront = true;
          }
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
        var spd = 1.6 + (f.data.stats.SPD * 0.065);
        f.crouching = !!input.down && f.grounded;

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

        if (input.up && f.grounded) {
          f.vy = -(7.8 + f.data.stats.SPD * 0.07);
          f.grounded = false;
          f.state = 'jump';
        }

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

      if (f.x < STAGE_LEFT) f.x = STAGE_LEFT;
      if (f.x > STAGE_RIGHT) f.x = STAGE_RIGHT;
    },

    update: function(p1Input) {
      if (this.hitStop > 0) {
        this.hitStop--;
        return null;
      }

      if (this.shakeTimer > 0) this.shakeTimer--;
      if (this.darknessTimer > 0) this.darknessTimer--;
      if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - 0.06);

      // Update Afterimages
      for (var a = this.afterimages.length - 1; a >= 0; a--) {
        this.afterimages[a].life--;
        if (this.afterimages[a].life <= 0) this.afterimages.splice(a, 1);
      }

      // Update Special Animations
      for (var s = this.specialEffects.length - 1; s >= 0; s--) {
        this.specialEffects[s].life--;
        if (this.specialEffects[s].life <= 0) this.specialEffects.splice(s, 1);
      }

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
        this.timerFrames++;
        if (this.timerFrames >= 60) {
          this.timerFrames = 0;
          if (this.timer > 0) this.timer--;
        }

        var botInput = window.BotAI ? window.BotAI.update(this.p2, this.p1, this.difficulty) : {};
        this.updateFighter(this.p1, this.p2, p1Input);
        this.updateFighter(this.p2, this.p1, botInput);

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

        // Projectiles + Continuous Trail Sparks
        for (var k = this.projectiles.length - 1; k >= 0; k--) {
          var pr = this.projectiles[k];
          pr.x += pr.vx;
          pr.age++;
          pr.life--;

          if (pr.age % 2 === 0) {
            this.particles.push({
              x: pr.x - pr.vx * 1.5,
              y: pr.y + (Math.random() - 0.5) * 6,
              vx: -pr.vx * 0.2,
              vy: (Math.random() - 0.5) * 0.8,
              life: 9,
              color: pr.color,
              size: 2
            });
          }

          var target = (pr.owner === this.p1) ? this.p2 : this.p1;
          if (Math.abs(pr.x - target.x) < 16 && target.y >= pr.y - 28 && target.hp > 0) {
            this.applyDamage(pr.owner, target, pr.dmg, pr.color, true);
            this.spawnSparks(pr.x, pr.y, pr.color, 14);
            this.projectiles.splice(k, 1);
            continue;
          }
          if (pr.life <= 0 || pr.x < -10 || pr.x > 250) {
            this.projectiles.splice(k, 1);
          }
        }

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

      // Ultimate Super Move Dramatic Dark Sky + Speedlines
      if (this.darknessTimer > 0) {
        ctx.fillStyle = 'rgba(3, 5, 10, 0.72)';
        ctx.fillRect(0, 0, 240, STAGE_FLOOR);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1;
        for (var sl = 0; sl < 12; sl++) {
          var ly = 42 + sl * 19 + ((this.darknessTimer * 7) % 15);
          ctx.beginPath();
          ctx.moveTo(0, ly);
          ctx.lineTo(240, ly);
          ctx.stroke();
        }
      }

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

      // Render Afterimages (Motion Ghosts)
      for (var a = 0; a < this.afterimages.length; a++) {
        var img = this.afterimages[a];
        var alpha = (img.life / img.maxLife) * 0.42;
        GameRenderer.drawFighterSprite(ctx, img.data, img.x, img.y, img.facing, img.state, img.animFrame, false, false, alpha);
      }

      // Render Fighters
      var p1State = (this.p1.blocking && this.p1.attackTimer === 0 && this.p1.hitTimer === 0 && this.p1.state !== 'crouch') ? 'block' : this.p1.state;
      var p2State = (this.p2.blocking && this.p2.attackTimer === 0 && this.p2.hitTimer === 0 && this.p2.state !== 'crouch') ? 'block' : this.p2.state;

      GameRenderer.drawFighterSprite(ctx, this.p1.data, this.p1.x, this.p1.y, this.p1.facing, p1State, this.p1.animFrame, this.p1.hitTimer > 0, !!this.p1.activeSpecial);
      GameRenderer.drawFighterSprite(ctx, this.p2.data, this.p2.x, this.p2.y, this.p2.facing, p2State, this.p2.animFrame, this.p2.hitTimer > 0, !!this.p2.activeSpecial);

      // Render Bespoke 2D Special Animations (All 18 Abilities)
      this.renderSpecialEffects(ctx);

      // Render Custom Projectiles
      this.renderProjectiles(ctx);

      // Render Hit Sparks
      for (var p = 0; p < this.particles.length; p++) {
        var pt = this.particles[p];
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
      }

      // Screen Flash Overlay on Big Specials
      if (this.flashAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = this.flashAlpha;
        ctx.fillStyle = this.flashColor;
        ctx.fillRect(0, 0, 240, 320);
        ctx.restore();
      }

      // Render HUD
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

    renderProjectiles: function(ctx) {
      for (var i = 0; i < this.projectiles.length; i++) {
        var pr = this.projectiles[i];
        var px = Math.round(pr.x);
        var py = Math.round(pr.y);
        var dir = pr.vx >= 0 ? 1 : -1;

        ctx.save();
        ctx.translate(px, py);
        ctx.scale(dir, 1);

        if (pr.fx === 'kenji_fireball') {
          // Spinning Cyan Hadouken Plasma Sphere + Energy Rings
          var pulse = Math.sin(pr.age * 0.6) * 2;
          ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.beginPath();
          ctx.arc(0, 0, 11 + pulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#7dd3fc';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(-6, 0, 4, 9 + pulse, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(1, 0, 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(3, 0, 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (pr.fx === 'kira_kunai') {
          // High-Speed Spinning Venom Kunai Blade
          ctx.rotate(pr.age * 0.55);
          ctx.fillStyle = '#84cc16';
          ctx.beginPath();
          ctx.moveTo(10, 0);
          ctx.lineTo(-4, -4);
          ctx.lineTo(-2, 0);
          ctx.lineTo(-4, 4);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = '#ecfccb';
          ctx.lineWidth = 1;
          ctx.strokeRect(-8, -2, 4, 4);
        } else if (pr.fx === 'volt_bolt') {
          // Jagged Crackling Ball Lightning
          ctx.fillStyle = 'rgba(232, 121, 249, 0.35)';
          ctx.beginPath();
          ctx.arc(0, 0, 11, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#f0abfc';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (var z = 0; z < 7; z++) {
            var ang = (z / 7) * Math.PI * 2 + pr.age * 0.5;
            var r = (z % 2 === 0) ? 12 : 5;
            if (z === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
            else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
          }
          ctx.closePath();
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, Math.PI * 2);
          ctx.fill();
        } else if (pr.fx === 'shao_spear') {
          // Horned Crimson Skull-Javelin
          ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
          ctx.fillRect(-18, -5, 26, 10);

          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.moveTo(14, 0);
          ctx.lineTo(-12, -6);
          ctx.lineTo(-8, 0);
          ctx.lineTo(-12, 6);
          ctx.closePath();
          ctx.fill();

          // Skull Crest & Glowing Eyes
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(0, -3, 6, 6);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(3, -2, 2, 1.5);
          ctx.fillRect(3, 1, 2, 1.5);
        } else {
          ctx.fillStyle = pr.color;
          ctx.beginPath();
          ctx.arc(0, 0, 6, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    },

    renderSpecialEffects: function(ctx) {
      for (var i = 0; i < this.specialEffects.length; i++) {
        var e = this.specialEffects[i];
        var prog = 1 - (e.life / e.maxLife); // 0 -> 1
        var alpha = Math.min(1, (e.life / e.maxLife) * 1.4);
        var ox = Math.round(e.owner.x);
        var oy = Math.round(e.owner.y);
        var dir = e.facing;

        ctx.save();
        ctx.globalAlpha = alpha;

        // ======================== JACK ========================
        if (e.fx === 'jack_dash') {
          // Golden speed lines + giant curved bat swing slash
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2;
          for (var l = 0; l < 4; l++) {
            var ly = oy - 42 + l * 10;
            ctx.beginPath();
            ctx.moveTo(ox - dir * 32, ly);
            ctx.lineTo(ox + dir * 10, ly);
            ctx.stroke();
          }
          // Glowing crescent bat arc
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(ox + dir * 8, oy - 28, 26, dir === 1 ? -1.1 : Math.PI - 1.1, dir === 1 ? 1.1 : Math.PI + 1.1);
          ctx.stroke();
        }
        else if (e.fx === 'jack_upper') {
          // Explosive rising fire column + shock ring
          var colH = 68 * Math.sin(prog * Math.PI);
          var grad = ctx.createLinearGradient(0, oy, 0, oy - colH - 20);
          grad.addColorStop(0, '#ef4444');
          grad.addColorStop(0.5, '#fb923c');
          grad.addColorStop(1, '#fef08a');
          ctx.fillStyle = grad;
          ctx.fillRect(ox + dir * 4 - 10, oy - colH - 12, 20, colH + 12);

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(ox + dir * 6, oy - colH, 16 + prog * 14, 5, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        else if (e.fx === 'jack_ult') {
          // 3-hit street fury X-strikes + ground-shattering red shockwave dome
          var hitX = Math.round(e.target.x);
          var hitY = Math.round(e.target.y) - 28;
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(hitX - 22, hitY - 22);
          ctx.lineTo(hitX + 22, hitY + 22);
          ctx.moveTo(hitX + 22, hitY - 22);
          ctx.lineTo(hitX - 22, hitY + 22);
          ctx.stroke();

          // Ground crater shockwave
          var waveR = 14 + prog * 68;
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(ox + dir * 14, STAGE_FLOOR, waveR, Math.PI, 0);
          ctx.stroke();

          ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
          ctx.beginPath();
          ctx.arc(ox + dir * 14, STAGE_FLOOR, waveR * 0.85, Math.PI, 0);
          ctx.fill();
        }

        // ======================== KENJI ========================
        else if (e.fx === 'kenji_fireball_cast') {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(e.startX + dir * 16, e.startY - 28, 6 + prog * 10, 16 + prog * 8, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        else if (e.fx === 'kenji_hurricane') {
          // Spinning cyan tornado vortex around Kenji
          for (var r = 0; r < 5; r++) {
            var ry = oy - 8 - r * 10;
            var rw = 10 + r * 4 + Math.sin(prog * 25 + r) * 4;
            ctx.strokeStyle = (r % 2 === 0) ? '#38bdf8' : '#e0f2fe';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(ox, ry, rw, 3.5, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        else if (e.fx === 'kenji_dragon') {
          // Coiled celestial blue dragon spiraling upward around Kenji!
          ctx.strokeStyle = '#0ea5e9';
          ctx.lineWidth = 5;
          ctx.beginPath();
          for (var step = 0; step <= 24; step++) {
            var t = step / 24;
            var dy = STAGE_FLOOR - t * 135 * Math.min(1, prog * 1.6);
            var dx = ox + Math.sin(t * Math.PI * 3.5 + prog * 14) * (22 * (1 - t * 0.35));
            if (step === 0) ctx.moveTo(dx, dy);
            else ctx.lineTo(dx, dy);
          }
          ctx.stroke();

          // White inner dragon spine + glowing dragon head at apex
          var topY = STAGE_FLOOR - 135 * Math.min(1, prog * 1.6);
          var headX = ox + Math.sin(Math.PI * 3.5 + prog * 14) * 14;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(headX, topY, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(headX - 8, topY - 4, 16, 4);
        }

        // ======================== KIRA ========================
        else if (e.fx === 'kira_kunai_cast') {
          ctx.strokeStyle = '#a3e635';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(e.startX, e.startY - 28);
          ctx.lineTo(e.startX + dir * 28, e.startY - 28);
          ctx.stroke();
        }
        else if (e.fx === 'kira_blink') {
          // Green lightning teleport line + lethal X-cross backstab slash
          ctx.strokeStyle = '#84cc16';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(e.startX, e.startY - 26);
          ctx.lineTo(ox, oy - 26);
          ctx.stroke();
          ctx.setLineDash([]);

          var tx = Math.round(e.target.x);
          var ty = Math.round(e.target.y) - 26;
          ctx.strokeStyle = '#bef264';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(tx - 24, ty - 24);
          ctx.lineTo(tx + 24, ty + 24);
          ctx.moveTo(tx + 24, ty - 24);
          ctx.lineTo(tx - 24, ty + 24);
          ctx.stroke();
        }
        else if (e.fx === 'kira_storm') {
          // 5 Shadow-Clone blitz cage around opponent!
          var cx = Math.round(e.target.x);
          var cy = Math.round(e.target.y) - 26;
          var angles = [-2.5, -1.5, -0.5, 0.5, 2.5];
          for (var c = 0; c < angles.length; c++) {
            var a = angles[c] + prog * 2.2;
            var sx1 = cx + Math.cos(a) * 42;
            var sy1 = cy + Math.sin(a) * 34;
            var sx2 = cx - Math.cos(a) * 42;
            var sy2 = cy - Math.sin(a) * 34;

            ctx.strokeStyle = (c % 2 === 0) ? '#4ade80' : '#ecfccb';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(sx1, sy1);
            ctx.lineTo(sx2, sy2);
            ctx.stroke();
          }
          // Expanding venom shock circle
          ctx.strokeStyle = '#84cc16';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 12 + prog * 34, 0, Math.PI * 2);
          ctx.stroke();
        }

        // ======================== GORO-X ========================
        else if (e.fx === 'goro_stomp') {
          // Erupting magma ground-fissure spikes traveling forward!
          var count = 5;
          for (var sp = 0; sp < count; sp++) {
            var spDist = 16 + sp * 15;
            var activePhase = Math.max(0, Math.sin((prog * 1.4 - sp * 0.12) * Math.PI));
            var spikeH = 26 * activePhase;
            if (spikeH > 2) {
              var sx = ox + dir * spDist;
              ctx.fillStyle = '#f97316';
              ctx.beginPath();
              ctx.moveTo(sx - 6, STAGE_FLOOR);
              ctx.lineTo(sx, STAGE_FLOOR - spikeH);
              ctx.lineTo(sx + 6, STAGE_FLOOR);
              ctx.closePath();
              ctx.fill();

              ctx.fillStyle = '#fef08a';
              ctx.fillRect(sx - 1, STAGE_FLOOR - spikeH + 3, 2, spikeH - 3);
            }
          }
        }
        else if (e.fx === 'goro_lariat') {
          // Twin jet-thruster back-flames + fiery clothesline shock-cone
          ctx.fillStyle = '#fb923c';
          ctx.beginPath();
          ctx.moveTo(ox - dir * 12, oy - 36);
          ctx.lineTo(ox - dir * (38 + Math.random() * 14), oy - 42);
          ctx.lineTo(ox - dir * (38 + Math.random() * 14), oy - 28);
          ctx.closePath();
          ctx.fill();

          // Front sonic shock-cone
          ctx.strokeStyle = '#fdba74';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(ox + dir * 16, oy - 30, 18, dir === 1 ? -1.0 : Math.PI - 1.0, dir === 1 ? 1.0 : Math.PI + 1.0);
          ctx.stroke();
        }
        else if (e.fx === 'goro_meltdown') {
          // Full-arena nuclear reactor plasma dome + EMP lightning arcs
          var domeR = 16 + prog * 96;
          ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
          ctx.beginPath();
          ctx.arc(ox, STAGE_FLOOR, domeR, Math.PI, 0);
          ctx.fill();

          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(ox, STAGE_FLOOR, domeR, Math.PI, 0);
          ctx.stroke();

          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ox, STAGE_FLOOR, domeR * 0.68, Math.PI, 0);
          ctx.stroke();
        }

        // ======================== VOLT ========================
        else if (e.fx === 'volt_bolt_cast') {
          ctx.strokeStyle = '#e879f9';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(e.startX + dir * 14, e.startY - 28, 8 + prog * 12, 0, Math.PI * 2);
          ctx.stroke();
        }
        else if (e.fx === 'volt_teleport') {
          // Twin sky-to-ground jagged lightning bolts at origin & destination
          var pts = [e.startX, ox];
          for (var bIdx = 0; bIdx < pts.length; bIdx++) {
            var bx = pts[bIdx];
            ctx.strokeStyle = '#f0abfc';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(bx, 38);
            for (var seg = 1; seg <= 6; seg++) {
              var sy = 38 + ((STAGE_FLOOR - 38) / 6) * seg;
              var jx = bx + (seg === 6 ? 0 : (Math.random() - 0.5) * 20);
              ctx.lineTo(jx, sy);
            }
            ctx.stroke();
          }
        }
        else if (e.fx === 'volt_judgment') {
          // Twin colossal orbital magenta plasma pillars slamming down
          var pillar1X = ox + dir * 48;
          var pillar2X = ox + dir * 98;
          var beamW = Math.max(4, (1 - prog) * 26);

          var pillars = [pillar1X, pillar2X];
          for (var pIdx = 0; pIdx < pillars.length; pIdx++) {
            var px = pillars[pIdx];
            ctx.fillStyle = 'rgba(217, 70, 239, 0.42)';
            ctx.fillRect(px - beamW, 38, beamW * 2, STAGE_FLOOR - 38);

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(px - beamW * 0.35, 38, beamW * 0.7, STAGE_FLOOR - 38);

            // Ground electric ring
            ctx.strokeStyle = '#f0abfc';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(px, STAGE_FLOOR, beamW * 1.4, 5, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // ======================== SHAO ========================
        else if (e.fx === 'shao_spear_cast') {
          ctx.fillStyle = 'rgba(248, 113, 113, 0.4)';
          ctx.fillRect(e.startX, e.startY - 34, dir * 24, 12);
        }
        else if (e.fx === 'shao_hammer') {
          // Giant glowing golden war-hammer overhead smash + crater ring
          var swingAngle = -1.4 + prog * 2.2;
          ctx.save();
          ctx.translate(ox + dir * 8, oy - 32);
          ctx.scale(dir, 1);
          ctx.rotate(swingAngle);

          // Handle
          ctx.fillStyle = '#92400e';
          ctx.fillRect(0, -2, 34, 4);
          // Massive Golden Hammerhead
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(28, -11, 14, 22);
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(28, -11, 14, 22);
          ctx.restore();

          if (prog > 0.45) {
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(ox + dir * 32, STAGE_FLOOR, (prog - 0.45) * 48, 6, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        else if (e.fx === 'shao_wrath') {
          // Colossal crimson & gold hellfire execution pillar at target
          var wx = Math.round(e.target.x);
          var wWidth = Math.max(6, (1 - prog) * 34);
          ctx.fillStyle = 'rgba(220, 38, 38, 0.48)';
          ctx.fillRect(wx - wWidth, 40, wWidth * 2, STAGE_FLOOR - 40);

          ctx.fillStyle = 'rgba(251, 191, 36, 0.75)';
          ctx.fillRect(wx - wWidth * 0.4, 40, wWidth * 0.8, STAGE_FLOOR - 40);

          // Diagonal slash scars
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(wx - 28, STAGE_FLOOR - 56);
          ctx.lineTo(wx + 28, STAGE_FLOOR - 12);
          ctx.stroke();
        }

        ctx.restore();
      }
    },

    renderHUD: function(ctx) {
      ctx.fillStyle = 'rgba(9, 11, 14, 0.82)';
      ctx.fillRect(0, 0, 240, 38);

      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(this.p1.data.name, 6, 10);

      ctx.fillStyle = this.p1Wins >= 1 ? '#84cc16' : '#334155';
      ctx.fillRect(54, 4, 6, 6);
      ctx.fillStyle = this.p1Wins >= 2 ? '#84cc16' : '#334155';
      ctx.fillRect(62, 4, 6, 6);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(this.p2.data.name, 234, 10);

      ctx.fillStyle = this.p2Wins >= 1 ? '#84cc16' : '#334155';
      ctx.fillRect(180, 4, 6, 6);
      ctx.fillStyle = this.p2Wins >= 2 ? '#84cc16' : '#334155';
      ctx.fillRect(172, 4, 6, 6);

      ctx.textAlign = 'center';
      ctx.font = 'bold 14px monospace';
      ctx.fillStyle = this.timer <= 10 ? '#ef4444' : '#facc15';
      ctx.fillText(this.timer < 10 ? '0' + this.timer : '' + this.timer, 120, 22);

      var p1HpPct = this.p1.hp / this.p1.maxHp;
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(6, 13, 96, 8);
      ctx.fillStyle = p1HpPct < 0.25 ? '#ef4444' : '#22c55e';
      var p1BarW = Math.round(96 * p1HpPct);
      ctx.fillRect(6 + (96 - p1BarW), 13, p1BarW, 8);

      var p2HpPct = this.p2.hp / this.p2.maxHp;
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(138, 13, 96, 8);
      ctx.fillStyle = p2HpPct < 0.25 ? '#ef4444' : '#22c55e';
      ctx.fillRect(138, 13, Math.round(96 * p2HpPct), 8);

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

      ctx.fillStyle = '#090b0e';
      ctx.fillRect(x + Math.floor(w * 0.33), y, 1, 6);
      ctx.fillRect(x + Math.floor(w * 0.66), y, 1, 6);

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
