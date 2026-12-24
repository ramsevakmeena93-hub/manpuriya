// ---------- 11. Detailed Farming, Land Purchase, Human Level & Car Refuel ----------
(function () {
  if (typeof G2 === 'undefined' || typeof S === 'undefined') return;

  // Initialize Level, XP & Farms in save state
  if (typeof G2.level !== 'number') G2.level = 1;
  if (typeof G2.xp !== 'number') G2.xp = 0;
  if (!Array.isArray(G2.farms)) {
    G2.farms = [
      { owned: false, stage: 'empty', grow: 0 },
      { owned: false, stage: 'empty', grow: 0 },
      { owned: false, stage: 'empty', grow: 0 },
    ];
  }

  const xpNeeded = (lvl) => lvl * 100;

  function updateLevelHUD() {
    const el = document.getElementById('lvl-badge');
    if (el) el.textContent = `Lv. ${G2.level} · ${G2.xp}/${xpNeeded(G2.level)} XP`;
  }

  function addXP(amount) {
    G2.xp += amount;
    while (G2.xp >= xpNeeded(G2.level)) {
      G2.xp -= xpNeeded(G2.level);
      G2.level += 1;
      G2.money += 100;
      toast(`🎉 Level Up! आप Level ${G2.level} पर पहुँच गए! (+₹100 Bonus)`);
    }
    updateLevelHUD();
    save();
    hud();
  }

  // Farmland plots near the village house (east side)
  const PLOT_DEFS = [
    { x: 26, z: 18, price: 800, crop: 'गेहूँ (Wheat)', reward: 400, xp: 45, col: 0xe6b83a },
    { x: 40, z: 18, price: 1200, crop: 'धनिया (Coriander)', reward: 600, xp: 65, col: 0x4ca64c },
    { x: 54, z: 18, price: 1800, crop: 'सोयाबीन (Soybean)', reward: 900, xp: 90, col: 0xc89a2a },
  ];

  const plotVisuals = PLOT_DEFS.map((def, idx) => {
    const g = new THREE.Group();
    g.position.set(def.x, -0.6, def.z);
    S.add(g);

    // Corner wooden posts
    for (const dx of [-5.2, 5.2]) {
      for (const dz of [-5.2, 5.2]) {
        cyl(0.12, 0.14, 1.3, 0x5c3d24, dx, 0.65, dz, g);
      }
    }

    // Soil bed
    const soilMat = new THREE.MeshLambertMaterial({ color: 0x7a6248 });
    const soil = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.14, 9.6), soilMat);
    soil.position.set(0, 0.07, 0);
    soil.receiveShadow = true;
    g.add(soil);

    // 3D Furrow ridges
    const furrows = new THREE.Group();
    for (let r = -3.6; r <= 3.6; r += 1.2) {
      box(8.8, 0.12, 0.35, 0x4a321f, 0, 0.16, r, furrows);
    }
    furrows.visible = false;
    g.add(furrows);

    // 3D Crop stalks
    const crops = new THREE.Group();
    const stalkMat = new THREE.MeshLambertMaterial({ color: def.col });
    for (let r = -3.6; r <= 3.6; r += 1.2) {
      for (let c = -3.6; c <= 3.6; c += 1.2) {
        const stalk = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.1, 6), stalkMat);
        stalk.position.set(c, 0.55, r);
        crops.add(stalk);
      }
    }
    crops.visible = false;
    g.add(crops);

    // Signboard
    sboard(4.2, 1.1, 0, 1.8, -5.4, Math.PI, '#2f5a27', `खेत #${idx + 1}`, def.crop, g);

    // Map marker
    if (typeof MARKS !== 'undefined') MARKS.push([def.x, def.z, '#55dd55']);

    // Interaction prompt
    EXTRA.push({
      x: def.x,
      z: def.z,
      r: 6.2,
      label: () => {
        const f = G2.farms[idx];
        if (!f.owned) return `Buy खेत #${idx + 1} (₹${def.price})`;
        if (f.stage === 'empty') return `Plow Soil · जुताई करें`;
        if (f.stage === 'plowed') return `Plant ${def.crop} Seeds`;
        if (f.stage === 'planted') return `Water Crops · सिंचाई करें`;
        if (f.stage === 'growing') return `Growing... (${Math.floor(f.grow * 100)}%)`;
        return `Harvest ${def.crop} (+₹${def.reward})`;
      },
      go: () => {
        const f = G2.farms[idx];
        if (!f.owned) {
          if (G2.money < def.price) return toast(`₹${def.price} चाहिए! Sell crops or धनिया.`);
          G2.money -= def.price;
          f.owned = true;
          f.stage = 'empty';
          addXP(25);
          toast(`खेत #${idx + 1} खरीद लिया! Now plow the soil.`);
        } else if (f.stage === 'empty') {
          f.stage = 'plowed';
          addXP(10);
          toast('जुताई पूरी हुई! Now plant the seeds.');
        } else if (f.stage === 'plowed') {
          f.stage = 'planted';
          addXP(10);
          toast('बीज बो दिए! Now water the crops.');
        } else if (f.stage === 'planted') {
          f.stage = 'growing';
          f.grow = 0.05;
          addXP(10);
          toast('सिंचाई हो गई! Crops are growing...');
        } else if (f.stage === 'ready') {
          f.stage = 'empty';
          f.grow = 0;
          G2.money += def.reward;
          addXP(def.xp);
          toast(`🌾 कटाई पूरी! +₹${def.reward} & +${def.xp} XP`);
        }
        save();
        hud();
      },
    });

    return { soilMat, furrows, crops };
  });

  // In-car Refuel button near Kumbhraj Petrol Pump (-222, 58)
  const refuelBtn = document.getElementById('refuel-btn');
  if (refuelBtn) {
    refuelBtn.onpointerdown = (e) => {
      e.preventDefault();
      refuel();
    };
    refuelBtn.onclick = (e) => {
      if (e.detail === 0) refuel();
    };
  }

  // Keyboard shortcuts for car-game feel (Space = brake, H = horn, R = refuel)
  window.addEventListener('keydown', (e) => {
    if (state !== 'drive') return;
    if (e.code === 'Space') braking = true;
    if (e.key === 'h' || e.key === 'H') horn();
    if (e.key === 'r' || e.key === 'R') {
      const p = ride.g.position;
      if (Math.hypot(p.x - -222, p.z - 58) < 9) refuel();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') braking = false;
  });

  // Periodic update for crop growth, petrol pump proximity, and gear/speedometer
  let lastT = performance.now();
  function farmLoop(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000);
    lastT = now;

    // Update crop growth & 3D visuals
    for (let i = 0; i < PLOT_DEFS.length; i++) {
      const f = G2.farms[i];
      const v = plotVisuals[i];
      if (f.stage === 'growing') {
        f.grow = Math.min(1, f.grow + dt * 0.12); // ~8 seconds to full ripeness
        if (f.grow >= 1) {
          f.stage = 'ready';
          toast(`🌾 खेत #${i + 1} (${PLOT_DEFS[i].crop}) कटाई के लिए तैयार है!`);
          save();
        }
      }
      v.soilMat.color.setHex(f.stage === 'empty' ? 0x7a6248 : 0x3b2616);
      v.furrows.visible = f.stage !== 'empty';
      v.crops.visible = f.stage === 'planted' || f.stage === 'growing' || f.stage === 'ready';
      if (v.crops.visible) {
        const s = f.stage === 'planted' ? 0.22 : f.stage === 'ready' ? 1.15 : 0.25 + f.grow * 0.9;
        v.crops.scale.set(1, s, 1);
      }
    }

    // Show Refuel button when driving near Petrol Pump (-222, 58)
    if (refuelBtn) {
      const nearPump =
        state === 'drive' &&
        ride &&
        Math.hypot(ride.g.position.x - -222, ride.g.position.z - 58) < 9;
      refuelBtn.hidden = !nearPump;
    }

    // Enhance Speedometer with Gear indicator when driving
    const spEl = document.getElementById('speed');
    if (spEl && state === 'drive' && ride) {
      const kmh = Math.round(Math.abs(ride.v) * 3.6);
      const gear = ride.v < -0.5 ? 'R' : kmh < 2 ? 'N' : kmh < 25 ? '1' : kmh < 50 ? '2' : '3';
      spEl.textContent = `${kmh} km/h · [${gear}]`;
    }

    requestAnimationFrame(farmLoop);
  }

  updateLevelHUD();
  requestAnimationFrame(farmLoop);
})();
