import RAPIER from "https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.19.3/rapier.es.js";
import * as THREE from "https://esm.sh/three@0.180.0";

(() => {
  const app = window.WWEApp;
  if (!app) return;

  let ready = false;
  let world = null;
  const proxies = new Map();
  const memberProxies = new Map();
  let lastStep = performance.now();

  async function init() {
    await RAPIER.init();
    world = new RAPIER.World({ x: 0, y: 0, z: 0 });
    ready = true;
    app.rapierPhysics = {
      ready: true,
      getProxy,
      syncProxy,
      getMemberProxy,
      syncMember,
      step,
      reset
    };
    document.dispatchEvent(new CustomEvent("wwe-rapier-ready"));
  }

  function getMemberProxy(id, a, b, radius = .07) {
    if (!ready || !world) return null;
    if (memberProxies.has(id)) return memberProxies.get(id);
    const va = { x:a.x,y:a.y,z:a.z };
    const vb = { x:b.x,y:b.y,z:b.z };
    const mid = {
      x:(va.x+vb.x)*.5,
      y:(va.y+vb.y)*.5,
      z:(va.z+vb.z)*.5
    };
    const body = world.createRigidBody(
      RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(mid.x, mid.y, mid.z)
    );
    const len = Math.hypot(vb.x-va.x, vb.y-va.y, vb.z-va.z);
    world.createCollider(
      RAPIER.ColliderDesc.capsule(Math.max(.02,(len-radius*2)/2),radius)
        .setSensor(false)
        .setFriction(.55),
      body
    );
    const proxy = { id, body, radius };
    memberProxies.set(id, proxy);
    return proxy;
  }

  function syncMember(proxy, a, b) {
    if (!proxy || !ready) return;
    const va = new THREE.Vector3(a.x,a.y,a.z);
    const vb = new THREE.Vector3(b.x,b.y,b.z);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    if (len < .001) {
      proxy.body.setNextKinematicTranslation({ x:a.x,y:a.y,z:a.z });
      proxy.body.setNextKinematicRotation({ x:0,y:0,z:0,w:1 });
      return;
    }
    const mid = va.clone().add(vb).multiplyScalar(.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0,1,0),
      dir.normalize()
    );
    proxy.body.setNextKinematicTranslation({ x:mid.x,y:mid.y,z:mid.z });
    proxy.body.setNextKinematicRotation({ x:quat.x,y:quat.y,z:quat.z,w:quat.w });
  }

  function getProxy(id, x = 0, z = 0) {
    if (!ready || !world) return null;
    if (proxies.has(id)) return proxies.get(id);

    const body = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(x, .45, z)
        .setGravityScale(0)
        .lockRotations()
    );
    world.createCollider(
      RAPIER.ColliderDesc.capsule(.32, .27)
        .setFriction(.55)
        .setRestitution(.03),
      body
    );

    const proxy = { id, body, targetX: x, targetZ: z, lastX: x, lastZ: z };
    proxies.set(id, proxy);
    return proxy;
  }

  function syncProxy(proxy, targetX, targetZ) {
    if (!proxy || !ready) return null;
    const now = performance.now();
    const dt = Math.max(.016, Math.min(.2, (now - lastStep) / 1000));
    const position = proxy.body.translation();
    const vx = (targetX - position.x) / dt;
    const vz = (targetZ - position.z) / dt;

    proxy.body.setLinvel({
      x: Math.max(-7, Math.min(7, vx)),
      y: 0,
      z: Math.max(-7, Math.min(7, vz))
    }, true);
    proxy.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
    proxy.targetX = targetX;
    proxy.targetZ = targetZ;

    return position;
  }

  function step() {
    if (!ready || !world) return;
    world.step();
    lastStep = performance.now();
  }

  function reset(prefix = "") {
    if (!ready || !world) return;
    const matches = (id) => {
      if (!prefix) return true;
      const value = String(id);
      return value === prefix || value.startsWith(`${prefix}-`) || value.includes(`:${prefix}:`);
    };
    for (const [id, proxy] of [...proxies.entries()]) {
      if (!matches(id)) continue;
      try { world.removeRigidBody(proxy.body); } catch (_) { /* ignore */ }
      proxies.delete(id);
    }
    for (const [id, proxy] of [...memberProxies.entries()]) {
      if (!matches(id)) continue;
      try { world.removeRigidBody(proxy.body); } catch (_) { /* ignore */ }
      memberProxies.delete(id);
    }
    lastStep = performance.now();
  }

  init().catch(() => {
    app.rapierPhysics = {
      ready: false,
      getProxy: () => null,
      syncProxy: () => null,
      getMemberProxy: () => null,
      syncMember: () => {},
      step: () => {},
      reset: () => {}
    };
    document.dispatchEvent(new CustomEvent("wwe-rapier-failed"));
  });
})();
