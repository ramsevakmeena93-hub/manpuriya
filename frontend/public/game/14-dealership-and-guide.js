// ---------- 14. Guided Farming, Tractor Trolley Grain & Vehicle Dealership ----------
(function () {
  if (typeof G2 === 'undefined' || typeof EXTRA === 'undefined') return;

  if (typeof G2.grainSacks !== 'number') G2.grainSacks = 0;
  if (!Array.isArray(G2.ownedVehicles)) G2.ownedVehicles = ['jeep'];

  // Vehicle Dealership catalog
  const DEALERSHIP = [
    { id: 'bike_pro', name: '🏍️ Royal Enfield Bullet', price: 2000 },
    { id: 'bolero', name: '🚙 Mahindra Bolero', price: 3500 },
    { id: 'tractor_pro', name: '🚜 Mahindra Tractor + Trolley', price: 4500 },
    { id: 'scorpio', name: '🚘 Mahindra Scorpio', price: 6000 },
  ];

  window.MANPURA_DEALERSHIP = {
    list: DEALERSHIP,
    buy(id) {
      const item = DEALERSHIP.find((v) => v.id === id);
      if (!item) return;
      if (G2.ownedVehicles.includes(id)) return toast(`${item.name} पहले से आपके पास है!`);
      if (G2.money < item.price) return toast(`₹${item.price} चाहिए! खेती करके पैसे कमाएँ।`);
      G2.money -= item.price;
      G2.ownedVehicles.push(id);
      save();
      hud();
      toast(`🎉 खरीदा: ${item.name}!`);
      window.dispatchEvent(new CustomEvent('manpura-missions-updated'));
    },
  };

  // Mandi Grain Selling Point (-372, 86)
  EXTRA.push({
    x: -372,
    z: 86,
    r: 7,
    label: () =>
      G2.grainSacks > 0
        ? `Sell ${G2.grainSacks} Grain Sack(s) (+₹${G2.grainSacks * 550})`
        : 'Mandi: Bring harvested grain here',
    go: () => {
      if (G2.grainSacks <= 0) return toast('पहले खेत से फसल काटकर अनाज लाएँ!');
      const earn = G2.grainSacks * 550;
      G2.money += earn;
      G2.grainSacks = 0;
      save();
      hud();
      toast(`🌾 मंडी में अनाज बिका! +₹${earn}`);
    },
  });

  // Guided Farming Task HUD
  const guideEl = document.createElement('div');
  guideEl.id = 'task-guide';
  guideEl.style.cssText =
    'position:fixed;top:62px;left:50%;transform:translateX(-50%);z-index:25;background:rgba(12,16,20,0.82);border:1px solid rgba(255,159,28,0.45);color:#fff;padding:6px 14px;border-radius:999px;font:600 12px system-ui,sans-serif;pointer-events:none;backdrop-filter:blur(6px);white-space:nowrap;';
  document.body.appendChild(guideEl);

  function updateGuide() {
    const farms = G2.farms || [];
    const owned = farms.find((f) => f.owned);
    if (G2.grainSacks > 0) {
      guideEl.textContent = `🚜 Task: Drive Tractor/Jeep to Kumbhraj Mandi & sell ${G2.grainSacks} grain sack(s)!`;
    } else if (!owned) {
      guideEl.textContent = '🌱 Task: Walk east of your house & buy खेत #1 (₹800) to start farming';
    } else if (owned.stage === 'empty') {
      guideEl.textContent = '🚜 Task: Go to your खेत & Plow the soil (जुताई करें)';
    } else if (owned.stage === 'plowed') {
      guideEl.textContent = '🌾 Task: Plant seeds (बीज बोना) in your plowed खेत';
    } else if (owned.stage === 'planted') {
      guideEl.textContent = '💧 Task: Water your crops (सिंचाई करें) so they grow';
    } else if (owned.stage === 'growing') {
      guideEl.textContent = '⏳ Task: Wait for crops to ripen, then Cut/Harvest them!';
    } else if (owned.stage === 'ready') {
      guideEl.textContent = '✂️ Task: Harvest (कटाई) your ripe crop & take grain to Mandi!';
    }
  }

  setInterval(updateGuide, 1000);
  updateGuide();
})();
