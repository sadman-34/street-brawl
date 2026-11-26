(function() {
  'use strict';

  var SoundFX = {
    ctx: null,
    enabled: true,

    init: function() {
      if (this.ctx) return;
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      } catch (e) {
        this.ctx = null;
      }
    },

    unlock: function() {
      if (!this.ctx) this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (e) {}
      }
    },

    toggle: function() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.unlock();
        this.play('menu_ok');
      }
    },

    tone: function(type, startFreq, endFreq, duration, vol, delay) {
      if (!this.enabled) return;
      this.unlock();
      if (!this.ctx) return;

      try {
        var now = this.ctx.currentTime + (delay || 0);
        var osc = this.ctx.createOscillator();
        var gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, now);
        if (endFreq && endFreq !== startFreq) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        }

        gain.gain.setValueAtTime(vol || 0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch (e) {}
    },

    noise: function(duration, vol, filterFreq, delay) {
      if (!this.enabled) return;
      this.unlock();
      if (!this.ctx) return;

      try {
        var now = this.ctx.currentTime + (delay || 0);
        var sampleRate = this.ctx.sampleRate;
        var length = Math.floor(sampleRate * duration);
        var buffer = this.ctx.createBuffer(1, length, sampleRate);
        var data = buffer.getChannelData(0);
        for (var i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        var src = this.ctx.createBufferSource();
        src.buffer = buffer;

        var filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(filterFreq || 1200, now);

        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(vol || 0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(now);
        src.stop(now + duration);
      } catch (e) {}
    },

    play: function(name) {
      if (!this.enabled) return;

      if (name === 'menu_move') {
        this.tone('square', 440, 520, 0.05, 0.08);
      } else if (name === 'menu_ok') {
        this.tone('square', 520, 780, 0.09, 0.11);
      } else if (name === 'menu_back') {
        this.tone('square', 380, 220, 0.08, 0.09);
      } else if (name === 'punch') {
        this.noise(0.06, 0.14, 1600);
        this.tone('triangle', 220, 90, 0.07, 0.15);
      } else if (name === 'kick') {
        this.noise(0.09, 0.18, 1100);
        this.tone('sawtooth', 160, 55, 0.11, 0.16);
      } else if (name === 'block') {
        this.tone('square', 280, 190, 0.06, 0.12);
      } else if (name === 'teleport') {
        this.tone('sine', 900, 260, 0.12, 0.13);
        this.tone('triangle', 320, 1100, 0.10, 0.10, 0.04);
      } else if (name === 'ball_kick') {
        this.tone('triangle', 140, 45, 0.13, 0.22);
        this.noise(0.10, 0.18, 900);
        this.tone('sine', 660, 880, 0.16, 0.08, 0.04);
      } else if (name === 'sp_dash') {
        this.noise(0.16, 0.16, 2200);
        this.tone('sawtooth', 260, 620, 0.16, 0.13);
      } else if (name === 'sp_proj') {
        this.tone('sawtooth', 620, 210, 0.20, 0.15);
        this.tone('sine', 840, 340, 0.18, 0.11);
      } else if (name === 'sp_beam') {
        this.noise(0.45, 0.22, 1800);
        this.tone('sawtooth', 190, 540, 0.22, 0.16);
        this.tone('square', 420, 120, 0.42, 0.15, 0.05);
      } else if (name === 'sp_ult') {
        this.tone('square', 330, 660, 0.12, 0.15);
        this.tone('sawtooth', 440, 880, 0.18, 0.16, 0.08);
        this.noise(0.42, 0.24, 950, 0.10);
        this.tone('triangle', 130, 40, 0.45, 0.22, 0.10);
      } else if (name === 'ko') {
        this.noise(0.55, 0.26, 700);
        this.tone('sawtooth', 220, 42, 0.55, 0.22);
        this.tone('square', 165, 38, 0.55, 0.18, 0.06);
      } else if (name === 'fight') {
        this.tone('square', 440, 440, 0.08, 0.12);
        this.tone('square', 660, 880, 0.18, 0.14, 0.09);
      }
    }
  };

  window.SoundFX = SoundFX;
})();