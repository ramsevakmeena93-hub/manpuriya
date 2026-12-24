// ---------- 13. Missions System & Settings UI Integration ----------
(function () {
  if (typeof G2 === 'undefined') return;

  if (!Array.isArray(G2.missionsDone)) G2.missionsDone = [];

  const MISSIONS = [
    {
      id: 'bazaar',
      title: '🛒 कुंभराज बाज़ार की सैर',
      desc: 'Drive or walk to Kumbhraj Bazaar (x < -245)',
      reward: 250,
      check: () => {
        const p = typeof state !== 'undefined' && state === 'drive' && ride ? ride.g.position : man.position;
        return p.x < -245;
      },
    },
    {
      id: 'refuel',
      title: '⛽ पेट्रोल पंप पर ईंधन भरें',
      desc: 'Refuel your vehicle at Hindustan Petroleum (-222, 58)',
      reward: 200,
      check: () => {
        const p = typeof state !== 'undefined' && state === 'drive' && ride ? ride.g.position : man.position;
        return Math.hypot(p.x - -222, p.z - 58) < 8 && G2.fuel >= 90;
      },
    },
    {
      id: 'farm',
      title: '🌾 किसान बनें (Buy & Farm)',
      desc: 'Own at least 1 farmland plot & harvest a crop',
      reward: 400,
      check: () => Array.isArray(G2.farms) && G2.farms.some((f) => f.owned) && G2.level >= 2,
    },
  ];

  window.MANPURA_MISSIONS = {
    list: MISSIONS,
    isDone: (id) => G2.missionsDone.includes(id),
  };

  setInterval(() => {
    for (const m of MISSIONS) {
      if (!G2.missionsDone.includes(m.id) && m.check()) {
        G2.missionsDone.push(m.id);
        G2.money += m.reward;
        if (typeof save === 'function') save();
        if (typeof hud === 'function') hud();
        if (typeof toast === 'function') toast(`🏆 Mission Complete: ${m.title} (+₹${m.reward})`);
        window.dispatchEvent(new CustomEvent('manpura-missions-updated'));
      }
    }
  }, 1500);
})();
