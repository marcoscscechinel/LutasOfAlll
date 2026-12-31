((app) => {
  /* ============================================================
     Animação 3D dos golpes (Canvas 2D com projeção em perspectiva)
     - Sem bibliotecas externas: câmera, ringue e lutadores são
       projetados em 3D de verdade (x, y, z) com perspectiva.
     - Coreografias distintas por tipo de golpe.
     - Controles: Play/Pausar, Repetir, Voltar, barra do tempo,
       velocidade e arrastar para girar a câmera.
     ============================================================ */

  const PI = Math.PI;
  const TAU = PI * 2;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (k) => {
    const x = clamp(k, 0, 1);
    return x * x * (3 - 2 * x);
  };

  /* ---------------- Vetores e câmera 3D ---------------- */

  const vec = (x, y, z) => ({ x, y, z });
  const add = (a, b) => vec(a.x + b.x, a.y + b.y, a.z + b.z);
  const sub = (a, b) => vec(a.x - b.x, a.y - b.y, a.z - b.z);
  const scale = (a, k) => vec(a.x * k, a.y * k, a.z * k);
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  const cross = (a, b) => vec(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  const length = (a) => Math.hypot(a.x, a.y, a.z);
  const normalize = (a) => {
    const len = length(a) || 1;
    return vec(a.x / len, a.y / len, a.z / len);
  };
  const rotX = (p, a) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return vec(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  };
  const rotY = (p, a) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return vec(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  };
  const rotZ = (p, a) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return vec(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
  };

  function cameraBasis(cam) {
    const azimuth = Number(cam.azimuth) || 0;
    const elevation = clamp(Number(cam.elevation) || 0.34, 0.06, 1.35);
    const distance = Math.max(1.5, Number(cam.distance) || 6.8);
    const target = vec(Number(cam.target?.x) || 0, Number(cam.target?.y) || 0.95, Number(cam.target?.z) || 0);
    const cosEl = Math.cos(elevation);
    const position = add(target, vec(
      Math.sin(azimuth) * cosEl * distance,
      Math.sin(elevation) * distance,
      Math.cos(azimuth) * cosEl * distance
    ));
    const forward = normalize(sub(target, position));
    const worldUp = vec(0, 1, 0);
    let right = cross(forward, worldUp);
    if (length(right) < 0.0001) right = vec(1, 0, 0);
    right = normalize(right);
    const up = normalize(cross(right, forward));
    return { position, forward, right, up, target, fov: Number(cam.fov) || 42 };
  }

  function projectWithBasis(point, basis, width, height) {
    const rel = sub(point, basis.position);
    const cameraZ = dot(rel, basis.forward);
    if (cameraZ <= 0.08) return null;
    const cameraX = dot(rel, basis.right);
    const cameraY = dot(rel, basis.up);
    const focal = (0.5 * height) / Math.tan((basis.fov * PI / 180) / 2);
    return {
      x: width / 2 + (cameraX * focal) / cameraZ,
      y: height / 2 - (cameraY * focal) / cameraZ,
      z: cameraZ,
      scale: focal / cameraZ
    };
  }

  function projectPoint(point, camera, width, height) {
    return projectWithBasis(point, cameraBasis(camera), width, height);
  }

  /* ---------------- Poses e esqueleto 3D ---------------- */

  const POSE_DEFAULTS = {
    x: 0, y: 0.95, z: 0, yaw: PI / 2, tilt: 0, roll: 0,
    armL: [0.25, 0.28, 0.35], armR: [0.25, 0.28, 0.35],
    legL: [0.04, 0.09, 0.12], legR: [0.04, 0.09, 0.12]
  };

  function makePose(overrides = {}) {
    return Object.assign({}, POSE_DEFAULTS, overrides);
  }

  function lerpPose(a, b, k) {
    const mixArr = (left, right) => [lerp(left[0], right[0], k), lerp(left[1], right[1], k), lerp(left[2], right[2], k)];
    return {
      x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k),
      yaw: lerp(a.yaw, b.yaw, k), tilt: lerp(a.tilt, b.tilt, k), roll: lerp(a.roll, b.roll, k),
      armL: mixArr(a.armL, b.armL), armR: mixArr(a.armR, b.armR),
      legL: mixArr(a.legL, b.legL), legR: mixArr(a.legR, b.legR)
    };
  }

  function comboLimbDir(pitch, out, side) {
    const cp = Math.cos(out);
    return vec(side * Math.sin(out), -cp * Math.cos(pitch), cp * Math.sin(pitch));
  }

  function comboLimbDirWithOut(pitch, out, side) {
    const cp = Math.cos(pitch);
    const s = Math.min(1, Math.abs(out));
    return vec(side * Math.sin(s) * cp, -Math.sqrt(Math.max(0.0001, 1 - Math.sin(s) * Math.sin(s) * cp * cp)) * cp / Math.max(0.2, Math.abs(cp)), Math.sin(pitch) * Math.cos(out));
  }

  function transformBodyPoint(local, pose) {
    let p = rotZ(local, pose.roll);
    p = rotX(p, pose.tilt);
    p = rotY(p, pose.yaw);
    return add(p, vec(pose.x, pose.y, pose.z));
  }

  const BODY = {
    shoulderY: 0.54, shoulderX: 0.22, headY: 0.79, headR: 0.17,
    hipX: 0.12, upperArm: 0.34, forearm: 0.32, thigh: 0.46, shin: 0.46, foot: 0.2
  };

  function buildRig(pose) {
    const p = makePose(pose);
    const local = {};
    local.pelvis = vec(0, 0, 0);
    local.chest = vec(0, 0.44, 0);
    local.neck = vec(0, BODY.shoulderY + 0.08, 0);
    local.head = vec(0, BODY.headY, 0);
    local.shoulderL = vec(-BODY.shoulderX, BODY.shoulderY, 0);
    local.shoulderR = vec(BODY.shoulderX, BODY.shoulderY, 0);
    local.hipL = vec(-BODY.hipX, 0, 0);
    local.hipR = vec(BODY.hipX, 0, 0);

    [["armL", "shoulderL", -1], ["armR", "shoulderR", 1]].forEach(([key, origin, side]) => {
      const [pitch, out, elbow] = p[key];
      const upper = comboLimbDir(pitch, out, side * 0.55);
      const fore = comboLimbDir(pitch + elbow, out * 0.8, side * 0.2);
      local[key + "Elbow"] = add(local[origin], scale(upper, BODY.upperArm));
      local[key + "Hand"] = add(local[key + "Elbow"], scale(fore, BODY.forearm));
    });

    [["legL", "hipL", -1], ["legR", "hipR", 1]].forEach(([key, origin, side]) => {
      const [pitch, out, knee] = p[key];
      const thigh = comboLimbDir(pitch, out, side);
      const shin = comboLimbDir(pitch - knee, out * 0.65, side);
      const kneePos = add(local[origin], scale(thigh, BODY.thigh));
      const ankle = add(kneePos, scale(shin, BODY.shin));
      const toeLocal = add(ankle, vec(0, 0, BODY.foot));
      local[key + "Knee"] = kneePos;
      local[key + "Ankle"] = ankle;
      local[key + "Toe"] = toeLocal;
    });

    const world = {};
    Object.keys(local).forEach((key) => { world[key] = transformBodyPoint(local[key], p); });
    world.ground = vec(p.x, 0.015, p.z);
    return world;
  }

  /* ---------------- Coreografias ---------------- */

  const A_BASE = {
    x: -1.25, y: 0.95, z: 0, yaw: PI / 2, tilt: 0.07, roll: 0,
    armL: [0.72, 0.32, 1.2], armR: [0.82, 0.36, 1.15],
    legL: [0.12, 0.12, 0.22], legR: [-0.08, 0.12, 0.18]
  };
  const D_BASE = {
    x: 1.2, y: 0.95, z: 0, yaw: -PI / 2, tilt: 0.05, roll: 0,
    armL: [0.66, 0.3, 1.2], armR: [0.72, 0.3, 1.15],
    legL: [0.1, 0.12, 0.2], legR: [-0.06, 0.12, 0.18]
  };
  const A = (o = {}) => Object.assign({}, A_BASE, o);
  const D = (o = {}) => Object.assign({}, D_BASE, o);

  function lyingBack(x = 0.6, z = 0, yaw = -PI / 2, o = {}) {
    return Object.assign({
      x, y: 0.27, z, yaw, tilt: -PI / 2, roll: 0,
      armL: [-0.1, 1.05, 0.5], armR: [0.1, 0.95, 0.65],
      legL: [0.16, 0.18, 0.32], legR: [0.04, 0.14, 0.16]
    }, o);
  }
  function lyingFace(x = 0.6, z = 0, yaw = -PI / 2, o = {}) {
    return Object.assign({
      x, y: 0.26, z, yaw, tilt: PI / 2, roll: 0,
      armL: [0.25, 1.1, 0.4], armR: [0.2, 1.0, 0.5],
      legL: [0.08, 0.15, 0.15], legR: [-0.04, 0.14, 0.1]
    }, o);
  }
  function bentOver(x = 0.3, z = 0, yaw = -PI / 2, o = {}) {
    return Object.assign({
      x, y: 0.82, z, yaw, tilt: 1.02, roll: 0,
      armL: [0.95, 0.25, 0.65], armR: [0.95, 0.25, 0.65],
      legL: [0.5, 0.16, 0.85], legR: [0.38, 0.16, 0.78]
    }, o);
  }
  function crouchA(x, y, o = {}) {
    return A(Object.assign({
      x, y, tilt: 0.42,
      armL: [-0.6, 0.35, 1.25], armR: [-0.65, 0.35, 1.2],
      legL: [0.75, 0.2, 1.25], legR: [-0.35, 0.18, 1.1]
    }, o));
  }
  function kneelA(x, y = 0.7, o = {}) {
    return A(Object.assign({
      x, y, tilt: 0.28,
      armL: [0.35, 0.3, 0.65], armR: [0.4, 0.3, 0.6],
      legL: [1.15, 0.18, 1.95], legR: [0.3, 0.16, 2.0]
    }, o));
  }
  function seatA(x, y = 0.62, o = {}) {
    return A(Object.assign({
      x, y, tilt: 0.15,
      armL: [0.4, 0.35, 0.8], armR: [0.45, 0.35, 0.75],
      legL: [1.35, 0.25, 1.5], legR: [1.25, 0.22, 1.55]
    }, o));
  }

  const CAM_DEFAULT = { azimuth: -0.16, elevation: 0.34, distance: 6.9, targetY: 0.95 };
  const CAM_HIGH = { azimuth: -0.2, elevation: 0.27, distance: 7.7, targetY: 1.2 };
  const CAM_CLOSE = { azimuth: -0.28, elevation: 0.46, distance: 5.5, targetY: 0.72 };

  function buildSpear() {
    return {
      duration: 2.9, impactAt: 0.47, impactPos: [0.9, 0.95, 0], impactStrength: 1, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: os dois lutadores se encaram", att: crouchA(-1.55, 0.88, { tilt: 0.25 }), def: D({}) },
        { t: 0.18, phase: "O atacante se abaixa e engata a corrida", att: crouchA(-1.3, 0.8, { tilt: 0.55, armL: [-0.95, 0.3, 1.35], armR: [-0.95, 0.3, 1.35] }), def: D({ x: 1.15 }) },
        { t: 0.42, phase: "Corrida em alta velocidade!", att: A({ x: 0.45, y: 0.82, tilt: 0.62, armL: [0.75, 0.2, 1.75], armR: [0.75, 0.2, 1.75], legL: [0.7, 0.1, 0.9], legR: [-0.7, 0.1, 0.6] }), def: D({ x: 1.05, tilt: 0.15, armL: [0.9, 0.6, 1.3], armR: [0.9, 0.6, 1.3] }) },
        { t: 0.47, phase: "Impacto do Spear!", att: A({ x: 0.82, y: 0.8, tilt: 0.78, armL: [0.8, 0.15, 1.8], armR: [0.8, 0.15, 1.8], legL: [0.85, 0.12, 1.1], legR: [-0.6, 0.12, 0.7] }), def: lyingBack(1.45, 0, -PI / 2, { y: 0.55, tilt: -1.05, armL: [0.9, 1.2, 0.5], armR: [1.0, 1.1, 0.4], legL: [0.7, 0.25, 0.6], legR: [0.4, 0.2, 0.5] }) },
        { t: 0.66, phase: "O Spear derruba o adversário com força total", att: A({ x: 1.0, y: 0.66, tilt: 0.95, armL: [0.65, 0.15, 1.9], armR: [0.65, 0.15, 1.9], legL: [0.9, 0.16, 1.6], legR: [-0.2, 0.16, 1.2] }), def: lyingBack(1.88, 0, -PI / 2, { y: 0.27, tilt: -1.52, armL: [0.6, 1.25, 0.5], armR: [0.5, 1.15, 0.55], legL: [0.55, 0.24, 0.7], legR: [0.25, 0.2, 0.45] }) },
        { t: 0.86, phase: "Cobertura!", att: A({ x: 1.03, y: 0.72, tilt: 0.72, armL: [0.9, 0.25, 0.75], armR: [0.9, 0.25, 0.75], legL: [0.85, 0.2, 1.55], legR: [0.2, 0.18, 1.65] }), def: lyingBack(1.95, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "O árbitro conta até três", att: kneelA(1.03, 0.7, { tilt: 0.4 }), def: lyingBack(1.95, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildCutter() {
    return {
      duration: 2.8, impactAt: 0.56, impactPos: [0.55, 0.55, 0], impactStrength: 1.05, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: o atacante estuda o adversário", att: A({ x: -1.15 }), def: D({ x: 0.75 }) },
        { t: 0.24, phase: "O atacante avança e engancha a cabeça", att: A({ x: -0.4, y: 0.95, tilt: 0.18, armL: [1.25, 0.12, 0.55], armR: [0.7, 0.4, 1.0], legL: [0.45, 0.12, 0.45], legR: [-0.3, 0.12, 0.35] }), def: D({ x: 0.55, tilt: 0.15 }) },
        { t: 0.4, phase: "Ele gira o corpo e puxa o rival para o alto", att: A({ x: 0.02, y: 1.02, tilt: -0.16, yaw: PI / 2 - 0.25, armL: [1.4, 0.15, 1.25], armR: [0.65, 0.55, 0.6], legL: [0.35, 0.14, 0.35], legR: [-0.25, 0.14, 0.3] }), def: bentOver(0.32, 0, -PI / 2, { y: 0.86, tilt: 0.86 }) },
        { t: 0.56, phase: "Impacto do Cutter: rosto contra a lona!", att: A({ x: 0.16, y: 0.8, tilt: 0.58, yaw: PI / 2 - 0.5, armL: [1.15, 0.2, 1.55], armR: [0.45, 0.75, 0.55], legL: [0.75, 0.18, 1.15], legR: [-0.05, 0.18, 0.9] }), def: lyingFace(0.72, 0.05, -PI / 2, { y: 0.25, tilt: 1.52, armL: [0.6, 1.25, 0.5], armR: [0.65, 1.15, 0.45] }) },
        { t: 0.8, phase: "O oponente fica caído e o atacante se levanta", att: A({ x: 0.22, y: 0.88, tilt: 0.3, yaw: PI / 2 - 0.15, armL: [0.55, 0.35, 0.7], armR: [0.6, 0.35, 0.65], legL: [0.4, 0.14, 0.45], legR: [-0.15, 0.14, 0.3] }), def: lyingFace(0.86, 0.05, -PI / 2, { y: 0.25 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.32, 0.72, { tilt: 0.35, yaw: PI / 2 - 0.1 }), def: lyingFace(0.9, 0.05, -PI / 2, { y: 0.25 }) }
      ]
    };
  }

  function buildStomp() {
    return {
      duration: 2.9, impactAt: 0.58, impactPos: [0.55, 0.65, 0], impactStrength: 1.15, cam: CAM_HIGH,
      keys: [
        { t: 0, phase: "O adversário está caído; o atacante sobe nas cordas", att: A({ x: -0.55, y: 0.95, tilt: 0.12 }), def: bentOver(0.95, 0, -PI / 2, { y: 0.55, tilt: 1.25, armL: [1.2, 0.45, 0.2], armR: [1.2, 0.45, 0.2], legL: [0.9, 0.25, 1.8], legR: [0.6, 0.25, 1.7] }) },
        { t: 0.24, phase: "O atacante alcança o topo da terceira corda", att: A({ x: -0.2, y: 1.72, tilt: 0.25, armL: [0.4, 0.8, 0.9], armR: [0.4, 0.8, 0.9], legL: [0.85, 0.2, 1.3], legR: [0.25, 0.2, 1.15] }), def: bentOver(0.95, 0, -PI / 2, { y: 0.52, tilt: 1.3 }) },
        { t: 0.44, phase: "Ele salta no ar!", att: A({ x: 0.28, y: 2.08, tilt: 0.1, armL: [0.2, 1.05, 0.65], armR: [0.2, 1.05, 0.65], legL: [0.55, 0.14, 1.35], legR: [-0.1, 0.14, 1.2] }), def: bentOver(0.95, 0, -PI / 2, { y: 0.5, tilt: 1.34 }) },
        { t: 0.58, phase: "Stomp! Os dois pés acertam o oponente", att: A({ x: 0.52, y: 1.03, tilt: 0.2, armL: [0.15, 0.9, 0.5], armR: [0.15, 0.9, 0.5], legL: [0.06, 0.05, 0.12], legR: [-0.04, 0.05, 0.12] }), def: lyingFace(1.0, 0, -PI / 2, { y: 0.25, tilt: 1.56, armL: [0.75, 1.35, 0.3], armR: [0.65, 1.25, 0.35], legL: [0.3, 0.3, 0.4], legR: [-0.1, 0.28, 0.3] }) },
        { t: 0.78, phase: "O atacante desce e o rival permanece imóvel", att: A({ x: 0.25, y: 0.92, tilt: 0.2, armL: [0.3, 0.4, 0.5], armR: [0.3, 0.4, 0.5], legL: [0.4, 0.14, 0.4], legR: [-0.1, 0.14, 0.3] }), def: lyingFace(1.0, 0, -PI / 2, { y: 0.25 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.3, 0.7, { tilt: 0.38 }), def: lyingFace(1.02, 0, -PI / 2, { y: 0.25 }) }
      ]
    };
  }

  function buildKick() {
    return {
      duration: 2.5, impactAt: 0.5, impactPos: [0.65, 1.55, 0], impactStrength: 1, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: o atacante mede a distância", att: A({ x: -1.05 }), def: D({ x: 1.05 }) },
        { t: 0.24, phase: "Ele encaixa a perna e parte para o chute", att: A({ x: -0.25, y: 0.95, tilt: 0.16, armL: [0.5, 0.75, 0.8], armR: [-0.25, 0.55, 0.7], legL: [0.2, 0.08, 0.2], legR: [-0.72, 0.06, 0.95] }), def: D({ x: 0.92, tilt: 0.1 }) },
        { t: 0.5, phase: "Impacto do chute no queixo!", att: A({ x: 0.18, y: 0.95, tilt: -0.34, armL: [0.35, 1.2, 0.4], armR: [-0.65, 0.95, 0.5], legL: [0.12, 0.06, 0.16], legR: [1.5, 0.1, 0.12] }), def: D({ x: 0.9, y: 0.92, tilt: -0.42, armL: [1.0, 1.05, 0.3], armR: [0.9, 0.95, 0.35], legL: [0.35, 0.18, 0.5], legR: [-0.15, 0.15, 0.35] }) },
        { t: 0.7, phase: "O adversário cai para trás", att: A({ x: 0.12, y: 0.93, tilt: -0.12, armL: [0.45, 0.6, 0.8], armR: [0.3, 0.5, 0.8], legL: [0.2, 0.12, 0.25], legR: [0.05, 0.12, 0.2] }), def: lyingBack(1.45, 0, -PI / 2, { y: 0.55, tilt: -1.0, armL: [0.75, 1.2, 0.4], armR: [0.65, 1.1, 0.4], legL: [0.5, 0.2, 0.5], legR: [0.25, 0.18, 0.4] }) },
        { t: 0.86, phase: "O golpe se completa", att: A({ x: 0.1, y: 0.95, tilt: 0.08 }), def: lyingBack(1.88, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.55, 0.7, { tilt: 0.35 }), def: lyingBack(1.92, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildStrike(kind = "strike") {
    const isPunch = kind === "punch";
    return {
      duration: 2.4, impactAt: 0.5, impactPos: [0.45, 1.5, 0], impactStrength: isPunch ? 1.1 : 0.95, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: o atacante se posiciona", att: A({ x: -1.0 }), def: D({ x: 0.95 }) },
        { t: 0.25, phase: "O atacante arma o braço", att: A({ x: -0.25, tilt: 0.12, yaw: PI / 2 + (isPunch ? 0.3 : 0.45), armR: [-0.65, 0.95, 1.4], armL: [0.95, 0.35, 1.1], legL: [0.4, 0.12, 0.45], legR: [-0.3, 0.12, 0.3] }), def: D({ x: 0.82, tilt: 0.08 }) },
        { t: 0.5, phase: isPunch ? "Impacto do soco!" : "Impacto do golpe!", att: A({ x: 0.12, tilt: isPunch ? 0.36 : 0.28, yaw: PI / 2 - (isPunch ? 0.45 : 0.55), armR: isPunch ? [1.55, 0.12, 0.08] : [1.42, 1.05, 0.35], armL: [-0.45, 0.75, 0.75], legL: [0.55, 0.14, 0.55], legR: [-0.4, 0.14, 0.35] }), def: D({ x: 0.8, y: 0.92, tilt: -0.38, yaw: -PI / 2 + 0.25, armL: [0.95, 1.1, 0.35], armR: [0.85, 1.0, 0.3], legL: [0.35, 0.18, 0.5], legR: [-0.12, 0.15, 0.3] }) },
        { t: 0.72, phase: "O adversário cambaleia e cai", att: A({ x: 0.05, y: 0.94, tilt: 0.14, yaw: PI / 2 - 0.2, armR: [0.55, 0.45, 0.9], armL: [0.3, 0.5, 0.8], legL: [0.2, 0.12, 0.25], legR: [-0.1, 0.12, 0.2] }), def: lyingBack(1.38, 0, -PI / 2, { y: 0.56, tilt: -1.02, armL: [0.8, 1.2, 0.4], armR: [0.75, 1.1, 0.4], legL: [0.6, 0.22, 0.6], legR: [0.3, 0.2, 0.4] }) },
        { t: 0.88, phase: "O golpe se completa", att: A({ x: 0.02, y: 0.95, tilt: 0.08 }), def: lyingBack(1.8, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.42, 0.7, { tilt: 0.35 }), def: lyingBack(1.86, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildAerial() {
    return {
      duration: 3.0, impactAt: 0.58, impactPos: [0.55, 0.55, 0], impactStrength: 1.05, cam: CAM_HIGH,
      keys: [
        { t: 0, phase: "O atacante sobe no canto do ringue", att: A({ x: -0.95, y: 0.95, tilt: 0.2 }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.28, phase: "Ele se equilibra no topo da terceira corda", att: A({ x: -0.95, y: 2.02, tilt: 0.16, armL: [0.35, 0.75, 0.8], armR: [0.35, 0.75, 0.8], legL: [0.75, 0.18, 1.25], legR: [0.25, 0.18, 1.1] }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.44, phase: "Salto aéreo!", att: A({ x: -0.18, y: 2.38, tilt: 0.95, armL: [1.25, 0.2, 0.25], armR: [1.25, 0.2, 0.25], legL: [0.35, 0.16, 0.9], legR: [-0.15, 0.16, 0.75] }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.58, phase: "Impacto do golpe aéreo!", att: A({ x: 0.52, y: 1.18, tilt: 1.36, armL: [1.35, 0.22, 0.3], armR: [1.35, 0.22, 0.3], legL: [-0.15, 0.16, 0.35], legR: [-0.28, 0.16, 0.28] }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.22, armL: [0.2, 1.35, 0.25], armR: [0.2, 1.3, 0.25], legL: [0.3, 0.3, 0.45], legR: [0.2, 0.28, 0.35] }) },
        { t: 0.76, phase: "O atacante rola para o lado após o impacto", att: A({ x: 0.85, y: 0.68, tilt: 0.95, armL: [0.7, 0.5, 1.0], armR: [0.7, 0.5, 1.0], legL: [0.9, 0.25, 1.5], legR: [0.5, 0.22, 1.3] }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.9, phase: "Cobertura!", att: kneelA(0.95, 0.7, { tilt: 0.4, yaw: PI / 2 + 0.5 }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Contagem do árbitro", att: kneelA(0.95, 0.7, { tilt: 0.42, yaw: PI / 2 + 0.5 }), def: lyingBack(0.62, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildSplash() {
    return {
      duration: 2.8, impactAt: 0.56, impactPos: [0.52, 0.45, 0], impactStrength: 1.1, cam: CAM_HIGH,
      keys: [
        { t: 0, phase: "O adversário está caído no centro do ringue", att: A({ x: -0.8, y: 0.95, tilt: 0.2 }), def: lyingBack(0.55, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.24, phase: "O atacante pega impulso e decola", att: A({ x: -0.5, y: 1.62, tilt: 0.35, armL: [0.8, 0.9, 0.6], armR: [0.8, 0.9, 0.6], legL: [0.6, 0.2, 1.2], legR: [0.1, 0.2, 1.0] }), def: lyingBack(0.55, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.42, phase: "Ele voa sobre o ringue!", att: A({ x: 0.02, y: 2.3, tilt: 0.82, armL: [1.15, 0.75, 0.25], armR: [1.15, 0.75, 0.25], legL: [0.45, 0.2, 0.9], legR: [0.15, 0.2, 0.8] }), def: lyingBack(0.55, 0, -PI / 2, { y: 0.27 }) },
        { t: 0.56, phase: "Impacto do Splash!", att: A({ x: 0.52, y: 0.95, tilt: 1.36, armL: [1.2, 0.65, 0.3], armR: [1.2, 0.65, 0.3], legL: [0.25, 0.25, 0.35], legR: [0.1, 0.25, 0.3] }), def: lyingBack(0.55, 0, -PI / 2, { y: 0.21, armL: [0.25, 1.4, 0.2], armR: [0.25, 1.35, 0.2], legL: [0.35, 0.32, 0.5], legR: [0.25, 0.3, 0.4] }) },
        { t: 0.74, phase: "O atacante quica e rola para o lado", att: A({ x: 0.98, y: 0.7, tilt: 1.0, armL: [0.7, 0.55, 0.9], armR: [0.7, 0.55, 0.9], legL: [0.85, 0.24, 1.4], legR: [0.45, 0.22, 1.2] }), def: lyingBack(0.55, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(1.05, 0.7, { tilt: 0.4, yaw: PI / 2 + 0.55 }), def: lyingBack(0.55, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildSenton() {
    const base = buildSplash();
    base.cam = CAM_HIGH;
    base.keys[1].phase = "O atacante pega impulso para o Senton";
    base.keys[1].att = A({ x: -0.45, y: 1.55, tilt: 0.42, roll: 0.6, armL: [0.9, 0.8, 0.5], armR: [0.9, 0.8, 0.5], legL: [0.7, 0.2, 1.25], legR: [0.2, 0.2, 1.1] });
    base.keys[2].phase = "Giro no ar!";
    base.keys[2].att = A({ x: 0.03, y: 2.28, tilt: 0.95, roll: TAU - 0.4, armL: [1.1, 0.75, 0.3], armR: [1.1, 0.75, 0.3], legL: [0.5, 0.2, 0.95], legR: [0.2, 0.2, 0.85] });
    base.keys[3].phase = "Impacto do Senton!";
    base.keys[3].att = A({ x: 0.52, y: 0.92, tilt: 1.36, roll: TAU, armL: [1.2, 0.65, 0.3], armR: [1.2, 0.65, 0.3], legL: [0.25, 0.25, 0.35], legR: [0.1, 0.25, 0.3] });
    base.keys[4].att = A({ x: 0.98, y: 0.7, tilt: 1.0, roll: TAU, armL: [0.7, 0.55, 0.9], armR: [0.7, 0.55, 0.9], legL: [0.85, 0.24, 1.4], legR: [0.45, 0.22, 1.2] });
    base.keys[5].att = kneelA(1.05, 0.7, { tilt: 0.4, yaw: PI / 2 + 0.55 });
    return base;
  }

  function buildMoonsault() {
    return {
      duration: 3.15, impactAt: 0.6, impactPos: [0.5, 0.5, 0], impactStrength: 1.15, cam: CAM_HIGH,
      keys: [
        { t: 0, phase: "O atacante sobe nas cordas de costas para o rival", att: A({ x: -0.9, y: 0.95, yaw: -PI / 2, tilt: 0.15 }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) },
        { t: 0.25, phase: "Equilíbrio no topo da terceira corda", att: A({ x: -0.9, y: 2.03, yaw: -PI / 2, tilt: 0.05, armL: [0.35, 0.8, 0.8], armR: [0.35, 0.8, 0.8], legL: [0.7, 0.18, 1.2], legR: [0.25, 0.18, 1.1] }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) },
        { t: 0.36, phase: "O Moonsault começa!", att: A({ x: -0.68, y: 2.45, yaw: -PI / 2, tilt: -1.15, armL: [0.75, 0.95, 0.45], armR: [0.75, 0.95, 0.45], legL: [0.95, 0.2, 1.35], legR: [0.65, 0.2, 1.25] }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) },
        { t: 0.46, phase: "Mortal no ar!", att: A({ x: -0.18, y: 2.68, yaw: -PI / 2, tilt: -2.75, armL: [0.8, 1.0, 0.45], armR: [0.8, 1.0, 0.45], legL: [1.0, 0.22, 1.35], legR: [0.75, 0.22, 1.25] }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) },
        { t: 0.55, phase: "A rotação se completa", att: A({ x: 0.28, y: 2.0, yaw: -PI / 2, tilt: -4.15, armL: [1.0, 0.75, 0.3], armR: [1.0, 0.75, 0.3], legL: [0.7, 0.22, 0.95], legR: [0.5, 0.22, 0.85] }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) },
        { t: 0.6, phase: "Impacto do Moonsault!", att: A({ x: 0.52, y: 0.95, yaw: -PI / 2, tilt: -3 * PI / 2, armL: [1.25, 0.6, 0.25], armR: [1.25, 0.6, 0.25], legL: [0.25, 0.24, 0.3], legR: [0.1, 0.24, 0.25] }), def: lyingBack(0.58, 0, PI / 2, { y: 0.21, armL: [0.25, 1.4, 0.2], armR: [0.25, 1.35, 0.2], legL: [0.35, 0.32, 0.5], legR: [0.25, 0.3, 0.4] }) },
        { t: 0.8, phase: "O atacante rola para o lado", att: A({ x: 0.98, y: 0.7, tilt: 1.0, yaw: PI / 2 + 0.5, armL: [0.7, 0.55, 0.9], armR: [0.7, 0.55, 0.9], legL: [0.85, 0.24, 1.4], legR: [0.45, 0.22, 1.2] }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(1.0, 0.7, { tilt: 0.42, yaw: PI / 2 + 0.55 }), def: lyingBack(0.58, 0, PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildSlam() {
    return {
      duration: 2.9, impactAt: 0.56, impactPos: [0.55, 0.45, 0], impactStrength: 1.05, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: o atacante se aproxima", att: A({ x: -0.72 }), def: D({ x: 0.42 }) },
        { t: 0.24, phase: "Ele agarra o adversário pela cintura", att: A({ x: -0.2, y: 0.92, tilt: 0.25, armL: [1.15, 0.45, 0.95], armR: [1.15, 0.45, 0.95], legL: [0.4, 0.16, 0.45], legR: [-0.25, 0.14, 0.35] }), def: D({ x: 0.25, y: 0.93, tilt: 0.25, armL: [1.1, 0.6, 0.8], armR: [1.1, 0.6, 0.8] }) },
        { t: 0.42, phase: "O adversário é erguido do chão", att: A({ x: 0.08, y: 0.98, tilt: -0.16, armL: [2.55, 0.45, 0.3], armR: [2.55, 0.45, 0.3], legL: [0.25, 0.15, 0.25], legR: [-0.15, 0.15, 0.22] }), def: D({ x: 0.2, y: 1.72, yaw: PI / 2 + 0.15, tilt: 1.28, roll: 0.15, armL: [1.0, 1.2, 0.3], armR: [0.9, 1.15, 0.3], legL: [0.35, 0.25, 0.55], legR: [0.15, 0.22, 0.45] }) },
        { t: 0.56, phase: "Impacto do Slam!", att: A({ x: 0.2, y: 0.78, tilt: 0.42, armL: [1.2, 0.35, 0.45], armR: [1.2, 0.35, 0.45], legL: [0.85, 0.2, 1.2], legR: [0.15, 0.18, 1.05] }), def: lyingBack(0.98, 0, -PI / 2, { y: 0.25 }) },
        { t: 0.78, phase: "O atacante se recupera", att: A({ x: 0.18, y: 0.9, tilt: 0.22, armL: [0.55, 0.4, 0.8], armR: [0.55, 0.4, 0.8], legL: [0.35, 0.15, 0.38], legR: [-0.12, 0.15, 0.28] }), def: lyingBack(1.05, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.35, 0.7, { tilt: 0.38 }), def: lyingBack(1.08, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildPowerbomb() {
    return {
      duration: 3.05, impactAt: 0.6, impactPos: [0.65, 0.45, 0], impactStrength: 1.2, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: o atacante encara o rival", att: A({ x: -0.58 }), def: D({ x: 0.32 }) },
        { t: 0.24, phase: "O adversário é dobrado e colocado nos ombros", att: A({ x: -0.12, y: 0.9, tilt: 0.38, armL: [1.15, 0.4, 1.0], armR: [1.15, 0.4, 1.0], legL: [0.65, 0.2, 0.85], legR: [0.1, 0.18, 0.7] }), def: bentOver(0.22, 0, -PI / 2, { y: 0.82, tilt: 1.05 }) },
        { t: 0.42, phase: "O atacante ergue o adversário nos ombros", att: A({ x: 0.08, y: 1.0, tilt: -0.1, armL: [2.45, 0.5, 0.35], armR: [2.45, 0.5, 0.35], legL: [0.2, 0.17, 0.25], legR: [-0.12, 0.17, 0.22] }), def: D({ x: 0.12, y: 1.78, yaw: -PI / 2 + PI, tilt: -0.95, armL: [1.3, 0.9, 0.35], armR: [1.3, 0.9, 0.35], legL: [1.1, 0.25, 1.3], legR: [0.95, 0.22, 1.2] }) },
        { t: 0.5, phase: "O adversário é lançado para baixo!", att: A({ x: 0.08, y: 1.0, tilt: 0.42, armL: [1.3, 0.45, 0.25], armR: [1.3, 0.45, 0.25], legL: [0.65, 0.2, 0.85], legR: [0.1, 0.18, 0.7] }), def: lyingBack(0.5, 0, PI / 2, { y: 0.82, tilt: -1.15, armL: [1.1, 1.1, 0.3], armR: [1.0, 1.05, 0.3], legL: [0.85, 0.25, 0.9], legR: [0.6, 0.22, 0.8] }) },
        { t: 0.6, phase: "Impacto do Powerbomb!", att: A({ x: 0.1, y: 0.72, tilt: 0.58, armL: [1.2, 0.3, 0.3], armR: [1.2, 0.3, 0.3], legL: [0.9, 0.22, 1.35], legR: [0.25, 0.2, 1.25] }), def: lyingBack(0.88, 0, PI / 2, { y: 0.25, armL: [0.45, 1.3, 0.35], armR: [0.35, 1.2, 0.4], legL: [0.65, 0.28, 0.7], legR: [0.35, 0.24, 0.55] }) },
        { t: 0.82, phase: "O atacante se endireita", att: A({ x: 0.08, y: 0.92, tilt: 0.15, armL: [0.45, 0.4, 0.7], armR: [0.45, 0.4, 0.7], legL: [0.3, 0.14, 0.3], legR: [-0.1, 0.14, 0.25] }), def: lyingBack(0.92, 0, PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.2, 0.7, { tilt: 0.38 }), def: lyingBack(0.95, 0, PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildDriver() {
    return {
      duration: 2.95, impactAt: 0.58, impactPos: [0.45, 0.35, 0], impactStrength: 1.2, cam: CAM_CLOSE,
      keys: [
        { t: 0, phase: "Preparação: o atacante trava o oponente", att: A({ x: -0.5 }), def: D({ x: 0.32 }) },
        { t: 0.24, phase: "O adversário é dobrado de cabeça para baixo", att: A({ x: -0.06, y: 0.93, tilt: 0.34, armL: [1.2, 0.35, 0.95], armR: [1.2, 0.35, 0.95], legL: [0.55, 0.18, 0.75], legR: [0.05, 0.16, 0.65] }), def: bentOver(0.25, 0, -PI / 2, { y: 0.84, tilt: 0.95 }) },
        { t: 0.42, phase: "Ele é erguido de cabeça para baixo", att: A({ x: 0.02, y: 1.0, tilt: -0.08, armL: [1.65, 0.3, 0.85], armR: [1.65, 0.3, 0.85], legL: [0.2, 0.16, 0.24], legR: [-0.12, 0.16, 0.22] }), def: D({ x: 0.08, y: 1.42, yaw: PI / 2, tilt: 3.25, armL: [0.95, 0.6, 1.2], armR: [0.95, 0.6, 1.2], legL: [0.65, 0.35, 1.45], legR: [0.5, 0.3, 1.35] }) },
        { t: 0.58, phase: "Impacto do Driver!", att: seatA(0.08, 0.62, { tilt: 0.34, armL: [1.15, 0.3, 1.35], armR: [1.15, 0.3, 1.35], legL: [1.35, 0.25, 1.5], legR: [1.25, 0.22, 1.55] }), def: D({ x: 0.42, y: 0.42, yaw: -PI / 2, tilt: 2.15, armL: [0.75, 1.2, 0.4], armR: [0.65, 1.1, 0.45], legL: [1.25, 0.3, 1.4], legR: [1.0, 0.25, 1.25] }) },
        { t: 0.78, phase: "O adversário cai de costas na lona", att: seatA(0.04, 0.62, { tilt: 0.12, armL: [0.35, 0.3, 0.6], armR: [0.35, 0.3, 0.6] }), def: lyingBack(0.95, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.15, 0.7, { tilt: 0.35 }), def: lyingBack(0.98, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildDdt() {
    return {
      duration: 2.6, impactAt: 0.54, impactPos: [0.1, 0.3, 0], impactStrength: 1.05, cam: CAM_CLOSE,
      keys: [
        { t: 0, phase: "Preparação: o atacante engancha a cabeça", att: A({ x: -0.95 }), def: D({ x: 0.72 }) },
        { t: 0.25, phase: "Cabeça presa, tudo pronto para o DDT", att: A({ x: -0.3, y: 0.95, tilt: 0.15, armL: [1.3, 0.15, 0.55], armR: [0.75, 0.5, 0.9], legL: [0.45, 0.14, 0.5], legR: [-0.25, 0.14, 0.35] }), def: bentOver(0.12, 0, -PI / 2, { y: 0.84, tilt: 1.0 }) },
        { t: 0.42, phase: "O atacante salta e gira o corpo", att: A({ x: -0.22, y: 1.04, tilt: -0.3, armL: [1.25, 0.15, 1.3], armR: [0.65, 0.6, 0.7], legL: [0.5, 0.16, 0.8], legR: [-0.3, 0.16, 0.6] }), def: D({ x: 0.02, y: 0.95, yaw: -PI / 2, tilt: 2.35, armL: [0.9, 0.9, 0.5], armR: [0.8, 0.8, 0.5], legL: [0.95, 0.25, 1.05], legR: [0.7, 0.22, 0.9] }) },
        { t: 0.54, phase: "Impacto do DDT!", att: seatA(-0.12, 0.58, { tilt: -0.75, armL: [0.95, 0.2, 1.55], armR: [0.3, 0.5, 0.7], legL: [1.2, 0.24, 1.45], legR: [1.05, 0.22, 1.35] }), def: lyingFace(0.3, 0, -PI / 2, { y: 0.25, tilt: 1.52, armL: [0.75, 1.3, 0.4], armR: [0.65, 1.2, 0.45] }) },
        { t: 0.76, phase: "O atacante solta o golpe e se levanta", att: A({ x: -0.08, y: 0.82, tilt: 0.28, armL: [0.45, 0.4, 0.75], armR: [0.4, 0.4, 0.7], legL: [0.55, 0.18, 0.7], legR: [0.05, 0.16, 0.55] }), def: lyingFace(0.42, 0, -PI / 2, { y: 0.25 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(0.18, 0.7, { tilt: 0.35 }), def: lyingFace(0.55, 0, -PI / 2, { y: 0.25 }) }
      ]
    };
  }

  function buildSuplex() {
    return {
      duration: 2.85, impactAt: 0.56, impactPos: [0.2, 0.5, 0], impactStrength: 1.1, cam: CAM_DEFAULT,
      keys: [
        { t: 0, phase: "Preparação: os lutadores se agarram", att: A({ x: -0.7 }), def: D({ x: 0.36 }) },
        { t: 0.25, phase: "O atacante trava o adversário pela cintura", att: A({ x: -0.14, y: 0.92, tilt: 0.22, armL: [1.15, 0.45, 0.9], armR: [1.15, 0.45, 0.9], legL: [0.4, 0.16, 0.46], legR: [-0.2, 0.14, 0.34] }), def: D({ x: 0.22, y: 0.94, tilt: 0.25, armL: [1.05, 0.5, 0.8], armR: [1.05, 0.5, 0.8] }) },
        { t: 0.42, phase: "O adversário é erguido e arqueado para trás", att: A({ x: -0.22, y: 1.02, tilt: -0.55, armL: [2.6, 0.3, 0.25], armR: [2.6, 0.3, 0.25], legL: [0.35, 0.2, 0.35], legR: [-0.25, 0.18, 0.28] }), def: D({ x: 0.2, y: 1.78, yaw: PI / 2, tilt: 1.5, armL: [0.8, 1.25, 0.35], armR: [0.8, 1.25, 0.35], legL: [0.25, 0.25, 0.35], legR: [0.1, 0.22, 0.28] }) },
        { t: 0.56, phase: "Impacto do Suplex!", att: A({ x: -0.38, y: 0.56, tilt: -1.15, armL: [1.8, 0.5, 0.3], armR: [1.8, 0.5, 0.3], legL: [1.15, 0.22, 1.3], legR: [0.55, 0.2, 1.15] }), def: lyingBack(0.36, 0, PI / 2, { y: 0.25, armL: [0.6, 1.25, 0.4], armR: [0.5, 1.15, 0.45], legL: [0.5, 0.26, 0.55], legR: [0.25, 0.22, 0.4] }) },
        { t: 0.78, phase: "O atacante rola para ficar de pé", att: kneelA(-0.55, 0.68, { tilt: 0.3 }), def: lyingBack(0.42, 0, PI / 2, { y: 0.27 }) },
        { t: 1, phase: "Cobertura!", att: kneelA(-0.25, 0.7, { tilt: 0.36 }), def: lyingBack(0.48, 0, PI / 2, { y: 0.27 }) }
      ]
    };
  }

  function buildSubmission() {
    return {
      duration: 3.7, impactAt: 0.4, impactPos: [0.4, 0.35, 0], impactStrength: 0.55, cam: CAM_CLOSE,
      keys: [
        { t: 0, phase: "Preparação: o atacante derruba o adversário", att: A({ x: -0.62, y: 0.95 }), def: D({ x: 0.44 }) },
        { t: 0.22, phase: "O adversário é levado ao chão", att: A({ x: -0.18, y: 0.74, tilt: 0.55, armL: [1.2, 0.3, 0.9], armR: [1.2, 0.3, 0.9], legL: [0.95, 0.2, 1.4], legR: [0.35, 0.18, 1.25] }), def: lyingFace(0.36, 0, -PI / 2, { y: 0.42, tilt: 1.1, armL: [0.9, 1.0, 0.5], armR: [0.85, 0.95, 0.55], legL: [0.6, 0.25, 0.8], legR: [0.35, 0.22, 0.65] }) },
        { t: 0.4, phase: "A submissão está travada!", att: A({ x: 0.04, y: 0.68, tilt: 0.86, armL: [1.25, 0.3, 1.45], armR: [1.25, 0.3, 1.45], legL: [1.1, 0.25, 1.55], legR: [0.55, 0.22, 1.45] }), def: lyingFace(0.58, 0, -PI / 2, { y: 0.25, tilt: 1.52, armL: [0.35, 1.15, 0.45], armR: [0.25, 1.05, 0.5], legL: [0.25, 0.22, 0.35], legR: [0.05, 0.18, 0.22] }) },
        { t: 0.56, phase: "O atacante aumenta a pressão", att: A({ x: 0.02, y: 0.74, tilt: 0.56, armL: [1.35, 0.3, 1.55], armR: [1.35, 0.3, 1.55], legL: [1.0, 0.25, 1.5], legR: [0.5, 0.22, 1.4] }), def: lyingFace(0.58, 0, -PI / 2, { y: 0.25, tilt: 1.52, armL: [0.55, 1.25, 0.7], armR: [0.2, 1.05, 0.85], legL: [0.45, 0.3, 0.6], legR: [0.2, 0.24, 0.4] }) },
        { t: 0.7, phase: "O adversário bate na lona: desistência!", att: A({ x: 0.0, y: 0.76, tilt: 0.48, armL: [1.4, 0.3, 1.6], armR: [1.4, 0.3, 1.6], legL: [0.98, 0.25, 1.48], legR: [0.48, 0.22, 1.38] }), def: lyingFace(0.58, 0, -PI / 2, { y: 0.25, tilt: 1.52, armL: [0.2, 1.3, 0.85], armR: [0.35, 1.2, 0.95], legL: [0.5, 0.32, 0.7], legR: [0.25, 0.26, 0.5] }) },
        { t: 0.84, phase: "O atacante solta a chave e se levanta", att: A({ x: -0.2, y: 0.88, tilt: 0.28, armL: [0.45, 0.45, 0.75], armR: [0.45, 0.45, 0.75], legL: [0.45, 0.16, 0.55], legR: [-0.05, 0.15, 0.4] }), def: lyingFace(0.58, 0, -PI / 2, { y: 0.25 }) },
        { t: 1, phase: "O árbitro encerra a luta", att: A({ x: -0.3, y: 0.95, tilt: 0.08 }), def: lyingFace(0.58, 0, -PI / 2, { y: 0.25 }) }
      ]
    };
  }

  function buildChoke() {
    return {
      duration: 3.5, impactAt: 0.28, impactPos: [0.3, 1.25, 0], impactStrength: 0.5, cam: CAM_CLOSE,
      keys: [
        { t: 0, phase: "Preparação: o atacante se aproxima por trás", att: A({ x: -0.72 }), def: D({ x: 0.5 }) },
        { t: 0.24, phase: "O golpe é travado no pescoço do adversário", att: A({ x: -0.2, y: 0.93, tilt: 0.18, armL: [1.2, 0.25, 1.2], armR: [1.2, 0.25, 1.2], legL: [0.42, 0.16, 0.5], legR: [-0.2, 0.14, 0.35] }), def: D({ x: 0.28, y: 0.93, tilt: 0.22, armL: [0.95, 0.75, 0.8], armR: [0.95, 0.75, 0.8] }) },
        { t: 0.44, phase: "O atacante aperta o estrangulamento", att: A({ x: -0.28, y: 0.86, tilt: -0.22, armL: [1.35, 0.2, 1.0], armR: [1.35, 0.2, 1.0], legL: [0.65, 0.2, 0.85], legR: [0.1, 0.18, 0.7] }), def: D({ x: 0.3, y: 0.9, tilt: -0.35, armL: [0.8, 1.2, 0.45], armR: [0.8, 1.15, 0.5], legL: [0.45, 0.22, 0.65], legR: [0.15, 0.2, 0.5] }) },
        { t: 0.64, phase: "O adversário cai de joelhos", att: A({ x: -0.26, y: 0.82, tilt: 0.08, armL: [1.3, 0.2, 1.15], armR: [1.3, 0.2, 1.15], legL: [0.8, 0.22, 1.15], legR: [0.3, 0.2, 1.05] }), def: D({ x: 0.3, y: 0.69, tilt: 0.35, armL: [0.55, 1.2, 0.6], armR: [0.55, 1.15, 0.65], legL: [1.2, 0.22, 2.05], legR: [0.85, 0.2, 1.95] }) },
        { t: 0.82, phase: "Ele luta para não apagar", att: A({ x: -0.22, y: 0.78, tilt: 0.28, armL: [1.2, 0.22, 1.25], armR: [1.2, 0.22, 1.25], legL: [0.95, 0.22, 1.45], legR: [0.45, 0.2, 1.35] }), def: D({ x: 0.3, y: 0.5, tilt: 0.75, armL: [0.25, 1.15, 0.35], armR: [0.2, 1.1, 0.4], legL: [1.15, 0.24, 1.85], legR: [0.8, 0.22, 1.75] }) },
        { t: 0.93, phase: "O adversário desmaia e o atacante solta o golpe", att: A({ x: -0.36, y: 0.9, tilt: 0.16, armL: [0.45, 0.5, 0.75], armR: [0.45, 0.5, 0.75], legL: [0.35, 0.15, 0.42], legR: [-0.08, 0.14, 0.3] }), def: lyingBack(0.35, 0, -PI / 2, { y: 0.27 }) },
        { t: 1, phase: "O árbitro verifica o lutador caído", att: A({ x: -0.42, y: 0.95, tilt: 0.08 }), def: lyingBack(0.36, 0, -PI / 2, { y: 0.27 }) }
      ]
    };
  }

  const CHOREO_BUILDERS = {
    spear: buildSpear, cutter: buildCutter, stomp: buildStomp, kick: buildKick, punch: () => buildStrike("punch"),
    strike: () => buildStrike("strike"), aerial: buildAerial, splash: buildSplash, senton: buildSenton,
    moonsault: buildMoonsault, slam: buildSlam, powerbomb: buildPowerbomb, driver: buildDriver, ddt: buildDdt,
    suplex: buildSuplex, submission: buildSubmission, choke: buildChoke
  };

  const CHOREO_CACHE = new Map();

  function resolveAnimType(type) {
    const key = String(type || "slam").toLowerCase();
    if (CHOREO_BUILDERS[key]) return key;
    if (key === "punch") return "punch";
    if (/moonsault/.test(key)) return "moonsault";
    if (/aerial|crossbody|diving/.test(key)) return "aerial";
    if (/splash/.test(key)) return "splash";
    if (/kick|superkick/.test(key)) return "kick";
    if (/choke|submission/.test(key)) return "choke";
    if (/cutter|stunner|rko/.test(key)) return "cutter";
    return "slam";
  }

  function getChoreography(type) {
    const key = resolveAnimType(type);
    if (!CHOREO_CACHE.has(key)) {
      const raw = CHOREO_BUILDERS[key]();
      if (!CHOREO_CACHE.has(key)) {
        CHOREO_CACHE.set(key, {
          type: key,
          duration: raw.duration,
          impactAt: raw.impactAt,
          impactPos: raw.impactPos || [0.5, 0.5, 0],
          impactStrength: raw.impactStrength || 1,
          cam: raw.cam || CAM_DEFAULT,
          keys: raw.keys.map((k) => ({
            t: clamp(k.t, 0, 1),
            phase: k.phase || "",
            att: makePose(k.att),
            def: makePose(k.def)
          })).sort((a, b) => a.t - b.t)
        });
      }
    }
    return CHOREO_CACHE.get(key);
  }

  function sampleMove(type, progress) {
    const chor = getChoreography(type);
    const p = clamp(Number(progress) || 0, 0, 1);
    const keys = chor.keys;
    let idx = 0;
    while (idx < keys.length - 2 && p > keys[idx + 1].t) idx += 1;
    const a = keys[idx];
    const b = keys[idx + 1] || a;
    const local = b.t > a.t ? clamp((p - a.t) / (b.t - a.t), 0, 1) : 1;
    const k = smooth(local);
    const att = lerpPose(a.att, b.att, k);
    const def = lerpPose(a.def, b.def, k);
    let impact = null;
    if (chor.impactAt != null && p >= chor.impactAt) {
      const seconds = (p - chor.impactAt) * chor.duration;
      const span = 0.55;
      if (seconds <= span) {
        impact = {
          progress: clamp(seconds / span, 0, 1),
          strength: chor.impactStrength,
          position: chor.impactPos
        };
      }
    }
    return {
      type: chor.type,
      phase: a.phase || "",
      att,
      def,
      cam: chor.cam,
      duration: chor.duration,
      impact
    };
  }

  /* ---------------- Renderização 3D em canvas ---------------- */

  const RING = { halfW: 3.25, halfD: 2.3, apronH: 0.55, postH: 1.42, ropeH: [0.48, 0.8, 1.12] };
  const PALETTES = {
    attacker: {
      skin: "#d8a17b", skinDark: "#8e5a3f", gear: "#e2ad45", gearDark: "#7a5315",
      boots: "#2b1c0a", shadow: "rgba(0,0,0,0.46)"
    },
    defender: {
      skin: "#c68d6c", skinDark: "#7b4a34", gear: "#5b8bd2", gearDark: "#203d6b",
      boots: "#101d35", shadow: "rgba(0,0,0,0.42)"
    }
  };

  const midpoint = (a, b) => vec((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);

  function tracePolygon(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
    ctx.closePath();
  }

  function pushBone(queue, a, b, radius, color, depthBias = 0) {
    if (!a || !b) return;
    const depth = (a.z + b.z) / 2 + depthBias;
    queue.push({
      depth,
      draw(ctx) {
        const rPx = radius * ((a.scale + b.scale) / 2);
        const width = Math.max(2, rPx * 2);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "rgba(3,6,12,0.7)";
        ctx.lineWidth = width + Math.max(2, width * 0.16);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (width > 5) {
          ctx.strokeStyle = "rgba(255,255,255,0.16)";
          ctx.lineWidth = Math.max(1, width * 0.24);
          ctx.beginPath();
          ctx.moveTo(a.x - width * 0.12, a.y - width * 0.14);
          ctx.lineTo(b.x - width * 0.12, b.y - width * 0.14);
          ctx.stroke();
        }
      }
    });
  }

  function pushCircle(queue, point, radius, fill, stroke = "rgba(3,6,12,0.65)", depthBias = 0) {
    if (!point) return;
    queue.push({
      depth: point.z + depthBias,
      draw(ctx) {
        const r = Math.max(1.5, radius * point.scale);
        const gradient = ctx.createRadialGradient(point.x - r * 0.3, point.y - r * 0.35, r * 0.1, point.x, point.y, r);
        gradient.addColorStop(0, fill.light || fill);
        gradient.addColorStop(1, fill.dark || fill);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(point.x, point.y, r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = Math.max(1.5, r * 0.14);
        ctx.stroke();
      }
    });
  }

  function addRing(queue, project) {
    const { halfW: hw, halfD: hd, apronH, postH, ropeH } = RING;
    const corners = [vec(-hw, 0, -hd), vec(hw, 0, -hd), vec(hw, 0, hd), vec(-hw, 0, hd)];
    const pc = corners.map(project);

    // Laterais do apron (caimento do ringue)
    for (let i = 0; i < 4; i += 1) {
      const j = (i + 1) % 4;
      const topA = pc[i], topB = pc[j];
      if (!topA || !topB) continue;
      const botA = project(vec(corners[i].x * 1.04, -apronH, corners[i].z * 1.08));
      const botB = project(vec(corners[j].x * 1.04, -apronH, corners[j].z * 1.08));
      if (!botA || !botB) continue;
      const depth = (topA.z + topB.z + botA.z + botB.z) / 4 + 0.4;
      queue.push({
        depth,
        draw(ctx) {
          tracePolygon(ctx, [topA, topB, botB, botA]);
          const g = ctx.createLinearGradient(0, Math.min(topA.y, topB.y), 0, Math.max(botA.y, botB.y));
          g.addColorStop(0, "#1b2742");
          g.addColorStop(1, "#090e1a");
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = "rgba(226,173,69,0.25)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });
    }

    // Lona do ringue (plano y=0 em 3D)
    if (pc.every(Boolean)) {
      queue.push({
        depth: (pc[0].z + pc[1].z + pc[2].z + pc[3].z) / 4 + 0.6,
        draw(ctx) {
          tracePolygon(ctx, pc);
          const topY = Math.min(pc[0].y, pc[1].y, pc[2].y, pc[3].y);
          const bottomY = Math.max(pc[0].y, pc[1].y, pc[2].y, pc[3].y);
          const g = ctx.createLinearGradient(0, topY, 0, bottomY);
          g.addColorStop(0, "#27354f");
          g.addColorStop(0.55, "#1b2740");
          g.addColorStop(1, "#111a2c");
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = "rgba(226,173,69,0.55)";
          ctx.lineWidth = 2;
          ctx.stroke();

          // Círculo central e logo estilizado em 3D
          ctx.save();
          tracePolygon(ctx, pc);
          ctx.clip();
          const center = project(vec(0, 0.006, 0));
          if (center) {
            const ringPts = [];
            for (let a = 0; a < 36; a += 1) {
              const ang = (a / 36) * TAU;
              ringPts.push(project(vec(Math.cos(ang) * 1.05, 0.006, Math.sin(ang) * 0.82)));
            }
            if (ringPts.every(Boolean)) {
              ctx.beginPath();
              ringPts.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
              ctx.closePath();
              ctx.fillStyle = "rgba(226,173,69,0.07)";
              ctx.fill();
              ctx.strokeStyle = "rgba(226,173,69,0.32)";
              ctx.lineWidth = 2;
              ctx.stroke();
            }
            ctx.fillStyle = "rgba(240,214,150,0.3)";
            ctx.font = `900 ${Math.max(12, center.scale * 0.42)}px Impact, sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("WWE", center.x, center.y);
          }
          ctx.restore();
        }
      });
    }

    // Postes e cordas em 3D
    const posts = corners.map((c) => vec(c.x * 1.02, 0, c.z * 1.02));
    posts.forEach((post) => {
      pushBone(queue, project(vec(post.x, 0, post.z)), project(vec(post.x, postH, post.z)), 0.075, "#3b4358");
      pushCircle(queue, project(vec(post.x, postH + 0.04, post.z)), 0.11, { light: "#f3d483", dark: "#b38224" });
    });
    const ropeColors = ["#c94855", "#e5e9f2", "#5e8ddb"];
    for (let side = 0; side < 4; side += 1) {
      const a = posts[side];
      const b = posts[(side + 1) % 4];
      ropeH.forEach((height, ropeIndex) => {
        const segs = 6;
        let prev = null;
        for (let s = 0; s <= segs; s += 1) {
          const t = s / segs;
          const sag = Math.sin(t * PI) * 0.04;
          const p = vec(lerp(a.x, b.x, t), height - sag, lerp(a.z, b.z, t));
          const projected = project(p);
          if (prev) pushBone(queue, prev, projected, 0.026, ropeColors[ropeIndex]);
          prev = projected;
        }
        // Protetores de corda nos cantos
        [a, b].forEach((corner) => {
          pushCircle(queue, project(vec(corner.x, height, corner.z)), 0.075, { light: ropeColors[ropeIndex], dark: "#1a2235" }, -0.02);
        });
      });
    }
  }

  function addWrestler(queue, rig, palette, project) {
    const p = {};
    Object.keys(rig).forEach((key) => {
      if (key !== "ground") p[key] = project(rig[key]);
    });

    // Tronco (polígono 3D entre ombros e quadris)
    const torsoPts = [p.shoulderL, p.shoulderR, p.hipR, p.hipL];
    if (torsoPts.every(Boolean)) {
      const depth = (p.shoulderL.z + p.shoulderR.z + p.hipR.z + p.hipL.z) / 4;
      queue.push({
        depth,
        draw(ctx) {
          tracePolygon(ctx, torsoPts);
          const top = Math.min(p.shoulderL.y, p.shoulderR.y);
          const bottom = Math.max(p.hipL.y, p.hipR.y);
          const g = ctx.createLinearGradient(0, top, 0, bottom);
          g.addColorStop(0, palette.gear);
          g.addColorStop(0.55, palette.gear);
          g.addColorStop(1, palette.gearDark);
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = "rgba(3,6,12,0.72)";
          ctx.lineWidth = 2.4;
          ctx.stroke();
          // Faixa de destaque no peito
          ctx.strokeStyle = "rgba(255,255,255,0.2)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(lerp(p.shoulderL.x, p.shoulderR.x, 0.24), lerp(p.shoulderL.y, p.shoulderR.y, 0.24) + 3);
          ctx.lineTo(lerp(p.hipL.x, p.hipR.x, 0.3), lerp(p.hipL.y, p.hipR.y, 0.3) - 2);
          ctx.stroke();
        }
      });
    }

    // Quadril / sunga
    pushBone(queue, p.pelvis, midpoint(p.hipL, p.hipR), 0.19, palette.gearDark);
    // Pescoço
    pushBone(queue, p.neck, p.head, 0.072, palette.skin);

    // Cabeça
    if (p.head) {
      queue.push({
        depth: p.head.z,
        draw(ctx) {
          const r = Math.max(5, BODY.headR * p.head.scale);
          const g = ctx.createRadialGradient(p.head.x - r * 0.35, p.head.y - r * 0.4, r * 0.1, p.head.x, p.head.y, r);
          g.addColorStop(0, "#f0c6a2");
          g.addColorStop(0.55, palette.skin);
          g.addColorStop(1, palette.skinDark);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.head.x, p.head.y, r, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = "rgba(3,6,12,0.72)";
          ctx.lineWidth = Math.max(1.5, r * 0.1);
          ctx.stroke();
          // Cabelo estilizado
          ctx.fillStyle = "rgba(24,17,12,0.82)";
          ctx.beginPath();
          ctx.arc(p.head.x, p.head.y - r * 0.08, r * 0.96, PI * 1.08, PI * 1.92);
          ctx.quadraticCurveTo(p.head.x, p.head.y - r * 0.35, p.head.x - r * 0.92, p.head.y - r * 0.31);
          ctx.fill();
        }
      });
    }

    // Braços
    ["L", "R"].forEach((side) => {
      const shoulder = p["shoulder" + side];
      const elbow = p["arm" + side + "Elbow"];
      const hand = p["arm" + side + "Hand"];
      pushBone(queue, shoulder, elbow, 0.066, palette.skin);
      pushCircle(queue, elbow, 0.062, { light: palette.gear, dark: palette.gearDark }, -0.01);
      pushBone(queue, elbow, hand, 0.056, palette.skin);
      pushCircle(queue, hand, 0.066, { light: palette.skin, dark: palette.skinDark }, -0.02);
    });

    // Pernas e botas
    ["L", "R"].forEach((side) => {
      const hip = p["hip" + side];
      const knee = p["leg" + side + "Knee"];
      const ankle = p["leg" + side + "Ankle"];
      const toe = p["leg" + side + "Toe"];
      pushBone(queue, hip, knee, 0.094, palette.skin);
      pushCircle(queue, knee, 0.088, { light: palette.gear, dark: palette.gearDark }, -0.01);
      pushBone(queue, knee, ankle, 0.074, palette.skin);
      const lowerShin = {
        x: lerp(knee.x, ankle.x, 0.58), y: lerp(knee.y, ankle.y, 0.58), z: lerp(knee.z, ankle.z, 0.58),
        scale: lerp(knee.scale, ankle.scale, 0.58), px: null
      };
      if (knee && ankle) {
        const bootTop = project(lowerShin);
        pushBone(queue, bootTop || ankle, ankle, 0.08, palette.boots);
        pushBone(queue, ankle, toe, 0.082, palette.boots);
        pushCircle(queue, toe, 0.08, { light: palette.boots, dark: "#05080f" }, -0.02);
      }
    });
  }

  function addGroundShadow(queue, rig, project) {
    const pelvis = rig.pelvis;
    const center = project(vec(pelvis.x, 0.012, pelvis.z));
    if (!center) return;
    const height = Math.max(0, pelvis.y - 0.25);
    const spread = clamp(1.28 - height * 0.28, 0.5, 1.25);
    const rx = Math.max(10, 0.64 * center.scale * spread);
    const ry = Math.max(4, 0.2 * center.scale * spread);
    queue.push({
      // Fica logo depois da lona (viés 0.6) e antes dos lutadores.
      depth: center.z + 0.55,
      draw(ctx) {
        ctx.save();
        ctx.translate(center.x, center.y);
        ctx.scale(1, ry / rx);
        const gradient = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
        gradient.addColorStop(0, "rgba(0,0,0,0.62)");
        gradient.addColorStop(0.65, "rgba(0,0,0,0.28)");
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    });
  }

  function addImpact(queue, impact, project) {
    if (!impact) return;
    const pos = impact.position || [0.5, 0.5, 0];
    const center = vec(pos[0], pos[1], pos[2]);
    const progress = clamp(impact.progress, 0, 1);
    const strength = impact.strength || 1;
    const fade = 1 - progress;
    const centerP = project(center);
    if (!centerP) return;
    queue.push({
      depth: centerP.z - 0.25,
      draw(ctx) {
        // Anel de choque no plano da lona
        const ringPts = [];
        for (let i = 0; i < 24; i += 1) {
          const ang = (i / 24) * TAU;
          const r = (0.25 + progress * 1.15) * strength;
          ringPts.push(project(vec(pos[0] + Math.cos(ang) * r, 0.03, pos[2] + Math.sin(ang) * r)));
        }
        if (ringPts.every(Boolean)) {
          ctx.beginPath();
          ringPts.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
          ctx.closePath();
          ctx.strokeStyle = `rgba(255,212,110,${0.65 * fade})`;
          ctx.lineWidth = Math.max(1.5, 5 * fade * centerP.scale / 65);
          ctx.stroke();
        }
        // Partículas 3D
        const count = 16;
        for (let i = 0; i < count; i += 1) {
          const ang = (i / count) * TAU + progress * 0.7;
          const speed = (0.75 + (i % 4) * 0.28) * strength;
          const dist = progress * speed;
          const p = project(vec(pos[0] + Math.cos(ang) * dist, pos[1] + Math.sin(ang * 2) * 0.12 - progress * 0.25, pos[2] + Math.sin(ang) * dist * 0.65));
          if (!p) continue;
          ctx.fillStyle = i % 2 ? `rgba(255,225,140,${0.9 * fade})` : `rgba(255,255,255,${0.75 * fade})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.2, (5 - i % 3) * fade * (p.scale / 65)), 0, TAU);
          ctx.fill();
        }
        // Clarão central
        const rad = (18 + progress * 42) * strength * (centerP.scale / 65);
        const grad = ctx.createRadialGradient(centerP.x, centerP.y, 0, centerP.x, centerP.y, Math.max(8, rad));
        grad.addColorStop(0, `rgba(255,242,196,${0.85 * fade})`);
        grad.addColorStop(0.4, `rgba(255,196,84,${0.4 * fade})`);
        grad.addColorStop(1, "rgba(255,180,60,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(centerP.x, centerP.y, Math.max(8, rad), 0, TAU);
        ctx.fill();
      }
    });
  }

  function drawArenaBackground(ctx, width, height, progress) {
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#070b15");
    bg.addColorStop(0.55, "#0d1424");
    bg.addColorStop(1, "#05070d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(width * 0.5, height * 0.3, 10, width * 0.5, height * 0.35, width * 0.58);
    glow.addColorStop(0, "rgba(226,173,69,0.16)");
    glow.addColorStop(0.45, "rgba(67,103,178,0.1)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Luzes da arena (pontos determinísticos)
    ctx.save();
    for (let i = 0; i < 44; i += 1) {
      const seed = (i * 9301 + 49297) % 233280;
      const rx = seed / 233280;
      const ry = ((i * 4703 + 12345) % 233280) / 233280;
      const x = rx * width;
      const y = height * (0.05 + ry * 0.42);
      const pulse = 0.35 + 0.3 * Math.sin(progress * TAU * 2 + i);
      ctx.fillStyle = i % 3 === 0 ? `rgba(255,214,130,${pulse * 0.45})` : `rgba(160,190,255,${pulse * 0.35})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + (i % 3) * 0.7, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderScene(ctx, width, height, type, progress, view = {}) {
    const p = clamp(Number(progress) || 0, 0, 1);
    const sample = sampleMove(type, p);
    const baseCam = sample.cam;
    const cam = {
      azimuth: baseCam.azimuth + Math.sin(p * PI) * 0.14 + (Number(view.userYaw) || 0),
      elevation: clamp(baseCam.elevation + Math.sin(p * PI * 2) * 0.018 + (Number(view.userPitch) || 0), 0.08, 1.2),
      distance: baseCam.distance - Math.sin(p * PI) * 0.25,
      target: { x: Math.sin(p * PI) * 0.18, y: baseCam.targetY, z: 0 },
      fov: 42
    };
    const basis = cameraBasis(cam);
    const project = (point) => projectWithBasis(point, basis, width, height);

    drawArenaBackground(ctx, width, height, p);

    const queue = [];
    addRing(queue, project);

    const attRig = buildRig(sample.att);
    const defRig = buildRig(sample.def);
    addGroundShadow(queue, attRig, project);
    addGroundShadow(queue, defRig, project);
    addWrestler(queue, attRig, PALETTES.attacker, project);
    addWrestler(queue, defRig, PALETTES.defender, project);
    addImpact(queue, sample.impact, project);

    queue.sort((a, b) => (b.depth - a.depth));
    for (const item of queue) item.draw(ctx);

    if (sample.impact) {
      const flash = (1 - sample.impact.progress) * 0.22 * sample.impact.strength;
      if (flash > 0.01) {
        ctx.fillStyle = `rgba(255,224,150,${flash})`;
        ctx.fillRect(0, 0, width, height);
      }
    }

    // Vinheta para dar profundidade
    const vignette = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.35, width / 2, height / 2, Math.max(width, height) * 0.72);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(0,0,0,0.5)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
    return sample;
  }

  /* ---------------- Player interativo (Play, Voltar, barra, câmera) ---------------- */

  const instances = new Map();
  let rafId = 0;
  let lastTs = 0;
  const requestFrame = (cb) => (typeof window.requestAnimationFrame === "function"
    ? window.requestAnimationFrame(cb)
    : setTimeout(() => cb(Date.now()), 16));
  const cancelFrame = (id) => (typeof window.cancelAnimationFrame === "function" ? window.cancelAnimationFrame(id) : clearTimeout(id));

  function formatSeconds(value) {
    return `${Math.max(0, value).toFixed(1).replace(".", ",")}s`;
  }

  function ensureLoop() {
    if (rafId) return;
    lastTs = 0;
    rafId = requestFrame(tick);
  }

  function releaseInstance(el, inst) {
    if (inst && inst.state && inst.state.observer && inst.state.observer.disconnect) {
      try { inst.state.observer.disconnect(); } catch (_) { /* ignore */ }
    }
    if (el) delete el._moveStage;
  }

  function pruneDetached() {
    for (const [el, inst] of instances) {
      if (el.isConnected === false) {
        releaseInstance(el, inst);
        instances.delete(el);
      }
    }
  }

  function tick(timestamp) {
    rafId = 0;
    const now = typeof timestamp === "number" ? timestamp : Date.now();
    const dt = lastTs ? Math.min(0.05, Math.max(0, (now - lastTs) / 1000)) : 0;
    lastTs = now;
    let anyPlaying = false;
    for (const [el, inst] of instances) {
      if (el.isConnected === false) {
        releaseInstance(el, inst);
        instances.delete(el);
        continue;
      }
      if (!inst.playing) continue;
      inst.t += (dt * inst.speed) / inst.duration;
      if (inst.t >= 1) {
        inst.t = 1;
        inst.playing = false;
        inst.draw();
      } else {
        inst.draw();
        anyPlaying = true;
      }
    }
    if (anyPlaying) rafId = requestFrame(tick);
  }

  function createMoveInstance(el, canvas) {
    const ctx = canvas.getContext ? canvas.getContext("2d") : null;
    const controls = {
      play: el.querySelector("[data-move-play]"),
      reset: el.querySelector("[data-move-reset]"),
      back: el.querySelector('[data-move-step="back"]'),
      speed: el.querySelector("[data-move-speed]"),
      scrub: el.querySelector(".move-scrub"),
      phase: el.querySelector("[data-move-phase]"),
      time: el.querySelector("[data-move-time]")
    };
    let lastWidth = 0;
    let lastHeight = 0;

    const state = {
      el, canvas, ctx, controls,
      type: "slam", name: "", kind: "Finisher",
      t: 0, playing: false, speed: 1, duration: 2.8,
      userYaw: 0, userPitch: 0,
      dragging: false, dragX: 0, dragY: 0,
      visible: true
    };

    function refresh() {
      state.type = resolveAnimType(el.dataset.moveAnim || "slam");
      state.name = el.dataset.moveName || "Golpe";
      state.kind = el.dataset.moveKind || "Finisher";
      state.duration = getChoreography(state.type).duration;
      canvas.setAttribute("aria-label", `Animação 3D do golpe ${state.name} (${state.type})`);
      if (state.t > 1) state.t = 1;
      updateHud();
    }

    function measure() {
      const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 0, height: 0 };
      let width = Math.round(rect.width || canvas.clientWidth || 0);
      let height = Math.round(rect.height || canvas.clientHeight || 0);
      if (!width || !height) {
        width = 640;
        height = 360;
      }
      width = clamp(width, 220, 1200);
      height = clamp(height, 150, 760);
      const dpr = Math.min(2, (typeof window.devicePixelRatio === "number" && window.devicePixelRatio) || 1);
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (lastWidth !== width || lastHeight !== height || canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        lastWidth = width;
        lastHeight = height;
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      if (ctx && ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { width, height, dpr };
    }

    function draw() {
      if (!ctx) {
        updateHud();
        return null;
      }
      const { width, height } = measure();
      const sample = renderScene(ctx, width, height, state.type, state.t, {
        userYaw: state.userYaw,
        userPitch: state.userPitch
      });
      updateHud(sample);
      return sample;
    }

    function updateHud(sample) {
      const s = sample || sampleMove(state.type, state.t);
      const seconds = state.t * state.duration;
      if (controls.time) controls.time.textContent = `${formatSeconds(seconds)} / ${formatSeconds(state.duration)}`;
      if (controls.phase) controls.phase.textContent = s.phase || "Pronto";
      if (controls.scrub && (typeof document === "undefined" || document.activeElement !== controls.scrub)) {
        controls.scrub.value = String(Math.round(state.t * 1000));
      }
      if (controls.play) {
        const label = state.playing ? "⏸ Pausar" : (state.t >= 1 ? "↻ Repetir" : "▶ Play");
        controls.play.textContent = label;
        controls.play.setAttribute("aria-pressed", String(state.playing));
      }
      if (controls.speed) controls.speed.textContent = `${String(state.speed).replace(".", ",")}x`;
      el.dataset.moveState = state.playing ? "playing" : (state.t >= 1 ? "ended" : "paused");
      el.dataset.moveProgress = state.t.toFixed(3);
    }

    function ensureLoopLocal() { ensureLoop(); }

    function play() {
      if (state.t >= 1) state.t = 0;
      state.playing = true;
      draw();
      ensureLoopLocal();
    }

    function pause() {
      state.playing = false;
      draw();
    }

    function toggle() {
      if (state.playing) pause();
      else play();
    }

    function reset() {
      state.playing = false;
      state.t = 0;
      state.userYaw = 0;
      state.userPitch = 0;
      draw();
    }

    function seek(value) {
      state.t = clamp(Number(value) || 0, 0, 1);
      if (state.t >= 1) state.playing = false;
      draw();
    }

    function stepBack() {
      state.playing = false;
      state.t = clamp(state.t - 0.1, 0, 1);
      draw();
    }

    function cycleSpeed() {
      const speeds = [0.5, 1, 1.5];
      const index = speeds.indexOf(state.speed);
      state.speed = speeds[(index + 1) % speeds.length];
      updateHud();
    }

    if (controls.play) controls.play.addEventListener("click", toggle);
    if (controls.reset) controls.reset.addEventListener("click", reset);
    if (controls.back) controls.back.addEventListener("click", stepBack);
    if (controls.speed) controls.speed.addEventListener("click", cycleSpeed);
    if (controls.scrub) {
      controls.scrub.addEventListener("input", (event) => {
        state.t = clamp((Number(event.target.value) || 0) / 1000, 0, 1);
        if (state.t >= 1) state.playing = false;
        draw();
      });
    }

    if (canvas.addEventListener) {
      canvas.addEventListener("pointerdown", (event) => {
        state.dragging = true;
        state.dragX = event.clientX || 0;
        state.dragY = event.clientY || 0;
        if (canvas.setPointerCapture && event.pointerId != null) {
          try { canvas.setPointerCapture(event.pointerId); } catch (_) { /* ignore */ }
        }
      });
      canvas.addEventListener("pointermove", (event) => {
        if (!state.dragging) return;
        const dx = (event.clientX || 0) - state.dragX;
        const dy = (event.clientY || 0) - state.dragY;
        state.dragX = event.clientX || 0;
        state.dragY = event.clientY || 0;
        state.userYaw = clamp(state.userYaw + dx * 0.009, -1.2, 1.2);
        state.userPitch = clamp(state.userPitch + dy * 0.006, -0.24, 0.62);
        if (!state.playing) draw();
      });
      const endDrag = () => { state.dragging = false; };
      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);
      canvas.addEventListener("pointerleave", endDrag);
      canvas.addEventListener("dblclick", () => {
        state.userYaw = 0;
        state.userPitch = 0;
        draw();
      });
      canvas.addEventListener("keydown", (event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          toggle();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          state.playing = false;
          seek(state.t - 0.05);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          state.playing = false;
          seek(state.t + 0.05);
        } else if (event.key === "Home") {
          event.preventDefault();
          reset();
        }
      });
    }

    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(() => draw());
      try { observer.observe(canvas); } catch (_) { /* ignore */ }
      state.observer = observer;
    } else if (typeof window.addEventListener === "function") {
      window.addEventListener("resize", () => {
        if (!el.isConnected || state.playing) return;
        draw();
      });
    }

    const api = {
      el, canvas, state, controls,
      refresh, draw, play, pause, toggle, reset, seek, stepBack, cycleSpeed,
      get t() { return state.t; },
      set t(value) { state.t = clamp(Number(value) || 0, 0, 1); },
      get playing() { return state.playing; },
      set playing(value) { state.playing = Boolean(value); },
      get speed() { return state.speed; },
      get type() { return state.type; },
      get duration() { return state.duration; }
    };
    refresh();
    return api;
  }

  function mountMoveStages(root) {
    const scope = root || (typeof document !== "undefined" ? document : null);
    if (!scope || typeof scope.querySelectorAll !== "function") return 0;
    pruneDetached();
    const nodes = Array.from(scope.querySelectorAll("[data-move-player]"));
    if (typeof scope.matches === "function" && scope.matches("[data-move-player]")) {
      nodes.unshift(scope);
    }
    let mounted = 0;
    nodes.forEach((el) => {
      if (el._moveStage) {
        el._moveStage.refresh();
        mounted += 1;
        return;
      }
      const canvas = el.querySelector("canvas");
      if (!canvas) return;
      const instance = createMoveInstance(el, canvas);
      el._moveStage = instance;
      instances.set(el, instance);
      instance.draw();
      mounted += 1;
    });
    return mounted;
  }

  function destroyMoveStages() {
    for (const [el, inst] of instances) {
      releaseInstance(el, inst);
    }
    instances.clear();
    if (rafId) {
      cancelFrame(rafId);
      rafId = 0;
    }
  }

  Object.assign(app, {
    mountMoveStages,
    initMoveStages: mountMoveStages,
    destroyMoveStages,
    getMoveStageInstances: () => instances,
    moveStage3D: {
      cameraBasis,
      projectPoint,
      projectWithBasis,
      sampleMove,
      getChoreography,
      renderScene,
      buildRig,
      resolveAnimType,
      instances
    }
  });
})(window.WWEApp);
