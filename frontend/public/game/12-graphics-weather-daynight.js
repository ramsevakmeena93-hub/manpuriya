// ---------- 12. Ultra-Realistic Graphics Engine, Day/Night Cycle & Weather ----------
(function () {
  if (typeof R === 'undefined' || typeof S === 'undefined' || typeof C === 'undefined') return;

  // 1. GTA IV–Style Cinematic Tone Mapping & Sharp Shadows
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 0.58;
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFSoftShadowMap;

  // Graphics Quality Presets: LOW, MEDIUM, HIGH, ULTRA
  window.MANPURA_GFX = {
    quality: localStorage.getItem('manpura-gfx') || 'HIGH',
    setQuality(q) {
      this.quality = q;
      localStorage.setItem('manpura-gfx', q);
      const dpr = window.devicePixelRatio || 1;
      if (q === 'LOW') {
        R.setPixelRatio(Math.min(dpr, 0.85));
        R.shadowMap.enabled = false;
      } else if (q === 'MEDIUM') {
        R.setPixelRatio(Math.min(dpr, 1.0));
        R.shadowMap.enabled = true;
      } else if (q === 'HIGH') {
        R.setPixelRatio(Math.min(dpr, 1.5));
        R.shadowMap.enabled = true;
      } else {
        R.setPixelRatio(Math.min(dpr, 2.0));
        R.shadowMap.enabled = true;
      }
      if (typeof toast === 'function') toast(`Graphics Quality: ${q}`);
    },
  };
  window.MANPURA_GFX.setQuality(window.MANPURA_GFX.quality);

  // 2. Dynamic Day/Night Cycle + Atmospheric Fog
  const hemi = new THREE.HemisphereLight(0x9ecbff, 0x4b5d36, 0.65);
  S.add(hemi);

  const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.15);
  sunLight.position.set(60, 80, 40);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 260;
  sunLight.shadow.camera.left = -90;
  sunLight.shadow.camera.right = 90;
  sunLight.shadow.camera.top = 90;
  sunLight.shadow.camera.bottom = -90;
  S.add(sunLight);

  // Starfield for Night
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(450 * 3);
  for (let i = 0; i < 450; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.45;
    const rad = 280;
    starPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = rad * Math.cos(phi) + 20;
    starPos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, transparent: true, opacity: 0 });
  const stars = new THREE.Points(starGeo, starMat);
  S.add(stars);

  // Vehicle Headlight (attaches to active driven vehicle at night)
  const headLight = new THREE.SpotLight(0xfff3c4, 0, 45, Math.PI / 5, 0.45, 1.2);
  const headTarget = new THREE.Object3D();
  S.add(headLight);
  S.add(headTarget);
  headLight.target = headTarget;

  // 3. Weather System: Sunny, Cloudy, Rain, Fog
  const rainCount = 900;
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 90;
    rainPos[i * 3 + 1] = Math.random() * 40;
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.PointsMaterial({ color: 0xcbe4ff, size: 0.25, transparent: true, opacity: 0.65 });
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  rainPoints.visible = false;
  S.add(rainPoints);

  window.MANPURA_ENV = {
    timeOfDay: 0.35, // 0.0 = midnight, 0.25 = sunrise, 0.5 = noon, 0.75 = sunset
    autoTime: true,
    weather: 'Sunny', // Sunny | Cloudy | Rain | Fog
    setWeather(w) {
      this.weather = w;
      rainPoints.visible = w === 'Rain';
      if (typeof toast === 'function') toast(`Weather: ${w}`);
    },
    setTimePreset(preset) {
      const map = { Morning: 0.28, Afternoon: 0.5, Sunset: 0.74, Night: 0.02 };
      if (map[preset] !== undefined) {
        this.timeOfDay = map[preset];
        if (typeof toast === 'function') toast(`Time: ${preset}`);
      }
    },
  };

  const skyDay = new THREE.Color(0x87ceeb);
  const skySunset = new THREE.Color(0xe87a4a);
  const skyNight = new THREE.Color(0x090f1c);
  const skyRain = new THREE.Color(0x52616e);
  const curSky = new THREE.Color();

  let lastT = performance.now();
  function envLoop(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000);
    lastT = now;

    const env = window.MANPURA_ENV;
    if (env.autoTime) {
      env.timeOfDay = (env.timeOfDay + dt * 0.004) % 1; // ~4 min full day cycle
    }

    const angle = (env.timeOfDay - 0.25) * Math.PI * 2;
    const sunY = Math.sin(angle);
    const sunX = Math.cos(angle);
    sunLight.position.set(sunX * 90, Math.max(-20, sunY * 90), 40);

    // Sky & lighting interpolation
    const dayFactor = Math.max(0, sunY);
    const sunsetFactor = Math.max(0, 1 - Math.abs(sunY) * 4.5);
    curSky.copy(skyNight).lerp(skyDay, Math.pow(dayFactor, 0.65));
    if (sunsetFactor > 0.05) curSky.lerp(skySunset, sunsetFactor * 0.65);
    if (env.weather === 'Rain' || env.weather === 'Cloudy') curSky.lerp(skyRain, 0.55);

    S.background = curSky;
    const fogDist = env.weather === 'Fog' ? 65 : env.weather === 'Rain' ? 120 : 240;
    if (!S.fog) S.fog = new THREE.Fog(curSky.getHex(), 25, fogDist);
    else {
      S.fog.color.copy(curSky);
      S.fog.far = fogDist;
    }

    sunLight.intensity = env.weather === 'Rain' ? dayFactor * 0.25 : dayFactor * 0.55;
    hemi.intensity = 0.1 + dayFactor * 0.2;
    starMat.opacity = Math.max(0, 1 - dayFactor * 3.5);

    // Vehicle Headlights at Night
    const isNight = dayFactor < 0.18;
    if (typeof state !== 'undefined' && state === 'drive' && typeof ride !== 'undefined' && ride && isNight) {
      const p = ride.g.position;
      const yaw = ride.g.rotation.y;
      const dirX = -ride.f * Math.cos(yaw);
      const dirZ = ride.f * Math.sin(yaw);
      headLight.position.set(p.x + dirX * 1.4, p.y + 1.2, p.z + dirZ * 1.4);
      headTarget.position.set(p.x + dirX * 18, p.y + 0.3, p.z + dirZ * 18);
      headLight.intensity = 2.4;
    } else {
      headLight.intensity = 0;
    }

    // Rain particle animation around player
    if (rainPoints.visible) {
      const center = typeof state !== 'undefined' && state === 'drive' && ride ? ride.g.position : man.position;
      rainPoints.position.set(center.x, 0, center.z);
      const pos = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        pos[i * 3 + 1] -= dt * 32;
        if (pos[i * 3 + 1] < -1) pos[i * 3 + 1] = 38;
      }
      rainGeo.attributes.position.needsUpdate = true;
    }

    requestAnimationFrame(envLoop);
  }

  requestAnimationFrame(envLoop);
})();
