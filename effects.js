// Sıfır dosya boyutlu Web Audio API ses efektleri ve hafif konfeti kutlama motoru
(() => {
  'use strict';

  let audioCtx = null;

  const getCtx = () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  };

  const playTone = (freq, duration, type = 'sine', volume = 0.08, delay = 0, slideTo = null) => {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  };

  window.SoundFX = {
    enabled: true,

    flip() {
      if (!this.enabled) return;
      playTone(420, 0.07, 'triangle', 0.045, 0, 580);
    },

    swipeRight() {
      if (!this.enabled) return;
      playTone(523.25, 0.09, 'sine', 0.06, 0);
      playTone(659.25, 0.12, 'sine', 0.06, 0.06);
    },

    swipeLeft() {
      if (!this.enabled) return;
      playTone(340, 0.09, 'triangle', 0.05, 0, 260);
    },

    correct() {
      if (!this.enabled) return;
      playTone(587.33, 0.1, 'sine', 0.07, 0);
      playTone(880, 0.16, 'sine', 0.075, 0.07);
    },

    wrong() {
      if (!this.enabled) return;
      playTone(240, 0.12, 'triangle', 0.065, 0, 190);
      playTone(185, 0.16, 'triangle', 0.06, 0.09, 150);
    },

    celebrate() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.22, 'sine', 0.075, idx * 0.085);
      });
    }
  };

  window.launchConfetti = () => {
    const existing = document.getElementById('confettiCanvas');
    if (existing) existing.remove();

    const canvas = document.createElement('canvas');
    canvas.id = 'confettiCanvas';
    canvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
    const W = window.innerWidth;
    const H = window.innerHeight;
    const pieces = Array.from({ length: 78 }, () => ({
      x: W * (0.2 + Math.random() * 0.6),
      y: H * 0.25 + (Math.random() - 0.5) * 60,
      vx: (Math.random() - 0.5) * 9,
      vy: -6 - Math.random() * 8,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const start = performance.now();
    const duration = 2200;

    const tick = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, W, H);

      const alpha = elapsed > 1600 ? Math.max(0, 1 - (elapsed - 1600) / 600) : 1;
      ctx.globalAlpha = alpha;

      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rot += p.vrot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      });

      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    };

    requestAnimationFrame(tick);
  };
})();
