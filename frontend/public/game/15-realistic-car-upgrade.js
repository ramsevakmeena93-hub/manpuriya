// ---------- 15. Realistic 3D Car/SUV Model Upgrade ----------
(function () {
  if (typeof car === 'undefined' || typeof THREE === 'undefined') return;

  // Upgrade existing car with realistic metallic paint, clearcoat, grille, LED lights, mirrors & alloy rims
  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b365d,
    metalness: 0.65,
    roughness: 0.22,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x111a24,
    metalness: 0.1,
    roughness: 0.05,
    transparent: true,
    opacity: 0.72,
    clearcoat: 1.0,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xd8dde6,
    metalness: 0.9,
    roughness: 0.15,
  });
  const ledWhite = new THREE.MeshBasicMaterial({ color: 0xfff8e0 });
  const ledRed = new THREE.MeshBasicMaterial({ color: 0xff1e1e });

  const detailGroup = new THREE.Group();
  car.add(detailGroup);

  // Sculpted Hood & Roof Rails
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 1.56), paintMat);
  hood.position.set(-1.12, 1.06, 0);
  hood.rotation.z = 0.08;
  detailGroup.add(hood);

  for (const z of [-0.68, 0.68]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.06), chromeMat);
    rail.position.set(0.18, 1.88, z);
    detailGroup.add(rail);
  }

  // Front Chrome Grille
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 1.05), chromeMat);
  grille.position.set(-1.78, 0.78, 0);
  detailGroup.add(grille);

  // Tinted Windshield
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 1.48), glassMat);
  windshield.position.set(-0.62, 1.48, 0);
  windshield.rotation.z = 0.32;
  detailGroup.add(windshield);

  // Side Mirrors
  for (const z of [-0.92, 0.92]) {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.22), paintMat);
    mirror.position.set(-0.55, 1.24, z);
    detailGroup.add(mirror);
  }

  // Glowing LED Headlights & Taillights
  for (const z of [-0.62, 0.62]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.28), ledWhite);
    hl.position.set(-1.78, 0.82, z);
    detailGroup.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.22), ledRed);
    tl.position.set(1.78, 0.88, z);
    detailGroup.add(tl);
  }

  // Indian Number Plate (MP 08 MP 2026)
  const plateCanvas = document.createElement('canvas');
  plateCanvas.width = 256;
  plateCanvas.height = 64;
  const ctx = plateCanvas.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 58);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MP 08 MP 2026', 128, 34);
  const plateTex = new THREE.CanvasTexture(plateCanvas);
  const plateMat = new THREE.MeshBasicMaterial({ map: plateTex });

  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.14), plateMat);
  frontPlate.position.set(-1.81, 0.46, 0);
  frontPlate.rotation.y = -Math.PI / 2;
  detailGroup.add(frontPlate);

  const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.14), plateMat);
  rearPlate.position.set(1.81, 0.56, 0);
  rearPlate.rotation.y = Math.PI / 2;
  detailGroup.add(rearPlate);
})();
