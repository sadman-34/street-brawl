(function() {
  'use strict';

  var InputManager = {
    mode: 'keypad',      // 'keypad' | 'touch' | 'pc'
    overrideMode: null,  // null (AUTO) | 'keypad' | 'touch' | 'pc'
    keys: {},
    justPressed: {},
    touchContainer: null,

    init: function() {
      this.touchContainer = document.getElementById('touch-overlay');
      this.detectDeviceMode();
      this.bindKeyboard();
      this.buildTouchUI();
      this.applyModeVisibility();
    },

    detectDeviceMode: function() {
      if (this.overrideMode) {
        this.mode = this.overrideMode;
        return;
      }
      var ua = (navigator.userAgent || '').toLowerCase();
      var w = window.innerWidth || 240;
      var h = window.innerHeight || 320;
      var isCloudPhone = ua.indexOf('cloudphone') !== -1 ||
                         ua.indexOf('mocor') !== -1 ||
                         ua.indexOf('kaios') !== -1 ||
                         (w <= 260 && h <= 340);

      if (isCloudPhone) {
        this.mode = 'keypad';
        return;
      }

      var hasTouch = ('ontouchstart' in window) ||
                     (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
      if (hasTouch) {
        this.mode = 'touch';
      } else {
        this.mode = 'pc';
      }
    },

    cycleMode: function() {
      var order = [null, 'keypad', 'touch', 'pc'];
      var idx = order.indexOf(this.overrideMode);
      this.overrideMode = order[(idx + 1) % order.length];
      this.detectDeviceMode();
      this.applyModeVisibility();
    },

    getModeLabel: function() {
      var prefix = this.overrideMode ? 'MANUAL: ' : 'AUTO: ';
      if (this.mode === 'keypad') return prefix + 'T9 KEYPAD';
      if (this.mode === 'touch') return prefix + 'TOUCH PAD';
      return prefix + 'PC KEYBOARD';
    },

    applyModeVisibility: function() {
      if (!this.touchContainer) return;
      if (this.mode === 'touch') {
        this.touchContainer.classList.remove('hidden');
      } else {
        this.touchContainer.classList.add('hidden');
      }
    },

    mapRawKey: function(e) {
      var k = e.key || '';
      var code = e.keyCode || e.which || 0;

      // Softkeys (* and #)
      if (k === '*' || k === 'SoftLeft' || code === 42 || code === 106) return 'softLeft';
      if (k === '#' || k === 'SoftRight' || code === 35 || code === 111) return 'softRight';

      // Movement (T9 + Arrows + WASD)
      if (k === 'ArrowUp' || k === '2' || k === 'w' || k === 'W' || code === 38 || code === 50 || code === 87) return 'up';
      if (k === 'ArrowDown' || k === '8' || k === 's' || k === 'S' || code === 40 || code === 56 || code === 83) return 'down';
      if (k === 'ArrowLeft' || k === '4' || k === 'a' || k === 'A' || code === 37 || code === 52 || code === 65) return 'left';
      if (k === 'ArrowRight' || k === '6' || k === 'd' || k === 'D' || code === 39 || code === 54 || code === 68) return 'right';

      // Light Punch / Confirm (T9 '5', Enter, PC 'J')
      if (k === '5' || k === 'Enter' || k === 'j' || k === 'J' || code === 53 || code === 13 || code === 74) return 'punch';

      // Heavy Kick (T9 '0', PC 'K')
      if (k === '0' || k === 'k' || k === 'K' || code === 48 || code === 75) return 'kick';

      // Special 1 (T9 '1', PC 'U')
      if (k === '1' || k === 'u' || k === 'U' || code === 49 || code === 85) return 'sp1';

      // Special 2 (T9 '3', PC 'I')
      if (k === '3' || k === 'i' || k === 'I' || code === 51 || code === 73) return 'sp2';

      // Special 3 / Ultimate (T9 '7' or '9', PC 'O')
      if (k === '7' || k === '9' || k === 'o' || k === 'O' || code === 55 || code === 57 || code === 79) return 'sp3';

      // Escape fallback for Back
      if (k === 'Escape' || k === 'Backspace' || code === 27) return 'softRight';

      return null;
    },

    bindKeyboard: function() {
      var self = this;
      window.addEventListener('keydown', function(e) {
        var action = self.mapRawKey(e);
        if (!action) return;
        if (e.preventDefault) e.preventDefault();
        if (!self.keys[action]) {
          self.justPressed[action] = true;
        }
        self.keys[action] = true;
      }, false);

      window.addEventListener('keyup', function(e) {
        var action = self.mapRawKey(e);
        if (!action) return;
        if (e.preventDefault) e.preventDefault();
        self.keys[action] = false;
      }, false);
    },

    buildTouchUI: function() {
      if (!this.touchContainer) return;
      this.touchContainer.innerHTML =
        '<div class="touch-top-bar">' +
          '<div class="t-btn t-mini" data-act="softLeft">PAUSE</div>' +
          '<div class="t-btn t-mini" data-act="softRight">BACK</div>' +
        '</div>' +
        '<div class="touch-zone-left">' +
          '<div class="t-btn dpad-up" data-act="up">▲</div>' +
          '<div class="t-btn dpad-down" data-act="down">▼</div>' +
          '<div class="t-btn dpad-left" data-act="left">◀</div>' +
          '<div class="t-btn dpad-right" data-act="right">▶</div>' +
        '</div>' +
        '<div class="touch-zone-right">' +
          '<div class="t-btn act-p" data-act="punch">P</div>' +
          '<div class="t-btn act-k" data-act="kick">K</div>' +
          '<div class="t-btn act-s1" data-act="sp1">SP1</div>' +
          '<div class="t-btn act-s2" data-act="sp2">SP2</div>' +
          '<div class="t-btn act-s3" data-act="sp3">ULT</div>' +
        '</div>';

      var self = this;
      var btns = this.touchContainer.querySelectorAll('.t-btn');
      for (var i = 0; i < btns.length; i++) {
        (function(btn) {
          var act = btn.getAttribute('data-act');
          var press = function(e) {
            if (e.preventDefault) e.preventDefault();
            btn.classList.add('active');
            if (!self.keys[act]) {
              self.justPressed[act] = true;
            }
            self.keys[act] = true;
          };
          var release = function(e) {
            if (e.preventDefault) e.preventDefault();
            btn.classList.remove('active');
            self.keys[act] = false;
          };
          btn.addEventListener('touchstart', press, { passive: false });
          btn.addEventListener('touchend', release, { passive: false });
          btn.addEventListener('touchcancel', release, { passive: false });
          btn.addEventListener('mousedown', press, false);
          btn.addEventListener('mouseup', release, false);
          btn.addEventListener('mouseleave', release, false);
        })(btns[i]);
      }
    },

    consume: function(action) {
      if (this.justPressed[action]) {
        this.justPressed[action] = false;
        return true;
      }
      return false;
    },

    clearFrame: function() {
      this.justPressed = {};
    }
  };

  window.InputManager = InputManager;
})();