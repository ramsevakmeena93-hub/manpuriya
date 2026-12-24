// ---------- 16. GLTF / GLB External 3D Asset Loader ----------
// Drop optional .glb files into frontend/public/assets/models/vehicles/ (car.glb, tractor.glb)
// to replace vehicle meshes if desired.
(function () {
  if (typeof THREE === 'undefined' || !THREE.GLTFLoader) return;
  const loader = new THREE.GLTFLoader();

  function tryReplace(targetGroup, url, scale = 1) {
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        if (!res.ok) return;
        loader.load(url, (gltf) => {
          targetGroup.clear();
          const model = gltf.scene;
          model.scale.setScalar(scale);
          model.traverse((n) => {
            if (n.isMesh) {
              n.castShadow = true;
              n.receiveShadow = true;
            }
          });
          targetGroup.add(model);
        });
      })
      .catch(() => {});
  }

  if (typeof car !== 'undefined') tryReplace(car, '/assets/models/vehicles/car.glb', 1);
  if (typeof tr !== 'undefined') tryReplace(tr, '/assets/models/vehicles/tractor.glb', 1);
})();
