/* ============================================================
   Warm Liturgical Harp & Chime Web Audio Engine
   Fully compliant with iPhone Safari / Standalone PWA unlock
   ============================================================ */
(function () {
  const SILENT_WAV_DATA =
    'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  class RoseAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.muted = false;
      this.unlocked = false;
      this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      this.bgmTimer = null;
      this.bgmStep = 0;
      this.silentAudio = null;

      this._setupSilentWakeup();
      this._bindUnlockEvents();
    }

    _setupSilentWakeup() {
      try {
        if (navigator.audioSession) {
          navigator.audioSession.type = 'playback';
        }
      } catch (_) {}

      const a = document.createElement('audio');
      a.setAttribute('playsinline', '');
      a.setAttribute('webkit-playsinline', '');
      a.preload = 'auto';
      a.src = SILENT_WAV_DATA;
      a.volume = 0.01;
      this.silentAudio = a;
    }

    _ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : (this.isTouch ? 1.8 : 1.0);
        this.master.connect(this.ctx.destination);
      }
      return this.ctx;
    }

    unlock() {
      try {
        if (navigator.audioSession) {
          navigator.audioSession.type = 'playback';
        }
      } catch (_) {}

      const ctx = this._ensureContext();
      if (!ctx) return;

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (!this.unlocked) {
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch (_) {}

        if (this.silentAudio) {
          const p = this.silentAudio.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
        this.unlocked = true;
        this.startGentleBgm();
      }
    }

    _bindUnlockEvents() {
      const handler = () => this.unlock();
      ['touchend', 'pointerup', 'click', 'keydown'].forEach((evt) => {
        window.addEventListener(evt, handler, { passive: true });
      });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.ctx && !this.muted) {
          this.ctx.resume().catch(() => {});
        }
      });
    }

    toggleMute() {
      this.unlock();
      this.muted = !this.muted;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(
          this.muted ? 0 : (this.isTouch ? 1.8 : 1.0),
          this.ctx.currentTime,
          0.04
        );
      }
      return this.muted;
    }

    _playTone(freq, duration, vol = 0.08, type = 'sine', delay = 0) {
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx || ctx.state === 'suspended') return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    playSoftTap() {
      this._playTone(587.33, 0.22, 0.06, 'sine', 0);
      this._playTone(880.0, 0.26, 0.035, 'triangle', 0.04);
    }

    playRoseBloom() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        this._playTone(f, 0.45, 0.055, 'sine', i * 0.065);
      });
    }

    playChoice() {
      this._playTone(440.0, 0.25, 0.05, 'triangle', 0);
      this._playTone(659.25, 0.35, 0.055, 'sine', 0.08);
    }

    playChapterBell() {
      const chord = [392.0, 493.88, 587.33, 783.99, 987.77];
      chord.forEach((f, i) => {
        this._playTone(f, 1.15, 0.055, 'sine', i * 0.09);
      });
    }

    playFlip() {
      this._playTone(523.25, 0.18, 0.05, 'triangle', 0);
      this._playTone(698.46, 0.26, 0.05, 'sine', 0.06);
    }

    startGentleBgm() {
      if (this.bgmTimer) return;
      // Soft contemplative harp arpeggio in F Major / D Minor
      const pattern = [
        349.23, 440.0, 523.25, 659.25,
        293.66, 349.23, 440.0, 587.33,
        233.08, 293.66, 349.23, 523.25,
        261.63, 329.63, 392.0, 523.25
      ];
      this.bgmTimer = setInterval(() => {
        if (this.muted || document.visibilityState !== 'visible') return;
        if (!this.ctx || this.ctx.state !== 'running') return;
        const freq = pattern[this.bgmStep % pattern.length];
        this._playTone(freq, 1.35, 0.018, 'sine', 0);
        this.bgmStep += 1;
      }, 950);
    }
  }

  window.RoseAudio = new RoseAudioEngine();
})();
