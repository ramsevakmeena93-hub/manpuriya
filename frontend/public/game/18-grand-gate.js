// ---------- 18. Grand Indian Entrance Gate (शुभ लाभ) ----------
(function () {
  if (typeof S === 'undefined' || typeof THREE === 'undefined' || typeof sboard === 'undefined') return;

  const gateGroup = new THREE.Group();
  gateGroup.position.set(13.65, -0.6, 27.3);
  S.add(gateGroup);

  const creamMat = new THREE.MeshLambertMaterial({ color: 0xefe3c8 });
  const brownMat = new THREE.MeshLambertMaterial({ color: 0x7c5836 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.7, roughness: 0.3 });
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xffd27d });
  const plantMat = new THREE.MeshLambertMaterial({ color: 0x2e6f32 });

  // Left & Right Main Pillars
  for (const x of [-2.4, 2.4]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.6, 0.8), creamMat);
    pillar.position.set(x, 1.8, 0);
    pillar.castShadow = true;
    gateGroup.add(pillar);

    // Warm wall sconce lights (front & back)
    for (const z of [0.45, -0.45]) {
      const sconce = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.12), lightMat);
      sconce.position.set(x, 2.4, z);
      gateGroup.add(sconce);
    }
  }

  // Ornate Roof Overhang
  const roofBase = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.45, 1.6), brownMat);
  roofBase.position.set(0, 3.8, 0);
  roofBase.castShadow = true;
  gateGroup.add(roofBase);

  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.15, 1.7), goldMat);
  roofTrim.position.set(0, 4.08, 0);
  gateGroup.add(roofTrim);

  // Top "शुभ लाभ" Plaque (visible from both outside & inside courtyard)
  sboard(2.4, 0.65, 0, 3.35, 0.48, 0, '#6a4526', '॥ शुभ लाभ ॥', '', gateGroup);
  sboard(2.4, 0.65, 0, 3.35, -0.48, Math.PI, '#6a4526', '॥ शुभ लाभ ॥', '', gateGroup);

  // Left & Right Side Walls with "शुभ" and "लाभ" + Planter Beds
  for (const [x, txt] of [[-4.8, 'शुभ'], [4.8, 'लाभ']]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.6, 0.4), creamMat);
    wall.position.set(x, 1.3, 0);
    wall.castShadow = true;
    gateGroup.add(wall);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 0.08), brownMat);
    frame.position.set(x, 1.5, 0.22);
    gateGroup.add(frame);

    sboard(2.2, 0.9, x, 1.5, 0.3, 0, '#6a4526', txt, '', gateGroup);
    sboard(2.2, 0.9, x, 1.5, -0.3, Math.PI, '#6a4526', txt, '', gateGroup);

    // Planter box & green bushes
    const planter = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, 0.7), brownMat);
    planter.position.set(x, 0.22, 0.55);
    gateGroup.add(planter);

    for (let bx = -1.2; bx <= 1.2; bx += 0.6) {
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), plantMat);
      bush.position.set(x + bx, 0.55, 0.55);
      gateGroup.add(bush);
    }
  }
})();
