// ---------- 17. Realistic Voice (SpeechSynthesis) & Footstep / Jump SFX ----------
(function () {
  let stepTimer = 0;
  let wasInAir = false;

  window.MANPURA_SFX = {
    volume: Number(localStorage.getItem('manpura-vol') ?? 1.0),
    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, Number(v)));
      localStorage.setItem('manpura-vol', String(this.volume));
    },
  };

  function speak(text) {
    if (!('speechSynthesis' in window) || window.MANPURA_SFX.volume <= 0.01) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'hi-IN';
      u.rate = 1.0;
      u.pitch = 1.0;
      u.volume = window.MANPURA_SFX.volume;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function playStep(isRun) {
    if (typeof AC === 'undefined' || !AC || window.MANPURA_SFX.volume <= 0.01) return;
    try {
      if (AC.state === 'suspended') AC.resume();
      const o = AC.createOscillator();
      const g = AC.createGain();
      o.type = 'triangle';
      o.frequency.value = isRun ? 115 : 88;
      g.gain.setValueAtTime(0.22 * window.MANPURA_SFX.volume, AC.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + 0.09);
      o.connect(g);
      g.connect(AC.destination);
      o.start();
      o.stop(AC.currentTime + 0.095);
    } catch (e) {}
  }

  // Hook into jump button for voice/SFX
  const jumpBtn = document.getElementById('jump');
  if (jumpBtn) {
    jumpBtn.addEventListener('pointerdown', () => {
      if (typeof state !== 'undefined' && state === 'walk') playStep(true);
    });
  }

  // Hook into toast messages for contextual Hindi/English voice
  if (typeof window.toast === 'function') {
    const origToast = window.toast;
    window.toast = function (m) {
      origToast(m);
      if (m.includes('Level Up') || m.includes('बिक गया') || m.includes('पेट्रोल')) {
        speak(m.replace(/[^\u0900-\u097Fa-zA-Z0-9\s]/g, ''));
      }
    };
  }

  let lastT = performance.now();
  function sfxLoop(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000);
    lastT = now;

    if (typeof state !== 'undefined' && state === 'walk' && typeof spd !== 'undefined') {
      if (typeof jump !== 'undefined' && jump > 0) {
        wasInAir = true;
      } else if (wasInAir) {
        wasInAir = false;
        playStep(true);
      } else if (spd > 0.5) {
        const isRun = spd > 5.5;
        stepTimer -= dt;
        if (stepTimer <= 0) {
          stepTimer = isRun ? 0.28 : 0.45;
          playStep(isRun);
        }
      }
    }
    requestAnimationFrame(sfxLoop);
  }
  requestAnimationFrame(sfxLoop);
})();
