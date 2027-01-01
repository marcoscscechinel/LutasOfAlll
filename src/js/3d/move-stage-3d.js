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
    x: 0, y: 0.95, z: 0, yaw: PI / 2, tilt: 0, roll: 0, floorY: 0,
    armL: [0.25, 0.28, 0.35], armR: [0.25, 0.28, 0.35],
    legL: [0.04, 0.09, 0.12], legR: [0.04, 0.09, 0.12]
  };
  const POSE_LIMBS = ["armL", "armR", "legL", "legR"];
  const POSE_SCALARS = ["x", "y", "z", "yaw", "tilt", "roll", "floorY"];
  const LIMB_LIMITS = {
    arm: [[-1.2, 3.3], [-0.45, 1.55], [0, 3.05]],
    leg: [[-1.5, 3.2], [-0.45, 1.25], [0, 3.05]]
  };

  function makePose(overrides = {}) {
    return Object.assign({}, POSE_DEFAULTS, overrides);
  }

  function clonePose(pose) {
    const src = pose || {};
    const out = makePose(src);
    POSE_LIMBS.forEach((key) => {
      const arr = Array.isArray(src[key]) ? src[key] : POSE_DEFAULTS[key];
      out[key] = [Number(arr[0]) || 0, Number(arr[1]) || 0, Number(arr[2]) || 0];
    });
    out.floorY = Number.isFinite(Number(src.floorY)) ? Number(src.floorY) : 0;
    if (src.motion) out.motion = src.motion;
    return out;
  }

  function lerpPose(a, b, k) {
    const mixArr = (left, right) => [lerp(left[0], right[0], k), lerp(left[1], right[1], k), lerp(left[2], right[2], k)];
    return {
      x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k),
      yaw: lerp(a.yaw, b.yaw, k), tilt: lerp(a.tilt, b.tilt, k), roll: lerp(a.roll, b.roll, k),
      floorY: lerp(a.floorY || 0, b.floorY || 0, k),
      armL: mixArr(a.armL, b.armL), armR: mixArr(a.armR, b.armR),
      legL: mixArr(a.legL, b.legL), legR: mixArr(a.legR, b.legR)
    };
  }

  /* Hermite cúbico com tangentes de Catmull-Rom: o movimento atravessa os
     keyframes com inércia em vez de parar e recomeçar em cada pose. */
  function hermiteScalar(v0, v1, v2, v3, t0, t1, t2, t3, u, hasPrev, hasNext) {
    const dt = t2 - t1;
    const m1 = hasPrev ? ((v2 - v0) / Math.max(1e-6, t2 - t0)) * dt * 0.72 : 0;
    const m2 = hasNext ? ((v3 - v1) / Math.max(1e-6, t3 - t1)) * dt * 0.72 : 0;
    const u2 = u * u;
    const u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * v1 + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * v2 + (u3 - u2) * m2;
  }

  function samplePoseKeys(keys, p, getPose) {
    if (!keys || !keys.length) return makePose();
    const q = clamp(Number(p) || 0, 0, 1);
    if (q <= keys[0].t) return clonePose(getPose(keys[0]));
    const last = keys[keys.length - 1];
    if (q >= last.t) return clonePose(getPose(last));
    let i = 1;
    while (i < keys.length - 1 && q > keys[i].t) i += 1;
    const k0 = keys[i - 1];
    const k1 = keys[i];
    const kPrev = keys[i - 2] || null;
    const kNext = keys[i + 1] || null;
    const span = Math.max(1e-6, k1.t - k0.t);
    const u = clamp((q - k0.t) / span, 0, 1);
    const p0 = getPose(k0);
    const p1 = getPose(k1);
    const pPrev = kPrev ? getPose(kPrev) : null;
    const pNext = kNext ? getPose(kNext) : null;
    const t0 = kPrev ? kPrev.t : k0.t;
    const t3 = kNext ? kNext.t : k1.t;
    const hasPrev = Boolean(kPrev);
    const hasNext = Boolean(kNext);
    const out = makePose();
    POSE_SCALARS.forEach((key) => {
      const v1 = Number(p0[key]) || 0;
      const v2 = Number(p1[key]) || 0;
      const v0 = pPrev ? (Number(pPrev[key]) || 0) : v1;
      const v3 = pNext ? (Number(pNext[key]) || 0) : v2;
      let v = hermiteScalar(v0, v1, v2, v3, t0, k0.t, k1.t, t3, u, hasPrev, hasNext);
      if (key === "y") {
        v = clamp(v, Math.max(0.12, Math.min(v1, v2) - 0.05), Math.max(v1, v2) + 0.05);
      } else if (key === "floorY") {
        v = clamp(v, Math.min(v1, v2) - 0.02, Math.max(v1, v2) + 0.02);
      }
      out[key] = Number.isFinite(v) ? v : v1;
    });
    POSE_LIMBS.forEach((key) => {
      const base = POSE_DEFAULTS[key];
      const a = Array.isArray(p0[key]) ? p0[key] : base;
      const b = Array.isArray(p1[key]) ? p1[key] : base;
      const pa = pPrev && Array.isArray(pPrev[key]) ? pPrev[key] : a;
      const pb = pNext && Array.isArray(pNext[key]) ? pNext[key] : b;
      const limits = key.startsWith("arm") ? LIMB_LIMITS.arm : LIMB_LIMITS.leg;
      out[key] = [0, 1, 2].map((j) => {
        const v = hermiteScalar(Number(pa[j]) || 0, Number(a[j]) || 0, Number(b[j]) || 0, Number(pb[j]) || 0, t0, k0.t, k1.t, t3, u, hasPrev, hasNext);
        return Number.isFinite(v) ? clamp(v, limits[j][0], limits[j][1]) : (Number(a[j]) || 0);
      });
    });
    if (p0.motion || p1.motion) {
      // metadados de movimento não são interpolados aqui
    }
    return out;
  }

  /* ============================================================
     Física procedural dos lutadores
     - Inércia de tronco e membros (arrasto, aceleração e frenagem)
     - Passada procedural proporcional à velocidade no chão
     - Física de voo (braços e joelhos reagindo a subida/queda)
     - Compressão de aterrissagem e amortecimento ragdoll no chão
     - Respiração/postura viva mesmo em poses paradas
     ============================================================ */
  function applyPosePhysics(rawPose, opts = {}) {
    const pose = clonePose(rawPose);
    delete pose.motion;
    const samplePose = typeof opts.samplePose === "function" ? opts.samplePose : null;
    if (!samplePose) return pose;
    const p = clamp(Number(opts.p) || 0, 0, 1);
    const duration = Math.max(0.5, Number(opts.duration) || 4);
    const floorY = Number.isFinite(Number(opts.floorY)) ? Number(opts.floorY) : (Number.isFinite(pose.floorY) ? pose.floorY : 0);
    const seed = Number(opts.seed) || 0;
    const eps = Math.min(0.02, Math.max(0.0035, 0.055 / duration));
    const pA = Math.max(0, p - eps);
    const pB = Math.min(1, p + eps);
    const pa = samplePose(pA);
    const pb = samplePose(pB);
    const spanTotal = Math.max(0.02, (pB - pA) * duration);
    const half = Math.max(0.012, (p - pA) * duration);
    const vx = clamp((pb.x - pa.x) / spanTotal, -9, 9);
    const vy = clamp((pb.y - pa.y) / spanTotal, -12, 12);
    const vz = clamp((pb.z - pa.z) / spanTotal, -9, 9);
    const ax = clamp((pb.x - 2 * pose.x + pa.x) / (half * half), -24, 24);
    const az = clamp((pb.z - 2 * pose.z + pa.z) / (half * half), -24, 24);
    const speed = Math.hypot(vx, vz);
    const height = pose.y - floorY;
    const tiltAbs = Math.abs(pose.tilt);
    const upright = (1 - smooth(clamp((tiltAbs - 0.62) / 0.55, 0, 1)))
      * smooth(clamp((height - 0.40) / 0.22, 0, 1));
    const time = p * duration;
    const sinY = Math.sin(pose.yaw);
    const cosY = Math.cos(pose.yaw);
    const vForward = vx * sinY + vz * cosY;
    const vRight = vx * cosY - vz * sinY;
    const aForward = ax * sinY + az * cosY;
    const aRight = ax * cosY - az * sinY;

    // 1) Respiração e postura viva
    const idle = upright * clamp(1 - speed / 1.8, 0, 1);
    const breath = Math.sin(time * 2.35 + seed * 1.9);
    const sway = Math.sin(time * 1.45 + seed * 2.7);
    pose.tilt += breath * 0.012 * idle;
    pose.roll += sway * 0.016 * idle;
    pose.armL[0] += breath * 0.035 * idle;
    pose.armR[0] += breath * 0.03 * idle;
    pose.armL[1] += (0.5 + 0.5 * breath) * 0.035 * idle;
    pose.armR[1] += (0.5 - 0.5 * breath) * 0.03 * idle;
    pose.legL[2] += breath * 0.018 * idle;
    pose.legR[2] += breath * 0.018 * idle;

    // 2) Passada procedural para corrida, aproximação e troca de base
    const airLift = smooth(clamp((height - 1.12) / 0.28, 0, 1));
    const gait = upright * smooth(clamp((speed - 0.85) / 2.1, 0, 1)) * (1 - airLift);
    let stridePhase = 0;
    if (gait > 0.001) {
      const cadence = 5.2 + Math.min(6.5, speed * 1.25);
      stridePhase = time * cadence + seed * 1.3;
      const stride = Math.sin(stridePhase);
      const bendL = Math.max(0, Math.sin(stridePhase + 0.75));
      const bendR = Math.max(0, Math.sin(stridePhase + PI + 0.75));
      pose.legL[0] += stride * 0.56 * gait;
      pose.legR[0] -= stride * 0.56 * gait;
      pose.legL[2] += bendL * 0.62 * gait;
      pose.legR[2] += bendR * 0.62 * gait;
      pose.legL[1] += 0.03 * bendL * gait;
      pose.legR[1] += 0.03 * bendR * gait;
      pose.armL[0] -= stride * 0.42 * gait;
      pose.armR[0] += stride * 0.42 * gait;
      pose.armL[2] += bendR * 0.32 * gait;
      pose.armR[2] += bendL * 0.32 * gait;
      pose.y += Math.abs(Math.cos(stridePhase)) * 0.028 * gait;
      pose.tilt += (0.075 + clamp(vForward * 0.012, -0.08, 0.12)) * gait;
      pose.roll += -stride * 0.028 * gait;
    }

    // 3) Arrasto e inércia dos membros durante deslocamento e frenagem
    if (upright > 0.001) {
      const trail = clamp(vForward * 0.045, -0.34, 0.34) * upright;
      pose.armL[0] -= trail * 0.55;
      pose.armR[0] -= trail * 0.55;
      pose.armL[1] += Math.abs(trail) * 0.26;
      pose.armR[1] += Math.abs(trail) * 0.26;
      const thrown = smooth(clamp((-aForward - 2.5) / 14, 0, 1)) * upright;
      pose.armL[1] += thrown * 0.28;
      pose.armR[1] += thrown * 0.28;
      pose.tilt += clamp(aForward * 0.011, -0.16, 0.2) * upright;
      pose.roll += clamp(-aRight * 0.012 - vRight * 0.018, -0.18, 0.18) * upright;
      pose.legL[1] += clamp(vRight * 0.02, -0.1, 0.1) * upright;
      pose.legR[1] -= clamp(vRight * 0.02, -0.1, 0.1) * upright;
    }

    // 4) Física no ar: membros reagem à subida e à queda
    if (airLift > 0.001) {
      const rise = clamp(vy / 5, -1, 1);
      const fall = Math.max(0, -rise);
      pose.armL[1] += (0.12 + fall * 0.22) * airLift;
      pose.armR[1] += (0.12 + fall * 0.22) * airLift;
      pose.armL[0] += (-rise * 0.1 + fall * 0.16) * airLift;
      pose.armR[0] += (-rise * 0.1 + fall * 0.16) * airLift;
      pose.legL[2] += (0.18 + Math.max(0, rise) * 0.22) * airLift;
      pose.legR[2] += (0.14 + Math.max(0, rise) * 0.18) * airLift;
      pose.tilt += clamp(-vy * 0.018, -0.1, 0.14) * airLift;
    }

    // 5) Compressão de aterrissagem (joelhos e tronco absorvem o peso)
    if (upright > 0.001 && vy < -0.35) {
      const near = smooth(clamp((1.0 - height) / 0.26, 0, 1));
      const landing = upright * near * smooth(clamp((-vy - 0.3) / 3.4, 0, 1));
      if (landing > 0.001) {
        pose.y -= landing * 0.1;
        pose.tilt += landing * 0.2;
        pose.legL[2] += landing * 0.62;
        pose.legR[2] += landing * 0.58;
        pose.legL[0] += landing * 0.26;
        pose.legR[0] += landing * 0.22;
        pose.armL[1] += landing * 0.22;
        pose.armR[1] += landing * 0.22;
        pose.armL[0] -= landing * 0.15;
        pose.armR[0] -= landing * 0.15;
      }
    }

    // 6) Amortecimento ragdoll: corpo caído ainda quica e espalha os membros
    const downed = 1 - upright;
    if (downed > 0.2 && height < 0.55 && vy < -0.25) {
      const slam = downed * smooth(clamp((-vy - 0.15) / 3.2, 0, 1)) * smooth(clamp((0.55 - height) / 0.25, 0, 1));
      if (slam > 0.001) {
        pose.y += slam * 0.05;
        pose.armL[1] += slam * 0.28;
        pose.armR[1] += slam * 0.24;
        pose.legL[2] += slam * 0.22;
        pose.legR[2] += slam * 0.18;
        pose.legL[1] += slam * 0.12;
        pose.legR[1] += slam * 0.12;
        pose.roll += slam * 0.14;
      }
    }

    // 7) Limites físicos e sanitização
    pose.y = Math.max(floorY + 0.12, pose.y);
    pose.x = clamp(pose.x, -3.05, 3.05);
    pose.z = clamp(pose.z, -2.12, 2.12);
    pose.yaw = Math.atan2(Math.sin(pose.yaw), Math.cos(pose.yaw));
    pose.roll *= 0.985;
    pose.tilt = lerp(pose.tilt, 0, 0.012 * idle);
    pose.tilt = clamp(pose.tilt, -PI * 1.6, PI * 1.6);
    pose.roll = clamp(pose.roll, -1.4, 1.4);
    POSE_LIMBS.forEach((key) => {
      const limits = key.startsWith("arm") ? LIMB_LIMITS.arm : LIMB_LIMITS.leg;
      pose[key] = [0, 1, 2].map((j) => {
        const v = Number(pose[key][j]);
        return Number.isFinite(v) ? clamp(v, limits[j][0], limits[j][1]) : POSE_DEFAULTS[key][j];
      });
    });
    pose.motion = {
      vx, vy, vz, speed, time, upright, airLift, gait,
      stride: stridePhase, seed, ax, az, floorY
    };
    return pose;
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
    const hy = BODY.headY;
    const hr = BODY.headR;
    local.pelvis = vec(0, 0, 0);
    local.chest = vec(0, 0.44, 0);
    local.neck = vec(0, BODY.shoulderY + 0.08, 0);
    local.head = vec(0, hy, 0);
    // Pontos de modelagem do rosto (frente = +Z local)
    local.headFront = vec(0, hy - 0.005, hr * 0.98);
    local.headTop = vec(0, hy + hr * 0.92, 0);
    local.eyeL = vec(-0.06, hy + 0.028, hr * 0.92);
    local.eyeR = vec(0.06, hy + 0.028, hr * 0.92);
    local.browL = vec(-0.066, hy + 0.062, hr * 0.88);
    local.browR = vec(0.066, hy + 0.062, hr * 0.88);
    local.nose = vec(0, hy - 0.016, hr * 1.08);
    local.mouth = vec(0, hy - 0.078, hr * 0.96);
    local.chin = vec(0, hy - hr * 0.86, 0.05);
    local.earL = vec(-hr * 0.96, hy - 0.005, 0);
    local.earR = vec(hr * 0.96, hy - 0.005, 0);
    local.shoulderL = vec(-BODY.shoulderX, BODY.shoulderY, 0);
    local.shoulderR = vec(BODY.shoulderX, BODY.shoulderY, 0);
    local.hipL = vec(-BODY.hipX, 0, 0);
    local.hipR = vec(BODY.hipX, 0, 0);

    [["armL", "shoulderL", -1], ["armR", "shoulderR", 1]].forEach(([key, origin, side]) => {
      const [pitch, out, elbow] = p[key];
      const upper = comboLimbDir(pitch, out, side * 0.55);
      const fore = comboLimbDir(pitch + elbow, out * 0.8, side * 0.2);
      local[key + "Elbow"] = add(local[origin], scale(upper, BODY.upperArm));
      local[key + "Wrist"] = add(local[key + "Elbow"], scale(fore, BODY.forearm * 0.8));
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
    world.meta = {
      yaw: p.yaw, tilt: p.tilt, roll: p.roll,
      floorY: p.floorY || 0, motion: p.motion || null,
      seed: (p.motion && p.motion.seed) || 0
    };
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

  function samplePoseField(keys, field, q) {
    return samplePoseKeys(keys, q, (key) => key[field]);
  }

  function sampleMove(type, progress) {
    const chor = getChoreography(type);
    const p = clamp(Number(progress) || 0, 0, 1);
    const keys = chor.keys;
    let idx = 0;
    while (idx < keys.length - 2 && p > keys[idx + 1].t) idx += 1;
    const a = keys[idx];
    const rawAtt = samplePoseField(keys, "att", p);
    const rawDef = samplePoseField(keys, "def", p);
    const att = applyPosePhysics(rawAtt, {
      samplePose: (q) => samplePoseField(keys, "att", q),
      p, duration: chor.duration, floorY: 0, seed: 1
    });
    const def = applyPosePhysics(rawDef, {
      samplePose: (q) => samplePoseField(keys, "def", q),
      p, duration: chor.duration, floorY: 0, seed: 2
    });
    const dx = att.x - def.x;
    const dz = att.z - def.z;
    const distance = Math.hypot(dx, dz);
    const verticalOverlap = Math.abs(att.y - def.y) < 0.85;
    if (verticalOverlap && distance < 0.22) {
      const push = (0.22 - distance) * 0.5;
      const nx = distance > 0.001 ? dx / distance : 1;
      const nz = distance > 0.001 ? dz / distance : 0;
      att.x = clamp(att.x + nx * push, -3.05, 3.05);
      att.z = clamp(att.z + nz * push, -2.12, 2.12);
      def.x = clamp(def.x - nx * push, -3.05, 3.05);
      def.z = clamp(def.z - nz * push, -2.12, 2.12);
    }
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

  const colorCache = new Map();
  function hexToRgb(hex) {
    const key = String(hex || "");
    const cached = colorCache.get(key);
    if (cached) return cached;
    let value = key.trim();
    if (/^#[0-9a-f]{3}$/i.test(value)) {
      value = "#" + value[1] + value[1] + value[2] + value[2] + value[3] + value[3];
    }
    const match = /^#([0-9a-f]{6})$/i.exec(value);
    const rgb = match ? [parseInt(match[1], 16) >> 16 & 255, parseInt(match[1], 16) >> 8 & 255, parseInt(match[1], 16) & 255] : [128, 138, 156];
    colorCache.set(key, rgb);
    return rgb;
  }
  function shade(hex, k) {
    const [r, g, b] = hexToRgb(hex);
    const t = clamp(Math.abs(k), 0, 1);
    const target = k >= 0 ? 255 : 0;
    const mix = (c) => Math.round(c + (target - c) * t);
    return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
  }
  function rgba(hex, alpha) {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function makePalette(spec) {
    return Object.assign({
      skin: "#c58a63", gear: "#232733", gearDark: "#0d0f16", trim: "#f0b429",
      pads: "#f0b429", boots: "#15161c", bootsDark: "#05060a", tape: "#f0b429",
      hair: "#1a120d", hairStyle: "short", striped: false
    }, spec);
  }

  const PALETTES = {
    attacker: makePalette({
      skin: "#c58a63", gear: "#232733", gearDark: "#0d0f16", trim: "#f0b429",
      pads: "#f0b429", boots: "#15161c", bootsDark: "#05060a", tape: "#f0b429",
      hair: "#1a120d", hairStyle: "short"
    }),
    defender: makePalette({
      skin: "#b97e58", gear: "#2457a6", gearDark: "#0d2148", trim: "#e8eefb",
      pads: "#e8eefb", boots: "#0f1a33", bootsDark: "#050a18", tape: "#e8eefb",
      hair: "#2a1a10", hairStyle: "fade"
    }),
    emerald: makePalette({
      skin: "#a86d4a", gear: "#0f7a5c", gearDark: "#063a2b", trim: "#d9f7e8",
      pads: "#d9f7e8", boots: "#0c1f19", bootsDark: "#04100c", tape: "#d9f7e8",
      hair: "#120d0a", hairStyle: "long"
    }),
    crimson: makePalette({
      skin: "#d19a72", gear: "#a32132", gearDark: "#4a0c14", trim: "#f3d9a4",
      pads: "#f3d9a4", boots: "#230a0e", bootsDark: "#0c0405", tape: "#f3d9a4",
      hair: "#5b3418", hairStyle: "short"
    }),
    purple: makePalette({
      skin: "#8f5c3f", gear: "#5f36a8", gearDark: "#271246", trim: "#e2d2ff",
      pads: "#e2d2ff", boots: "#1a1026", bootsDark: "#090512", tape: "#e2d2ff",
      hair: "#0d0a07", hairStyle: "fade"
    }),
    white: makePalette({
      skin: "#d6a681", gear: "#d9dde6", gearDark: "#7c8496", trim: "#1d2433",
      pads: "#1d2433", boots: "#e3e7ef", bootsDark: "#8e96a8", tape: "#1d2433",
      hair: "#c7a25a", hairStyle: "long"
    }),
    orange: makePalette({
      skin: "#c08660", gear: "#b75614", gearDark: "#4d2106", trim: "#ffe0b8",
      pads: "#ffe0b8", boots: "#22140b", bootsDark: "#0c0503", tape: "#ffe0b8",
      hair: "#241109", hairStyle: "short"
    }),
    referee: makePalette({
      skin: "#c99672", gear: "#23262e", gearDark: "#0c0e13", trim: "#f3f5f9",
      pads: "#15171d", boots: "#0f1116", bootsDark: "#040507", tape: "#f3f5f9",
      hair: "#2a2017", hairStyle: "short", striped: true
    })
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
        const ra = Math.max(1.4, radius * a.scale);
        const rb = Math.max(1.2, radius * b.scale);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 0.0001;
        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;
        const phi = Math.atan2(uy, ux);
        const r = Math.max(ra, rb);
        const lightSide = (nx * -0.5 + ny * -0.86) >= 0 ? 1 : -1;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        ctx.beginPath();
        ctx.moveTo(a.x + nx * ra, a.y + ny * ra);
        ctx.lineTo(b.x + nx * rb, b.y + ny * rb);
        ctx.arc(b.x, b.y, rb, phi + PI / 2, phi - PI / 2, true);
        ctx.lineTo(a.x - nx * ra, a.y - ny * ra);
        ctx.arc(a.x, a.y, ra, phi - PI / 2, phi + PI / 2, true);
        ctx.closePath();
        const grad = ctx.createLinearGradient(mx + nx * lightSide * r, my + ny * lightSide * r, mx - nx * lightSide * r, my - ny * lightSide * r);
        grad.addColorStop(0, shade(color, 0.42));
        grad.addColorStop(0.45, color);
        grad.addColorStop(1, shade(color, -0.5));
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = "rgba(2,4,9,0.55)";
        ctx.lineWidth = Math.max(1, r * 0.16);
        ctx.stroke();
      }
    });
  }

  function pushCircle(queue, point, radius, fill, stroke = "rgba(3,6,12,0.65)", depthBias = 0, opts = {}) {
    if (!point) return;
    const light = typeof fill === "string" ? shade(fill, 0.38) : (fill.light || "#ffffff");
    const base = typeof fill === "string" ? fill : (fill.base || fill.dark || "#888888");
    const dark = typeof fill === "string" ? shade(fill, -0.52) : (fill.dark || "#222222");
    const specular = opts.specular !== false;
    queue.push({
      depth: point.z + depthBias,
      draw(ctx) {
        const r = Math.max(1.5, radius * point.scale);
        const gradient = ctx.createRadialGradient(point.x - r * 0.34, point.y - r * 0.4, r * 0.08, point.x, point.y, r);
        gradient.addColorStop(0, light);
        gradient.addColorStop(0.55, base);
        gradient.addColorStop(1, dark);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(point.x, point.y, r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = Math.max(1, r * 0.12);
        ctx.stroke();
        if (specular && r > 2.4) {
          const sx = point.x - r * 0.34;
          const sy = point.y - r * 0.4;
          const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 0.48);
          sg.addColorStop(0, "rgba(255,255,255,0.5)");
          sg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.48, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = "rgba(255,232,196,0.28)";
          ctx.lineWidth = Math.max(1, r * 0.1);
          ctx.beginPath();
          ctx.arc(point.x, point.y, r * 0.84, PI * 0.06, PI * 0.42);
          ctx.stroke();
        }
      }
    });
  }

  function addBox(queue, project, x, y, z, sx, sy, sz, color, opts = {}) {
    const hx = sx / 2;
    const hz = sz / 2;
    const x0 = x - hx, x1 = x + hx;
    const y0 = y, y1 = y + sy;
    const z0 = z - hz, z1 = z + hz;
    const p = (px, py, pz) => vec(px, py, pz);
    const faces = [
      { pts: [p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)], k: 0.32 },
      { pts: [p(x0, y1, z1), p(x1, y1, z1), p(x1, y0, z1), p(x0, y0, z1)], k: 0.06 },
      { pts: [p(x1, y1, z0), p(x0, y1, z0), p(x0, y0, z0), p(x1, y0, z0)], k: -0.28 },
      { pts: [p(x1, y1, z0), p(x1, y1, z1), p(x1, y0, z1), p(x1, y0, z0)], k: -0.08 },
      { pts: [p(x0, y1, z1), p(x0, y1, z0), p(x0, y0, z0), p(x0, y0, z1)], k: -0.36 }
    ];
    const bias = opts.depthBias || 0;
    for (const face of faces) {
      const pts = face.pts.map(project);
      if (pts.some((pt) => !pt)) continue;
      const depth = pts.reduce((sum, pt) => sum + pt.z, 0) / pts.length + bias;
      const alpha = opts.alpha != null ? opts.alpha : 1;
      const tone = opts.tone != null ? opts.tone + face.k : face.k;
      queue.push({
        depth,
        draw(ctx) {
          tracePolygon(ctx, pts);
          ctx.globalAlpha = alpha;
          if (opts.gradient) {
            const topY = Math.min.apply(null, pts.map((pt) => pt.y));
            const bottomY = Math.max.apply(null, pts.map((pt) => pt.y));
            const g = ctx.createLinearGradient(0, topY, 0, bottomY);
            g.addColorStop(0, shade(color, Math.min(0.6, tone + 0.28)));
            g.addColorStop(1, shade(color, Math.max(-0.7, tone - 0.38)));
            ctx.fillStyle = g;
          } else {
            ctx.fillStyle = shade(color, tone);
          }
          ctx.fill();
          if (opts.stroke !== false) {
            ctx.strokeStyle = opts.strokeColor || "rgba(2,4,10,0.55)";
            ctx.lineWidth = opts.lineWidth || 1;
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      });
    }
  }

  function pushQuad3(queue, project, points3, fill, opts = {}) {
    const pts = points3.map(project);
    if (pts.some((pt) => !pt)) return;
    const depth = pts.reduce((sum, pt) => sum + pt.z, 0) / pts.length + (opts.depthBias || 0);
    queue.push({
      depth,
      draw(ctx) {
        tracePolygon(ctx, pts);
        if (typeof fill === "function") {
          ctx.fillStyle = fill(ctx, pts) || "rgba(0,0,0,0.3)";
        } else {
          ctx.fillStyle = fill;
        }
        if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
        if (opts.fill !== false) ctx.fill();
        if (opts.alpha != null) ctx.globalAlpha = 1;
        if (opts.stroke) {
          ctx.strokeStyle = opts.stroke;
          ctx.lineWidth = opts.lineWidth || 1;
          ctx.stroke();
        }
        if (typeof opts.after === "function") opts.after(ctx, pts);
      }
    });
  }

  function addRing(queue, project, opts = {}) {
    const s = opts.scale || 1;
    const ox = opts.cx || 0;
    const oz = opts.cz || 0;
    const hw = RING.halfW * s;
    const hd = RING.halfD * s;
    const apronH = RING.apronH;
    const postH = RING.postH;
    const ropeH = RING.ropeH;
    const P = (x, y, z) => vec(ox + x, y, oz + z);
    const corners = [P(-hw, 0, -hd), P(hw, 0, -hd), P(hw, 0, hd), P(-hw, 0, hd)];
    const pc = corners.map(project);
    const bias = opts.depthBias || 0;

    // Laterais do apron com faixa de LED
    for (let i = 0; i < 4; i += 1) {
      const j = (i + 1) % 4;
      const topA = pc[i], topB = pc[j];
      if (!topA || !topB) continue;
      const botA = project(P(corners[i].x * 1.04, -apronH, (corners[i].z - oz) * 1.08 + oz));
      const botB = project(P((corners[j].x - ox) * 1.04 + ox, -apronH, (corners[j].z - oz) * 1.08 + oz));
      if (!botA || !botB) continue;
      const depth = (topA.z + topB.z + botA.z + botB.z) / 4 + 0.4 + bias;
      queue.push({
        depth,
        draw(ctx) {
          tracePolygon(ctx, [topA, topB, botB, botA]);
          const topY = Math.min(topA.y, topB.y);
          const bottomY = Math.max(botA.y, botB.y);
          const g = ctx.createLinearGradient(0, topY, 0, Math.max(topY + 1, bottomY));
          g.addColorStop(0, "#1d2c50");
          g.addColorStop(0.14, "#14203c");
          g.addColorStop(0.62, "#0c1428");
          g.addColorStop(1, "#060a14");
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = "rgba(2,4,10,0.7)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
          // Faixa de LED superior do apron
          const ledY = lerp(topY, bottomY, 0.1);
          ctx.strokeStyle = "rgba(240,180,41,0.6)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(topA.x, topA.y);
          ctx.lineTo(topB.x, topB.y);
          ctx.stroke();
          ctx.strokeStyle = "rgba(255,220,130,0.28)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(lerp(topA.x, topB.x, 0.08), ledY);
          ctx.lineTo(lerp(topA.x, topB.x, 0.92), lerp(topA.y, topB.y, 0.92));
          ctx.stroke();
        }
      });
    }

    // Lona do ringue (plano y=0 em 3D)
    if (pc.every(Boolean)) {
      queue.push({
        depth: (pc[0].z + pc[1].z + pc[2].z + pc[3].z) / 4 + 0.6 + bias,
        draw(ctx) {
          tracePolygon(ctx, pc);
          const topY = Math.min(pc[0].y, pc[1].y, pc[2].y, pc[3].y);
          const bottomY = Math.max(pc[0].y, pc[1].y, pc[2].y, pc[3].y);
          const g = ctx.createLinearGradient(0, topY, 0, Math.max(topY + 1, bottomY));
          g.addColorStop(0, "#33476f");
          g.addColorStop(0.5, "#223356");
          g.addColorStop(1, "#121e38");
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = "rgba(2,4,10,0.75)";
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.save();
          tracePolygon(ctx, pc);
          ctx.clip();
          if (opts.matDetail === false) {
            ctx.restore();
            return;
          }
          // Textura sutil do lonado
          for (let row = 0; row < 5; row += 1) {
            const t = (row + 0.5) / 5;
            ctx.strokeStyle = `rgba(255,255,255,${0.025 + (row % 2) * 0.015})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pc[0].x, lerp(pc[0].y, pc[3].y, t) + 3);
            ctx.lineTo(pc[1].x, lerp(pc[1].y, pc[2].y, t) + 3);
            ctx.stroke();
          }
          const center = project(P(0, 0.006, 0));
          if (center) {
            // Elipse central e logo
            for (let ringIndex = 0; ringIndex < 2; ringIndex += 1) {
              const rx = (1.05 + ringIndex * 0.16) * s;
              const rz = (0.82 + ringIndex * 0.12) * s;
              const ringPts = [];
              for (let a = 0; a < 40; a += 1) {
                const ang = (a / 40) * TAU;
                ringPts.push(project(P(Math.cos(ang) * rx, 0.006, Math.sin(ang) * rz)));
              }
              if (ringPts.every(Boolean)) {
                ctx.beginPath();
                ringPts.forEach((pt, idx) => (idx ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
                ctx.closePath();
                if (ringIndex === 0) {
                  ctx.fillStyle = "rgba(9,16,34,0.42)";
                  ctx.fill();
                }
                ctx.strokeStyle = ringIndex === 0 ? "rgba(240,180,41,0.42)" : "rgba(255,255,255,0.14)";
                ctx.lineWidth = ringIndex === 0 ? 2.4 : 1.2;
                ctx.stroke();
              }
            }
            ctx.fillStyle = "rgba(244,222,166,0.34)";
            ctx.font = `900 ${Math.max(12, center.scale * 0.4)}px Impact, sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("WWE", center.x, center.y);
          }
          // Brilho do refletor sobre a lona
          const glow = ctx.createRadialGradient(center ? center.x : (pc[0].x + pc[2].x) / 2, center ? center.y : (pc[0].y + pc[2].y) / 2, 4, center ? center.x : (pc[0].x + pc[2].x) / 2, center ? center.y : (pc[0].y + pc[2].y) / 2, Math.max(60, center ? center.scale * 3.4 : 120));
          glow.addColorStop(0, "rgba(255,244,214,0.14)");
          glow.addColorStop(1, "rgba(255,244,214,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, 2000, 2000);
          ctx.restore();
        }
      });
    }

    // Postes, protetores de canto e cordas em 3D
    const posts = corners.map((c) => P((c.x - ox) * 1.02, 0, (c.z - oz) * 1.02));
    posts.forEach((post) => {
      pushBone(queue, project(P(post.x - ox, -apronH, post.z - oz)), project(P(post.x - ox, postH, post.z - oz)), 0.075, "#4b5468", bias);
      pushCircle(queue, project(vec(post.x, postH + 0.04, post.z)), 0.105, "#e7b93f", "rgba(3,6,12,0.6)", -0.04 + bias);
      // Base metálica do poste
      pushCircle(queue, project(vec(post.x, 0.04, post.z)), 0.095, "#2a3246", "rgba(3,6,12,0.6)", 0.01 + bias);
    });
    const ropeColors = ["#c94855", "#eef2f8", "#3f77d6"];
    const sagAmt = 0.035;
    for (let side = 0; side < 4; side += 1) {
      const a = posts[side];
      const b = posts[(side + 1) % 4];
      ropeH.forEach((height, ropeIndex) => {
        const segs = 10;
        const prev = [];
        for (let seg = 0; seg <= segs; seg += 1) {
          const t = seg / segs;
          const sag = Math.sin(t * PI) * sagAmt;
          const p = P(lerp(a.x - ox, b.x - ox, t), height - sag, lerp(a.z - oz, b.z - oz, t));
          prev.push(project(p));
        }
        for (let seg = 1; seg <= segs; seg += 1) {
          pushBone(queue, prev[seg - 1], prev[seg], 0.024, ropeColors[ropeIndex], bias);
        }
        // Protetores de corda nos cantos (pads)
        [a, b].forEach((corner, cornerIdx) => {
          const toward = cornerIdx === 0 ? b : a;
          const padEnd = P(lerp(corner.x - ox, toward.x - ox, 0.115), height, lerp(corner.z - oz, toward.z - oz, 0.115));
          const padStart = P(corner.x - ox, height, corner.z - oz);
          pushBone(queue, project(padStart), project(padEnd), 0.05, ropeColors[ropeIndex], bias - 0.03);
        });
      });
    }
  }

  function mixP(a, b, t) {
    return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t), scale: lerp(a.scale, b.scale, t) };
  }

  /* Segmento de membro com volume: cápsula com bojo muscular (bulge),
     gradiente de luz direcional, brilho especular, luz de recorte e contorno. */
  function pushLimb(queue, a, b, radiusA, radiusB, color, depthBias = 0, opts = {}) {
    if (!a || !b) return;
    const depth = (a.z + b.z) / 2 + depthBias;
    const bulge = Number.isFinite(opts.bulge) ? Math.max(0.85, Math.min(1.5, opts.bulge)) : 1;
    const spec = Number.isFinite(opts.spec) ? opts.spec : 0.24;
    const rim = opts.rim !== false;
    const lightK = Number.isFinite(opts.light) ? opts.light : 0.4;
    const darkK = Number.isFinite(opts.dark) ? opts.dark : 0.54;
    const strokeAlpha = Number.isFinite(opts.strokeAlpha) ? opts.strokeAlpha : 0.62;
    const strokeK = Number.isFinite(opts.strokeK) ? opts.strokeK : 0.14;
    const shadow = opts.shadow !== false;
    queue.push({
      depth,
      draw(ctx) {
        const ra = Math.max(1.2, radiusA * a.scale);
        const rb = Math.max(1.1, radiusB * b.scale);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 0.0001;
        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;
        const phi = Math.atan2(uy, ux);
        const lightSide = (nx * -0.5 + ny * -0.86) >= 0 ? 1 : -1;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const r = Math.max(ra, rb);
        const rc = ((ra + rb) / 2) * (2 * bulge - 1);
        if (shadow && r > 2.2) {
          ctx.save();
          ctx.strokeStyle = "rgba(2,5,12,0.2)";
          ctx.lineWidth = Math.max(1.4, r * 0.4);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(a.x - nx * lightSide * ra * 0.36, a.y - ny * lightSide * ra * 0.36);
          ctx.quadraticCurveTo(mx - nx * lightSide * rc * 0.36, my - ny * lightSide * rc * 0.36, b.x - nx * lightSide * rb * 0.36, b.y - ny * lightSide * rb * 0.36);
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        if (bulge > 1.001) {
          ctx.moveTo(a.x + nx * ra, a.y + ny * ra);
          ctx.quadraticCurveTo(mx + nx * rc, my + ny * rc, b.x + nx * rb, b.y + ny * rb);
          ctx.arc(b.x, b.y, rb, phi + PI / 2, phi - PI / 2, true);
          ctx.quadraticCurveTo(mx - nx * rc, my - ny * rc, a.x - nx * ra, a.y - ny * ra);
          ctx.arc(a.x, a.y, ra, phi - PI / 2, phi + PI / 2, true);
        } else {
          ctx.moveTo(a.x + nx * ra, a.y + ny * ra);
          ctx.lineTo(b.x + nx * rb, b.y + ny * rb);
          ctx.arc(b.x, b.y, rb, phi + PI / 2, phi - PI / 2, true);
          ctx.lineTo(a.x - nx * ra, a.y - ny * ra);
          ctx.arc(a.x, a.y, ra, phi - PI / 2, phi + PI / 2, true);
        }
        ctx.closePath();
        const g = ctx.createLinearGradient(
          mx + nx * lightSide * r, my + ny * lightSide * r,
          mx - nx * lightSide * r, my - ny * lightSide * r
        );
        g.addColorStop(0, shade(color, lightK));
        g.addColorStop(0.42, color);
        g.addColorStop(0.85, shade(color, -0.34));
        g.addColorStop(1, shade(color, -darkK));
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = `rgba(2,4,9,${strokeAlpha})`;
        ctx.lineWidth = Math.max(1, r * strokeK);
        ctx.stroke();
        if (rim && r > 2.6) {
          ctx.beginPath();
          ctx.moveTo(a.x - nx * lightSide * ra * 0.78, a.y - ny * lightSide * ra * 0.78);
          ctx.lineTo(b.x - nx * lightSide * rb * 0.78, b.y - ny * lightSide * rb * 0.78);
          ctx.strokeStyle = "rgba(255,236,206,0.24)";
          ctx.lineWidth = Math.max(1, r * 0.11);
          ctx.lineCap = "round";
          ctx.stroke();
        }
        if (spec > 0.01 && r > 2.4) {
          ctx.beginPath();
          ctx.moveTo(a.x + nx * lightSide * ra * 0.44, a.y + ny * lightSide * ra * 0.44);
          ctx.quadraticCurveTo(mx + nx * lightSide * rc * 0.5, my + ny * lightSide * rc * 0.5, b.x + nx * lightSide * rb * 0.44, b.y + ny * lightSide * rb * 0.44);
          ctx.strokeStyle = `rgba(255,255,255,${0.16 + spec * 0.42})`;
          ctx.lineWidth = Math.max(1, r * 0.2);
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }
    });
  }

  function addWrestler(queue, rig, palette, project) {
    const p = {};
    Object.keys(rig).forEach((key) => {
      if (key !== "ground" && key !== "meta") p[key] = project(rig[key]);
    });
    const pal = palette || PALETTES.attacker;
    const meta = rig.meta || {};
    const motion = meta.motion || null;
    const time = motion ? motion.time : 0;
    const speed = motion ? motion.speed : 0;
    const seed = meta.seed || 0;

    // Tronco (silhueta atlética em V, com peitoral, abdômen e iluminação de arena)
    const torsoPts = [p.shoulderL, p.shoulderR, p.hipR, p.hipL];
    if (torsoPts.every(Boolean)) {
      const depth = (p.shoulderL.z + p.shoulderR.z + p.hipR.z + p.hipL.z) / 4;
      queue.push({
        depth,
        draw(ctx) {
          const shL = p.shoulderL, shR = p.shoulderR, hipR = p.hipR, hipL = p.hipL;
          const shMid = { x: (shL.x + shR.x) / 2, y: (shL.y + shR.y) / 2 };
          const hipMid = { x: (hipL.x + hipR.x) / 2, y: (hipL.y + hipR.y) / 2 };
          const ax = shR.x - shL.x, ay = shR.y - shL.y;
          const aLen = Math.hypot(ax, ay) || 1;
          const rx = ax / aLen, ry = ay / aLen;
          let vx = hipMid.x - shMid.x, vy = hipMid.y - shMid.y;
          const vLen = Math.hypot(vx, vy) || 1;
          vx /= vLen; vy /= vLen;
          const shHalf = aLen / 2;
          const topY = Math.min(shL.y, shR.y);
          const bottomY = Math.max(hipL.y, hipR.y);
          const pt = (t, side, w) => ({
            x: lerp(shMid.x, hipMid.x, t) + rx * shHalf * w * side,
            y: lerp(shMid.y, hipMid.y, t) + ry * shHalf * w * side
          });
          const chestR = pt(0.28, 1, 1.15), chestL = pt(0.28, -1, 1.15);
          const waistR = pt(0.7, 1, 0.76), waistL = pt(0.7, -1, 0.76);
          const pathTorso = () => {
            ctx.beginPath();
            ctx.moveTo(shL.x, shL.y);
            ctx.quadraticCurveTo(shMid.x, topY - shHalf * 0.16, shR.x, shR.y);
            ctx.quadraticCurveTo(chestR.x, chestR.y, waistR.x, waistR.y);
            ctx.quadraticCurveTo(
              lerp(waistR.x, hipR.x, 0.5) + rx * shHalf * 0.05,
              lerp(waistR.y, hipR.y, 0.5) + ry * shHalf * 0.05,
              hipR.x, hipR.y
            );
            ctx.lineTo(hipL.x, hipL.y);
            ctx.quadraticCurveTo(
              lerp(waistL.x, hipL.x, 0.5) - rx * shHalf * 0.05,
              lerp(waistL.y, hipL.y, 0.5) - ry * shHalf * 0.05,
              waistL.x, waistL.y
            );
            ctx.quadraticCurveTo(chestL.x, chestL.y, shL.x, shL.y);
            ctx.closePath();
          };
          pathTorso();
          const g = ctx.createLinearGradient(
            shL.x - rx * shHalf * 0.5 - vx * shHalf * 0.3, topY - shHalf * 0.2,
            hipR.x + rx * shHalf * 0.6 + vx * shHalf * 0.2, bottomY + shHalf * 0.2
          );
          g.addColorStop(0, shade(pal.gear, 0.42));
          g.addColorStop(0.32, pal.gear);
          g.addColorStop(0.72, shade(pal.gear, -0.16));
          g.addColorStop(1, shade(pal.gearDark, -0.12));
          ctx.fillStyle = g;
          ctx.fill();

          ctx.save();
          pathTorso();
          ctx.clip();
          // Peitoral: dois volumes com brilho suave
          [1, -1].forEach((side) => {
            const pec = pt(0.24, side, 0.42);
            const pg = ctx.createRadialGradient(pec.x - rx * shHalf * 0.12 * side, pec.y - shHalf * 0.2, shHalf * 0.04, pec.x, pec.y, shHalf * 0.66);
            pg.addColorStop(0, `rgba(255,255,255,${side > 0 ? 0.2 : 0.15})`);
            pg.addColorStop(0.6, "rgba(255,255,255,0.03)");
            pg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.arc(pec.x, pec.y, shHalf * 0.66, 0, TAU);
            ctx.fill();
          });
          // Linha central do peito/abdômen
          ctx.strokeStyle = "rgba(2,4,10,0.34)";
          ctx.lineWidth = Math.max(1.1, shHalf * 0.05);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(lerp(shMid.x, hipMid.x, 0.1), lerp(shMid.y, hipMid.y, 0.1));
          ctx.quadraticCurveTo(
            lerp(shMid.x, hipMid.x, 0.44) + rx * shHalf * 0.02,
            lerp(shMid.y, hipMid.y, 0.44) + ry * shHalf * 0.02,
            lerp(shMid.x, hipMid.x, 0.8), lerp(shMid.y, hipMid.y, 0.8)
          );
          ctx.stroke();
          // Definição do abdômen
          [0.52, 0.64, 0.76].forEach((t) => {
            const a = pt(t, 1, 0.42), b = pt(t, -1, 0.42);
            ctx.strokeStyle = "rgba(2,5,12,0.2)";
            ctx.lineWidth = Math.max(1, shHalf * 0.035);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 + shHalf * 0.05, b.x, b.y);
            ctx.stroke();
          });
          // Sombra ambiente em direção ao quadril
          const ao = ctx.createLinearGradient(
            lerp(shMid.x, hipMid.x, 0.5), lerp(shMid.y, hipMid.y, 0.5),
            hipMid.x, hipMid.y
          );
          ao.addColorStop(0, "rgba(0,0,0,0)");
          ao.addColorStop(1, "rgba(0,0,0,0.32)");
          ctx.fillStyle = ao;
          ctx.fillRect(topY - shHalf * 2, topY - shHalf * 2, Math.max(3000, aLen * 8), Math.max(3000, (bottomY - topY) * 6));
          // Luz de recorte na lateral direita
          const rimA = pt(0.12, 1, 1.02), rimB = pt(0.5, 1, 0.98), rimC = pt(0.82, 1, 0.82);
          ctx.strokeStyle = "rgba(255,238,208,0.3)";
          ctx.lineWidth = Math.max(1.2, shHalf * 0.07);
          ctx.beginPath();
          ctx.moveTo(rimA.x, rimA.y);
          ctx.quadraticCurveTo(
            lerp(rimA.x, rimB.x, 0.35) + rx * shHalf * 0.12,
            lerp(rimA.y, rimB.y, 0.35) + ry * shHalf * 0.12,
            rimB.x, rimB.y
          );
          ctx.quadraticCurveTo(
            lerp(rimB.x, rimC.x, 0.5) + rx * shHalf * 0.04,
            lerp(rimB.y, rimC.y, 0.5) + ry * shHalf * 0.04,
            rimC.x, rimC.y
          );
          ctx.stroke();
          // Brilho dos refletores no ombro esquerdo
          const sheen = pt(0.06, -1, 0.55);
          const sg = ctx.createRadialGradient(sheen.x, sheen.y, 1, sheen.x, sheen.y, shHalf * 0.7);
          sg.addColorStop(0, "rgba(255,246,224,0.26)");
          sg.addColorStop(1, "rgba(255,246,224,0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sheen.x, sheen.y, shHalf * 0.7, 0, TAU);
          ctx.fill();
          if (pal.striped) {
            [0.32, 0.44, 0.56, 0.68].forEach((t) => {
              const topPt = { x: lerp(shL.x, shR.x, t), y: lerp(shL.y, shR.y, t) };
              const botPt = { x: lerp(hipL.x, hipR.x, t), y: lerp(hipL.y, hipR.y, t) };
              ctx.strokeStyle = "rgba(245,247,252,0.92)";
              ctx.lineWidth = Math.max(2, aLen * 0.075);
              ctx.beginPath();
              ctx.moveTo(topPt.x, topPt.y - shHalf * 0.2);
              ctx.lineTo(botPt.x, botPt.y + shHalf * 0.2);
              ctx.stroke();
            });
          }
          // Barra de trim no peito (V)
          const trimA = pt(0.04, -1, 0.92), trimB = pt(0.04, 1, 0.92);
          ctx.strokeStyle = rgba(pal.trim, 0.9);
          ctx.lineWidth = Math.max(1.4, aLen * 0.05);
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(trimA.x, trimA.y);
          ctx.lineTo(lerp(shMid.x, hipMid.x, 0.4), lerp(shMid.y, hipMid.y, 0.4));
          ctx.lineTo(trimB.x, trimB.y);
          ctx.stroke();
          // Sombra de contato nos ombros e quadris
          [p.shoulderL, p.shoulderR, p.hipL, p.hipR].forEach((joint) => {
            if (!joint) return;
            const jg = ctx.createRadialGradient(joint.x, joint.y, 1, joint.x, joint.y, shHalf * 0.42);
            jg.addColorStop(0, "rgba(0,0,0,0.3)");
            jg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = jg;
            ctx.beginPath();
            ctx.arc(joint.x, joint.y, shHalf * 0.42, 0, TAU);
            ctx.fill();
          });
          ctx.restore();
          pathTorso();
          ctx.strokeStyle = "rgba(2,4,9,0.72)";
          ctx.lineWidth = Math.max(1.3, aLen * 0.035);
          ctx.stroke();
        }
      });
    }

    // Quadril / sunga e faixa de cintura
    pushLimb(queue, p.hipL, p.hipR, 0.132, 0.132, pal.gearDark, -0.005, { bulge: 0.96, spec: 0.18, rim: false });
    pushLimb(queue, mixP(p.hipL, p.hipR, 0.16), mixP(p.hipL, p.hipR, 0.84), 0.052, 0.052, pal.trim, -0.02, { bulge: 1, spec: 0.4, rim: false });
    if (p.pelvis) {
      queue.push({
        depth: p.pelvis.z - 0.032,
        draw(ctx) {
          const r = Math.max(1.6, 0.036 * p.pelvis.scale);
          const g = ctx.createRadialGradient(p.pelvis.x - r * 0.3, p.pelvis.y - r * 0.32, r * 0.08, p.pelvis.x, p.pelvis.y, r);
          g.addColorStop(0, "#fff3c8");
          g.addColorStop(0.55, "#e0b040");
          g.addColorStop(1, "#7a5210");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.pelvis.x, p.pelvis.y, r, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = "rgba(24,14,4,0.6)";
          ctx.lineWidth = Math.max(1, r * 0.18);
          ctx.stroke();
        }
      });
    }

    // Trapézios e pescoço
    if (p.neck && p.shoulderL && p.shoulderR) {
      pushLimb(queue, p.neck, p.shoulderL, 0.05, 0.072, shade(pal.skin, -0.06), -0.014, { bulge: 0.94, spec: 0.14, rim: false });
      pushLimb(queue, p.neck, p.shoulderR, 0.05, 0.072, shade(pal.skin, -0.14), -0.016, { bulge: 0.94, spec: 0.14, rim: false });
    }
    pushLimb(queue, p.neck, p.head, 0.064, 0.056, pal.skin, -0.02, { bulge: 0.92, spec: 0.12, rim: false });

    // Cabeça modelada: crânio, cabelo, orelhas e rosto que acompanha a direção do olhar
    if (p.head) {
      const facing = p.headFront ? clamp((p.head.z - p.headFront.z) / 0.2, -1, 1) : 0.8;
      // Em perfil (facing ~ 0) o rosto continua visível; só some quando a nuca está virada para a câmera.
      const faceVis = smooth(clamp((facing + 0.42) / 0.55, 0, 1));
      queue.push({
        depth: p.head.z - 0.03,
        draw(ctx) {
          const r = Math.max(5, BODY.headR * p.head.scale * 1.06);
          const hx = p.head.x;
          const hy = p.head.y;
          const hair = pal.hair;
          const sway = Math.sin(time * 5.2 + seed * 1.7) * r * (0.03 + Math.min(0.09, speed * 0.02))
            + clamp(speed * 0.022, 0, 0.12) * r;
          const fdx = p.headFront ? p.headFront.x - hx : 0;
          const fdy = p.headFront ? p.headFront.y - hy : 0;
          const fMag = Math.hypot(fdx, fdy) || 0.0001;
          const faceOff = clamp(fMag / Math.max(1, r), 0, 0.92);
          const fux = faceOff > 0.04 ? fdx / fMag : 0;
          const fuy = faceOff > 0.04 ? fdy / fMag : 0;
          const clampToFace = (pt, k) => {
            if (!pt) return null;
            let dx = pt.x - hx, dy = pt.y - hy;
            const d = Math.hypot(dx, dy);
            const max = r * k;
            if (d > max && d > 0.0001) { dx *= max / d; dy *= max / d; }
            return { x: hx + dx, y: hy + dy };
          };
          const headPath = () => {
            ctx.beginPath();
            ctx.ellipse(hx, hy, r * 0.93, r * 1.05, 0, 0, TAU);
          };          // Cabelo comprido por trás da cabeça e dos ombros
          if (pal.hairStyle === "long") {
            ctx.fillStyle = shade(hair, -0.28);
            ctx.beginPath();
            ctx.ellipse(hx + sway * 0.4, hy + r * 0.4, r * 1.02, r * 1.36, 0, 0, TAU);
            ctx.fill();
            const hg = ctx.createLinearGradient(hx - r, hy - r, hx + r, hy + r * 1.9);
            hg.addColorStop(0, shade(hair, 0.3));
            hg.addColorStop(0.45, hair);
            hg.addColorStop(1, shade(hair, -0.42));
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.moveTo(hx - r * 1.0, hy - r * 0.1);
            ctx.quadraticCurveTo(hx - r * 1.34 + sway, hy + r * 0.9, hx - r * 0.9 + sway, hy + r * 1.92);
            ctx.quadraticCurveTo(hx - r * 0.34 + sway, hy + r * 1.46, hx, hy + r * 0.9);
            ctx.quadraticCurveTo(hx + r * 0.34 + sway, hy + r * 1.46, hx + r * 0.9 + sway, hy + r * 1.92);
            ctx.quadraticCurveTo(hx + r * 1.34 + sway, hy + r * 0.9, hx + r * 1.0, hy - r * 0.1);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "rgba(255,255,255,0.13)";
            ctx.lineWidth = Math.max(1, r * 0.08);
            ctx.beginPath();
            ctx.moveTo(hx - r * 0.95 + sway * 0.5, hy + r * 0.3);
            ctx.quadraticCurveTo(hx - r * 1.05 + sway, hy + r * 1.0, hx - r * 0.86 + sway, hy + r * 1.6);
            ctx.stroke();
          }
          // Crânio
          const g = ctx.createRadialGradient(hx - r * 0.38, hy - r * 0.44, r * 0.06, hx, hy + r * 0.12, r * 1.16);
          g.addColorStop(0, shade(pal.skin, 0.46));
          g.addColorStop(0.45, pal.skin);
          g.addColorStop(0.84, shade(pal.skin, -0.28));
          g.addColorStop(1, shade(pal.skin, -0.56));
          ctx.fillStyle = g;
          headPath();
          ctx.fill();
          ctx.strokeStyle = "rgba(2,4,9,0.7)";
          ctx.lineWidth = Math.max(1.1, r * 0.085);
          ctx.stroke();
          // Luz de recorte inferior direita
          ctx.strokeStyle = "rgba(255,234,204,0.34)";
          ctx.lineWidth = Math.max(1, r * 0.09);
          ctx.beginPath();
          ctx.ellipse(hx, hy, r * 0.93, r * 1.05, 0, PI * 0.06, PI * 0.54);
          ctx.stroke();
          // Sombra do maxilar
          const jaw = ctx.createRadialGradient(hx, hy + r * 0.62, r * 0.08, hx, hy + r * 0.62, r * 0.8);
          jaw.addColorStop(0, "rgba(34,14,8,0.32)");
          jaw.addColorStop(1, "rgba(34,14,8,0)");
          ctx.fillStyle = jaw;
          ctx.beginPath();
          ctx.arc(hx, hy + r * 0.24, r * 0.8, 0.08 * PI, 0.92 * PI);
          ctx.fill();

          // Rosto
          if (faceVis > 0.05 && p.eyeL && p.eyeR) {
            ctx.save();
            headPath();
            ctx.clip();
            ctx.globalAlpha = faceVis;
            const eyeL = clampToFace(p.eyeL, 0.78);
            const eyeR = clampToFace(p.eyeR, 0.78);
            const browL = clampToFace(p.browL, 0.84);
            const browR = clampToFace(p.browR, 0.84);
            const nose = clampToFace(p.nose, 0.94);
            const mouth = clampToFace(p.mouth, 0.76);
            const foreshorten = 0.42 + 0.58 * clamp(facing, 0, 1);
            // sombra nas órbitas
            [eyeL, eyeR].forEach((eye) => {
              const og = ctx.createRadialGradient(eye.x, eye.y, 0.5, eye.x, eye.y, r * 0.3);
              og.addColorStop(0, "rgba(40,16,8,0.3)");
              og.addColorStop(1, "rgba(40,16,8,0)");
              ctx.fillStyle = og;
              ctx.beginPath();
              ctx.arc(eye.x, eye.y, r * 0.3, 0, TAU);
              ctx.fill();
            });
            // Sobrancelhas
            ctx.strokeStyle = shade(hair, -0.1);
            ctx.lineWidth = Math.max(1.2, r * 0.095);
            ctx.lineCap = "round";
            [[browL, -1], [browR, 1]].forEach(([brow, side]) => {
              const bw = r * 0.16 * foreshorten;
              ctx.beginPath();
              ctx.moveTo(brow.x - bw, brow.y + r * 0.02 * side * 0.6);
              ctx.quadraticCurveTo(brow.x, brow.y - r * 0.05, brow.x + bw, brow.y - r * 0.01 * side);
              ctx.stroke();
            });
            // Olhos
            [[eyeL, -1], [eyeR, 1]].forEach(([eye, side]) => {
              const ew = r * 0.135 * foreshorten;
              const eh = r * 0.088;
              ctx.fillStyle = "rgba(250,246,240,0.94)";
              ctx.beginPath();
              ctx.ellipse(eye.x, eye.y, ew, eh, 0, 0, TAU);
              ctx.fill();
              ctx.strokeStyle = "rgba(34,16,10,0.7)";
              ctx.lineWidth = Math.max(1, r * 0.05);
              ctx.beginPath();
              ctx.ellipse(eye.x, eye.y, ew, eh, 0, PI * 1.05, PI * 1.95);
              ctx.stroke();
              // pupila olhando para a câmera/lado
              const look = clamp(facing, 0, 1) * 0.25 * side * -1;
              ctx.fillStyle = "#24150e";
              ctx.beginPath();
              ctx.arc(eye.x + ew * look, eye.y + eh * 0.12, Math.max(0.9, eh * 0.82), 0, TAU);
              ctx.fill();
              ctx.fillStyle = "rgba(255,255,255,0.85)";
              ctx.beginPath();
              ctx.arc(eye.x + ew * look - eh * 0.3, eye.y - eh * 0.28, Math.max(0.5, eh * 0.26), 0, TAU);
              ctx.fill();
            });
            // Nariz
            const midEye = { x: (eyeL.x + eyeR.x) / 2, y: (eyeL.y + eyeR.y) / 2 };
            ctx.strokeStyle = "rgba(74,32,14,0.42)";
            ctx.lineWidth = Math.max(1, r * 0.07);
            ctx.beginPath();
            ctx.moveTo(midEye.x + (nose.x - midEye.x) * 0.2, midEye.y + r * 0.06);
            ctx.quadraticCurveTo(nose.x - r * 0.05 * foreshorten, nose.y - r * 0.03, nose.x, nose.y);
            ctx.stroke();
            ctx.fillStyle = "rgba(255,244,226,0.34)";
            ctx.beginPath();
            ctx.ellipse(nose.x + r * 0.03 * foreshorten, nose.y - r * 0.03, r * 0.075, r * 0.05, 0, 0, TAU);
            ctx.fill();
            // Boca
            if (mouth) {
              const mw = r * 0.17 * foreshorten;
              ctx.strokeStyle = "rgba(74,24,16,0.72)";
              ctx.lineWidth = Math.max(1.1, r * 0.075);
              ctx.beginPath();
              ctx.moveTo(mouth.x - mw, mouth.y + r * 0.015);
              ctx.quadraticCurveTo(mouth.x, mouth.y + r * 0.065, mouth.x + mw, mouth.y - r * 0.005);
              ctx.stroke();
              ctx.strokeStyle = "rgba(255,214,196,0.28)";
              ctx.lineWidth = Math.max(1, r * 0.06);
              ctx.beginPath();
              ctx.moveTo(mouth.x - mw * 0.55, mouth.y + r * 0.07);
              ctx.quadraticCurveTo(mouth.x, mouth.y + r * 0.1, mouth.x + mw * 0.55, mouth.y + r * 0.055);
              ctx.stroke();
            }
            ctx.restore();
          }

          // Cabelo: setor que cobre topo e nuca, com a linha do cabelo voltada
          // para o lado oposto ao rosto (de frente, três-quartos ou perfil)
          if (pal.hairStyle !== "bald") {
            const st = pal.hairStyle === "fade"
              ? { half: 70, k: 0.78 }
              : pal.hairStyle === "long"
                ? { half: 88, k: 0.92 }
                : { half: 78, k: 0.84 };
            const upx = 0;
            const upy = -1;
            let cvx = upx - fux * faceOff * 1.08;
            let cvy = upy - fuy * faceOff * 1.08;
            const cvLen = Math.hypot(cvx, cvy) || 1;
            cvx /= cvLen;
            cvy /= cvLen;
            const centerAngle = Math.atan2(cvy, cvx);
            const half = (st.half + faceOff * 24) * PI / 180;
            const a1 = centerAngle - half;
            const a2 = centerAngle + half;
            const rxE = r * 0.93;
            const ryE = r * 1.05;
            const p1x = hx + rxE * Math.cos(a1);
            const p1y = hy + ryE * Math.sin(a1);
            const p2x = hx + rxE * Math.cos(a2);
            const p2y = hy + ryE * Math.sin(a2);
            const ctrlX = hx + cvx * r * st.k;
            const ctrlY = hy + cvy * r * st.k;
            ctx.save();
            headPath();
            ctx.clip();
            const hairGrad = ctx.createLinearGradient(hx - r * 0.9, hy - r, hx + r * 0.7, hy + r * 0.7);
            hairGrad.addColorStop(0, shade(hair, 0.42));
            hairGrad.addColorStop(0.38, hair);
            hairGrad.addColorStop(1, shade(hair, -0.52));
            ctx.fillStyle = hairGrad;
            ctx.beginPath();
            ctx.moveTo(p1x, p1y);
            ctx.ellipse(hx, hy, rxE, ryE, 0, a1, a2, false);
            ctx.quadraticCurveTo(ctrlX, ctrlY, p1x, p1y);
            ctx.closePath();
            ctx.fill();
            // Luz no topo do cabelo
            ctx.strokeStyle = "rgba(255,255,255,0.17)";
            ctx.lineWidth = Math.max(1, r * 0.1);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.ellipse(hx, hy, rxE * 0.78, ryE * 0.8, 0, centerAngle - half * 0.72, centerAngle + half * 0.72);
            ctx.stroke();
            // Mechas
            ctx.strokeStyle = shade(hair, 0.26);
            ctx.lineWidth = Math.max(1, r * 0.055);
            for (let s = -1; s <= 1; s += 1) {
              const ma = centerAngle + s * half * 0.42;
              ctx.beginPath();
              ctx.moveTo(hx + Math.cos(ma) * rxE * 0.95, hy + Math.sin(ma) * ryE * 0.95);
              ctx.quadraticCurveTo(
                hx + Math.cos(ma + s * 0.12) * rxE * 0.66,
                hy + Math.sin(ma + s * 0.12) * ryE * 0.66,
                hx + Math.cos(ma + s * 0.2) * rxE * 0.42,
                hy + Math.sin(ma + s * 0.2) * ryE * 0.42
              );
              ctx.stroke();
            }
            // Linha do cabelo com volume
            ctx.strokeStyle = shade(hair, 0.22);
            ctx.lineWidth = Math.max(1, r * 0.085);
            ctx.beginPath();
            ctx.moveTo(p2x, p2y);
            ctx.quadraticCurveTo(ctrlX, ctrlY, p1x, p1y);
            ctx.stroke();
            if (pal.hairStyle === "fade") {
              // laterais em degradê suave junto à linha do cabelo
              ctx.strokeStyle = "rgba(8,5,3,0.28)";
              ctx.lineWidth = Math.max(1, r * 0.16);
              ctx.beginPath();
              ctx.moveTo(p2x, p2y);
              ctx.quadraticCurveTo(ctrlX, ctrlY, p1x, p1y);
              ctx.stroke();
            }
            ctx.restore();
          } else {
            // careca: brilho especular no topo
            const hg2 = ctx.createRadialGradient(hx - r * 0.3, hy - r * 0.44, r * 0.04, hx - r * 0.3, hy - r * 0.44, r * 0.62);
            hg2.addColorStop(0, "rgba(255,248,232,0.62)");
            hg2.addColorStop(1, "rgba(255,248,232,0)");
            ctx.fillStyle = hg2;
            ctx.beginPath();
            ctx.ellipse(hx - r * 0.28, hy - r * 0.44, r * 0.5, r * 0.3, -0.5, 0, TAU);
            ctx.fill();
          }
          // Orelhas (aparecem nas laterais em visão frontal e no centro em perfil)
          if (faceVis > 0.1 && p.earL && p.earR) {
            const earOff = 0.3 * faceOff;
            [p.earL, p.earR].forEach((ear) => {
              if (!ear) return;
              const ex = hx + (ear.x - hx) * 0.9 - fux * r * earOff;
              const ey = hy + (ear.y - hy) * 0.9 + r * 0.03;
              const eg = ctx.createRadialGradient(ex - r * 0.05, ey - r * 0.06, 1, ex, ey, r * 0.25);
              eg.addColorStop(0, shade(pal.skin, 0.18));
              eg.addColorStop(1, shade(pal.skin, -0.36));
              ctx.fillStyle = eg;
              ctx.beginPath();
              ctx.ellipse(ex, ey, r * 0.155, r * 0.24, 0, 0, TAU);
              ctx.fill();
              ctx.strokeStyle = "rgba(2,4,9,0.5)";
              ctx.lineWidth = Math.max(1, r * 0.06);
              ctx.stroke();
              ctx.strokeStyle = "rgba(70,30,14,0.5)";
              ctx.lineWidth = Math.max(1, r * 0.05);
              ctx.beginPath();
              ctx.ellipse(ex, ey + r * 0.01, r * 0.075, r * 0.13, -0.2, PI * 0.9, PI * 2.1);
              ctx.stroke();
            });
          }
          // Cabelo comprido: mechas frontais emoldurando o rosto
          if (pal.hairStyle === "long") {
            [-1, 1].forEach((side) => {
              const lockX = hx + side * r * (0.88 + 0.04 * Math.sin(time * 3.1 + side)) + sway * 0.4;
              ctx.strokeStyle = side > 0 ? shade(hair, 0.22) : shade(hair, 0.1);
              ctx.lineWidth = r * 0.3;
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(hx + side * r * 0.74, hy - r * 0.36);
              ctx.quadraticCurveTo(lockX + side * r * 0.26, hy + r * 0.46, lockX + side * r * 0.06, hy + r * 1.5);
              ctx.stroke();
            });
          }
        }
      });
    }

    // Braços com deltoide, bíceps, cotovelo, antebraço, fita e punho fechado
    ["L", "R"].forEach((side) => {
      const shoulder = p["shoulder" + side];
      const elbow = p["arm" + side + "Elbow"];
      const hand = p["arm" + side + "Hand"];
      const wrist = p["arm" + side + "Wrist"] || mixP(elbow, hand, 0.8);
      if (!shoulder || !elbow || !hand) return;
      pushCircle(queue, shoulder, 0.096, { light: shade(pal.gear, 0.42), base: pal.gear, dark: pal.gearDark }, "rgba(2,4,9,0.62)", 0.005);
      pushLimb(queue, shoulder, elbow, 0.08, 0.064, pal.skin, -0.012, { bulge: 1.22, spec: 0.26 });
      pushCircle(queue, elbow, 0.062, { light: shade(pal.skin, 0.3), base: pal.skin, dark: shade(pal.skin, -0.48) }, "rgba(2,4,9,0.55)", -0.014);
      pushLimb(queue, elbow, wrist, 0.06, 0.04, pal.skin, -0.016, { bulge: 1.14, spec: 0.22 });
      pushLimb(queue, mixP(elbow, hand, 0.72), mixP(elbow, hand, 0.9), 0.05, 0.048, pal.tape, -0.026, { bulge: 1, spec: 0.36, rim: false });
      // Punho fechado + polegar
      const fDx = hand.x - elbow.x, fDy = hand.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      const fx = fDx / fLen, fy = fDy / fLen;
      pushCircle(queue, hand, 0.06, { light: shade(pal.skin, 0.34), base: pal.skin, dark: shade(pal.skin, -0.46) }, "rgba(2,4,9,0.58)", -0.03);
      const thumbPt = {
        x: hand.x - fy * 0.046 * hand.scale - fx * 0.012 * hand.scale,
        y: hand.y + fx * 0.046 * hand.scale - fy * 0.012 * hand.scale,
        z: hand.z,
        scale: hand.scale
      };
      pushCircle(queue, thumbPt, 0.038, { light: shade(pal.skin, 0.3), base: pal.skin, dark: shade(pal.skin, -0.46) }, "rgba(2,4,9,0.52)", -0.036, { specular: false });
      queue.push({
        depth: hand.z - 0.04,
        draw(ctx) {
          const r = Math.max(2, 0.06 * hand.scale);
          if (r < 3.2) return;
          ctx.strokeStyle = "rgba(40,18,8,0.34)";
          ctx.lineWidth = Math.max(1, r * 0.14);
          ctx.lineCap = "round";
          for (let k = -1; k <= 1; k += 1) {
            const ox = -fy * k * r * 0.42;
            const oy = fx * k * r * 0.42;
            ctx.beginPath();
            ctx.moveTo(hand.x + ox + fx * r * 0.18, hand.y + oy + fy * r * 0.18);
            ctx.lineTo(hand.x + ox - fx * r * 0.34, hand.y + oy - fy * r * 0.34);
            ctx.stroke();
          }
          ctx.fillStyle = "rgba(255,240,220,0.24)";
          ctx.beginPath();
          ctx.ellipse(hand.x + fx * r * 0.2, hand.y + fy * r * 0.2, r * 0.34, r * 0.18, Math.atan2(fy, fx), 0, TAU);
          ctx.fill();
        }
      });
    });

    // Pernas: coxa com quadríceps, calção, joelheira, panturrilha, bota e solado
    ["L", "R"].forEach((side) => {
      const hip = p["hip" + side];
      const knee = p["leg" + side + "Knee"];
      const ankle = p["leg" + side + "Ankle"];
      const toe = p["leg" + side + "Toe"];
      if (!hip || !knee || !ankle || !toe) return;
      pushLimb(queue, hip, knee, 0.115, 0.084, pal.skin, -0.004, { bulge: 1.17, spec: 0.22 });
      pushLimb(queue, hip, mixP(hip, knee, 0.34), 0.124, 0.108, pal.gearDark, -0.018, { bulge: 1.05, spec: 0.16, rim: false });
      pushLimb(queue, mixP(hip, knee, 0.78), mixP(knee, ankle, 0.16), 0.092, 0.082, pal.pads, -0.022, { bulge: 1.02, spec: 0.3, rim: false });
      pushCircle(queue, knee, 0.09, { light: shade(pal.pads, 0.36), base: pal.pads, dark: shade(pal.pads, -0.52) }, "rgba(2,4,9,0.58)", -0.024);
      pushLimb(queue, mixP(knee, ankle, 0.12), mixP(knee, ankle, 0.24), 0.09, 0.08, pal.pads, -0.02, { bulge: 1, spec: 0.3, rim: false });
      pushLimb(queue, knee, mixP(knee, ankle, 0.58), 0.082, 0.066, pal.skin, -0.006, { bulge: 1.2, spec: 0.22 });
      const bootTop = mixP(knee, ankle, 0.54);
      pushLimb(queue, bootTop, ankle, 0.075, 0.06, pal.boots, -0.016, { bulge: 1.05, spec: 0.32 });
      // Detalhe de acabamento no cano da bota
      pushLimb(queue, mixP(bootTop, ankle, 0.08), mixP(bootTop, ankle, 0.2), 0.076, 0.072, pal.trim, -0.024, { bulge: 1, spec: 0.2, rim: false });
      // Pé e biqueira
      pushLimb(queue, ankle, toe, 0.066, 0.05, pal.boots, -0.02, { bulge: 1.06, spec: 0.34 });
      // Solado
      pushLimb(
        queue,
        { x: ankle.x, y: ankle.y + 0.044 * ankle.scale, z: ankle.z - 0.004, scale: ankle.scale },
        { x: toe.x, y: toe.y + 0.04 * toe.scale, z: toe.z - 0.004, scale: toe.scale },
        0.03, 0.024, pal.bootsDark, -0.026, { bulge: 1, spec: 0, rim: false, dark: 0.3, strokeAlpha: 0.4 }
      );
      pushCircle(queue, toe, 0.052, { light: shade(pal.boots, 0.36), base: pal.boots, dark: pal.bootsDark }, "rgba(2,4,9,0.62)", -0.026);
      // Faixa / cadarço
      pushLimb(queue, mixP(ankle, toe, 0.42), mixP(ankle, toe, 0.78), 0.05, 0.036, pal.trim, -0.032, { bulge: 1, spec: 0.32, rim: false });
    });
  }

  function addGroundShadow(queue, rig, project) {
    const pelvis = rig.pelvis;
    const center = project(vec(pelvis.x, 0.012, pelvis.z));
    if (!center) return;
    const height = Math.max(0, pelvis.y - 0.25);
    const spread = clamp(1.26 - height * 0.24, 0.55, 1.22);
    const rx = Math.max(10, 0.64 * center.scale * spread);
    const ry = Math.max(5, 0.21 * center.scale * spread);
    // Sombra de contato mais fechada, deslocada na direção da luz
    const core = project(vec(pelvis.x - 0.14, 0.014, pelvis.z - 0.08));
    // Sombra direcional projetada no lonado (silhueta suave a partir dos membros)
    const castParts = [];
    const castSpec = [
      ["head", 0.3], ["chest", 0.38], ["pelvis", 0.34],
      ["shoulderL", 0.2], ["shoulderR", 0.2],
      ["armLHand", 0.16], ["armRHand", 0.16],
      ["legLKnee", 0.2], ["legRKnee", 0.2],
      ["legLAnkle", 0.17], ["legRAnkle", 0.17]
    ];
    castSpec.forEach(([key, radius]) => {
      const pt = rig[key];
      if (!pt) return;
      const h = Math.max(0, pt.y);
      const gp = project(vec(pt.x + h * 0.3 + 0.04, 0.013, pt.z + h * 0.16 + 0.02));
      if (!gp) return;
      castParts.push({ x: gp.x, y: gp.y, r: Math.max(5, radius * gp.scale * (1.08 + h * 0.1)) });
    });
    queue.push({
      depth: center.z + 0.55,
      draw(ctx) {
        // 1) silhueta direcional
        castParts.forEach((part) => {
          const cg = ctx.createRadialGradient(part.x, part.y, part.r * 0.15, part.x, part.y, part.r);
          cg.addColorStop(0, "rgba(0,0,0,0.14)");
          cg.addColorStop(0.6, "rgba(0,0,0,0.06)");
          cg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(part.x, part.y, part.r, 0, TAU);
          ctx.fill();
        });
        // 2) sombra de contato principal
        ctx.save();
        ctx.translate(center.x, center.y);
        ctx.scale(1, ry / rx);
        const gradient = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
        gradient.addColorStop(0, "rgba(0,0,0,0.54)");
        gradient.addColorStop(0.55, "rgba(0,0,0,0.24)");
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, TAU);
        ctx.fill();
        ctx.restore();
        if (core) {
          ctx.save();
          ctx.translate(core.x, core.y);
          ctx.scale(1, (ry * 0.62) / (rx * 0.62));
          const g2 = ctx.createRadialGradient(0, 0, 1, 0, 0, rx * 0.62);
          g2.addColorStop(0, "rgba(0,0,0,0.45)");
          g2.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g2;
          ctx.beginPath();
          ctx.arc(0, 0, rx * 0.62, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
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
        for (let layer = 0; layer < 2; layer += 1) {
          const ringPts = [];
          const r = (0.22 + progress * (1.15 + layer * 0.35)) * strength;
          for (let i = 0; i < 26; i += 1) {
            const ang = (i / 26) * TAU;
            ringPts.push(project(vec(pos[0] + Math.cos(ang) * r, 0.03, pos[2] + Math.sin(ang) * r * 0.82)));
          }
          if (ringPts.every(Boolean)) {
            ctx.beginPath();
            ringPts.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
            ctx.closePath();
            ctx.strokeStyle = layer === 0 ? `rgba(255,224,150,${0.7 * fade})` : `rgba(255,255,255,${0.28 * fade})`;
            ctx.lineWidth = Math.max(1.2, (layer === 0 ? 5 : 2.4) * fade * centerP.scale / 65);
            ctx.stroke();
          }
        }
        // Poeira levantada junto ao ponto de impacto
        for (let i = 0; i < 8; i += 1) {
          const ang = (i / 8) * TAU + 0.4;
          const dist = (0.18 + progress * 0.62) * strength;
          const pt = project(vec(pos[0] + Math.cos(ang) * dist, 0.025, pos[2] + Math.sin(ang) * dist * 0.72));
          if (!pt) continue;
          const rad = Math.max(3, (14 + progress * 26) * (pt.scale / 65) * fade);
          const dust = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, rad);
          dust.addColorStop(0, `rgba(210,196,170,${0.3 * fade})`);
          dust.addColorStop(1, "rgba(210,196,170,0)");
          ctx.fillStyle = dust;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, rad, 0, TAU);
          ctx.fill();
        }
        // Faíscas / partículas 3D
        const count = 22;
        for (let i = 0; i < count; i += 1) {
          const ang = (i / count) * TAU + progress * 0.9;
          const speed = (0.62 + (i % 5) * 0.24) * strength;
          const dist = progress * speed;
          const lift = Math.sin(progress * PI) * 0.55 * ((i % 3) + 1) / 2;
          const p = project(vec(pos[0] + Math.cos(ang) * dist, Math.max(0.03, pos[1] - 0.05 + lift - progress * 0.18), pos[2] + Math.sin(ang) * dist * 0.68));
          if (!p) continue;
          const sparkFade = fade * fade;
          ctx.strokeStyle = i % 3 === 0 ? `rgba(255,238,180,${0.9 * sparkFade})` : `rgba(255,196,96,${0.75 * sparkFade})`;
          ctx.lineWidth = Math.max(1, 2.2 * (p.scale / 65));
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - Math.cos(ang) * 5 * (p.scale / 65), p.y - Math.sin(ang) * 4 * (p.scale / 65) + 3);
          ctx.stroke();
        }
        // Clarão central
        const rad = (20 + progress * 46) * strength * (centerP.scale / 65);
        const grad = ctx.createRadialGradient(centerP.x, centerP.y, 0, centerP.x, centerP.y, Math.max(8, rad));
        grad.addColorStop(0, `rgba(255,246,214,${0.9 * fade})`);
        grad.addColorStop(0.38, `rgba(255,196,84,${0.42 * fade})`);
        grad.addColorStop(1, "rgba(255,180,60,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(centerP.x, centerP.y, Math.max(8, rad), 0, TAU);
        ctx.fill();
      }
    });
  }

  function drawArenaBackground(ctx, width, height, progress, mood = {}) {
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#050810");
    bg.addColorStop(0.48, "#0b1324");
    bg.addColorStop(1, "#04060c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const compact = Boolean(mood.compact);
    const glow = ctx.createRadialGradient(width * 0.5, height * 0.32, 8, width * 0.5, height * 0.38, width * 0.62);
    glow.addColorStop(0, "rgba(240,180,41,0.16)");
    glow.addColorStop(0.42, "rgba(58,96,180,0.13)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Treliça de luzes no topo da arena
    const trussY = height * 0.085;
    ctx.strokeStyle = "rgba(90,104,132,0.55)";
    ctx.lineWidth = Math.max(1, width * 0.0026);
    ctx.beginPath();
    ctx.moveTo(0, trussY);
    ctx.lineTo(width, trussY);
    ctx.moveTo(0, trussY + height * 0.045);
    ctx.lineTo(width, trussY + height * 0.045);
    ctx.stroke();
    ctx.strokeStyle = "rgba(70,82,106,0.42)";
    const bays = compact ? 4 : 8;
    for (let b = 0; b < bays; b += 1) {
      const bx0 = (b / bays) * width;
      const bx1 = ((b + 1) / bays) * width;
      ctx.beginPath();
      ctx.moveTo(bx0, trussY);
      ctx.lineTo(bx1, trussY + height * 0.045);
      ctx.moveTo(bx1, trussY);
      ctx.lineTo(bx0, trussY + height * 0.045);
      ctx.stroke();
    }

    // Feixes de luz volumétricos
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const lampCount = compact ? 4 : 6;
    for (let i = 0; i < lampCount; i += 1) {
      const lx = width * ((i + 0.5) / lampCount);
      const sweep = Math.sin(progress * TAU + i * 1.3) * width * 0.03;
      const beam = ctx.createLinearGradient(lx, trussY, lx + sweep, height * 0.74);
      beam.addColorStop(0, "rgba(255,236,190,0.2)");
      beam.addColorStop(0.45, "rgba(190,210,255,0.07)");
      beam.addColorStop(1, "rgba(190,210,255,0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(lx - width * 0.014, trussY + height * 0.03);
      ctx.lineTo(lx + width * 0.014, trussY + height * 0.03);
      ctx.lineTo(lx + sweep + width * 0.13, height * 0.78);
      ctx.lineTo(lx + sweep - width * 0.13, height * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,240,200,0.9)";
      ctx.beginPath();
      ctx.arc(lx, trussY + height * 0.028, Math.max(1.6, width * 0.006), 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    // Arquibancada: silhuetas da plateia
    if (!compact) {
      const rows = 5;
      for (let row = 0; row < rows; row += 1) {
        const rowT = row / (rows - 1);
        const baseY = height * (0.33 + rowT * 0.2);
        const headR = 2.1 + rowT * 2.6;
        const spacing = width * (0.021 + rowT * 0.014);
        const count = Math.ceil(width / spacing) + 2;
        const shadeAlpha = 0.5 + rowT * 0.35;
        for (let i = 0; i < count; i += 1) {
          const seed = ((i * 9301 + row * 49297) % 233280) / 233280;
          const x = i * spacing + (seed - 0.5) * spacing * 0.7 - spacing;
          const bob = Math.sin(progress * TAU * 2 + i * 1.7 + row) * 1.2;
          const y = baseY + (seed - 0.5) * headR * 2 + bob;
          const tint = i % 5 === 0 ? "47,58,84" : i % 3 === 0 ? "72,54,48" : "34,42,62";
          const shirt = i % 4 === 0 ? "110,36,42" : i % 4 === 1 ? "28,54,96" : "24,28,40";
          ctx.fillStyle = `rgba(${shirt},${shadeAlpha})`;
          ctx.beginPath();
          ctx.ellipse(x, y + headR * 1.9, headR * 2.1, headR * 1.55, 0, 0, TAU);
          ctx.fill();
          ctx.fillStyle = `rgba(${tint},${shadeAlpha + 0.1})`;
          ctx.beginPath();
          ctx.arc(x, y, headR, 0, TAU);
          ctx.fill();
          if ((i + row * 3) % 11 === 0) {
            ctx.fillStyle = "rgba(255,232,170,0.55)";
            ctx.fillRect(x - headR * 0.35, y - headR * 0.1, headR * 0.7, headR * 0.22);
          }
        }
      }
    }

    // Clarões de câmeras fotográficas (determinísticos)
    const flashes = compact ? 8 : 22;
    for (let i = 0; i < flashes; i += 1) {
      const seedX = ((i * 7919 + 104729) % 100000) / 100000;
      const seedY = ((i * 3571 + 7907) % 100000) / 100000;
      const phase = ((i * 6151) % 100) / 100;
      const twinkle = Math.max(0, Math.sin(progress * TAU * 3 + phase * TAU + i * 0.9));
      if (twinkle < 0.62) continue;
      const fx = width * (0.04 + seedX * 0.92);
      const fy = height * (0.27 + seedY * 0.3);
      const alpha = (twinkle - 0.62) * 2.1;
      const fr = 1.6 + (i % 3) * 0.8;
      ctx.fillStyle = `rgba(255,250,230,${alpha})`;
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = `rgba(255,250,230,${alpha * 0.55})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx - fr * 2.6, fy);
      ctx.lineTo(fx + fr * 2.6, fy);
      ctx.moveTo(fx, fy - fr * 2.6);
      ctx.lineTo(fx, fy + fr * 2.6);
      ctx.stroke();
    }
  }

  function addArenaProps(queue, project, opts = {}) {
    const progress = clamp(Number(opts.progress) || 0, 0, 1);
    const floorY = -RING.apronH;
    // Piso da arena
    const floorPts = [vec(-10, floorY, -8.5), vec(10, floorY, -8.5), vec(10, floorY, 6.5), vec(-10, floorY, 6.5)].map(project);
    if (floorPts.every(Boolean)) {
      queue.push({
        depth: 100,
        draw(ctx) {
          tracePolygon(ctx, floorPts);
          const g = ctx.createLinearGradient(0, Math.min(floorPts[0].y, floorPts[1].y), 0, Math.max(floorPts[2].y, floorPts[3].y));
          g.addColorStop(0, "#0a1120");
          g.addColorStop(0.55, "#0e1729");
          g.addColorStop(1, "#060a13");
          ctx.fillStyle = g;
          ctx.fill();
          // Poça de luz do ringue no piso
          const center = project(vec(0, floorY + 0.01, 0.4));
          if (center) {
            ctx.save();
            tracePolygon(ctx, floorPts);
            ctx.clip();
            const pool = ctx.createRadialGradient(center.x, center.y, 10, center.x, center.y, Math.max(120, center.scale * 5.2));
            pool.addColorStop(0, "rgba(120,150,220,0.2)");
            pool.addColorStop(0.5, "rgba(80,100,170,0.08)");
            pool.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = pool;
            ctx.fillRect(0, 0, 2400, 2400);
            ctx.restore();
          }
        }
      });
    }

    // Palco com painel de LED ao fundo
    const wallZ = -7.4;
    pushQuad3(queue, project, [vec(-4.1, floorY, wallZ), vec(4.1, floorY, wallZ), vec(4.1, 3.0, wallZ), vec(-4.1, 3.0, wallZ)], (ctx, pts) => {
      const topY = Math.min(pts[2].y, pts[3].y);
      const bottomY = Math.max(pts[0].y, pts[1].y);
      const g = ctx.createLinearGradient(0, topY, 0, bottomY);
      g.addColorStop(0, "#0d1533");
      g.addColorStop(0.55, "#151343");
      g.addColorStop(1, "#250d2e");
      return g;
    }, {
      after(ctx, pts) {
        const cx = (pts[0].x + pts[1].x) / 2;
        const cy = (pts[0].y + pts[1].y + pts[2].y + pts[3].y) / 4;
        const w = Math.abs(pts[1].x - pts[0].x);
        const h = Math.abs(pts[3].y - pts[0].y);
        ctx.save();
        ctx.globalAlpha = 0.4;
        ctx.strokeStyle = "rgba(120,150,255,0.35)";
        ctx.lineWidth = 1;
        for (let i = 1; i < 6; i += 1) {
          const x = lerp(pts[0].x, pts[1].x, i / 6);
          ctx.beginPath();
          ctx.moveTo(x, Math.min(pts[2].y, pts[3].y));
          ctx.lineTo(x, Math.max(pts[0].y, pts[1].y));
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(244,248,255,0.82)";
        ctx.font = `900 ${Math.max(16, w * 0.2)}px Impact, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(opts.label || "WWE", cx, cy + h * 0.03);
        const sheenX = lerp(pts[0].x, pts[1].x, 0.2 + ((progress * 0.6) % 0.7));
        const sheen = ctx.createLinearGradient(sheenX - w * 0.08, 0, sheenX + w * 0.08, 0);
        sheen.addColorStop(0, "rgba(255,255,255,0)");
        sheen.addColorStop(0.5, "rgba(255,255,255,0.13)");
        sheen.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = sheen;
        ctx.fillRect(pts[0].x, Math.min(pts[2].y, pts[3].y), w, h);
        ctx.restore();
      }
    });
    // Estrutura ao redor do painel
    pushBone(queue, project(vec(-4.3, floorY, wallZ + 0.02)), project(vec(-4.3, 3.15, wallZ + 0.02)), 0.07, "#333d54");
    pushBone(queue, project(vec(4.3, floorY, wallZ + 0.02)), project(vec(4.3, 3.15, wallZ + 0.02)), 0.07, "#333d54");
    pushBone(queue, project(vec(-4.35, 3.15, wallZ + 0.02)), project(vec(4.35, 3.15, wallZ + 0.02)), 0.075, "#3b465f");

    // Rampa de entrada
    pushQuad3(queue, project, [vec(-1.05, floorY + 0.03, -2.4), vec(1.05, floorY + 0.03, -2.4), vec(1.45, floorY + 0.03, -6.8), vec(-1.45, floorY + 0.03, -6.8)], (ctx, pts) => {
      const g = ctx.createLinearGradient(0, Math.min(pts[2].y, pts[3].y), 0, Math.max(pts[0].y, pts[1].y));
      g.addColorStop(0, "#2a1030");
      g.addColorStop(0.6, "#151a33");
      g.addColorStop(1, "#0d1424");
      return g;
    }, { stroke: "rgba(240,180,41,0.22)", lineWidth: 1.4 });
    pushBone(queue, project(vec(-1.02, floorY + 0.05, -2.45)), project(vec(-1.4, floorY + 0.05, -6.75)), 0.03, "#e0b040");
    pushBone(queue, project(vec(1.02, floorY + 0.05, -2.45)), project(vec(1.4, floorY + 0.05, -6.75)), 0.03, "#e0b040");

    // Barricadas laterais com faixa de LED
    const barH = 0.82;
    [["L", -5.15], ["R", 5.15]].forEach(([sideName, bx]) => {
      addBox(queue, project, bx, floorY, 0.7, 0.28, barH, 6.2, "#172033", { gradient: true, lineWidth: 1 });
      const len = 3.05;
      pushBone(queue, project(vec(bx - 0.02, floorY + barH + 0.01, -2.35)), project(vec(bx - 0.02, floorY + barH + 0.01, 3.75)), 0.028, sideName === "L" ? "#c94855" : "#3f77d6");
    });

    // Escadinha de aço
    if (opts.steps !== false) {
      const stepX = -RING.halfW - 0.42;
      addBox(queue, project, stepX, floorY, 1.05, 0.78, 0.24, 0.7, "#6f7a90", { gradient: true, lineWidth: 1 });
      addBox(queue, project, stepX + 0.26, floorY + 0.24, 1.05, 0.62, 0.24, 0.7, "#7b879e", { gradient: true, lineWidth: 1 });
      pushBone(queue, project(vec(stepX + 0.26, floorY + 0.49, 0.72)), project(vec(stepX + 0.26, floorY + 0.49, 1.38)), 0.02, "#e0b040");
    }
  }

  function renderScene(ctx, width, height, type, progress, view = {}) {
    const p = clamp(Number(progress) || 0, 0, 1);
    const sample = sampleMove(type, p);
    const baseCam = sample.cam;
    const midX = ((sample.att.x || 0) + (sample.def.x || 0)) / 2;
    const midZ = ((sample.att.z || 0) + (sample.def.z || 0)) / 2;
    const focusX = clamp(midX * 0.44, -1.2, 1.2);
    const focusZ = clamp(midZ * 0.44, -0.75, 0.75);
    const imp = sample.impact;
    const punch = imp ? Math.sin(clamp(imp.progress, 0, 1) * PI) * 0.26 * Math.min(1.5, imp.strength || 1) : 0;
    const cam = {
      azimuth: baseCam.azimuth + Math.sin(p * PI) * 0.09 + (Number(view.userYaw) || 0),
      elevation: clamp(baseCam.elevation + Math.sin(p * PI * 2) * 0.014 + (Number(view.userPitch) || 0), 0.08, 1.2),
      distance: Math.max(4.3, baseCam.distance - 0.92 - Math.sin(p * PI) * 0.34 - punch),
      target: { x: focusX, y: baseCam.targetY - 0.04, z: focusZ },
      fov: 40
    };
    const basis = cameraBasis(cam);
    const project = (point) => projectWithBasis(point, basis, width, height);

    drawArenaBackground(ctx, width, height, p, {});

    let shakeX = 0;
    let shakeY = 0;
    if (sample.impact) {
      const amp = (1 - sample.impact.progress) * 4.5 * sample.impact.strength * Math.min(1.2, width / 640);
      shakeX = Math.sin(sample.impact.progress * 42 + p * 19) * amp;
      shakeY = Math.cos(sample.impact.progress * 34 + p * 13) * amp * 0.7;
    }
    ctx.save();
    if (shakeX || shakeY) ctx.translate(shakeX, shakeY);

    const queue = [];
    addArenaProps(queue, project, { progress: p });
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
    ctx.restore();

    if (sample.impact) {
      const flash = (1 - sample.impact.progress) * 0.2 * sample.impact.strength;
      if (flash > 0.01) {
        ctx.fillStyle = `rgba(255,224,150,${flash})`;
        ctx.fillRect(0, 0, width, height);
      }
    }

    // Vinheta para dar profundidade
    const vignette = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.35, width / 2, height / 2, Math.max(width, height) * 0.74);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(0.72, "rgba(0,0,0,0.24)");
    vignette.addColorStop(1, "rgba(0,0,0,0.58)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
    return sample;
  }

  /* ---------------- Player interativo (Play, Voltar, barra, câmera) ---------------- */

  const instances = new Map();
  let rafId = 0;
  let lastTs = 0;
  let instanceSeq = 0;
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
    if (inst && inst.state) {
      if (inst.state.observer && inst.state.observer.disconnect) {
        try { inst.state.observer.disconnect(); } catch (_) { /* ignore */ }
      }
      if (inst.state.visibilityObserver && inst.state.visibilityObserver.disconnect) {
        try { inst.state.visibilityObserver.disconnect(); } catch (_) { /* ignore */ }
      }
      if (inst.state.id) app.rapierPhysics?.reset?.(inst.state.id);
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
    const hidden = typeof document !== "undefined" && document.hidden === true;
    for (const [el, inst] of instances) {
      if (el.isConnected === false) {
        releaseInstance(el, inst);
        instances.delete(el);
        if (el._moveStage) delete el._moveStage;
        continue;
      }
      if (!inst.playing) continue;
      if (hidden || inst.state.visible === false) {
        anyPlaying = true;
        continue;
      }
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
    let ctx = null, fallbackCanvas=null, fallbackCtx=null;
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

    function ensureFallbackCanvas() {
      if(fallbackCanvas)return;
      fallbackCanvas=document.createElement("canvas");
      fallbackCanvas.className="move-canvas move-fallback-canvas";
      fallbackCanvas.setAttribute("aria-hidden","true");
      fallbackCanvas.style.position="absolute";
      fallbackCanvas.style.inset="0";
      fallbackCanvas.style.width="100%";
      fallbackCanvas.style.height="100%";
      fallbackCanvas.style.zIndex="2";
      fallbackCanvas.style.pointerEvents="none";
      if(canvas.parentElement)canvas.parentElement.style.position="relative";
      canvas.insertAdjacentElement("afterend",fallbackCanvas);
      fallbackCtx=fallbackCanvas.getContext?fallbackCanvas.getContext("2d"):null;
    }

    const state = {
      el, canvas, ctx, controls,
      id: `mv${++instanceSeq}`,
      type: "slam", name: "", kind: "Finisher",
      t: 0, playing: false, speed: 1, duration: 2.8,
      userYaw: 0, userPitch: 0,
      dragging: false, dragX: 0, dragY: 0,
      visible: true, webglLost: false
    };

    function refresh() {
      const nextType = resolveAnimType(el.dataset.moveAnim || "slam");
      const typeChanged = nextType !== state.type;
      state.type = nextType;
      state.name = el.dataset.moveName || "Golpe";
      state.kind = el.dataset.moveKind || "Finisher";
      state.duration = getChoreography(state.type).duration;
      canvas.setAttribute("aria-label", `Animação 3D do golpe ${state.name} (${state.type})`);
      if (state.t > 1) state.t = 1;
      if (typeChanged) app.rapierPhysics?.reset?.(state.id);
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
      const { width, height, dpr } = measure();
      let sample = null;
      if (app.moveStage3D.renderSceneThree && !state.webglLost) {
        try {
          sample = app.moveStage3D.renderSceneThree(canvas, width, height, state.type, state.t, {
            userYaw: state.userYaw,
            userPitch: state.userPitch,
            instanceId: state.id
          });
        } catch (_) {
          state.webglLost = true;
        }
      }
      if (!sample) {
        if (state.webglLost) {
          ensureFallbackCanvas();
          if (!fallbackCtx) {
            updateHud();
            return null;
          }
          fallbackCanvas.width = canvas.width;
          fallbackCanvas.height = canvas.height;
          fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          sample = renderScene(fallbackCtx, width, height, state.type, state.t, {
            userYaw: state.userYaw,
            userPitch: state.userPitch
          });
        } else {
          if (!ctx && canvas.getContext) ctx = canvas.getContext("2d");
          if (!ctx) {
            updateHud();
            return null;
          }
          sample = renderScene(ctx, width, height, state.type, state.t, {
            userYaw: state.userYaw,
            userPitch: state.userPitch
          });
        }
      }
      updateHud(sample);
      return sample;
    }

    if (typeof IntersectionObserver === "function") {
      const visibilityObserver = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1];
        state.visible = entry ? entry.isIntersecting : true;
      }, { rootMargin: "120px" });
      try {
        visibilityObserver.observe(el);
        state.visibilityObserver = visibilityObserver;
      } catch (_) { /* ignore */ }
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
      canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault?.();
        state.webglLost = true;
        draw();
      });
      canvas.addEventListener("webglcontextrestored", () => {
        state.webglLost = false;
        draw();
      });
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

  function redrawAll() {
    for (const inst of instances.values()) {
      if (inst.el && inst.el.isConnected === false) continue;
      try { inst.draw(); } catch (_) { /* ignore */ }
    }
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("wwe-three-ready", (event) => {
      if (event?.detail?.module && event.detail.module !== "move") return;
      redrawAll();
    });
    document.addEventListener("wwe-rapier-ready", redrawAll);
    document.addEventListener("wwe-rapier-failed", () => {
      for (const inst of instances.values()) {
        if (inst.el && inst.state) inst.el.dataset.physicsFallback = "procedural";
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) return;
      for (const inst of instances.values()) {
        if (inst.playing) {
          ensureLoop();
          return;
        }
      }
    });
  }

  const sceneKit = {
    PI, TAU, clamp, lerp, smooth, vec, add, sub, scale, dot, cross, length, normalize,
    rotX, rotY, rotZ, cameraBasis, projectWithBasis, projectPoint,
    makePose, clonePose, lerpPose, samplePoseKeys, applyPosePhysics, buildRig,
    shade, rgba, makePalette, PALETTES, RING,
    tracePolygon, pushBone, pushCircle, pushLimb, pushSphere: pushCircle, addBox, pushQuad3, mixP,
    addRing, addWrestler, addGroundShadow, addImpact, addArenaProps, drawArenaBackground
  };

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
      instances,
      sceneKit
    },
    sceneKit
  });
})(window.WWEApp);
