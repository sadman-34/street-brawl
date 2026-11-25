(function() {
  'use strict';

  var BotAI = {
    thinkTimer: 0,
    intent: {
      left: false,
      right: false,
      up: false,
      down: false,
      punch: false,
      kick: false,
      sp1: false,
      sp2: false,
      sp3: false
    },

    reset: function() {
      this.thinkTimer = 0;
      this.clearIntent();
    },

    clearIntent: function() {
      var k = this.intent;
      k.left = false;
      k.right = false;
      k.up = false;
      k.down = false;
      k.punch = false;
      k.kick = false;
      k.sp1 = false;
      k.sp2 = false;
      k.sp3 = false;
    },

    update: function(bot, player, difficulty) {
      this.clearIntent();
      if (bot.state === 'hit' || bot.state === 'ko' || bot.attackTimer > 0) {
        return this.intent;
      }

      var dist = Math.abs(player.x - bot.x);
      var dirToPlayer = player.x > bot.x ? 1 : -1;
      var awayDir = -dirToPlayer;
      var playerAttacking = player.attackTimer > 0 || player.activeProjectile;

      // Difficulty Tier Parameters
      var cfg = {
        easy:   { interval: 22, blockChance: 0.12, aggro: 0.35, specialDelay: 0.25 },
        normal: { interval: 10, blockChance: 0.52, aggro: 0.65, specialDelay: 0.65 },
        hard:   { interval: 4,  blockChance: 0.86, aggro: 0.90, specialDelay: 0.95 }
      }[difficulty] || { interval: 10, blockChance: 0.52, aggro: 0.65, specialDelay: 0.65 };

      // Immediate defensive reaction check on Hard/Normal
      if (playerAttacking && dist < 68) {
        if (Math.random() < cfg.blockChance) {
          if (awayDir < 0) this.intent.left = true;
          else this.intent.right = true;
          if (player.crouching) this.intent.down = true;
          return this.intent;
        }
      }

      // Hard AI: Anti-Air uppercut/kick when player jumps in close
      if (difficulty === 'hard' && !player.grounded && dist < 46 && bot.grounded) {
        if (bot.charge >= 66 && bot.data.specials[1].type === 'uppercut') {
          this.intent.sp2 = true;
          return this.intent;
        }
        this.intent.kick = true;
        return this.intent;
      }

      this.thinkTimer--;
      if (this.thinkTimer > 0) {
        // Maintain smooth movement between decision ticks
        if (dist > 44) {
          if (dirToPlayer > 0) this.intent.right = true;
          else this.intent.left = true;
        }
        return this.intent;
      }
      this.thinkTimer = cfg.interval;

      // Special Ability Execution Logic
      if (bot.charge >= 100 && Math.random() < cfg.specialDelay) {
        // Hard AI saves Ultimate for lethal or mid/close range confirm
        if (difficulty !== 'hard' || dist < 95 || bot.data.specials[2].type === 'ult_beam') {
          this.intent.sp3 = true;
          return this.intent;
        }
      }
      if (bot.charge >= 66 && bot.charge < 100 && Math.random() < cfg.specialDelay) {
        if (difficulty === 'easy' || dist < 85) {
          this.intent.sp2 = true;
          return this.intent;
        }
      }
      if (bot.charge >= 33 && bot.charge < 66 && Math.random() < cfg.specialDelay) {
        var sp1Type = bot.data.specials[0].type;
        if (sp1Type === 'projectile' && dist > 65) {
          this.intent.sp1 = true;
          return this.intent;
        }
        if (sp1Type !== 'projectile' && dist < 72) {
          this.intent.sp1 = true;
          return this.intent;
        }
      }

      // Spacing & Basic Melee Offensives
      if (dist > 38) {
        if (Math.random() < cfg.aggro) {
          if (dirToPlayer > 0) this.intent.right = true;
          else this.intent.left = true;
        }
        // Occasional jump approach on Normal/Hard
        if (difficulty !== 'easy' && dist > 85 && dist < 130 && Math.random() < 0.14 && bot.grounded) {
          this.intent.up = true;
        }
      } else {
        // Close combat range
        var roll = Math.random();
        if (difficulty === 'hard') {
          // Chain light punch -> heavy kick to farm charge quickly
          if (bot.lastMove === 'punch') {
            this.intent.kick = true;
          } else if (roll < 0.62) {
            this.intent.punch = true;
          } else if (roll < 0.88) {
            this.intent.kick = true;
          } else {
            this.intent.down = true;
          }
        } else if (difficulty === 'normal') {
          if (roll < 0.45) this.intent.punch = true;
          else if (roll < 0.78) this.intent.kick = true;
        } else {
          // Easy AI hesitates frequently
          if (roll < 0.28) this.intent.punch = true;
          else if (roll < 0.42) this.intent.kick = true;
        }
      }

      return this.intent;
    }
  };

  window.BotAI = BotAI;
})();