// ---------- 19. Walk-In Vehicle Showroom (Car, Bike, Tractor+Trolley) & City Houses ----------
(function () {
  if (typeof S === 'undefined' || typeof THREE === 'undefined' || typeof EXTRA === 'undefined') return;

  // 1. Walk-In Vehicle Showroom near Kumbhraj Bazaar (-215, 30)
  const showGroup = new THREE.Group();
  showGroup.position.set(-215, -0.6, 30);
  S.add(showGroup);

  const wallMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const floorMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.28,
    roughness: 0.1,
  });

  // Floor, Back Wall, Side Walls, Roof
  const floor = new THREE.Mesh(new THREE.BoxGeometry(18, 0.15, 12), floorMat);
  floor.position.set(0, 0.08, 0);
  floor.receiveShadow = true;
  showGroup.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 5, 0.3), wallMat);
  backWall.position.set(0, 2.5, -5.85);
  showGroup.add(backWall);

  for (const x of [-8.85, 8.85]) {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5, 12), wallMat);
    sideWall.position.set(x, 2.5, 0);
    showGroup.add(sideWall);
  }

  const roof = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.3, 12.6), roofMat);
  roof.position.set(0, 5.1, 0);
  showGroup.add(roof);

  // Glass front with wide open entrance in center
  for (const x of [-5.8, 5.8]) {
    const glass = new THREE.Mesh(new THREE.BoxGeometry(6.0, 4.2, 0.1), glassMat);
    glass.position.set(x, 2.2, 5.85);
    showGroup.add(glass);
  }

  if (typeof sboard === 'function') {
    sboard(12, 1.8, 0, 5.8, 6.0, 0, '#0f172a', 'शेर मोटर्स · VEHICLE SHOWROOM', 'Car · Bike · Tractor & Trolley', showGroup);
  }
  if (typeof MARKS !== 'undefined') MARKS.push([-215, 30, '#38bdf8']);

  // Display 1: SUV / Car inside Showroom (left)
  const dispCar = new THREE.Group();
  dispCar.position.set(-5.2, 0.2, -1.5);
  const cBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 1.3), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.6, roughness: 0.25 }));
  cBody.position.y = 0.6;
  const cCabin = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.65, 1.15), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  cCabin.position.set(0.1, 1.25, 0);
  dispCar.add(cBody, cCabin);
  showGroup.add(dispCar);

  // Display 2: Motorcycle inside Showroom (center)
  const dispBike = new THREE.Group();
  dispBike.position.set(0, 0.2, -1.5);
  const bFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 0.35), new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.5 }));
  bFrame.position.y = 0.55;
  dispBike.add(bFrame);
  showGroup.add(dispBike);

  // Display 3: Detailed Mahindra Tractor + Farming Trolley inside Showroom (right)
  const dispTrac = new THREE.Group();
  dispTrac.position.set(5.0, 0.16, -1.5);
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc81e1e, metalness: 0.45, roughness: 0.35 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const tyreMat = new THREE.MeshLambertMaterial({ color: 0x141414 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, metalness: 0.35, roughness: 0.45 });

  // Tractor Hood & Chassis
  const tHood = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.65, 0.8), redMat);
  tHood.position.set(-1.1, 0.85, 0);
  const tExhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.85, 8), darkMat);
  tExhaust.position.set(-1.4, 1.45, 0.25);
  const tSeat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.5), darkMat);
  tSeat.position.set(-0.2, 1.05, 0);
  const tCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 1.1), redMat);
  tCanopy.position.set(-0.25, 2.05, 0);
  dispTrac.add(tHood, tExhaust, tSeat, tCanopy);

  // Tractor Rear Big Wheels & Front Wheels
  for (const z of [-0.55, 0.55]) {
    const rw = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.28, 16), tyreMat);
    rw.rotation.x = Math.PI / 2;
    rw.position.set(-0.25, 0.55, z);
    const rRim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.3, 12), rimMat);
    rRim.rotation.x = Math.PI / 2;
    rRim.position.set(-0.25, 0.55, z);
    const fw = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 14), tyreMat);
    fw.rotation.x = Math.PI / 2;
    fw.position.set(-1.65, 0.32, z * 0.85);
    dispTrac.add(rw, rRim, fw);
  }

  // Hitched Farming Trolley
  const hitch = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.12), darkMat);
  hitch.position.set(0.5, 0.45, 0);
  const trBed = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.15, 1.35), blueMat);
  trBed.position.set(1.9, 0.55, 0);
  const trSideL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.55, 0.08), blueMat);
  trSideL.position.set(1.9, 0.9, 0.64);
  const trSideR = trSideL.clone();
  trSideR.position.z = -0.64;
  dispTrac.add(hitch, trBed, trSideL, trSideR);
  for (const z of [-0.68, 0.68]) {
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.22, 14), tyreMat);
    tw.rotation.x = Math.PI / 2;
    tw.position.set(1.9, 0.38, z);
    dispTrac.add(tw);
  }
  showGroup.add(dispTrac);

  // Walk-in purchase prompts inside the showroom
  EXTRA.push({
    x: -220.2,
    z: 28.5,
    r: 2.8,
    label: () => 'Buy Mahindra Bolero / SUV (₹3,500)',
    go: () => window.MANPURA_DEALERSHIP?.buy('bolero'),
  });
  EXTRA.push({
    x: -215,
    z: 28.5,
    r: 2.5,
    label: () => 'Buy Royal Enfield Bike (₹2,000)',
    go: () => window.MANPURA_DEALERSHIP?.buy('bike_pro'),
  });
  EXTRA.push({
    x: -209.8,
    z: 28.5,
    r: 2.8,
    label: () => 'Buy Tractor + Trolley (₹4,500)',
    go: () => window.MANPURA_DEALERSHIP?.buy('tractor_pro'),
  });

  // 2. Walk-In City Houses (open doorway so player can enter inside)
  function walkInHouse(hx, hz, col) {
    const hg = new THREE.Group();
    hg.position.set(hx, -0.6, hz);
    S.add(hg);
    const wMat = new THREE.MeshLambertMaterial({ color: col });
    const f = new THREE.Mesh(new THREE.BoxGeometry(8, 0.12, 8), floorMat);
    f.position.y = 0.06;
    hg.add(f);
    const b = new THREE.Mesh(new THREE.BoxGeometry(8, 3.6, 0.25), wMat);
    b.position.set(0, 1.8, -3.9);
    hg.add(b);
    for (const x of [-3.9, 3.9]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.6, 8), wMat);
      s.position.set(x, 1.8, 0);
      hg.add(s);
    }
    // Front wall with open doorway
    for (const x of [-2.5, 2.5]) {
      const fw = new THREE.Mesh(new THREE.BoxGeometry(3, 3.6, 0.25), wMat);
      fw.position.set(x, 1.8, 3.9);
      hg.add(fw);
    }
    const r = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.25, 8.4), roofMat);
    r.position.set(0, 3.7, 0);
    hg.add(r);
  }

  walkInHouse(-235, 22, 0xf1e2b8);
  walkInHouse(-250, 22, 0xdbeafe);
})();
