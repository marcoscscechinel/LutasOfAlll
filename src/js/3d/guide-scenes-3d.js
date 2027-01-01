((app) => {
  /* ============================================================
     Cenas 3D do Guia (Canvas 2D + projeção em perspectiva própria)
     Reaproveita o kit de cena de move-stage-3d.js (ringue, arena,
     lutadores, sombras, impacto) e acrescenta adereços e cenas
     específicas para cada tipo de combate da WWE.
     ============================================================ */

  const kit = app.sceneKit;
  if (!kit) return;
  const {
    PI, TAU, clamp, lerp, smooth, vec, rotX, rotY, rotZ,
    cameraBasis, projectWithBasis, makePose, lerpPose, samplePoseKeys, applyPosePhysics, buildRig,
    shade, rgba, PALETTES, RING, tracePolygon, pushBone, pushCircle,
    addBox, pushQuad3, addRing, addWrestler, addImpact, addArenaProps, drawArenaBackground
  } = kit;

  /* ---------------- Poses auxiliares ---------------- */

  function stand(x, z, yaw, over = {}) {
    return makePose(Object.assign({
      x, y: 0.95, z, yaw, tilt: 0.05, roll: 0,
      armL: [0.32, 0.34, 0.55], armR: [0.32, 0.34, 0.55],
      legL: [0.06, 0.11, 0.14], legR: [0.06, 0.11, 0.14]
    }, over));
  }
  function guard(x, z, yaw, over = {}) {
    return stand(x, z, yaw, Object.assign({
      tilt: 0.2,
      armL: [1.02, 0.44, 1.55], armR: [0.92, 0.44, 1.5],
      legL: [0.28, 0.17, 0.5], legR: [-0.12, 0.17, 0.42]
    }, over));
  }
  function reaching(x, z, yaw, over = {}) {
    return guard(x, z, yaw, Object.assign({
      tilt: 0.34, armL: [1.42, 0.34, 0.72], armR: [1.36, 0.34, 0.78]
    }, over));
  }
  function bent(x, z, yaw, over = {}) {
    return stand(x, z, yaw, Object.assign({
      y: 0.84, tilt: 1.05,
      armL: [1.1, 0.3, 0.8], armR: [1.1, 0.3, 0.8],
      legL: [0.48, 0.17, 0.85], legR: [0.36, 0.17, 0.78]
    }, over));
  }
  function down(x, z, yaw, over = {}) {
    return stand(x, z, yaw, Object.assign({
      y: 0.26, tilt: -PI / 2, roll: 0,
      armL: [-0.1, 1.05, 0.5], armR: [0.1, 0.95, 0.65],
      legL: [0.16, 0.18, 0.32], legR: [0.04, 0.14, 0.16]
    }, over));
  }
  function downFace(x, z, yaw, over = {}) {
    return stand(x, z, yaw, Object.assign({
      y: 0.25, tilt: PI / 2, roll: 0,
      armL: [0.25, 1.1, 0.4], armR: [0.2, 1.0, 0.5],
      legL: [0.08, 0.15, 0.15], legR: [-0.04, 0.14, 0.1]
    }, over));
  }
  function climb(x, z, yaw, lift = 0, over = {}) {
    return stand(x, z, yaw, Object.assign({
      y: 0.95 + lift, tilt: 0.1,
      armL: [2.55, 0.26, 0.4], armR: [2.45, 0.26, 0.45],
      legL: [0.9, 0.2, 1.45], legR: [0.38, 0.2, 1.1]
    }, over));
  }
  function crouch(x, z, yaw, over = {}) {
    return guard(x, z, yaw, Object.assign({
      y: 0.74, tilt: 0.5,
      armL: [0.55, 0.55, 1.1], armR: [0.65, 0.55, 1.05],
      legL: [0.95, 0.24, 1.55], legR: [0.55, 0.24, 1.35]
    }, over));
  }
  function shift(poseObj, dy) {
    const out = Object.assign({}, poseObj, { y: poseObj.y + dy });
    if (poseObj.__keys) {
      out.__keys = poseObj.__keys;
      out.__p = poseObj.__p;
    }
    return out;
  }
  function poseAt(keys, p) {
    const q = clamp(Number(p) || 0, 0, 1);
    const sampled = samplePoseKeys(keys, q, (k) => k.pose);
    sampled.__keys = keys;
    sampled.__p = q;
    return sampled;
  }
  const osc = (p, speed = 1, phase = 0) => 0.5 + 0.5 * Math.sin(p * TAU * speed + phase);

  /* ---------------- Adereços 3D ---------------- */

  function addPersonShadow(queue, project, pose, floorY = 0, k = 1) {
    const center = project(vec(pose.x, floorY + 0.012, pose.z));
    if (!center) return;
    const height = Math.max(0, pose.y - floorY - 0.25);
    const spread = clamp(1.25 - height * 0.28, 0.5, 1.25) * k;
    const rx = Math.max(8, 0.62 * center.scale * spread);
    const ry = Math.max(4, 0.2 * center.scale * spread);
    queue.push({
      depth: center.z + 0.5,
      draw(ctx) {
        ctx.save();
        ctx.translate(center.x, center.y);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
        g.addColorStop(0, "rgba(0,0,0,0.42)");
        g.addColorStop(0.58, "rgba(0,0,0,0.18)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    });
  }

  function addLadder(queue, project, opts = {}) {
    const x = opts.x || 0, z = opts.z || 0, baseY = opts.y || 0;
    const h = opts.height || 2.75, w = opts.width || 0.62;
    const lean = opts.lean || 0, roll = opts.roll || 0;
    const color = opts.color || "#b6c0d4";
    const T = (lx, ly, lz) => {
      let pt = vec(lx, ly, lz);
      pt = rotZ(pt, roll);
      pt = rotX(pt, lean);
      return vec(x + pt.x, baseY + pt.y, z + pt.z);
    };
    [-w / 2, w / 2].forEach((lx) => {
      pushBone(queue, project(T(lx, 0, 0)), project(T(lx, h, 0)), 0.034, color, -0.02);
    });
    const rungs = opts.rungs || 8;
    for (let i = 1; i <= rungs; i += 1) {
      const y = (i / (rungs + 1)) * h;
      pushBone(queue, project(T(-w / 2, y, 0)), project(T(w / 2, y, 0)), 0.025, "#8e9ab2", -0.035);
    }
    if (opts.aFrame) {
      [-w / 2, w / 2].forEach((lx) => {
        pushBone(queue, project(T(lx, h * 0.9, 0)), project(T(lx, 0, -h * 0.62)), 0.028, "#7d889e", 0.01);
      });
      pushBone(queue, project(T(-w / 2, h * 0.34, -h * 0.24)), project(T(w / 2, h * 0.34, -h * 0.24)), 0.02, "#7d889e", 0);
    }
  }

  function addChair(queue, project, opts = {}) {
    const x = opts.x || 0, z = opts.z || 0, y = opts.y || 0;
    const yaw = opts.yaw || 0, tilt = opts.tilt || 0, roll = opts.roll || 0;
    const s = opts.scale || 1;
    const color = opts.color || "#9ba7be";
    const T = (lx, ly, lz) => {
      let pt = vec(lx * s, ly * s, lz * s);
      pt = rotZ(pt, roll);
      pt = rotX(pt, tilt);
      pt = rotY(pt, yaw);
      return vec(x + pt.x, y + pt.y, z + pt.z);
    };
    const quad = (pts, tone) => pushQuad3(queue, project, pts.map(([a, b, c]) => T(a, b, c)), (ctx, p2) => {
      const g = ctx.createLinearGradient(p2[0].x, p2[0].y, p2[2].x, p2[2].y);
      g.addColorStop(0, shade(color, tone + 0.26));
      g.addColorStop(1, shade(color, tone - 0.4));
      return g;
    }, { stroke: "rgba(4,8,16,0.6)", lineWidth: 1 });
    quad([[-0.21, 0.45, -0.22], [0.21, 0.45, -0.22], [0.21, 0.45, 0.22], [-0.21, 0.45, 0.22]], 0.06);
    quad([[-0.21, 0.47, -0.22], [0.21, 0.47, -0.22], [0.21, 0.96, -0.24], [-0.21, 0.96, -0.24]], 0.16);
    [[-0.19, 0.19], [0.19, 0.19], [-0.19, -0.19], [0.19, -0.19]].forEach(([lx, lz]) => {
      pushBone(queue, project(T(lx, 0, lz)), project(T(lx, 0.45, lz)), 0.022, "#6b768c", 0.01);
    });
  }

  function addTable(queue, project, opts = {}) {
    const x = opts.x || 0, z = opts.z || 0, y = opts.y || 0;
    const w = opts.w || 1.45, d = opts.d || 0.78, h = opts.h || 0.72;
    const yaw = opts.yaw || 0;
    const broken = clamp(opts.broken || 0, 0, 1);
    const color = opts.color || "#d8d2c3";
    const T = (lx, ly, lz) => {
      const pt = rotY(vec(lx, ly, lz), yaw);
      return vec(x + pt.x, y + pt.y, z + pt.z);
    };
    const panel = (pts, tone) => pushQuad3(queue, project, pts.map(([a, b, c]) => T(a, b, c)), (ctx, p2) => {
      const g = ctx.createLinearGradient(p2[0].x, p2[0].y, p2[2].x, p2[2].y);
      g.addColorStop(0, shade(color, tone + 0.24));
      g.addColorStop(1, shade(color, tone - 0.3));
      return g;
    }, { stroke: "rgba(4,8,16,0.55)", lineWidth: 1 });
    if (broken <= 0.02) {
      panel([[-w / 2, h, -d / 2], [w / 2, h, -d / 2], [w / 2, h, d / 2], [-w / 2, h, d / 2]], 0.05);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => {
        pushBone(queue, project(T(sx * (w / 2 - 0.07), 0, sz * (d / 2 - 0.07))), project(T(sx * (w / 2 - 0.07), h - 0.02, sz * (d / 2 - 0.07))), 0.03, "#6a7286", 0);
      });
      return;
    }
    const edge = lerp(0.42, 0.16, broken);
    panel([[-w / 2, edge, -d / 2], [0, 0.05, -d / 2], [0, 0.05, d / 2], [-w / 2, edge, d / 2]], 0.02);
    panel([[0, 0.05, -d / 2], [w / 2, edge, -d / 2], [w / 2, edge, d / 2], [0, 0.05, d / 2]], 0.16);
    [[-1, 1], [1, 1]].forEach(([sx]) => {
      pushBone(queue, project(T(sx * (w / 2 - 0.1), 0.03, d * 0.3)), project(T(sx * (w / 2 - 0.1), h * 0.62, d * 0.1)), 0.028, "#6a7286", 0.02);
    });
  }

  function addBriefcase(queue, project, opts = {}) {
    const x = opts.x || 0, y = opts.y || 2.6, z = opts.z || 0;
    const spin = opts.spin || 0, glow = opts.glow != null ? opts.glow : 0.6;
    const w = 0.54, h = 0.38, d = 0.16;
    const color = opts.color || "#c99b3c";
    const T = (lx, ly, lz) => {
      const pt = rotY(vec(lx, ly, lz), spin);
      return vec(x + pt.x, y + pt.y, z + pt.z);
    };
    if (glow > 0.01) {
      const c = project(vec(x, y, z));
      if (c) {
        queue.push({
          depth: c.z - 0.08,
          draw(ctx) {
            const rad = Math.max(26, c.scale * 1.5);
            const g = ctx.createRadialGradient(c.x, c.y, 2, c.x, c.y, rad);
            g.addColorStop(0, `rgba(255,215,120,${0.42 * glow})`);
            g.addColorStop(0.5, `rgba(240,180,41,${0.16 * glow})`);
            g.addColorStop(1, "rgba(240,180,41,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(c.x, c.y, rad, 0, TAU);
            ctx.fill();
          }
        });
      }
    }
    const face = (pts, tone, label) => pushQuad3(queue, project, pts.map(([a, b, c]) => T(a, b, c)), (ctx, p2) => {
      const g = ctx.createLinearGradient(p2[0].x, p2[0].y, p2[2].x, p2[2].y);
      g.addColorStop(0, shade(color, tone + 0.34));
      g.addColorStop(0.5, shade(color, tone));
      g.addColorStop(1, shade(color, tone - 0.38));
      return g;
    }, {
      stroke: "rgba(4,8,16,0.62)", lineWidth: 1,
      after(ctx, p2) {
        if (!label) return;
        const cx = (p2[0].x + p2[1].x + p2[2].x + p2[3].x) / 4;
        const cy = (p2[0].y + p2[1].y + p2[2].y + p2[3].y) / 4;
        ctx.fillStyle = "rgba(24,16,4,0.78)";
        ctx.font = `900 ${Math.max(9, Math.abs(p2[1].x - p2[0].x) * 0.3)}px Impact, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, cx, cy);
      }
    });
    face([[-w / 2, -h / 2, d / 2], [w / 2, -h / 2, d / 2], [w / 2, h / 2, d / 2], [-w / 2, h / 2, d / 2]], 0.06, opts.label === false ? null : "MITB");
    face([[w / 2, -h / 2, -d / 2], [-w / 2, -h / 2, -d / 2], [-w / 2, h / 2, -d / 2], [w / 2, h / 2, -d / 2]], -0.14, null);
    face([[-w / 2, h / 2, -d / 2], [w / 2, h / 2, -d / 2], [w / 2, h / 2, d / 2], [-w / 2, h / 2, d / 2]], 0.28, null);
    face([[-w / 2, -h / 2, d / 2], [-w / 2, -h / 2, -d / 2], [-w / 2, h / 2, -d / 2], [-w / 2, h / 2, d / 2]], 0.0, null);
    face([[w / 2, -h / 2, d / 2], [w / 2, -h / 2, -d / 2], [w / 2, h / 2, -d / 2], [w / 2, h / 2, d / 2]], -0.22, null);
    pushBone(queue, project(T(-0.13, h / 2, 0)), project(T(-0.1, h / 2 + 0.11, 0)), 0.018, "#e6c46a", -0.03);
    pushBone(queue, project(T(-0.1, h / 2 + 0.11, 0)), project(T(0.1, h / 2 + 0.11, 0)), 0.018, "#e6c46a", -0.03);
    pushBone(queue, project(T(0.1, h / 2 + 0.11, 0)), project(T(0.13, h / 2, 0)), 0.018, "#e6c46a", -0.03);
  }

  function addTitleBelt(queue, project, opts = {}) {
    const x = opts.x || 0, y = opts.y || 2.9, z = opts.z || 0;
    const spin = opts.spin || 0, glow = opts.glow != null ? opts.glow : 0.55;
    const c = project(vec(x, y, z));
    if (glow > 0.01 && c) {
      queue.push({
        depth: c.z - 0.08,
        draw(ctx) {
          const rad = Math.max(30, c.scale * 1.35);
          const g = ctx.createRadialGradient(c.x, c.y, 2, c.x, c.y, rad);
          g.addColorStop(0, `rgba(255,225,140,${0.5 * glow})`);
          g.addColorStop(0.5, `rgba(240,180,41,${0.18 * glow})`);
          g.addColorStop(1, "rgba(240,180,41,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(c.x, c.y, rad, 0, TAU);
          ctx.fill();
        }
      });
    }
    const T = (lx, ly, lz) => {
      const pt = rotY(vec(lx, ly, lz), spin);
      return vec(x + pt.x, y + pt.y, z + pt.z);
    };
    pushBone(queue, project(T(-0.62, 0.02, 0)), project(T(-0.2, 0, 0)), 0.05, "#2a2f42", -0.02);
    pushBone(queue, project(T(0.62, 0.02, 0)), project(T(0.2, 0, 0)), 0.05, "#2a2f42", -0.02);
    pushQuad3(queue, project, [T(-0.24, -0.2, 0.02), T(0.24, -0.2, 0.02), T(0.24, 0.2, 0.02), T(-0.24, 0.2, 0.02)], (ctx, p2) => {
      const g = ctx.createLinearGradient(p2[0].x, p2[0].y, p2[2].x, p2[2].y);
      g.addColorStop(0, "#fff0b8");
      g.addColorStop(0.4, "#f0b429");
      g.addColorStop(0.72, "#c98a1c");
      g.addColorStop(1, "#7d4f10");
      return g;
    }, {
      stroke: "rgba(30,18,4,0.7)", lineWidth: 1.2,
      after(ctx, p2) {
        const cx = (p2[0].x + p2[1].x + p2[2].x + p2[3].x) / 4;
        const cy = (p2[0].y + p2[1].y + p2[2].y + p2[3].y) / 4;
        const r = Math.max(3, Math.abs(p2[2].x - p2[1].x) * 0.32);
        ctx.fillStyle = "rgba(255,246,214,0.45)";
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = "rgba(80,48,8,0.65)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }, { stroke: "rgba(30,18,4,0.6)", lineWidth: 1 });
  }

  function addScreen(queue, project, opts = {}) {
    const x = opts.x || 0, y = opts.y || 3.35, z = opts.z || -0.2;
    const w = opts.w || 2.3, h = opts.h || 0.92;
    const text = opts.text || "00:00", sub = opts.sub || "";
    const accent = opts.accent || "#ffd166";
    const pts = [
      vec(x - w / 2, y - h / 2, z), vec(x + w / 2, y - h / 2, z),
      vec(x + w / 2, y + h / 2, z), vec(x - w / 2, y + h / 2, z)
    ];
    pushQuad3(queue, project, pts, (ctx, p2) => {
      const g = ctx.createLinearGradient(0, p2[2].y, 0, p2[0].y);
      g.addColorStop(0, "#101a30");
      g.addColorStop(0.5, "#080d18");
      g.addColorStop(1, "#04060c");
      return g;
    }, {
      stroke: "#3a465e", lineWidth: 2,
      after(ctx, p2) {
        const cx = (p2[0].x + p2[1].x + p2[2].x + p2[3].x) / 4;
        const cy = (p2[0].y + p2[1].y + p2[2].y + p2[3].y) / 4;
        const pw = Math.abs(p2[1].x - p2[0].x);
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (sub) {
          ctx.fillStyle = "rgba(240,180,41,0.8)";
          ctx.font = `700 ${Math.max(8, pw * 0.055)}px Inter, sans-serif`;
          ctx.fillText(sub, cx, cy - h * p2[2].scale * 0.0 - Math.max(8, pw * 0.1));
        }
        ctx.fillStyle = accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = Math.max(6, pw * 0.04);
        ctx.font = `900 ${Math.max(14, pw * 0.26)}px Impact, sans-serif`;
        ctx.fillText(text, cx, cy + Math.max(3, pw * 0.04));
        ctx.restore();
      }
    });
    const post = opts.post !== false;
    if (post) {
      pushBone(queue, project(vec(x, y + h / 2, z)), project(vec(x, y + h / 2 + 1.1, z)), 0.022, "#4a556b", 0.01);
      pushBone(queue, project(vec(x - w * 0.36, y + h / 2, z)), project(vec(x - w * 0.36, y + h / 2 + 0.6, z)), 0.016, "#3e4860", 0.01);
      pushBone(queue, project(vec(x + w * 0.36, y + h / 2, z)), project(vec(x + w * 0.36, y + h / 2 + 0.6, z)), 0.016, "#3e4860", 0.01);
    }
  }

  function addCage(queue, project, opts = {}) {
    const hw = opts.hw || 3.62, hd = opts.hd || 2.66, h = opts.height || 2.95;
    const y0 = opts.y0 || 0;
    const color = opts.color || "#a7b3c9";
    const step = opts.step || 0.45;
    const door = opts.door != null ? opts.door : 0.62;
    const walls = [
      { a: [-hw, -hd], b: [hw, -hd], front: false },
      { a: [hw, -hd], b: [hw, hd], front: false },
      { a: [hw, hd], b: [-hw, hd], front: true },
      { a: [-hw, hd], b: [-hw, -hd], front: false }
    ];
    walls.forEach((wall) => {
      const len = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
      const n = Math.max(2, Math.round(len / step));
      for (let i = 0; i <= n; i += 1) {
        const t = i / n;
        const x = lerp(wall.a[0], wall.b[0], t);
        const z = lerp(wall.a[1], wall.b[1], t);
        if (wall.front && door > 0 && Math.abs(x) < door) continue;
        pushBone(queue, project(vec(x, y0, z)), project(vec(x, y0 + h, z)), 0.025, color, 0);
      }
      [0.02, 0.33, 0.65, 0.98].forEach((f) => {
        const y = y0 + h * f;
        const thick = f === 0.98 || f === 0.02 ? 0.042 : 0.022;
        const col = f === 0.98 ? "#c8d2e6" : color;
        pushBone(queue, project(vec(wall.a[0], y, wall.a[1])), project(vec(wall.b[0], y, wall.b[1])), thick, col, 0);
      });
    });
    [-hw, hw].forEach((px) => {
      [-hd, hd].forEach((pz) => {
        pushBone(queue, project(vec(px, y0, pz)), project(vec(px, y0 + h, pz)), 0.052, "#6d7890", -0.01);
      });
    });
    // Dobradiças e trava da porta
    if (door > 0) {
      [-door, door].forEach((px) => {
        pushBone(queue, project(vec(px, y0 + 0.06, hd)), project(vec(px, y0 + h, hd)), 0.04, "#d4b256", -0.01);
      });
    }
  }

  function addCell(queue, project, opts = {}) {
    const hw = opts.hw || 4.3, hd = opts.hd || 3.3, h = opts.height || 4.35;
    const y0 = opts.y0 ?? -0.55;
    const frame = "#5a667e";
    const mesh = opts.meshColor || "rgba(150,165,192,0.62)";
    const step = 0.52;

    // Paredes: painel translúcido + grade
    const wallDefs = [
      { a: [-hw, -hd], b: [hw, -hd] },
      { a: [hw, -hd], b: [hw, hd] },
      { a: [hw, hd], b: [-hw, hd] },
      { a: [-hw, hd], b: [-hw, -hd] }
    ];
    wallDefs.forEach((wall) => {
      const wallPts = [
        vec(wall.a[0], y0, wall.a[1]), vec(wall.b[0], y0, wall.b[1]),
        vec(wall.b[0], y0 + h, wall.b[1]), vec(wall.a[0], y0 + h, wall.a[1])
      ];
      pushQuad3(queue, project, wallPts, (ctx2, p2) => {
        const topY = Math.min(p2[2].y, p2[3].y);
        const botY = Math.max(p2[0].y, p2[1].y);
        const g = ctx2.createLinearGradient(0, topY, 0, botY);
        g.addColorStop(0, "rgba(20,28,46,0.28)");
        g.addColorStop(0.55, "rgba(12,18,32,0.16)");
        g.addColorStop(1, "rgba(6,10,18,0.3)");
        return g;
      }, { stroke: "rgba(120,136,168,0.35)", lineWidth: 1.4 });

      const lenX = wall.b[0] - wall.a[0];
      const lenZ = wall.b[1] - wall.a[1];
      const len = Math.hypot(lenX, lenZ);
      const n = Math.max(2, Math.round(len / step));
      for (let i = 1; i < n; i += 1) {
        const t = i / n;
        const x = wall.a[0] + lenX * t;
        const z = wall.a[1] + lenZ * t;
        pushBone(queue, project(vec(x, y0, z)), project(vec(x, y0 + h, z)), 0.012, mesh, 0);
      }
      const rows = Math.round(h / 0.44);
      for (let r = 1; r < rows; r += 1) {
        const y = y0 + (h * r) / rows;
        pushBone(queue, project(vec(wall.a[0], y, wall.a[1])), project(vec(wall.b[0], y, wall.b[1])), 0.012, mesh, 0);
      }
    });

    // Teto: grade + vigas
    const roofY = y0 + h;
    const cols = Math.round((hw * 2) / 0.55);
    const rows = Math.round((hd * 2) / 0.55);
    for (let i = 1; i < cols; i += 1) {
      const x = -hw + (i / cols) * hw * 2;
      pushBone(queue, project(vec(x, roofY, -hd)), project(vec(x, roofY, hd)), 0.012, "rgba(140,155,184,0.5)", 0);
    }
    for (let j = 1; j < rows; j += 1) {
      const z = -hd + (j / rows) * hd * 2;
      pushBone(queue, project(vec(-hw, roofY, z)), project(vec(hw, roofY, z)), 0.012, "rgba(140,155,184,0.5)", 0);
    }
    pushQuad3(queue, project, [
      vec(-hw, roofY + 0.01, -hd), vec(hw, roofY + 0.01, -hd),
      vec(hw, roofY + 0.01, hd), vec(-hw, roofY + 0.01, hd)
    ], "rgba(10,15,26,0.2)", { stroke: "rgba(120,136,168,0.4)", lineWidth: 1.4 });

    // Estrutura principal
    [-hw, hw].forEach((px) => {
      [-hd, hd].forEach((pz) => {
        pushBone(queue, project(vec(px, y0, pz)), project(vec(px, roofY, pz)), 0.075, frame, -0.015);
        pushBone(queue, project(vec(px, roofY, pz)), project(vec(px, roofY + 0.12, pz)), 0.11, "#3f4a61", -0.02);
      });
    });
    [-hd, hd].forEach((pz) => {
      pushBone(queue, project(vec(-hw, roofY, pz)), project(vec(hw, roofY, pz)), 0.07, frame, -0.01);
      pushBone(queue, project(vec(-hw, y0 + 0.02, pz)), project(vec(hw, y0 + 0.02, pz)), 0.035, "#3b465c", 0);
      pushBone(queue, project(vec(-hw, y0 + h * 0.62, pz)), project(vec(hw, y0 + h * 0.62, pz)), 0.04, frame, 0);
    });
    [-hw, hw].forEach((px) => {
      pushBone(queue, project(vec(px, roofY, -hd)), project(vec(px, roofY, hd)), 0.07, frame, -0.01);
      pushBone(queue, project(vec(px, y0 + 0.02, -hd)), project(vec(px, y0 + 0.02, hd)), 0.035, "#3b465c", 0);
      pushBone(queue, project(vec(px, y0 + h * 0.62, -hd)), project(vec(px, y0 + h * 0.62, hd)), 0.04, frame, 0);
    });
  }

  function addChamber(queue, project, opts = {}) {
    const radius = opts.radius || 4.5, h = opts.height || 3.85, y0 = opts.y0 || 0;
    const center = vec(0, y0, 0);

    // Plataforma circular de aço
    const floorPts = [];
    for (let i = 0; i < 36; i += 1) {
      const a = (i / 36) * TAU;
      floorPts.push(vec(Math.cos(a) * radius, y0 - 0.02, Math.sin(a) * radius));
    }
    const floorProj = floorPts.map(project);
    if (floorProj.every(Boolean)) {
      queue.push({
        depth: 90,
        draw(ctx) {
          tracePolygon(ctx, floorProj);
          const g = ctx.createLinearGradient(0, Math.min.apply(null, floorProj.map((pt) => pt.y)), 0, Math.max.apply(null, floorProj.map((pt) => pt.y)));
          g.addColorStop(0, "#1b2436");
          g.addColorStop(0.55, "#101726");
          g.addColorStop(1, "#070b14");
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = "rgba(160,176,206,0.4)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }

    // Anel de correnteza: 20 colunas ao redor + 3 cintas
    const posts = 20;
    for (let i = 0; i < posts; i += 1) {
      const a = (i / posts) * TAU;
      const x = Math.cos(a) * radius;
      const z = Math.sin(a) * radius;
      pushBone(queue, project(vec(x, y0, z)), project(vec(x, y0 + h, z)), i % 5 === 0 ? 0.075 : 0.036, i % 5 === 0 ? "#5f6b83" : "#9aa6be", 0);
    }
    const rails = [0.04, 0.5, 0.96];
    rails.forEach((f, idx) => {
      const y = y0 + h * f;
      const pts = [];
      for (let i = 0; i <= 40; i += 1) {
        const a = (i / 40) * TAU;
        pts.push(project(vec(Math.cos(a) * radius, y, Math.sin(a) * radius)));
      }
      for (let i = 1; i < pts.length; i += 1) {
        pushBone(queue, pts[i - 1], pts[i], idx === 2 ? 0.06 : 0.036, idx === 2 ? "#c1cbe0" : "#8390aa", 0);
      }
    });
    // Painéis translúcidos entre colunas
    for (let i = 0; i < posts; i += 1) {
      const a0 = (i / posts) * TAU;
      const a1 = ((i + 1) / posts) * TAU;
      pushQuad3(queue, project, [
        vec(Math.cos(a0) * radius, y0, Math.sin(a0) * radius),
        vec(Math.cos(a1) * radius, y0, Math.sin(a1) * radius),
        vec(Math.cos(a1) * radius, y0 + h, Math.sin(a1) * radius),
        vec(Math.cos(a0) * radius, y0 + h, Math.sin(a0) * radius)
      ], "rgba(70,100,150,0.09)", { stroke: "rgba(130,150,185,0.16)", lineWidth: 1 });
    }

    // Teto: aro central suspenso + raios
    [[-0.5, 0.06], [0.02, 0.03]].forEach(([ang, th]) => {
      const y = y0 + h + 0.28;
      for (let i = 0; i < 10; i += 1) {
        const a = (i / 10) * TAU + ang;
        const edge = vec(Math.cos(a) * radius, y0 + h, Math.sin(a) * radius);
        const inner = vec(Math.cos(a) * 1.1, y, Math.sin(a) * 1.1);
        pushBone(queue, project(edge), project(inner), th, "#6f7c96", 0);
      }
    });
    const hub = project(vec(0, y0 + h + 0.32, 0));
    if (hub) {
      queue.push({
        depth: hub.z + 0.05,
        draw(ctx) {
          const r = Math.max(14, hub.scale * 0.42);
          const g = ctx.createRadialGradient(hub.x - r * 0.2, hub.y - r * 0.2, 1, hub.x, hub.y, r);
          g.addColorStop(0, "#8b98b2");
          g.addColorStop(0.6, "#3a455b");
          g.addColorStop(1, "#141b2a");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(hub.x, hub.y, r, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = "rgba(4,8,16,0.6)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }

    // Pods de vidro ao redor do ringue
    const podAngles = opts.pods || [0.62, 2.52, 3.72, 5.55];
    podAngles.forEach((angle, idx) => {
      const pr = 4.0;
      const px = Math.cos(angle) * pr;
      const pz = Math.sin(angle) * pr;
      const yaw = -angle + PI / 2;
      const podW = 0.82, podH = 2.25;
      const Tx = (lx, ly, lz) => {
        const pt = rotY(vec(lx, ly, lz), yaw);
        return vec(px + pt.x, y0 + pt.y, pz + pt.z);
      };
      // Base e topo
      pushQuad3(queue, project, [Tx(-podW / 2, 0.04, -0.34), Tx(podW / 2, 0.04, -0.34), Tx(podW / 2, 0.04, 0.34), Tx(-podW / 2, 0.04, 0.34)], "#232d42", { stroke: "rgba(4,8,16,0.6)", lineWidth: 1.4 });
      pushQuad3(queue, project, [Tx(-podW / 2, 0.08, 0.34), Tx(podW / 2, 0.08, 0.34), Tx(podW / 2, podH, 0.34), Tx(-podW / 2, podH, 0.34)], (ctx, pts) => {
        const topY = Math.min(pts[2].y, pts[3].y);
        const botY = Math.max(pts[0].y, pts[1].y);
        const g = ctx.createLinearGradient(0, topY, 0, botY);
        g.addColorStop(0, "rgba(150,210,255,0.22)");
        g.addColorStop(0.45, "rgba(80,140,210,0.1)");
        g.addColorStop(1, "rgba(30,60,110,0.18)");
        return g;
      }, { stroke: "rgba(150,205,255,0.5)", lineWidth: 1.4 });
      pushQuad3(queue, project, [Tx(podW / 2, 0.08, -0.34), Tx(-podW / 2, 0.08, -0.34), Tx(-podW / 2, podH, -0.34), Tx(podW / 2, podH, -0.34)], "rgba(60,110,170,0.12)", { stroke: "rgba(130,180,235,0.35)", lineWidth: 1.2 });
      [-podW / 2, podW / 2].forEach((lx) => {
        pushBone(queue, project(Tx(lx, 0, 0.34)), project(Tx(lx, podH, 0.34)), 0.03, "#8fa6c9", 0);
      });
      [0.42, 0.96].forEach((f) => {
        const y = podH * f;
        pushBone(queue, project(Tx(-podW / 2, y, 0.34)), project(Tx(podW / 2, y, 0.34)), 0.022, "#6e86ab", 0);
      });
      pushQuad3(queue, project, [Tx(-podW / 2, podH, -0.3), Tx(podW / 2, podH, -0.3), Tx(podW / 2, podH, 0.36), Tx(-podW / 2, podH, 0.36)], "#323e58", { stroke: "rgba(4,8,16,0.6)", lineWidth: 1.2 });
      // Luz de status do pod
      const led = project(Tx(0, podH + 0.05, 0.34));
      if (led) {
        queue.push({
          depth: led.z - 0.02,
          draw(ctx) {
            const r = Math.max(3, led.scale * 0.045);
            ctx.fillStyle = idx === 1 ? "rgba(255,110,110,0.9)" : "rgba(120,220,255,0.85)";
            ctx.beginPath();
            ctx.arc(led.x, led.y, r, 0, TAU);
            ctx.fill();
          }
        });
      }
    });
  }

  function addTrashCan(queue, project, opts = {}) {
    const x = opts.x || 0, z = opts.z || 0, y = opts.y || 0;
    const tilt = opts.tilt || 0;
    const T = (lx, ly, lz) => {
      let pt = rotX(vec(lx, ly, lz), tilt);
      return vec(x + pt.x, y + pt.y, z + pt.z);
    };
    pushQuad3(queue, project, [T(-0.22, 0.02, -0.22), T(0.22, 0.02, -0.22), T(0.22, 0.02, 0.22), T(-0.22, 0.02, 0.22)], "#2b3344", { stroke: "rgba(4,8,16,0.6)", lineWidth: 1 });
    pushQuad3(queue, project, [T(-0.24, 0.02, 0.22), T(0.24, 0.02, 0.22), T(0.27, 0.72, 0.22), T(-0.27, 0.72, 0.22)], (ctx, pts) => {
      const g = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[1].x, pts[1].y);
      g.addColorStop(0, "#8d98ad");
      g.addColorStop(0.45, "#5b6579");
      g.addColorStop(1, "#2e3647");
      return g;
    }, { stroke: "rgba(4,8,16,0.65)", lineWidth: 1.2 });
    pushQuad3(queue, project, [T(0.24, 0.02, -0.22), T(-0.24, 0.02, -0.22), T(-0.27, 0.72, -0.22), T(0.27, 0.72, -0.22)], "#3a4257", { stroke: "rgba(4,8,16,0.65)", lineWidth: 1 });
    pushQuad3(queue, project, [T(-0.27, 0.72, 0.22), T(0.27, 0.72, 0.22), T(0.27, 0.74, 0.22), T(-0.27, 0.74, 0.22)], "#a7b2c6", { stroke: "rgba(4,8,16,0.6)", lineWidth: 1 });
    pushCircle(queue, project(T(0, 0.74, 0)), 0.27, { light: "#9aa6bc", base: "#5c677c", dark: "#2b3243" }, "rgba(4,8,16,0.65)", -0.01);
  }

  function addKendo(queue, project, opts = {}) {
    const x = opts.x || 0, y = opts.y || 0.95, z = opts.z || 0;
    const len = opts.len || 1.05, tilt = opts.tilt || 0.6, yaw = opts.yaw || 0, roll = opts.roll || 0;
    const T = (ly) => {
      let pt = rotX(vec(0, ly, 0), tilt);
      pt = rotZ(pt, roll);
      pt = rotY(pt, yaw);
      return vec(x + pt.x, y + pt.y, z + pt.z);
    };
    pushBone(queue, project(T(0)), project(T(len * 0.25)), 0.028, "#1c1a16", 0);
    pushBone(queue, project(T(len * 0.25)), project(T(len)), 0.022, "#c79a54", -0.02);
  }

  /* ---------------- Cenas por tipo de combate ---------------- */

  const DEFAULT_CAM = { azimuth: -0.17, elevation: 0.33, distance: 7.3, y: 1.0, sway: 0.045, dolly: -0.16 };

  /* GUIDE_SCENES_INSERT */

  const SCENES = {};

  const apronPose = (x, z, yaw, over = {}) => shift(guard(x, z, yaw, over), -0.5);

  SCENES.singles = {
    title: "Singles Match",
    duration: 4.8,
    cam: { azimuth: -0.18, elevation: 0.33, distance: 7.4, y: 0.98 },
    phases: [
      { t: 0, label: "Os dois se estudam no centro" },
      { t: 0.2, label: "Lock-up e empurra-empurra" },
      { t: 0.46, label: "Corrida contra as cordas" },
      { t: 0.68, label: "Clothesline e queda" },
      { t: 0.8, label: "Cobertura: um, dois..." }
    ],
    build(h, p) {
      const atk = poseAt([
        { t: 0, pose: guard(-1.35, 0, PI / 2) },
        { t: 0.2, pose: reaching(-0.4, 0, PI / 2) },
        { t: 0.34, pose: reaching(-0.3, 0, PI / 2, { armL: [1.2, 0.62, 0.95], armR: [1.15, 0.62, 1.0] }) },
        { t: 0.46, pose: guard(-1.8, 0, PI / 2, { armL: [-0.4, 0.4, 1.1], armR: [-0.4, 0.4, 1.1], legL: [0.4, 0.15, 0.7], legR: [-0.4, 0.15, 0.6] }) },
        { t: 0.62, pose: guard(0.35, 0, PI / 2, { tilt: 0.4, armL: [-0.3, 0.4, 1.15], armR: [1.0, 0.5, 0.6], legL: [0.62, 0.14, 0.9], legR: [-0.5, 0.14, 0.7] }) },
        { t: 0.72, pose: guard(0.95, 0, PI / 2, { tilt: 0.32, armL: [-0.3, 0.45, 1.0], armR: [1.6, 0.55, 0.18], legL: [0.5, 0.14, 0.75], legR: [-0.35, 0.14, 0.6] }) },
        { t: 0.83, pose: bent(1.12, 0, PI / 2, { y: 0.78, armL: [1.5, 0.24, 0.45], armR: [1.5, 0.24, 0.45], legL: [0.5, 0.16, 0.85], legR: [0.3, 0.16, 0.7] }) },
        { t: 1, pose: bent(1.12, 0, PI / 2, { y: 0.8, armL: [1.52, 0.24, 0.42], armR: [1.52, 0.24, 0.42] }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(1.35, 0, -PI / 2) },
        { t: 0.2, pose: reaching(0.4, 0, -PI / 2) },
        { t: 0.34, pose: reaching(0.3, 0, -PI / 2, { armL: [1.2, 0.62, 0.95], armR: [1.15, 0.62, 1.0] }) },
        { t: 0.46, pose: guard(0.85, 0, -PI / 2, { tilt: 0.16 }) },
        { t: 0.62, pose: guard(1.0, 0, -PI / 2, { tilt: 0.12 }) },
        { t: 0.7, pose: stand(1.2, 0, -PI / 2, { y: 0.92, tilt: 0.5, armL: [0.6, 0.7, 0.5], armR: [0.9, 0.6, 0.6], legL: [0.35, 0.16, 0.5], legR: [0.1, 0.16, 0.45] }) },
        { t: 0.8, pose: down(1.28, 0, -PI / 2) },
        { t: 1, pose: down(1.28, 0, -PI / 2) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(1.9, 1.2, -PI * 0.68) },
        { t: 0.5, pose: stand(1.85, 1.05, -PI * 0.66, { armL: [0.9, 0.4, 1.0], armR: [0.85, 0.4, 1.05] }) },
        { t: 0.72, pose: stand(1.75, 0.95, -PI * 0.64, { armL: [1.1, 0.45, 0.9], armR: [1.1, 0.45, 0.9] }) },
        { t: 0.85, pose: crouch(1.62, 0.82, -PI * 0.62, { y: 0.82 }) },
        { t: 0.92, pose: crouch(1.6, 0.82, -PI * 0.62, { y: 0.76, armR: [2.3, 0.4, 0.6] }) },
        { t: 1, pose: crouch(1.6, 0.82, -PI * 0.62, { y: 0.8, armR: [1.9, 0.4, 0.6] }) }
      ], p);
      h.actor(def, PALETTES.defender, { lookAt: atk });
      h.actor(atk, PALETTES.attacker, { lookAt: def });
      h.ref(refP);
      h.impact(1.05, 0.98, 0, (p - 0.71) / 0.34, 1);
    }
  };

  SCENES.tag = {
    title: "Tag Team Match",
    duration: 5.2,
    cam: { azimuth: -0.22, elevation: 0.34, distance: 7.6, y: 1.0 },
    phases: [
      { t: 0, label: "Parceiro espera o tag na quina" },
      { t: 0.3, label: "Toque de mão: troca liberada" },
      { t: 0.54, label: "Ele entra e aplica o dropkick" },
      { t: 0.76, label: "Cobertura e contagem do árbitro" }
    ],
    build(h, p) {
      // Equipe A (dourado): A1 em ação, A2 na quina esperando o tag
      const a1 = poseAt([
        { t: 0, pose: guard(0.95, 0, PI / 2, { armL: [1.2, 0.5, 1.1], armR: [1.1, 0.5, 1.0] }) },
        { t: 0.24, pose: guard(1.6, 0.35, PI / 2, { yaw: PI * 0.2, armR: [1.45, 0.4, 0.5] }) },
        { t: 0.36, pose: guard(1.95, 0.6, PI * 0.35) },
        { t: 0.52, pose: shift(guard(0.45, 0.25, PI / 2, { tilt: 0.5, legL: [0.6, 0.14, 0.85], legR: [-0.5, 0.14, 0.6] }), -0.1) },
        { t: 0.64, pose: shift(guard(0.1, 0.2, PI / 2, { tilt: 0.22, armR: [1.65, 0.55, 0.15], legL: [0.55, 0.14, 0.8], legR: [-0.45, 0.14, 0.55] }), 0.45) },
        { t: 0.74, pose: down(0.35, 0.2, PI / 2, { tilt: -1.25, y: 0.42 }) },
        { t: 0.84, pose: down(0.55, 0.2, PI / 2, { y: 0.26 }) },
        { t: 1, pose: down(0.55, 0.2, PI / 2, { y: 0.26 }) }
      ], p);
      const a2 = poseAt([
        { t: 0, pose: apronPose(3.5, 0.75, -PI * 0.55, { armL: [0.6, 0.5, 0.9], armR: [0.4, 0.38, 0.5] }) },
        { t: 0.26, pose: apronPose(3.48, 0.72, -PI * 0.55, { armR: [1.25, 0.35, 0.35], armL: [0.5, 0.5, 0.8] }) },
        { t: 0.38, pose: shift(guard(2.75, 0.65, -PI * 0.95, { armL: [1.0, 0.4, 0.9], armR: [1.0, 0.4, 0.9] }), -0.05) },
        { t: 0.5, pose: shift(guard(1.35, 0.3, -PI / 2, { tilt: 0.55, armL: [-0.4, 0.4, 1.1], armR: [-0.4, 0.4, 1.1], legL: [0.65, 0.14, 1.0], legR: [-0.5, 0.14, 0.7] }), 0.48) },
        { t: 0.64, pose: shift(guard(0.05, 0.2, -PI / 2, { tilt: 0.3, armL: [0.8, 0.5, 0.6], armR: [-0.2, 0.5, 1.0], legL: [0.5, 0.14, 0.8], legR: [-0.4, 0.14, 0.6] }), 0.2) },
        { t: 0.76, pose: down(0.1, 0.15, -PI / 2, { tilt: -1.3, y: 0.45 }) },
        { t: 0.86, pose: down(0.2, 0.15, -PI / 2, { y: 0.26 }) },
        { t: 1, pose: down(0.2, 0.15, -PI / 2, { y: 0.26 }) }
      ], p);
      // Equipe D (azul): D1 alvo do dropkick, D2 na quina oposta
      const d1 = poseAt([
        { t: 0, pose: guard(2.25, 0.15, -PI / 2, { armL: [1.1, 0.45, 1.0], armR: [1.0, 0.45, 1.0] }) },
        { t: 0.3, pose: reaching(2.35, 0.15, -PI / 2) },
        { t: 0.48, pose: guard(1.8, 0.15, -PI / 2, { tilt: 0.15 }) },
        { t: 0.58, pose: shift(stand(1.5, 0.15, -PI / 2, { tilt: 0.72, armL: [0.8, 0.8, 0.5], armR: [0.9, 0.75, 0.55], legL: [0.5, 0.16, 0.7], legR: [0.2, 0.16, 0.6] }), 0.12) },
        { t: 0.72, pose: down(1.2, 0.15, -PI / 2) },
        { t: 1, pose: down(1.2, 0.15, -PI / 2) }
      ], p);
      const d2 = poseAt([
        { t: 0, pose: apronPose(-3.5, 0.75, PI * 0.55, { armL: [0.5, 0.4, 0.8], armR: [0.5, 0.45, 0.85] }) },
        { t: 0.5, pose: apronPose(-3.5, 0.75, PI * 0.55, { armL: [1.1, 0.5, 0.7], armR: [1.1, 0.5, 0.7], tilt: 0.34 }) },
        { t: 0.72, pose: shift(guard(-3.0, 0.7, PI * 0.42, { armL: [1.2, 0.4, 0.8], armR: [1.2, 0.4, 0.8] }), -0.45) },
        { t: 1, pose: shift(guard(-3.05, 0.7, PI * 0.42, { armL: [1.2, 0.4, 0.8], armR: [1.2, 0.4, 0.8] }), -0.45) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(2.55, 1.25, -PI * 0.62, { armL: [0.8, 0.4, 0.9], armR: [0.7, 0.4, 0.9] }) },
        { t: 0.34, pose: stand(2.55, 1.2, -PI * 0.62, { armR: [1.5, 0.4, 0.4] }) },
        { t: 0.54, pose: stand(2.2, 1.1, -PI * 0.58) },
        { t: 0.72, pose: crouch(1.7, 0.95, -PI * 0.3, { y: 0.84 }) },
        { t: 0.86, pose: crouch(1.62, 0.92, -PI * 0.3, { y: 0.76, armR: [2.2, 0.4, 0.6] }) },
        { t: 1, pose: crouch(1.62, 0.92, -PI * 0.3, { y: 0.8, armR: [1.85, 0.4, 0.6] }) }
      ], p);
      h.actor(d2, PALETTES.emerald, { floorY: -0.5 });
      h.actor(a2, PALETTES.white, { floorY: -0.5 });
      h.actor(d1, PALETTES.defender);
      h.actor(a1, PALETTES.attacker);
      h.ref(refP);
      h.impact(1.05, 0.98, 0, (p - 0.58) / 0.34, 0.9);
    }
  };

  SCENES["triple-threat"] = {
    title: "Triple Threat Match",
    duration: 5.0,
    cam: { azimuth: 0.16, elevation: 0.34, distance: 7.6, y: 1.0 },
    phases: [
      { t: 0, label: "Três lados, nenhum aliado" },
      { t: 0.28, label: "Golpe duplo no centro do ringue" },
      { t: 0.52, label: "O terceiro entra na briga" },
      { t: 0.74, label: "Cobertura interrompida no dois" }
    ],
    build(h, p) {
      const atk = poseAt([
        { t: 0, pose: guard(-1.45, 0.25, PI / 2) },
        { t: 0.22, pose: reaching(-0.55, 0.2, PI / 2) },
        { t: 0.38, pose: guard(-0.35, 0.15, PI / 2, { tilt: 0.34, armR: [1.55, 0.5, 0.2], armL: [-0.2, 0.45, 1.0] }) },
        { t: 0.52, pose: guard(-0.25, 0.1, PI / 2, { armL: [0.8, 0.5, 0.9], armR: [0.8, 0.5, 0.9], tilt: 0.14 }) },
        { t: 0.66, pose: stand(-0.4, 0.05, PI / 2, { y: 0.9, tilt: 0.55, armL: [0.5, 0.8, 0.5], armR: [0.7, 0.7, 0.55], legL: [0.4, 0.16, 0.55], legR: [0.15, 0.16, 0.5] }) },
        { t: 0.76, pose: down(-0.85, 0.0, PI / 2, { y: 0.42, tilt: -1.2 }) },
        { t: 0.86, pose: down(-1.05, 0.0, PI / 2) },
        { t: 1, pose: down(-1.05, 0.0, PI / 2) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(1.35, -0.35, -PI / 2) },
        { t: 0.22, pose: reaching(0.55, -0.1, -PI / 2) },
        { t: 0.36, pose: guard(0.5, -0.05, -PI / 2, { tilt: 0.15 }) },
        { t: 0.46, pose: stand(0.85, 0.0, -PI / 2, { y: 0.92, tilt: 0.55, armL: [0.5, 0.8, 0.5], armR: [0.6, 0.75, 0.55], legL: [0.4, 0.16, 0.55], legR: [0.12, 0.16, 0.5] }) },
        { t: 0.58, pose: down(1.35, 0.0, -PI / 2, { y: 0.4, tilt: -1.15 }) },
        { t: 0.7, pose: down(1.65, 0.0, -PI / 2) },
        { t: 0.82, pose: down(1.65, 0.0, -PI / 2) },
        { t: 0.9, pose: shift(crouch(1.2, -0.2, -PI / 2, { y: 0.78 }), 0) },
        { t: 1, pose: bent(1.15, -0.22, -PI / 2, { y: 0.76, armL: [1.45, 0.25, 0.5], armR: [1.45, 0.25, 0.5] }) }
      ], p);
      const third = poseAt([
        { t: 0, pose: guard(0.1, 1.25, -PI * 0.55) },
        { t: 0.26, pose: guard(-0.9, 2.0, -PI * 0.75, { armL: [0.8, 0.5, 0.8], armR: [0.8, 0.5, 0.8] }) },
        { t: 0.44, pose: guard(-0.2, -0.95, PI / 2, { tilt: 0.42, armL: [-0.3, 0.4, 1.1], armR: [1.1, 0.5, 0.55], legL: [0.6, 0.14, 0.9], legR: [-0.5, 0.14, 0.7] }) },
        { t: 0.56, pose: guard(-0.3, -0.4, PI / 2, { tilt: 0.36, armR: [1.6, 0.55, 0.18], armL: [-0.2, 0.45, 1.0] }) },
        { t: 0.68, pose: guard(-0.1, 0.1, PI / 2, { armL: [1.2, 0.5, 0.9], armR: [1.0, 0.5, 0.8] }) },
        { t: 0.8, pose: guard(0.7, -0.2, -PI * 0.25, { armL: [0.7, 0.55, 0.9], armR: [0.65, 0.55, 0.9], tilt: 0.3 }) },
        { t: 0.9, pose: bent(1.0, -0.22, -PI / 2, { y: 0.8, armL: [1.45, 0.25, 0.5], armR: [1.45, 0.25, 0.5] }) },
        { t: 1, pose: bent(1.0, -0.22, -PI / 2, { y: 0.78, armL: [1.5, 0.25, 0.45], armR: [1.5, 0.25, 0.45] }) }
      ], p);
      const refP = stand(2.35, 1.35, -PI * 0.66, { armL: [0.85, 0.45, 0.9], armR: [0.8, 0.45, 0.9] });
      h.actor(third, PALETTES.crimson);
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.55, 0.95, 0, (p - 0.44) / 0.3, 0.75);
      h.impact(-0.35, 0.95, 0, (p - 0.64) / 0.28, 0.9);
    }
  };

  SCENES["fatal-four-way"] = {
    title: "Fatal 4-Way",
    duration: 5.4,
    cam: { azimuth: -0.24, elevation: 0.36, distance: 7.9, y: 1.0 },
    phases: [
      { t: 0, label: "Quatro lutadores, duas brigas" },
      { t: 0.24, label: "Troca de golpes no centro" },
      { t: 0.5, label: "Cruzamento e queda geral" },
      { t: 0.74, label: "Todo mundo tenta a cobertura" }
    ],
    build(h, p) {
      const gold = poseAt([
        { t: 0, pose: guard(-1.9, 0.55, 0.35) },
        { t: 0.24, pose: guard(-0.85, 0.35, 0.1, { tilt: 0.3, armR: [1.5, 0.5, 0.2], armL: [0.9, 0.5, 1.0] }) },
        { t: 0.42, pose: guard(-0.7, 0.3, 0.1, { tilt: 0.16 }) },
        { t: 0.56, pose: guard(-1.25, 0.15, 0.3, { tilt: 0.45, armL: [-0.3, 0.45, 1.05], armR: [0.95, 0.5, 0.6], legL: [0.55, 0.14, 0.85], legR: [-0.4, 0.14, 0.65] }) },
        { t: 0.66, pose: guard(-0.35, -0.1, 0.1, { tilt: 0.28, armR: [1.6, 0.55, 0.16], armL: [-0.1, 0.45, 1.1] }) },
        { t: 0.82, pose: bent(0.05, 0.25, -PI * 0.4, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 1, pose: bent(0.05, 0.25, -PI * 0.4, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) }
      ], p);
      const blue = poseAt([
        { t: 0, pose: guard(-0.45, -0.35, PI * 0.9) },
        { t: 0.24, pose: guard(-0.55, 0.1, PI * 0.85, { tilt: 0.2 }) },
        { t: 0.36, pose: stand(-0.75, 0.25, 0.05, { y: 0.9, tilt: 0.6, armL: [0.4, 0.85, 0.5], armR: [0.6, 0.8, 0.5], legL: [0.35, 0.16, 0.5], legR: [0.1, 0.16, 0.45] }) },
        { t: 0.48, pose: down(-1.05, 0.1, PI * 0.05, { y: 0.42, tilt: -1.2 }) },
        { t: 0.58, pose: down(-1.35, 0.05, PI * 0.05) },
        { t: 1, pose: down(-1.35, 0.05, PI * 0.05) }
      ], p);
      const emerald = poseAt([
        { t: 0, pose: guard(1.8, 0.3, PI * 0.85) },
        { t: 0.22, pose: guard(0.95, 0.25, PI * 0.8, { tilt: 0.28, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }) },
        { t: 0.4, pose: guard(0.6, 0.15, PI * 0.9, { tilt: 0.2 }) },
        { t: 0.52, pose: guard(0.95, 0.1, PI * 0.8, { tilt: 0.46, armL: [-0.3, 0.45, 1.05], armR: [0.95, 0.5, 0.6], legL: [0.55, 0.14, 0.85], legR: [-0.4, 0.14, 0.65] }) },
        { t: 0.64, pose: guard(0.45, -0.05, PI * 0.9, { tilt: 0.26 }) },
        { t: 0.78, pose: down(0.9, 0.4, PI * 0.12, { y: 0.4, tilt: -1.1 }) },
        { t: 0.88, pose: down(1.05, 0.45, PI * 0.12) },
        { t: 1, pose: down(1.05, 0.45, PI * 0.12) }
      ], p);
      const purple = poseAt([
        { t: 0, pose: guard(0.75, -0.9, -PI * 0.3) },
        { t: 0.3, pose: guard(1.1, -0.55, -PI * 0.25, { armL: [0.85, 0.5, 0.9], armR: [0.8, 0.5, 0.9], tilt: 0.26 }) },
        { t: 0.52, pose: guard(0.2, -0.95, -PI * 0.35, { tilt: 0.42, armL: [-0.3, 0.4, 1.1], armR: [1.05, 0.5, 0.55], legL: [0.6, 0.14, 0.9], legR: [-0.5, 0.14, 0.7] }) },
        { t: 0.64, pose: guard(0.1, -0.4, -PI * 0.45, { tilt: 0.32, armR: [1.6, 0.55, 0.16], armL: [-0.2, 0.45, 1.0] }) },
        { t: 0.76, pose: guard(0.35, 0.05, -PI * 0.5, { tilt: 0.2 }) },
        { t: 0.86, pose: bent(0.65, 0.42, -PI * 0.42, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 1, pose: bent(0.65, 0.42, -PI * 0.42, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(2.1, 1.35, -PI * 0.68) },
        { t: 0.5, pose: stand(1.9, 1.2, -PI * 0.62, { armL: [1.0, 0.5, 0.9], armR: [0.95, 0.5, 0.9] }) },
        { t: 0.84, pose: crouch(1.25, 0.95, -PI * 0.32, { y: 0.78, armR: [2.1, 0.4, 0.6] }) },
        { t: 1, pose: crouch(1.2, 0.92, -PI * 0.32, { y: 0.82, armR: [1.8, 0.4, 0.6] }) }
      ], p);
      h.actor(blue, PALETTES.defender);
      h.actor(purple, PALETTES.purple);
      h.actor(emerald, PALETTES.emerald);
      h.actor(gold, PALETTES.attacker);
      h.ref(refP);
      h.impact(-0.5, 0.95, 0.1, (p - 0.54) / 0.26, 1);
      h.impact(0.7, 0.95, 0.2, (p - 0.66) / 0.24, 0.9);
    }
  };

  SCENES["six-man-tag"] = {
    title: "Six-Man Tag Team",
    duration: 5.4,
    cam: { azimuth: -0.2, elevation: 0.35, distance: 8.1, y: 1.02 },
    phases: [
      { t: 0, label: "Três contra três: dois esperam na quina" },
      { t: 0.26, label: "Tag no canto e troca de ritmo" },
      { t: 0.5, label: "Sequência de golpes em equipe" },
      { t: 0.74, label: "Cobertura e árbitro contando" }
    ],
    build(h, p) {
      const a1 = poseAt([
        { t: 0, pose: guard(-0.8, 0, PI / 2, { armL: [1.2, 0.5, 1.0], armR: [1.0, 0.5, 1.0] }) },
        { t: 0.22, pose: guard(-1.5, 0.3, PI * 0.8, { armR: [1.5, 0.4, 0.45] }) },
        { t: 0.36, pose: guard(-1.55, 0.35, PI * 0.85) },
        { t: 0.6, pose: guard(-0.2, 0.4, PI / 2, { tilt: 0.36, armR: [1.55, 0.5, 0.2], armL: [-0.2, 0.45, 1.0] }) },
        { t: 0.76, pose: guard(-0.15, 0.35, PI / 2, { tilt: 0.16 }) },
        { t: 0.86, pose: guard(-0.1, 0.35, PI / 2, { tilt: 0.1 }) },
        { t: 1, pose: guard(-0.1, 0.35, PI / 2, { tilt: 0.12 }) }
      ], p);
      const a2 = poseAt([
        { t: 0, pose: apronPose(3.45, 0.8, -PI * 0.52) },
        { t: 0.23, pose: apronPose(3.43, 0.78, -PI * 0.52, { armR: [1.3, 0.35, 0.32] }) },
        { t: 0.34, pose: shift(guard(2.75, 0.75, -PI * 0.92, { armL: [0.95, 0.45, 0.9], armR: [1.0, 0.4, 0.85] }), -0.06) },
        { t: 0.48, pose: guard(0.35, 0.18, PI / 2, { tilt: 0.42, armL: [-0.3, 0.4, 1.1], armR: [1.1, 0.55, 0.5], legL: [0.62, 0.14, 0.9], legR: [-0.5, 0.14, 0.7] }) },
        { t: 0.62, pose: guard(0.9, 0.16, PI / 2, { tilt: 0.34, armR: [1.6, 0.55, 0.16], armL: [-0.2, 0.45, 1.0] }) },
        { t: 0.74, pose: bent(1.12, 0.18, PI / 2, { y: 0.78, armL: [1.48, 0.25, 0.45], armR: [1.48, 0.25, 0.45] }) },
        { t: 1, pose: bent(1.12, 0.18, PI / 2, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) }
      ], p);
      const a3 = apronPose(3.45, -0.55, -PI * 0.58, { armL: [0.55, 0.45, 0.85], armR: [0.5, 0.45, 0.8] });
      const d1 = poseAt([
        { t: 0, pose: guard(0.75, 0, -PI / 2) },
        { t: 0.24, pose: guard(0.6, 0, -PI / 2, { tilt: 0.2 }) },
        { t: 0.46, pose: guard(0.65, 0.12, -PI / 2, { tilt: 0.15 }) },
        { t: 0.58, pose: shift(stand(1.1, 0.14, -PI / 2, { tilt: 0.62, armL: [0.6, 0.8, 0.5], armR: [0.7, 0.75, 0.55], legL: [0.42, 0.16, 0.58], legR: [0.15, 0.16, 0.5] }), 0.1) },
        { t: 0.72, pose: down(1.42, 0.16, -PI / 2) },
        { t: 1, pose: down(1.42, 0.16, -PI / 2) }
      ], p);
      const d2 = poseAt([
        { t: 0, pose: apronPose(-3.45, 0.8, PI * 0.5) },
        { t: 0.48, pose: shift(guard(-2.6, 0.78, PI * 0.35, { armL: [1.2, 0.4, 0.85], armR: [1.15, 0.4, 0.85] }), -0.42) },
        { t: 0.62, pose: shift(guard(-2.35, 0.72, PI * 0.28, { armL: [1.25, 0.45, 0.75], armR: [1.2, 0.45, 0.75], tilt: 0.3 }), -0.42) },
        { t: 0.8, pose: shift(guard(-2.45, 0.74, PI * 0.34, { armL: [0.65, 0.5, 0.9], armR: [0.6, 0.5, 0.9] }), -0.42) },
        { t: 1, pose: shift(guard(-2.45, 0.74, PI * 0.34, { armL: [0.65, 0.5, 0.9], armR: [0.6, 0.5, 0.9] }), -0.42) }
      ], p);
      const d3 = apronPose(-3.45, -0.55, PI * 0.56, { armL: [0.55, 0.45, 0.85], armR: [0.6, 0.45, 0.85] });
      const refP = poseAt([
        { t: 0, pose: stand(2.1, 1.2, -PI * 0.66) },
        { t: 0.28, pose: stand(2.2, 1.25, -PI * 0.72, { armR: [1.4, 0.4, 0.45] }) },
        { t: 0.56, pose: stand(1.95, 1.1, -PI * 0.6, { armL: [1.05, 0.5, 0.85], armR: [0.9, 0.5, 0.9] }) },
        { t: 0.76, pose: crouch(1.65, 0.92, -PI * 0.3, { y: 0.82 }) },
        { t: 0.9, pose: crouch(1.62, 0.9, -PI * 0.3, { y: 0.76, armR: [2.15, 0.4, 0.6] }) },
        { t: 1, pose: crouch(1.62, 0.9, -PI * 0.3, { y: 0.8, armR: [1.85, 0.4, 0.6] }) }
      ], p);
      h.actor(d3, PALETTES.purple, { floorY: -0.5 });
      h.actor(d2, PALETTES.crimson, { floorY: -0.5 });
      h.actor(a3, PALETTES.white, { floorY: -0.5 });
      h.actor(a2, PALETTES.emerald, { floorY: -0.5 });
      h.actor(d1, PALETTES.defender);
      h.actor(a1, PALETTES.attacker);
      h.ref(refP);
      h.impact(1.05, 0.98, 0.15, (p - 0.62) / 0.3, 0.9);
    }
  };

  SCENES["mixed-tag"] = {
    title: "Mixed Tag Team Match",
    duration: 5.2,
    cam: { azimuth: 0.2, elevation: 0.34, distance: 7.6, y: 1.0 },
    phases: [
      { t: 0, label: "Homem contra homem: contato permitido" },
      { t: 0.3, label: "Tag simultâneo: as mulheres entram" },
      { t: 0.56, label: "Troca de golpes entre elas" },
      { t: 0.8, label: "Cobertura perto da quina" }
    ],
    build(h, p) {
      const manA = poseAt([
        { t: 0, pose: guard(-1.15, 0.25, PI / 2) },
        { t: 0.2, pose: guard(-0.45, 0.2, PI / 2, { tilt: 0.36, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }) },
        { t: 0.34, pose: guard(-1.7, 0.5, PI / 2, { armR: [1.45, 0.35, 0.45] }) },
        { t: 0.5, pose: guard(-2.15, 0.55, PI * 0.15, { armL: [0.6, 0.5, 0.85], armR: [0.55, 0.5, 0.85] }) },
        { t: 1, pose: guard(-2.15, 0.55, PI * 0.15, { armL: [0.6, 0.5, 0.85], armR: [0.55, 0.5, 0.85] }) }
      ], p);
      const manD = poseAt([
        { t: 0, pose: guard(1.15, 0.2, -PI / 2) },
        { t: 0.2, pose: guard(0.5, 0.15, -PI / 2, { tilt: 0.16 }) },
        { t: 0.34, pose: guard(1.7, 0.45, -PI / 2, { armR: [1.45, 0.35, 0.45] }) },
        { t: 0.5, pose: guard(2.15, 0.5, -PI * 0.15, { armL: [0.6, 0.5, 0.85], armR: [0.55, 0.5, 0.85] }) },
        { t: 1, pose: guard(2.15, 0.5, -PI * 0.15, { armL: [0.6, 0.5, 0.85], armR: [0.55, 0.5, 0.85] }) }
      ], p);
      // Mulher A (loira, paleta white) e mulher D (roxa, paleta purple)
      const womanA = poseAt([
        { t: 0, pose: apronPose(-3.45, 0.7, PI * 0.55, { hairStyle: "long" }) },
        { t: 0.22, pose: apronPose(-3.43, 0.68, PI * 0.55, { armR: [1.3, 0.35, 0.32] }) },
        { t: 0.4, pose: guard(-1.65, 0.15, PI / 2, { armL: [1.0, 0.5, 0.95], armR: [0.95, 0.5, 0.95] }) },
        { t: 0.52, pose: guard(-0.45, 0.12, PI / 2, { tilt: 0.4, armR: [1.55, 0.45, 0.25], armL: [-0.2, 0.5, 1.0], legL: [0.6, 0.14, 0.85], legR: [-0.45, 0.14, 0.65] }) },
        { t: 0.64, pose: guard(-0.25, 0.1, PI / 2, { tilt: 0.32, armR: [1.6, 0.52, 0.16], armL: [-0.25, 0.45, 1.0] }) },
        { t: 0.76, pose: guard(0.25, 0.12, PI / 2, { tilt: 0.2, armL: [1.0, 0.45, 0.9], armR: [1.05, 0.45, 0.9] }) },
        { t: 0.86, pose: bent(0.62, 0.14, PI / 2, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 1, pose: bent(0.62, 0.14, PI / 2, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) }
      ], p);
      const womanD = poseAt([
        { t: 0, pose: apronPose(3.45, 0.7, -PI * 0.55) },
        { t: 0.22, pose: apronPose(3.43, 0.68, -PI * 0.55, { armR: [1.3, 0.35, 0.32] }) },
        { t: 0.4, pose: guard(1.5, 0.1, -PI / 2, { armL: [1.0, 0.5, 0.95], armR: [0.95, 0.5, 0.95] }) },
        { t: 0.52, pose: guard(0.5, 0.1, -PI / 2, { tilt: 0.16 }) },
        { t: 0.6, pose: stand(0.95, 0.12, -PI / 2, { y: 0.9, tilt: 0.58, armL: [0.5, 0.82, 0.5], armR: [0.65, 0.78, 0.52], legL: [0.38, 0.16, 0.55], legR: [0.12, 0.16, 0.48] }) },
        { t: 0.72, pose: down(1.28, 0.12, -PI / 2) },
        { t: 1, pose: down(1.28, 0.12, -PI / 2) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(2.0, 1.25, -PI * 0.66) },
        { t: 0.28, pose: stand(1.95, 1.2, -PI * 0.68, { armL: [1.35, 0.45, 0.5], armR: [1.3, 0.45, 0.5] }) },
        { t: 0.5, pose: stand(1.85, 1.05, -PI * 0.62) },
        { t: 0.82, pose: crouch(1.3, 0.9, -PI * 0.3, { y: 0.8 }) },
        { t: 0.92, pose: crouch(1.26, 0.88, -PI * 0.3, { y: 0.74, armR: [2.15, 0.4, 0.6] }) },
        { t: 1, pose: crouch(1.26, 0.88, -PI * 0.3, { y: 0.78, armR: [1.85, 0.4, 0.6] }) }
      ], p);
      h.actor(womanD, PALETTES.purple, { floorY: -0.5 });
      h.actor(womanA, PALETTES.white, { floorY: -0.5 });
      h.actor(manD, PALETTES.defender);
      h.actor(manA, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.85, 0.98, 0.1, (p - 0.64) / 0.32, 0.9);
    }
  };

  SCENES["two-out-of-three-falls"] = {
    title: "Two-out-of-Three Falls",
    duration: 5.0,
    cam: { azimuth: -0.16, elevation: 0.32, distance: 7.8, y: 1.15 },
    phases: [
      { t: 0, label: "Placar zerado: primeira queda em jogo" },
      { t: 0.3, label: "Golpe final e cobertura" },
      { t: 0.52, label: "Um a zero no placar" },
      { t: 0.74, label: "Recomeça: agora vale a segunda queda" }
    ],
    build(h, p) {
      const scored = p >= 0.5;
      h.screen({ x: 0, y: 3.55, z: -1.4, w: 2.5, h: 1.0, text: scored ? "1 — 0" : "0 — 0", sub: "TWO OUT OF THREE FALLS", accent: scored ? "#ffd166" : "#cfe0ff" });
      const atk = poseAt([
        { t: 0, pose: guard(-1.2, 0, PI / 2) },
        { t: 0.18, pose: guard(-0.45, 0, PI / 2, { tilt: 0.3, armL: [1.35, 0.45, 0.6], armR: [1.3, 0.45, 0.65] }) },
        { t: 0.34, pose: guard(0.55, 0, PI / 2, { tilt: 0.3, armR: [1.6, 0.55, 0.16], armL: [-0.2, 0.45, 1.0], legL: [0.55, 0.14, 0.8], legR: [-0.4, 0.14, 0.62] }) },
        { t: 0.46, pose: bent(0.95, 0, PI / 2, { y: 0.78, armL: [1.5, 0.25, 0.45], armR: [1.5, 0.25, 0.45] }) },
        { t: 0.58, pose: bent(0.95, 0, PI / 2, { y: 0.8, armL: [1.52, 0.25, 0.42], armR: [1.52, 0.25, 0.42] }) },
        { t: 0.7, pose: guard(0.95, 0, PI / 2, { y: 0.62, armL: [1.2, 0.5, 0.9], armR: [1.1, 0.5, 0.9], legL: [0.6, 0.16, 0.9], legR: [0.2, 0.16, 0.75] }) },
        { t: 0.82, pose: guard(-0.5, 0, PI / 2, { armL: [1.0, 0.5, 0.95], armR: [0.95, 0.5, 0.95], tilt: 0.3 }) },
        { t: 1, pose: guard(-0.35, 0, PI / 2, { armL: [1.3, 0.45, 0.6], armR: [1.25, 0.45, 0.65], tilt: 0.34 }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(1.25, 0, -PI / 2) },
        { t: 0.18, pose: guard(0.45, 0, -PI / 2, { tilt: 0.16 }) },
        { t: 0.32, pose: stand(1.15, 0, -PI / 2, { y: 0.92, tilt: 0.52, armL: [0.5, 0.8, 0.5], armR: [0.65, 0.75, 0.55], legL: [0.36, 0.16, 0.52], legR: [0.1, 0.16, 0.45] }) },
        { t: 0.44, pose: down(1.3, 0, -PI / 2) },
        { t: 0.62, pose: down(1.3, 0, -PI / 2) },
        { t: 0.72, pose: shift(crouch(1.3, 0, -PI / 2, { y: 0.78 }), 0) },
        { t: 0.84, pose: guard(1.25, 0, -PI / 2, { armL: [0.9, 0.5, 0.9], armR: [0.85, 0.5, 0.9] }) },
        { t: 1, pose: guard(1.25, 0, -PI / 2, { tilt: 0.15 }) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(1.9, 1.15, -PI * 0.64) },
        { t: 0.44, pose: crouch(1.68, 0.9, -PI * 0.34, { y: 0.82 }) },
        { t: 0.54, pose: crouch(1.66, 0.88, -PI * 0.34, { y: 0.76, armR: [2.2, 0.4, 0.6] }) },
        { t: 0.64, pose: stand(1.75, 1.0, -PI * 0.5, { armR: [2.6, 0.3, 0.3], armL: [0.7, 0.4, 0.8] }) },
        { t: 0.82, pose: stand(1.9, 1.14, -PI * 0.64) },
        { t: 1, pose: stand(1.9, 1.14, -PI * 0.64, { armL: [1.0, 0.45, 0.85], armR: [0.95, 0.45, 0.85] }) }
      ], p);
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.85, 0.98, 0, (p - 0.33) / 0.28, 0.95);
    }
  };

  SCENES.submission = {
    title: "Submission Match",
    duration: 4.8,
    cam: { azimuth: -0.2, elevation: 0.38, distance: 6.4, y: 0.72 },
    phases: [
      { t: 0, label: "Trava aplicada no centro do ringue" },
      { t: 0.32, label: "O árbitro pergunta se ele desiste" },
      { t: 0.6, label: "Mão batendo no chão: desistência!" },
      { t: 0.84, label: "O árbitro manda tocar o sino" }
    ],
    build(h, p) {
      // Atacante sentado, puxando a perna do adversário numa trava de tornozelo/perna
      const atk = poseAt([
        { t: 0, pose: stand(-0.95, 0.1, PI / 2, { y: 0.44, tilt: -0.35, armL: [1.15, 0.35, 0.55], armR: [1.1, 0.35, 0.6], legL: [1.25, 0.2, 0.5], legR: [1.05, 0.22, 0.65] }) },
        { t: 0.4, pose: stand(-0.98, 0.1, PI / 2, { y: 0.44, tilt: -0.45, armL: [1.3, 0.3, 0.4], armR: [1.26, 0.3, 0.42], legL: [1.32, 0.2, 0.45], legR: [1.1, 0.22, 0.6] }) },
        { t: 0.72, pose: stand(-1.02, 0.1, PI / 2, { y: 0.44, tilt: -0.52, armL: [1.38, 0.28, 0.35], armR: [1.34, 0.28, 0.38], legL: [1.36, 0.2, 0.42], legR: [1.14, 0.22, 0.56] }) },
        { t: 1, pose: stand(-0.98, 0.1, PI / 2, { y: 0.44, tilt: -0.45, armL: [1.3, 0.3, 0.42], armR: [1.26, 0.3, 0.45], legL: [1.3, 0.2, 0.48], legR: [1.08, 0.22, 0.62] }) }
      ], p);
      const tapUp = downFace(0.15, 0, PI / 2, { armR: [0.05, 1.25, 1.15], armL: [0.3, 0.9, 0.7], legL: [1.15, 0.2, 0.55], legR: [0.95, 0.18, 0.35] });
      const tapHit = downFace(0.15, 0, PI / 2, { armR: [0.95, 1.2, 0.95], armL: [0.3, 0.9, 0.7], legL: [1.15, 0.2, 0.55], legR: [0.95, 0.18, 0.35] });
      const tapping = p > 0.4 && p < 0.86;
      const tapK = tapping ? Math.pow(Math.abs(Math.sin((p - 0.4) * PI * 16)), 1.6) : 0;
      const def = tapping ? lerpPose(tapUp, tapHit, tapK) : poseAt([
        { t: 0, pose: downFace(0.15, 0, PI / 2, { armR: [0.05, 1.15, 1.0], armL: [0.3, 0.9, 0.7], legL: [1.15, 0.2, 0.55], legR: [0.95, 0.18, 0.35] }) },
        { t: 0.4, pose: tapUp },
        { t: 0.88, pose: downFace(0.15, 0, PI / 2, { armR: [-0.1, 1.1, 0.6], armL: [0.25, 1.0, 0.55], legL: [1.08, 0.2, 0.45], legR: [0.9, 0.18, 0.3] }) },
        { t: 1, pose: downFace(0.15, 0, PI / 2, { armR: [-0.1, 1.1, 0.6], armL: [0.25, 1.0, 0.55], legL: [1.08, 0.2, 0.45], legR: [0.9, 0.18, 0.3] }) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(1.25, 0.85, -PI * 0.62, { armL: [0.75, 0.45, 0.8], armR: [0.7, 0.45, 0.85] }) },
        { t: 0.28, pose: crouch(1.05, 0.72, -PI * 0.6, { y: 0.78, armR: [1.5, 0.35, 0.55], armL: [0.7, 0.45, 0.85] }) },
        { t: 0.5, pose: crouch(1.02, 0.7, -PI * 0.6, { y: 0.72, armR: [1.85, 0.4, 0.3], armL: [0.65, 0.45, 0.85] }) },
        { t: 0.64, pose: stand(1.2, 0.9, -PI * 0.55, { armR: [2.7, 0.3, 0.35], armL: [0.6, 0.45, 0.85] }) },
        { t: 0.85, pose: stand(1.4, 1.05, -PI * 0.6, { armR: [1.2, 0.5, 0.7], armL: [1.15, 0.5, 0.7] }) },
        { t: 1, pose: stand(1.4, 1.05, -PI * 0.6, { armR: [1.2, 0.5, 0.7], armL: [1.15, 0.5, 0.7] }) }
      ], p);
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
    }
  };

  SCENES["last-man-standing"] = {
    title: "Last Man Standing",
    duration: 5.2,
    cam: { azimuth: -0.14, elevation: 0.31, distance: 7.9, y: 1.12 },
    phases: [
      { t: 0, label: "Um no chão, o outro de pé" },
      { t: 0.22, label: "O árbitro começa a contagem" },
      { t: 0.5, label: "Seis... sete... o desafiante se mexe" },
      { t: 0.84, label: "Ele não levantou: contagem encerrada" }
    ],
    build(h, p) {
      const count = p < 0.22 ? 10 : p < 0.86 ? Math.max(1, Math.min(10, 1 + Math.floor((p - 0.22) / 0.064))) : 10;
      h.screen({ x: 0, y: 3.5, z: -1.2, w: 1.6, h: 1.25, text: String(count), sub: "LAST MAN STANDING", accent: "#ff6b6b" });
      const winner = poseAt([
        { t: 0, pose: stand(-1.45, 0.15, PI * 0.2, { tilt: 0.16, armL: [0.5, 0.45, 0.8], armR: [0.45, 0.45, 0.8] }) },
        { t: 0.4, pose: stand(-1.35, 0.15, PI * 0.12, { tilt: 0.12, armL: [0.65, 0.5, 0.7], armR: [0.6, 0.5, 0.7] }) },
        { t: 0.74, pose: guard(-1.2, 0.12, PI * 0.1, { tilt: 0.24, armL: [0.9, 0.5, 0.8], armR: [0.85, 0.5, 0.8] }) },
        { t: 0.88, pose: stand(-1.2, 0.12, PI * 0.1, { tilt: 0.08, armL: [0.35, 0.42, 0.7], armR: [0.4, 0.4, 0.65] }) },
        { t: 1, pose: stand(-1.2, 0.12, PI * 0.1, { tilt: 0.08, armL: [0.35, 0.42, 0.7], armR: [0.4, 0.4, 0.65] }) }
      ], p);
      // Caído tenta se levantar perto do oito, mas volta ao chão
      const fallen = poseAt([
        { t: 0, pose: down(0.55, 0.25, PI * 0.12) },
        { t: 0.3, pose: down(0.55, 0.25, PI * 0.12, { armL: [0.3, 0.9, 0.6], armR: [0.45, 0.95, 0.5] }) },
        { t: 0.5, pose: down(0.55, 0.25, PI * 0.12, { y: 0.32, armL: [0.75, 0.85, 0.75], armR: [0.8, 0.85, 0.8] }) },
        { t: 0.64, pose: crouch(0.62, 0.25, PI * 0.12, { y: 0.62, tilt: 0.55, armL: [0.6, 0.55, 1.05], armR: [0.7, 0.55, 1.0] }) },
        { t: 0.78, pose: down(0.7, 0.22, PI * 0.12, { y: 0.3, tilt: -1.15 }) },
        { t: 0.9, pose: down(0.78, 0.2, PI * 0.12) },
        { t: 1, pose: down(0.78, 0.2, PI * 0.12) }
      ], p);
      const countRise = p > 0.2 && p < 0.86 ? 0.5 + 0.5 * Math.sin((p - 0.2) * PI * 2 * 9.6 - PI / 2) : 0;
      const refP = stand(1.55, 0.55, -PI * 0.68, {
        tilt: 0.32,
        armR: [1.1 + countRise * 1.65, 0.3, 0.5],
        armL: [0.7, 0.45, 0.85],
        legL: [0.42, 0.16, 0.72], legR: [0.05, 0.16, 0.6]
      });
      h.actor(fallen, PALETTES.defender);
      h.actor(winner, PALETTES.attacker);
      h.ref(refP);
    }
  };

  SCENES["falls-count-anywhere"] = {
    title: "Falls Count Anywhere",
    duration: 5.0,
    cam: { azimuth: -0.56, elevation: 0.26, distance: 5.6, x: -4.05, y: 0.18, z: 0.95, sway: 0.05, dolly: -0.12 },
    phases: [
      { t: 0, label: "A luta sai do ringue e vai para o chão da arena" },
      { t: 0.28, label: "Cadeira no caminho: golpe e queda" },
      { t: 0.52, label: "Cobertura no piso: um, dois..." },
      { t: 0.8, label: "Ele levanta o ombro no dois!" }
    ],
    build(h, p) {
      const fy = -0.55;
      const F = (pose) => shift(pose, fy);
      h.chair({ x: -4.7, z: 1.72, y: fy, yaw: 0.7, tilt: 0.05 });
      h.trash({ x: -4.94, z: 0.12, y: fy, tilt: 0.22 });
      const atk = poseAt([
        { t: 0, pose: guard(-4.35, 1.45, -PI * 0.68) },
        { t: 0.2, pose: guard(-4.25, 1.3, -PI * 0.68, { tilt: 0.3, armR: [1.6, 0.5, 0.16], armL: [-0.2, 0.45, 1.0], legL: [0.55, 0.14, 0.8], legR: [-0.4, 0.14, 0.62] }) },
        { t: 0.36, pose: guard(-4.05, 1.12, -PI * 0.66, { armL: [1.0, 0.45, 0.85], armR: [0.95, 0.45, 0.85] }) },
        { t: 0.5, pose: bent(-4.0, 1.05, -PI * 0.64, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 0.66, pose: bent(-4.0, 1.05, -PI * 0.64, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) },
        { t: 0.82, pose: guard(-3.95, 1.05, -PI * 0.66, { tilt: 0.36, armL: [0.95, 0.55, 0.85], armR: [0.9, 0.55, 0.85] }) },
        { t: 1, pose: guard(-3.95, 1.05, -PI * 0.66, { tilt: 0.36, armL: [0.95, 0.55, 0.85], armR: [0.9, 0.55, 0.85] }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(-4.15, 0.72, PI * 0.32) },
        { t: 0.2, pose: guard(-4.18, 0.78, PI * 0.32, { tilt: 0.2 }) },
        { t: 0.3, pose: stand(-4.12, 0.88, PI * 0.36, { y: 0.92, tilt: 0.55, armL: [0.5, 0.8, 0.5], armR: [0.65, 0.75, 0.55], legL: [0.36, 0.16, 0.52], legR: [0.1, 0.16, 0.45] }) },
        { t: 0.42, pose: down(-4.12, 0.85, PI * 0.35, { tilt: -1.2, y: 0.32 }) },
        { t: 0.54, pose: down(-4.1, 0.84, PI * 0.35) },
        { t: 0.76, pose: down(-4.1, 0.84, PI * 0.35) },
        { t: 0.84, pose: down(-4.1, 0.84, PI * 0.35, { armR: [0.5, 0.9, 0.6], y: 0.33, tilt: -1.35 }) },
        { t: 1, pose: downFace(-4.05, 0.86, PI * 0.35, { y: 0.28 }) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(-3.45, 1.72, -PI * 0.6) },
        { t: 0.34, pose: stand(-3.42, 1.68, -PI * 0.6, { armL: [1.0, 0.5, 0.85], armR: [0.95, 0.5, 0.85] }) },
        { t: 0.54, pose: crouch(-3.55, 1.5, -PI * 0.58, { y: 0.82 }) },
        { t: 0.64, pose: crouch(-3.55, 1.5, -PI * 0.58, { y: 0.76, armR: [2.15, 0.4, 0.6] }) },
        { t: 0.78, pose: crouch(-3.55, 1.5, -PI * 0.58, { y: 0.8, armR: [1.8, 0.4, 0.6] }) },
        { t: 0.86, pose: stand(-3.4, 1.62, -PI * 0.6, { armL: [2.2, 0.35, 0.35], armR: [0.8, 0.45, 0.8] }) },
        { t: 1, pose: stand(-3.4, 1.62, -PI * 0.6, { armL: [1.5, 0.4, 0.5], armR: [0.8, 0.45, 0.8] }) }
      ], p);
      h.actor(F(def), PALETTES.defender, { floorY: fy });
      h.actor(F(atk), PALETTES.attacker, { floorY: fy });
      h.ref(F(refP), { floorY: fy });
      h.impact(-4.15, fy + 0.4, 0.85, (p - 0.33) / 0.26, 0.95);
    }
  };

  SCENES["iron-man"] = {
    title: "Iron Man Match",
    duration: 5.2,
    cam: { azimuth: 0.17, elevation: 0.32, distance: 7.9, y: 1.12 },
    phases: [
      { t: 0, label: "Cronômetro rodando: cada queda vale um ponto" },
      { t: 0.28, label: "Os dois se acertam no centro" },
      { t: 0.5, label: "Golpe e cobertura: contagem no dois" },
      { t: 0.68, label: "Cansados, os dois caem no ringue" },
      { t: 0.84, label: "O relógio não para: a luta recomeça" }
    ],
    build(h, p) {
      const remaining = 3600 - Math.floor(p * 190);
      const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
      const ss = String(remaining % 60).padStart(2, "0");
      h.screen({ x: 0, y: 3.55, z: -1.25, w: 2.6, h: 1.05, text: `${mm}:${ss}`, sub: "IRON MAN MATCH", accent: "#7dd3fc" });
      const atk = poseAt([
        { t: 0, pose: guard(-1.1, 0.1, PI / 2) },
        { t: 0.16, pose: guard(-0.5, 0.08, PI / 2, { tilt: 0.34, armR: [1.55, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }) },
        { t: 0.28, pose: guard(-0.25, 0.04, PI / 2, { tilt: 0.2 }) },
        { t: 0.4, pose: guard(0.15, 0.02, PI / 2, { tilt: 0.34, armR: [1.6, 0.55, 0.16], armL: [-0.2, 0.45, 1.0], legL: [0.55, 0.14, 0.8], legR: [-0.4, 0.14, 0.62] }) },
        { t: 0.5, pose: bent(0.42, 0.02, PI / 2, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 0.62, pose: bent(0.42, 0.02, PI / 2, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) },
        { t: 0.74, pose: down(-0.65, 0.35, PI / 2, { y: 0.4, tilt: -1.1 }) },
        { t: 0.84, pose: down(-0.75, 0.38, PI / 2) },
        { t: 0.94, pose: crouch(-0.72, 0.36, PI / 2, { y: 0.7 }) },
        { t: 1, pose: guard(-0.68, 0.36, PI / 2, { armL: [1.0, 0.5, 0.9], armR: [0.95, 0.5, 0.9] }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(1.1, 0.1, -PI / 2) },
        { t: 0.16, pose: guard(0.5, 0.08, -PI / 2, { tilt: 0.18 }) },
        { t: 0.28, pose: guard(0.25, 0.04, -PI / 2, { tilt: 0.3, armL: [1.5, 0.5, 0.2], armR: [0.85, 0.5, 1.0] }) },
        { t: 0.4, pose: stand(0.75, 0.02, -PI / 2, { y: 0.9, tilt: 0.55, armL: [0.5, 0.8, 0.5], armR: [0.65, 0.75, 0.55], legL: [0.36, 0.16, 0.52], legR: [0.1, 0.16, 0.45] }) },
        { t: 0.5, pose: down(0.88, 0.02, -PI / 2) },
        { t: 0.62, pose: down(0.88, 0.02, -PI / 2) },
        { t: 0.74, pose: down(1.25, 0.38, -PI / 2, { y: 0.4, tilt: -1.1 }) },
        { t: 0.84, pose: down(1.35, 0.42, -PI / 2) },
        { t: 0.94, pose: crouch(1.3, 0.4, -PI / 2, { y: 0.7 }) },
        { t: 1, pose: guard(1.26, 0.4, -PI / 2, { armL: [0.95, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(2.0, 1.15, -PI * 0.66) },
        { t: 0.4, pose: stand(1.9, 1.1, -PI * 0.64, { armL: [0.95, 0.5, 0.85], armR: [0.9, 0.5, 0.85] }) },
        { t: 0.52, pose: crouch(1.55, 0.88, -PI * 0.34, { y: 0.82 }) },
        { t: 0.6, pose: crouch(1.53, 0.86, -PI * 0.34, { y: 0.76, armR: [2.15, 0.4, 0.6] }) },
        { t: 0.7, pose: crouch(1.53, 0.86, -PI * 0.34, { y: 0.8, armR: [1.85, 0.4, 0.6] }) },
        { t: 0.86, pose: stand(1.9, 1.12, -PI * 0.64, { armL: [1.0, 0.45, 0.85], armR: [0.95, 0.45, 0.85] }) },
        { t: 1, pose: stand(1.9, 1.12, -PI * 0.64, { armL: [1.0, 0.45, 0.85], armR: [0.95, 0.45, 0.85] }) }
      ], p);
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.65, 0.98, 0.02, (p - 0.39) / 0.26, 0.9);
    }
  };

  SCENES["battle-royal"] = {
    title: "Battle Royal",
    duration: 5.4,
    cam: { azimuth: -0.2, elevation: 0.36, distance: 8.4, y: 1.02 },
    phases: [
      { t: 0, label: "O ringue lota: todos contra todos" },
      { t: 0.3, label: "Empurrão perto das cordas" },
      { t: 0.46, label: "Voando por cima da corda mais alta!" },
      { t: 0.7, label: "Os dois pés no chão: eliminado" },
      { t: 0.86, label: "Sobram cada vez menos no ringue" }
    ],
    build(h, p) {
      // Lutador eliminado: empurrado por cima da corda e cai fora do ringue
      const flying = poseAt([
        { t: 0, pose: guard(0.5, 0.45, PI / 2) },
        { t: 0.26, pose: guard(2.15, 0.5, PI / 2, { tilt: 0.5, armL: [1.2, 0.55, 0.6], armR: [1.15, 0.55, 0.6], legL: [0.5, 0.18, 0.75], legR: [-0.3, 0.18, 0.55] }) },
        { t: 0.42, pose: stand(3.25, 0.55, PI / 2, { y: 1.62, tilt: 1.0, armL: [0.55, 1.0, 0.5], armR: [0.7, 0.95, 0.5], legL: [0.45, 0.28, 0.6], legR: [0.15, 0.28, 0.5] }) },
        { t: 0.58, pose: down(4.02, 0.6, PI / 2, { y: 0.45, tilt: -1.1 }) },
        { t: 0.74, pose: down(4.28, 0.62, PI / 2, { y: -0.29 }) },
        { t: 1, pose: down(4.28, 0.62, PI / 2, { y: -0.29 }) }
      ], p);
      const shover = poseAt([
        { t: 0, pose: guard(-1.25, 0.35, PI * 0.15) },
        { t: 0.22, pose: guard(0.45, 0.42, PI / 2, { tilt: 0.42, armL: [1.5, 0.5, 0.25], armR: [1.55, 0.5, 0.2], legL: [0.58, 0.14, 0.85], legR: [-0.42, 0.14, 0.65] }) },
        { t: 0.38, pose: guard(1.6, 0.48, PI / 2, { tilt: 0.22, armL: [0.85, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) },
        { t: 0.56, pose: guard(1.1, 0.3, PI * 0.3, { armL: [0.9, 0.5, 0.85], armR: [0.85, 0.5, 0.85], tilt: 0.26 }) },
        { t: 0.78, pose: guard(0.2, -0.2, -PI * 0.35, { armL: [1.0, 0.5, 0.8], armR: [0.95, 0.5, 0.8], tilt: 0.3 }) },
        { t: 1, pose: guard(-0.1, -0.35, -PI * 0.45, { armL: [1.05, 0.5, 0.75], armR: [1.0, 0.5, 0.75], tilt: 0.32 }) }
      ], p);
      const brawlerA = lerpPose(
        guard(-1.8, -0.75, PI * 0.22, { armL: [0.95, 0.5, 0.9], armR: [1.0, 0.5, 0.85] }),
        guard(-1.55, -0.65, PI * 0.3, { tilt: 0.36, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }),
        osc(p, 2, 0.4)
      );
      const brawlerB = lerpPose(
        guard(-0.9, -1.1, -PI * 0.25, { tilt: 0.18 }),
        guard(-1.0, -1.0, -PI * 0.2, { tilt: 0.32, armL: [1.4, 0.5, 0.25], armR: [0.85, 0.5, 1.0] }),
        osc(p, 2, 2.2)
      );
      const corner1 = lerpPose(
        guard(1.75, -1.25, PI * 0.72, { armL: [1.1, 0.45, 0.85], armR: [1.05, 0.45, 0.85] }),
        guard(1.5, -1.05, PI * 0.55, { tilt: 0.34, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }),
        osc(p, 1.6, 4.1)
      );
      const corner2 = guard(0.95, 1.35, PI * 0.95, { tilt: 0.22, armL: [0.75, 0.5, 0.9], armR: [0.7, 0.5, 0.9] });
      const refP = stand(2.35, 1.45, -PI * 0.68, { armL: [1.05, 0.45, 0.8], armR: [0.85, 0.45, 0.85] });
      h.actor(flying, PALETTES.crimson, { floorY: -0.55 });
      h.actor(brawlerB, PALETTES.purple);
      h.actor(brawlerA, PALETTES.emerald);
      h.actor(corner1, PALETTES.orange);
      h.actor(corner2, PALETTES.white);
      h.actor(shover, PALETTES.attacker);
      h.ref(refP);
      h.impact(3.1, 1.25, 0.55, (p - 0.38) / 0.24, 0.8);
    }
  };

  SCENES["royal-rumble"] = {
    title: "Royal Rumble",
    duration: 5.4,
    cam: { azimuth: -0.16, elevation: 0.35, distance: 8.6, y: 1.05 },
    label: "RUMBLE",
    steps: false,
    phases: [
      { t: 0, label: "Dois lutadores abrem a disputa" },
      { t: 0.3, label: "O relógio zera e mais um entra pela rampa" },
      { t: 0.56, label: "Ele corre e desliza para dentro do ringue" },
      { t: 0.78, label: "Briga perto das cordas: quase eliminado" }
    ],
    build(h, p) {
      const remaining = 45 - Math.floor(p * 44);
      h.screen({ x: 0, y: 4.1, z: -3.2, w: 2.2, h: 0.9, text: `0:${String(Math.max(0, remaining)).padStart(2, "0")}`, sub: "NEXT ENTRANT", accent: "#ffd166", post: false });
      const entrant = poseAt([
        { t: 0, pose: shift(guard(1.1, -6.9, PI, { legL: [0.55, 0.15, 0.85], legR: [-0.45, 0.15, 0.65], armL: [0.7, 0.4, 1.3], armR: [-0.5, 0.4, 1.2] }), -0.55) },
        { t: 0.28, pose: shift(guard(1.1, -5.4, PI, { tilt: 0.3, legL: [0.65, 0.15, 0.95], legR: [-0.55, 0.15, 0.75], armL: [0.8, 0.4, 1.25], armR: [-0.55, 0.4, 1.15] }), -0.55) },
        { t: 0.5, pose: shift(guard(1.1, -3.2, PI, { tilt: 0.3, legL: [0.65, 0.15, 0.95], legR: [-0.55, 0.15, 0.75], armL: [0.8, 0.4, 1.25], armR: [-0.55, 0.4, 1.15] }), -0.55) },
        { t: 0.64, pose: shift(guard(1.1, -2.5, PI, { tilt: 0.22, legL: [0.35, 0.16, 0.65], legR: [-0.2, 0.16, 0.55] }), -0.55) },
        { t: 0.78, pose: stand(1.15, -1.75, PI, { y: 0.72, tilt: 0.6, armL: [0.85, 0.55, 0.9], armR: [0.8, 0.55, 0.9], legL: [0.85, 0.24, 1.4], legR: [0.42, 0.24, 1.2] }) },
        { t: 0.9, pose: guard(1.25, -1.1, PI, { tilt: 0.24, armL: [0.95, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) },
        { t: 1, pose: guard(1.3, -0.85, PI, { tilt: 0.26, armL: [1.15, 0.5, 0.75], armR: [1.1, 0.5, 0.75] }) }
      ], p);
      const gold = poseAt([
        { t: 0, pose: guard(-1.3, 0.1, PI / 2) },
        { t: 0.3, pose: guard(-0.45, 0.05, PI / 2, { tilt: 0.34, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }) },
        { t: 0.56, pose: guard(0.3, -0.1, PI / 2, { tilt: 0.2 }) },
        { t: 0.78, pose: guard(1.55, 0.45, -PI * 0.1, { tilt: 0.42, armL: [1.35, 0.55, 0.4], armR: [1.3, 0.55, 0.45], legL: [0.5, 0.16, 0.75], legR: [-0.3, 0.16, 0.6] }) },
        { t: 0.92, pose: guard(1.35, 0.3, -PI * 0.18, { tilt: 0.3, armL: [1.2, 0.5, 0.65], armR: [1.15, 0.5, 0.65] }) },
        { t: 1, pose: guard(1.25, 0.25, -PI * 0.2, { tilt: 0.3, armL: [1.25, 0.5, 0.6], armR: [1.2, 0.5, 0.62] }) }
      ], p);
      const blue = poseAt([
        { t: 0, pose: guard(0.2, -0.2, -PI / 2) },
        { t: 0.3, pose: guard(-0.2, -0.15, -PI / 2, { tilt: 0.18 }) },
        { t: 0.56, pose: guard(-0.9, 0.15, -PI / 2, { tilt: 0.2 }) },
        { t: 0.76, pose: guard(0.2, 0.35, PI / 2, { tilt: 0.34, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0], legL: [0.5, 0.16, 0.75], legR: [-0.3, 0.16, 0.6] }) },
        { t: 0.9, pose: guard(0.1, 0.32, PI / 2, { tilt: 0.24 }) },
        { t: 1, pose: guard(0.05, 0.3, PI / 2, { tilt: 0.26 }) }
      ], p);
      const crimson = lerpPose(
        guard(-1.9, -1.05, PI * 0.35, { tilt: 0.2 }),
        guard(-1.6, -0.9, PI * 0.22, { tilt: 0.34, armL: [1.3, 0.5, 0.35], armR: [0.85, 0.5, 1.0] }),
        osc(p, 1.8, 1.1)
      );
      const emerald = poseAt([
        { t: 0, pose: guard(2.35, 1.15, -PI * 0.72, { armL: [1.15, 0.45, 0.8], armR: [1.1, 0.45, 0.8] }) },
        { t: 0.62, pose: guard(2.2, 1.0, -PI * 0.66, { armL: [1.15, 0.45, 0.8], armR: [1.1, 0.45, 0.8] }) },
        { t: 0.82, pose: crouch(1.82, 0.72, -PI * 0.46, { y: 0.82 }) },
        { t: 0.92, pose: crouch(1.78, 0.7, -PI * 0.46, { y: 0.76, armR: [2.15, 0.4, 0.6] }) },
        { t: 1, pose: crouch(1.78, 0.7, -PI * 0.46, { y: 0.8, armR: [1.85, 0.4, 0.6] }) }
      ], p);
      h.actor(entrant, PALETTES.white, { floorY: -0.55 });
      h.actor(crimson, PALETTES.crimson);
      h.actor(blue, PALETTES.defender);
      h.actor(gold, PALETTES.attacker);
      h.ref(emerald);
      h.impact(1.0, 0.98, 0.35, (p - 0.76) / 0.24, 0.75);
    }
  };

  SCENES.ladder = {
    title: "Ladder Match",
    duration: 5.4,
    cam: { azimuth: -0.14, elevation: 0.31, distance: 7.8, y: 1.28 },
    phases: [
      { t: 0, label: "O cinturão balança no alto" },
      { t: 0.24, label: "Escada armada no centro do ringue" },
      { t: 0.5, label: "Subida passo a passo" },
      { t: 0.7, label: "O rival sacode a escada" },
      { t: 0.86, label: "Quase alcançando o cinturão" }
    ],
    build(h, p) {
      const shake = p > 0.58 && p < 0.82 ? Math.sin((p - 0.58) * PI * 26) * 0.05 : 0;
      h.title({ x: 0, y: 3.05, z: 0, spin: 0.25 + shake * 2, glow: 0.6 });
      h.ladder({ x: 0.05 + shake, z: 0.22, y: 0, height: 2.78, width: 0.68, lean: -0.06 + shake * 0.5, aFrame: true });
      const climber = poseAt([
        { t: 0, pose: guard(0.5, 0.65, PI) },
        { t: 0.2, pose: climb(0.12, 0.4, PI, 0.12) },
        { t: 0.42, pose: climb(0.08, 0.3, PI, 0.72, { armL: [2.35, 0.26, 0.55], armR: [2.65, 0.26, 0.3] }) },
        { t: 0.58, pose: climb(0.06, 0.28, PI, 1.02, { armR: [2.8, 0.25, 0.18], armL: [2.1, 0.3, 0.65] }) },
        { t: 0.72, pose: climb(0.1 + shake * 2, 0.28, PI, 1.0, { tilt: 0.22 + shake, armL: [1.8, 0.55, 0.7], armR: [1.9, 0.55, 0.65], legL: [0.7, 0.24, 1.15], legR: [0.35, 0.24, 0.95] }) },
        { t: 0.86, pose: climb(0.06, 0.27, PI, 1.18, { tilt: 0.12, armR: [2.85, 0.24, 0.14], armL: [2.25, 0.3, 0.55] }) },
        { t: 0.96, pose: climb(0.06, 0.27, PI, 1.28, { tilt: 0.06, armR: [2.95, 0.24, 0.1], armL: [2.4, 0.28, 0.4] }) },
        { t: 1, pose: climb(0.06, 0.27, PI, 1.22, { tilt: 0.08, armR: [2.9, 0.24, 0.12], armL: [2.3, 0.28, 0.46] }) }
      ], p);
      const shaker = poseAt([
        { t: 0, pose: guard(1.55, 0.85, -PI * 0.72) },
        { t: 0.3, pose: guard(1.35, 0.65, -PI * 0.66, { armL: [1.3, 0.5, 0.6], armR: [1.25, 0.5, 0.6], tilt: 0.3 }) },
        { t: 0.6, pose: guard(0.92, 0.45, -PI * 0.55, { armL: [1.45, 0.5, 0.45], armR: [1.4, 0.5, 0.48], tilt: 0.34 }) },
        { t: 0.74, pose: guard(0.88 + shake * 3, 0.45, -PI * 0.55, { armL: [1.4, 0.5, 0.5], armR: [1.35, 0.5, 0.52], tilt: 0.3 + shake }) },
        { t: 0.86, pose: guard(1.05, 0.5, -PI * 0.6, { armL: [1.25, 0.5, 0.62], armR: [1.2, 0.5, 0.65], tilt: 0.26 }) },
        { t: 1, pose: guard(1.08, 0.52, -PI * 0.6, { armL: [1.25, 0.5, 0.62], armR: [1.2, 0.5, 0.65], tilt: 0.26 }) }
      ], p);
      const other = poseAt([
        { t: 0, pose: guard(-1.65, 0.95, PI * 0.72) },
        { t: 0.34, pose: guard(-1.1, 0.75, PI * 0.66, { tilt: 0.26, armL: [1.15, 0.5, 0.8], armR: [1.1, 0.5, 0.8] }) },
        { t: 0.64, pose: guard(-0.55, 0.6, PI * 0.58, { tilt: 0.32, armL: [1.25, 0.5, 0.7], armR: [1.2, 0.5, 0.7] }) },
        { t: 0.84, pose: guard(-0.35, 0.55, PI * 0.52, { tilt: 0.24, armL: [1.1, 0.5, 0.85], armR: [1.05, 0.5, 0.85] }) },
        { t: 1, pose: guard(-0.3, 0.52, PI * 0.5, { tilt: 0.24, armL: [1.1, 0.5, 0.85], armR: [1.05, 0.5, 0.85] }) }
      ], p);
      const refP = stand(2.2, 1.3, -PI * 0.64, { armR: [2.5, 0.32, 0.4], armL: [0.65, 0.45, 0.85] });
      h.actor(other, PALETTES.emerald);
      h.actor(shaker, PALETTES.defender);
      h.actor(climber, PALETTES.attacker);
      h.ref(refP);
    }
  };

  SCENES["money-in-the-bank"] = {
    title: "Money in the Bank",
    duration: 5.4,
    cam: { azimuth: 0.15, elevation: 0.31, distance: 7.9, y: 1.3 },
    phases: [
      { t: 0, label: "Maleta dourada no alto, escadas liberadas" },
      { t: 0.26, label: "Disputa na base da escada" },
      { t: 0.5, label: "Subida e mão na maleta" },
      { t: 0.7, label: "Empurrão: a escada balança" },
      { t: 0.88, label: "Ele se segura e alcança a maleta!" }
    ],
    build(h, p) {
      const shake = p > 0.56 && p < 0.82 ? Math.sin((p - 0.56) * PI * 24) * 0.055 : 0;
      h.briefcase({ x: 0, y: 3.25, z: 0, spin: 0.3 + shake * 2, glow: 0.7 });
      h.ladder({ x: 0.02 + shake, z: 0.25, height: 2.8, width: 0.68, lean: -0.05 + shake * 0.5, aFrame: true });
      h.ladder({ x: -2.35, z: 0.75, height: 2.5, width: 0.62, lean: 0.52, roll: 0.12, rungs: 7 });
      const climber = poseAt([
        { t: 0, pose: guard(0.55, 0.7, PI) },
        { t: 0.2, pose: climb(0.08, 0.42, PI, 0.14) },
        { t: 0.42, pose: climb(0.05, 0.3, PI, 0.78, { armL: [2.3, 0.26, 0.55], armR: [2.65, 0.26, 0.3] }) },
        { t: 0.58, pose: climb(0.04, 0.28, PI, 1.02, { armR: [2.8, 0.25, 0.16], armL: [2.1, 0.3, 0.65] }) },
        { t: 0.72, pose: climb(0.08 + shake * 2, 0.28, PI, 1.0, { tilt: 0.24 + shake, armL: [1.8, 0.55, 0.7], armR: [1.9, 0.55, 0.65], legL: [0.7, 0.24, 1.15], legR: [0.35, 0.24, 0.95] }) },
        { t: 0.86, pose: climb(0.04, 0.27, PI, 1.18, { tilt: 0.12, armR: [2.85, 0.24, 0.14], armL: [2.25, 0.3, 0.55] }) },
        { t: 0.96, pose: climb(0.04, 0.27, PI, 1.28, { tilt: 0.06, armR: [2.95, 0.24, 0.08], armL: [2.4, 0.28, 0.4] }) },
        { t: 1, pose: climb(0.04, 0.27, PI, 1.22, { tilt: 0.08, armR: [2.9, 0.24, 0.12], armL: [2.3, 0.28, 0.46] }) }
      ], p);
      const shaker = poseAt([
        { t: 0, pose: guard(1.55, 0.85, -PI * 0.72) },
        { t: 0.28, pose: guard(1.3, 0.62, -PI * 0.64, { armL: [1.3, 0.5, 0.6], armR: [1.25, 0.5, 0.6], tilt: 0.3 }) },
        { t: 0.58, pose: guard(0.9, 0.45, -PI * 0.55, { armL: [1.45, 0.5, 0.45], armR: [1.4, 0.5, 0.48], tilt: 0.34 }) },
        { t: 0.72, pose: guard(0.86 + shake * 3, 0.45, -PI * 0.55, { armL: [1.4, 0.5, 0.5], armR: [1.35, 0.5, 0.52], tilt: 0.3 + shake }) },
        { t: 0.86, pose: guard(1.02, 0.5, -PI * 0.6, { armL: [1.25, 0.5, 0.62], armR: [1.2, 0.5, 0.65], tilt: 0.26 }) },
        { t: 1, pose: guard(1.05, 0.52, -PI * 0.6, { armL: [1.25, 0.5, 0.62], armR: [1.2, 0.5, 0.65], tilt: 0.26 }) }
      ], p);
      const brawlA = lerpPose(
        guard(-1.75, 0.55, PI * 0.35, { armL: [0.95, 0.5, 0.9], armR: [1.0, 0.5, 0.85] }),
        guard(-1.45, 0.45, PI * 0.25, { tilt: 0.36, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }),
        osc(p, 2, 0.2)
      );
      const brawlB = lerpPose(
        guard(-0.75, 0.95, -PI * 0.25, { tilt: 0.18 }),
        guard(-0.9, 0.85, -PI * 0.2, { tilt: 0.32, armL: [1.4, 0.5, 0.25], armR: [0.85, 0.5, 1.0] }),
        osc(p, 2, 2.4)
      );
      const runner = poseAt([
        { t: 0, pose: guard(1.9, -1.35, -PI * 0.72, { armL: [0.9, 0.5, 0.8], armR: [0.85, 0.5, 0.8] }) },
        { t: 0.36, pose: guard(1.45, -0.95, -PI * 0.6, { tilt: 0.3, legL: [0.5, 0.15, 0.8], legR: [-0.4, 0.15, 0.6], armL: [0.8, 0.4, 1.2], armR: [-0.5, 0.4, 1.1] }) },
        { t: 0.62, pose: guard(0.5, -0.55, -PI * 0.3, { tilt: 0.34, legL: [0.55, 0.15, 0.85], legR: [-0.45, 0.15, 0.65], armL: [0.8, 0.4, 1.2], armR: [-0.5, 0.4, 1.1] }) },
        { t: 0.82, pose: guard(-0.2, -0.15, -PI * 0.12, { tilt: 0.26, armL: [0.95, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) },
        { t: 1, pose: guard(-0.35, -0.05, -PI * 0.1, { tilt: 0.24, armL: [0.95, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) }
      ], p);
      h.actor(runner, PALETTES.purple);
      h.actor(brawlB, PALETTES.defender);
      h.actor(brawlA, PALETTES.crimson);
      h.actor(shaker, PALETTES.emerald);
      h.actor(climber, PALETTES.attacker);
      h.ref(stand(2.25, 1.35, -PI * 0.64, { armR: [2.3, 0.35, 0.45], armL: [0.65, 0.45, 0.85] }));
      h.impact(1.65, 0.95, 0.2, (p - 0.34) / 0.28, 0.7);
    }
  };

  SCENES.tlc = {
    title: "TLC Match",
    duration: 5.6,
    cam: { azimuth: -0.16, elevation: 0.32, distance: 8.1, y: 1.25 },
    phases: [
      { t: 0, label: "Mesas, escadas e cadeiras liberadas" },
      { t: 0.26, label: "Mesa quebrada no canto do ringue" },
      { t: 0.48, label: "Escalada em direção ao cinturão" },
      { t: 0.7, label: "Cadeirada na escada: equilíbrio perdido" },
      { t: 0.88, label: "Ele se recupera e sobe de novo" }
    ],
    build(h, p) {
      const shake = p > 0.56 && p < 0.82 ? Math.sin((p - 0.56) * PI * 22) * 0.06 : 0;
      h.title({ x: 0, y: 3.1, z: 0, spin: -0.2 + shake * 2, glow: 0.6 });
      h.ladder({ x: 0.02 + shake, z: 0.22, height: 2.8, width: 0.68, lean: -0.05 + shake * 0.55, aFrame: true });
      h.ladder({ x: -2.45, z: 0.55, height: 2.45, width: 0.62, lean: 0.46, roll: -0.1, rungs: 7 });
      h.table({ x: 1.95, z: 0.7, y: 0, w: 1.4, d: 0.76, yaw: -0.18, broken: 0 });
      h.table({ x: -1.95, z: 1.15, y: 0, w: 1.45, d: 0.8, yaw: 0.24, broken: smooth(clamp((p - 0.2) / 0.06, 0, 1)) });
      h.chair({ x: -2.45, z: -0.35, y: 0.04, yaw: 0.7, tilt: 0.08 });
      h.chair({ x: 2.5, z: -0.55, y: 0.12, yaw: 1.4, tilt: 1.42, roll: 0.25 });
      const climber = poseAt([
        { t: 0, pose: guard(0.55, 0.68, PI) },
        { t: 0.22, pose: climb(0.08, 0.42, PI, 0.14) },
        { t: 0.44, pose: climb(0.05, 0.3, PI, 0.8, { armL: [2.3, 0.26, 0.55], armR: [2.65, 0.26, 0.3] }) },
        { t: 0.62, pose: climb(0.04, 0.28, PI, 1.02, { armR: [2.8, 0.25, 0.16], armL: [2.1, 0.3, 0.65] }) },
        { t: 0.74, pose: climb(0.09 + shake * 2.2, 0.28, PI, 0.98, { tilt: 0.28 + shake * 1.4, armL: [1.75, 0.6, 0.72], armR: [1.85, 0.6, 0.68], legL: [0.66, 0.26, 1.1], legR: [0.32, 0.26, 0.9] }) },
        { t: 0.88, pose: climb(0.05, 0.27, PI, 1.2, { tilt: 0.12, armR: [2.88, 0.24, 0.12], armL: [2.25, 0.3, 0.55] }) },
        { t: 0.96, pose: climb(0.05, 0.27, PI, 1.3, { tilt: 0.06, armR: [2.96, 0.24, 0.08], armL: [2.4, 0.28, 0.4] }) },
        { t: 1, pose: climb(0.05, 0.27, PI, 1.22, { tilt: 0.08, armR: [2.9, 0.24, 0.12], armL: [2.3, 0.28, 0.46] }) }
      ], p);
      const shaker = poseAt([
        { t: 0, pose: guard(1.65, 0.95, -PI * 0.72) },
        { t: 0.3, pose: guard(1.35, 0.68, -PI * 0.64, { armL: [1.25, 0.5, 0.65], armR: [1.2, 0.5, 0.65], tilt: 0.28 }) },
        { t: 0.5, pose: guard(2.15, 0.95, -PI * 0.8, { armR: [1.1, 0.55, 0.7], armL: [0.8, 0.5, 0.85] }) },
        { t: 0.62, pose: guard(0.98, 0.52, -PI * 0.58, { tilt: 0.32, armR: [2.1, 0.45, 0.55], armL: [0.7, 0.5, 0.9] }) },
        { t: 0.72, pose: guard(0.92 + shake * 3, 0.5, -PI * 0.56, { tilt: 0.34 + shake, armR: [1.6, 0.5, 0.45], armL: [0.8, 0.5, 0.85] }) },
        { t: 0.86, pose: guard(1.1, 0.58, -PI * 0.62, { tilt: 0.24, armR: [1.2, 0.5, 0.65], armL: [0.85, 0.5, 0.85] }) },
        { t: 1, pose: guard(1.12, 0.6, -PI * 0.62, { tilt: 0.24, armR: [1.2, 0.5, 0.65], armL: [0.85, 0.5, 0.85] }) }
      ], p);
      const fallen = down(-1.95, 1.32, -PI * 0.72, { y: 0.34 + 0.2 * (1 - smooth(clamp((p - 0.2) / 0.08, 0, 1))) });
      const brawler = lerpPose(
        guard(-2.15, 0.1, PI * 0.62, { tilt: 0.24, armL: [1.05, 0.5, 0.85], armR: [1.0, 0.5, 0.85] }),
        guard(-1.85, 0.25, PI * 0.5, { tilt: 0.34, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }),
        osc(p, 1.7, 0.9)
      );
      h.actor(fallen, PALETTES.crimson);
      h.actor(brawler, PALETTES.emerald);
      h.actor(shaker, PALETTES.defender);
      h.actor(climber, PALETTES.attacker);
      h.ref(stand(2.35, 1.35, -PI * 0.68, { armR: [2.2, 0.35, 0.5], armL: [0.65, 0.45, 0.85] }));
      h.impact(-1.9, 0.85, 1.15, (p - 0.2) / 0.2, 0.9);
    }
  };

  SCENES.tables = {
    title: "Tables Match",
    duration: 5.2,
    cam: { azimuth: -0.19, elevation: 0.35, distance: 7.5, y: 0.98 },
    phases: [
      { t: 0, label: "Mesa armada no centro do ringue" },
      { t: 0.26, label: "O atacante encurrala o rival" },
      { t: 0.44, label: "Queda no ar: a mesa parte ao meio" },
      { t: 0.62, label: "Destroços espalhados: luta encerrada" },
      { t: 0.82, label: "O vencedor se levanta entre os destroços" }
    ],
    build(h, p) {
      const broken = smooth(clamp((p - 0.45) / 0.07, 0, 1));
      h.table({ x: 0.65, z: 0.15, y: 0, w: 1.5, d: 0.82, yaw: 0.08, broken });
      h.table({ x: -2.25, z: 1.45, y: 0, w: 1.35, d: 0.75, yaw: -0.5, broken: 0 });
      const atk = poseAt([
        { t: 0, pose: guard(-1.35, 0.08, PI / 2) },
        { t: 0.24, pose: reach(-0.42, 0.1, PI / 2) },
        { t: 0.38, pose: stand(0.28, 0.1, PI / 2, { y: 0.9, tilt: 0.32, armL: [1.35, 0.3, 0.68], armR: [1.35, 0.3, 0.68], legL: [0.38, 0.16, 0.6], legR: [-0.2, 0.16, 0.5] }) },
        { t: 0.46, pose: bent(0.82, 0.12, PI / 2, { y: 0.74, armL: [1.48, 0.25, 0.48], armR: [1.48, 0.25, 0.48], legL: [0.5, 0.16, 0.85], legR: [0.32, 0.16, 0.72] }) },
        { t: 0.6, pose: stand(1.02, 0.14, PI / 2, { tilt: 0.16, armL: [0.5, 0.45, 0.8], armR: [0.55, 0.45, 0.78] }) },
        { t: 0.78, pose: stand(1.05, 0.15, PI / 2, { tilt: 0.06, armL: [0.35, 0.4, 0.7], armR: [2.65, 0.32, 0.35] }) },
        { t: 0.9, pose: stand(1.05, 0.15, PI / 2, { tilt: 0.05, armL: [0.35, 0.4, 0.7], armR: [2.8, 0.3, 0.22] }) },
        { t: 1, pose: stand(1.05, 0.15, PI / 2, { tilt: 0.05, armL: [0.35, 0.4, 0.7], armR: [2.72, 0.3, 0.3] }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(1.3, 0.14, -PI / 2) },
        { t: 0.24, pose: guard(0.74, 0.14, -PI / 2, { tilt: 0.22 }) },
        { t: 0.36, pose: stand(0.5, 0.12, -PI / 2, { y: 1.08, tilt: 1.05, armL: [0.5, 0.85, 0.5], armR: [0.62, 0.82, 0.52], legL: [0.42, 0.2, 0.55], legR: [0.2, 0.2, 0.45] }) },
        { t: 0.45, pose: down(0.66, 0.16, -PI / 2, { y: 0.94, tilt: -PI / 2 }) },
        { t: 0.56, pose: down(0.74, 0.2, -PI / 2, { y: 0.2, tilt: -PI / 2 }) },
        { t: 0.72, pose: down(0.76, 0.2, -PI / 2, { y: 0.13 }) },
        { t: 1, pose: down(0.76, 0.2, -PI / 2, { y: 0.12 }) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(2.05, 1.25, -PI * 0.64) },
        { t: 0.4, pose: stand(1.9, 1.12, -PI * 0.6, { armL: [1.1, 0.5, 0.85], armR: [1.05, 0.5, 0.85] }) },
        { t: 0.56, pose: stand(1.8, 1.05, -PI * 0.56, { armL: [2.2, 0.35, 0.4], armR: [2.25, 0.35, 0.38] }) },
        { t: 0.7, pose: stand(1.85, 1.1, -PI * 0.6, { armR: [2.5, 0.3, 0.35], armL: [2.45, 0.3, 0.38] }) },
        { t: 0.86, pose: stand(1.9, 1.12, -PI * 0.62, { armL: [1.3, 0.45, 0.7], armR: [0.8, 0.45, 0.8] }) },
        { t: 1, pose: stand(1.9, 1.12, -PI * 0.62, { armL: [1.3, 0.45, 0.7], armR: [0.8, 0.45, 0.8] }) }
      ], p);
      function reach(x, z, yaw) {
        return guard(x, z, yaw, { tilt: 0.36, armL: [1.42, 0.36, 0.72], armR: [1.36, 0.36, 0.78], legL: [0.4, 0.16, 0.65], legR: [-0.25, 0.16, 0.52] });
      }
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.68, 0.72, 0.16, (p - 0.44) / 0.3, 1.15);
    }
  };

  SCENES["steel-cage"] = {
    title: "Steel Cage Match",
    duration: 5.4,
    cam: { azimuth: -0.2, elevation: 0.31, distance: 8.5, y: 1.32 },
    phases: [
      { t: 0, label: "Jaula fechada: só sai por cima ou pela porta" },
      { t: 0.26, label: "Escalada pelas cordas até as barras" },
      { t: 0.48, label: "O rival agarra o pé dele" },
      { t: 0.68, label: "Chute para se soltar e mais um passo" },
      { t: 0.86, label: "Quase no topo da jaula" }
    ],
    build(h, p) {
      h.cage({ hw: 3.66, hd: 2.68, height: 2.95, y0: 0, door: 0.62 });
      const climber = poseAt([
        { t: 0, pose: guard(2.45, 0.3, PI / 2) },
        { t: 0.24, pose: climb(2.85, 0.32, PI / 2, 0.12, { armL: [2.2, 0.26, 0.85], armR: [2.35, 0.26, 0.8] }) },
        { t: 0.46, pose: climb(3.12, 0.3, PI / 2, 0.52, { armL: [2.5, 0.26, 0.5], armR: [2.6, 0.26, 0.42], legL: [0.8, 0.22, 1.25], legR: [0.42, 0.22, 1.0] }) },
        { t: 0.64, pose: climb(3.12, 0.3, PI / 2, 0.64, { tilt: 0.16, armL: [2.55, 0.26, 0.45], armR: [2.6, 0.26, 0.42], legL: [0.85, 0.22, 1.2], legR: [0.1, 0.22, 0.2] }) },
        { t: 0.74, pose: climb(3.1, 0.3, PI / 2, 0.82, { armL: [2.6, 0.26, 0.42], armR: [2.7, 0.26, 0.32], legL: [0.9, 0.22, 1.25], legR: [0.5, 0.22, 1.0] }) },
        { t: 0.9, pose: climb(3.14, 0.28, PI / 2, 1.18, { armL: [2.7, 0.25, 0.34], armR: [2.8, 0.25, 0.22], legL: [0.95, 0.22, 1.3], legR: [0.58, 0.22, 1.05] }) },
        { t: 1, pose: climb(3.16, 0.28, PI / 2, 1.34, { armL: [2.8, 0.25, 0.25], armR: [2.9, 0.25, 0.15], legL: [1.0, 0.22, 1.35], legR: [0.65, 0.22, 1.1] }) }
      ], p);
      const grabber = poseAt([
        { t: 0, pose: guard(1.6, 0.25, PI / 2) },
        { t: 0.26, pose: guard(1.95, 0.28, PI / 2, { tilt: 0.38, armL: [1.45, 0.35, 0.6], armR: [1.4, 0.35, 0.62], legL: [0.48, 0.16, 0.78], legR: [-0.3, 0.16, 0.6] }) },
        { t: 0.5, pose: guard(2.3, 0.3, PI / 2, { tilt: 0.46, y: 0.9, armL: [1.5, 0.32, 0.55], armR: [1.45, 0.32, 0.58], legL: [0.52, 0.16, 0.82], legR: [-0.32, 0.16, 0.62] }) },
        { t: 0.66, pose: guard(2.32, 0.3, PI / 2, { tilt: 0.5, y: 0.88, armL: [1.5, 0.32, 0.55], armR: [1.45, 0.32, 0.58], legL: [0.52, 0.16, 0.82], legR: [-0.32, 0.16, 0.62] }) },
        { t: 0.76, pose: guard(2.2, 0.3, PI / 2, { tilt: 0.2, armL: [0.75, 0.55, 0.8], armR: [0.8, 0.55, 0.8], y: 0.92 }) },
        { t: 0.9, pose: guard(1.55, 0.3, PI / 2, { tilt: 0.3, armL: [0.95, 0.5, 0.85], armR: [0.9, 0.5, 0.85] }) },
        { t: 1, pose: guard(1.3, 0.32, PI / 2, { tilt: 0.28, armL: [0.95, 0.5, 0.85], armR: [0.9, 0.5, 0.85] }) }
      ], p);
      const brawlA = lerpPose(
        guard(-1.75, 0.6, PI * 0.22, { armL: [0.9, 0.5, 0.9], armR: [0.95, 0.5, 0.85] }),
        guard(-1.45, 0.5, PI * 0.3, { tilt: 0.36, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }),
        osc(p, 2, 0.5)
      );
      const brawlB = lerpPose(
        guard(-0.75, 1.1, -PI * 0.2, { tilt: 0.18 }),
        guard(-0.95, 0.95, -PI * 0.28, { tilt: 0.32, armL: [1.4, 0.5, 0.25], armR: [0.85, 0.5, 1.0] }),
        osc(p, 2, 2.7)
      );
      h.actor(brawlB, PALETTES.emerald);
      h.actor(brawlA, PALETTES.crimson);
      h.actor(grabber, PALETTES.defender);
      h.actor(climber, PALETTES.attacker);
      h.ref(stand(0.85, 1.3, -PI * 0.3, { armL: [1.0, 0.45, 0.8], armR: [2.2, 0.35, 0.45] }));
      h.impact(3.1, 1.45, 0.3, (p - 0.68) / 0.22, 0.65);
    }
  };

  SCENES["hell-in-a-cell"] = {
    title: "Hell in a Cell",
    duration: 5.6,
    cam: { azimuth: -0.18, elevation: 0.25, distance: 13.6, y: 1.5, sway: 0.04, dolly: -0.3, fov: 41 },
    phases: [
      { t: 0, label: "Cela fechada: ninguém entra, ninguém sai" },
      { t: 0.26, label: "Golpe no centro do ringue" },
      { t: 0.46, label: "Corrida contra a parede de grade" },
      { t: 0.66, label: "Impacto na grade: o aço treme" },
      { t: 0.84, label: "Cobertura dentro da cela" }
    ],
    build(h, p) {
      h.cell({ hw: 5.55, hd: 4.45, height: 4.65, y0: -0.55 });
      h.table({ x: -4.0, z: 2.2, y: -0.55, w: 1.35, d: 0.76, yaw: 0.5, broken: 0 });
      h.chair({ x: 3.7, z: 1.9, y: -0.55, yaw: 1.1, tilt: 0.06 });
      const atk = poseAt([
        { t: 0, pose: guard(-0.9, 0.1, PI / 2) },
        { t: 0.22, pose: guard(-0.2, 0.08, PI / 2, { tilt: 0.34, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }) },
        { t: 0.38, pose: guard(1.0, 0.2, PI / 2, { tilt: 0.4, armL: [-0.3, 0.4, 1.1], armR: [1.05, 0.5, 0.55], legL: [0.62, 0.14, 0.9], legR: [-0.5, 0.14, 0.7] }) },
        { t: 0.5, pose: guard(2.1, 0.35, PI / 2, { tilt: 0.42, armR: [1.6, 0.55, 0.18], armL: [-0.2, 0.45, 1.0], legL: [0.58, 0.14, 0.85], legR: [-0.45, 0.14, 0.65] }) },
        { t: 0.62, pose: bent(3.45, 0.5, PI / 2, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 0.76, pose: bent(3.45, 0.5, PI / 2, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) },
        { t: 0.9, pose: guard(3.2, 0.5, PI / 2, { armR: [2.6, 0.32, 0.35], armL: [0.6, 0.45, 0.85] }) },
        { t: 1, pose: guard(3.2, 0.5, PI / 2, { armR: [2.55, 0.32, 0.4], armL: [0.6, 0.45, 0.85] }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(0.9, 0.15, -PI / 2) },
        { t: 0.22, pose: guard(0.55, 0.12, -PI / 2, { tilt: 0.16 }) },
        { t: 0.36, pose: guard(1.6, 0.28, -PI / 2, { tilt: 0.2 }) },
        { t: 0.5, pose: stand(3.1, 0.45, -PI / 2, { y: 0.92, tilt: 0.5, armL: [0.6, 0.75, 0.5], armR: [0.75, 0.7, 0.55], legL: [0.38, 0.16, 0.55], legR: [0.12, 0.16, 0.48] }) },
        { t: 0.6, pose: stand(3.62, 0.5, -PI / 2, { y: 0.94, tilt: 0.72, armL: [0.7, 1.0, 0.45], armR: [0.85, 0.95, 0.45], legL: [0.4, 0.16, 0.6], legR: [0.15, 0.16, 0.5] }) },
        { t: 0.74, pose: down(3.78, 0.52, -PI / 2, { y: 0.36, tilt: -1.1 }) },
        { t: 0.86, pose: down(3.82, 0.52, -PI / 2) },
        { t: 1, pose: down(3.82, 0.52, -PI / 2) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(1.6, 1.3, -PI * 0.66) },
        { t: 0.46, pose: stand(1.75, 1.2, -PI * 0.62, { armL: [1.15, 0.5, 0.8], armR: [1.05, 0.5, 0.85] }) },
        { t: 0.64, pose: stand(2.15, 1.15, -PI * 0.58, { armL: [1.2, 0.5, 0.75], armR: [1.1, 0.5, 0.8] }) },
        { t: 0.84, pose: crouch(2.65, 0.95, -PI * 0.32, { y: 0.8 }) },
        { t: 0.93, pose: crouch(2.62, 0.93, -PI * 0.32, { y: 0.74, armR: [2.15, 0.4, 0.6] }) },
        { t: 1, pose: crouch(2.62, 0.93, -PI * 0.32, { y: 0.78, armR: [1.85, 0.4, 0.6] }) }
      ], p);
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
      h.impact(1.0, 0.95, 0.1, (p - 0.2) / 0.24, 0.8);
      h.impact(3.68, 1.05, 0.5, (p - 0.58) / 0.28, 1.4);
    }
  };

  SCENES["elimination-chamber"] = {
    title: "Elimination Chamber",
    duration: 5.6,
    cam: { azimuth: -0.14, elevation: 0.27, distance: 13.2, y: 1.42, sway: 0.035, dolly: -0.3, fov: 41 },
    phases: [
      { t: 0, label: "Dois começam; quatro esperam nos pods" },
      { t: 0.24, label: "Troca de golpes no centro do ringue" },
      { t: 0.5, label: "Um pod se abre: novo lutador entra" },
      { t: 0.68, label: "Agora são três no ringue" },
      { t: 0.86, label: "Quem sobrar leva a vaga" }
    ],
    build(h, p) {
      const pods = [0.62, 2.52, 3.72, 5.55];
      h.chamber({ radius: 4.58, height: 3.95, y0: 0, pods });
      const podPose = (a, over = {}) => {
        const pr = 4.0;
        const x = Math.cos(a) * pr;
        const z = Math.sin(a) * pr;
        const yaw = Math.atan2(-Math.cos(a), -Math.sin(a));
        return guard(x, z, yaw, Object.assign({ armL: [0.75, 0.45, 0.85], armR: [0.7, 0.45, 0.85], tilt: 0.14 }, over));
      };
      const released = poseAt([
        { t: 0, pose: podPose(pods[0]) },
        { t: 0.44, pose: podPose(pods[0], { tilt: 0.16 }) },
        { t: 0.56, pose: guard(3.3, 2.2, -PI * 0.85, { tilt: 0.26, armL: [1.0, 0.5, 0.85], armR: [0.95, 0.5, 0.85] }) },
        { t: 0.68, pose: guard(2.55, 1.25, -PI * 0.62, { tilt: 0.3, armL: [1.1, 0.5, 0.8], armR: [1.05, 0.5, 0.8], legL: [0.45, 0.16, 0.72], legR: [-0.25, 0.16, 0.58] }) },
        { t: 0.8, pose: guard(1.1, 0.55, -PI * 0.35, { tilt: 0.36, armR: [1.55, 0.5, 0.2], armL: [0.85, 0.5, 1.0], legL: [0.52, 0.16, 0.8], legR: [-0.35, 0.16, 0.62] }) },
        { t: 0.92, pose: guard(0.75, 0.35, -PI * 0.2, { tilt: 0.2, armL: [0.95, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) },
        { t: 1, pose: guard(0.65, 0.3, -PI * 0.15, { tilt: 0.22, armL: [0.95, 0.5, 0.9], armR: [0.9, 0.5, 0.9] }) }
      ], p);
      const gold = poseAt([
        { t: 0, pose: guard(-1.15, 0.1, PI / 2) },
        { t: 0.24, pose: guard(-0.35, 0.05, PI / 2, { tilt: 0.34, armR: [1.5, 0.5, 0.2], armL: [0.85, 0.5, 1.0] }) },
        { t: 0.46, pose: guard(0.25, 0.0, PI / 2, { tilt: 0.2 }) },
        { t: 0.68, pose: guard(0.15, -0.15, PI / 2, { tilt: 0.16 }) },
        { t: 0.82, pose: guard(-0.35, -0.3, -PI * 0.25, { tilt: 0.38, armL: [1.4, 0.5, 0.3], armR: [1.35, 0.5, 0.35] }) },
        { t: 1, pose: guard(-0.45, -0.35, -PI * 0.3, { tilt: 0.34, armL: [1.25, 0.5, 0.55], armR: [1.2, 0.5, 0.58] }) }
      ], p);
      const blue = poseAt([
        { t: 0, pose: guard(1.15, 0.1, -PI / 2) },
        { t: 0.24, pose: guard(0.45, 0.05, -PI / 2, { tilt: 0.16 }) },
        { t: 0.46, pose: guard(1.3, 0.15, -PI / 2, { tilt: 0.16 }) },
        { t: 0.68, pose: guard(1.9, 0.35, -PI * 0.72, { tilt: 0.2 }) },
        { t: 0.82, pose: guard(2.1, 0.45, -PI * 0.68, { tilt: 0.26, armL: [1.0, 0.5, 0.85], armR: [0.95, 0.5, 0.85] }) },
        { t: 0.94, pose: guard(1.75, 0.35, -PI * 0.6, { tilt: 0.3, armR: [1.45, 0.5, 0.3], armL: [0.85, 0.5, 1.0] }) },
        { t: 1, pose: guard(1.65, 0.32, -PI * 0.55, { tilt: 0.3, armR: [1.4, 0.5, 0.35], armL: [0.85, 0.5, 1.0] }) }
      ], p);
      const pod2 = podPose(pods[1]);
      const pod3 = podPose(pods[2]);
      const pod4 = podPose(pods[3]);
      const refP = poseAt([
        { t: 0, pose: stand(2.05, 1.2, -PI * 0.62) },
        { t: 0.5, pose: stand(2.1, 1.25, -PI * 0.66, { armL: [0.95, 0.45, 0.85], armR: [0.9, 0.45, 0.85] }) },
        { t: 0.7, pose: stand(1.9, 1.15, -PI * 0.6, { armL: [1.0, 0.45, 0.85], armR: [0.95, 0.45, 0.85] }) },
        { t: 1, pose: stand(1.9, 1.15, -PI * 0.6, { armL: [1.0, 0.45, 0.85], armR: [0.95, 0.45, 0.85] }) }
      ], p);
      h.actor(pod2, PALETTES.white);
      h.actor(pod3, PALETTES.orange);
      h.actor(pod4, PALETTES.emerald);
      h.actor(released, PALETTES.crimson);
      h.actor(blue, PALETTES.defender);
      h.actor(gold, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.45, 0.95, 0.05, (p - 0.22) / 0.24, 0.75);
      h.impact(1.0, 0.95, 0.3, (p - 0.78) / 0.24, 0.8);
    }
  };

  SCENES["street-fight"] = {
    title: "Street Fight",
    duration: 5.2,
    cam: { azimuth: -0.21, elevation: 0.34, distance: 7.4, y: 0.98 },
    phases: [
      { t: 0, label: "Sem DQ: cadeiras, latas e bastões valem" },
      { t: 0.24, label: "Bastão de kendo na mão" },
      { t: 0.44, label: "Golpe no ombro e queda" },
      { t: 0.66, label: "Cobertura no meio dos destroços" },
      { t: 0.84, label: "Contagem: um, dois... três!" }
    ],
    build(h, p) {
      h.chair({ x: -1.95, z: 0.9, y: 0.02, yaw: 0.55, tilt: 0.06 });
      h.chair({ x: 1.85, z: -0.95, y: 0.12, yaw: 1.15, tilt: 1.44, roll: 0.32 });
      h.trash({ x: 2.35, z: 0.9, y: 0.02, tilt: 0.42 });
      const swing = p > 0.28 && p < 0.5 ? smooth((p - 0.28) / 0.1) : 0;
      const swingK = swing > 0 ? (p < 0.44 ? smooth((p - 0.3) / 0.08) : 1 - smooth((p - 0.44) / 0.08)) : 0;
      h.kendo({ x: -0.2 + (p > 0.3 ? 0.3 : 0), y: 1.05 + 0.3 * (p > 0.3 ? 1 : 0.3), z: 0.1, tilt: 1.15 + swingK * 1.3, yaw: 0.1, len: 1.0 });
      const atk = poseAt([
        { t: 0, pose: guard(-1.2, 0.1, PI / 2) },
        { t: 0.22, pose: reaching(-0.48, 0.1, PI / 2, { armR: [1.45, 0.35, 0.5], armL: [0.7, 0.5, 0.9] }) },
        { t: 0.36, pose: guard(-0.32, 0.1, PI / 2, { tilt: 0.28, armR: [2.2, 0.35, 0.6], armL: [0.6, 0.5, 0.9] }) },
        { t: 0.46, pose: guard(0.05, 0.1, PI / 2, { tilt: 0.38, armR: [1.25, 0.42, 0.45], armL: [-0.2, 0.5, 1.0], legL: [0.55, 0.14, 0.8], legR: [-0.4, 0.14, 0.6] }) },
        { t: 0.6, pose: bent(0.55, 0.12, PI / 2, { y: 0.78, armL: [1.45, 0.25, 0.45], armR: [1.45, 0.25, 0.45] }) },
        { t: 0.8, pose: bent(0.55, 0.12, PI / 2, { y: 0.8, armL: [1.5, 0.25, 0.42], armR: [1.5, 0.25, 0.42] }) },
        { t: 0.9, pose: stand(0.62, 0.12, PI / 2, { armR: [2.7, 0.32, 0.35], armL: [0.55, 0.45, 0.8] }) },
        { t: 1, pose: stand(0.62, 0.12, PI / 2, { armR: [2.58, 0.32, 0.42], armL: [0.55, 0.45, 0.8] }) }
      ], p);
      const def = poseAt([
        { t: 0, pose: guard(1.0, 0.1, -PI / 2) },
        { t: 0.24, pose: guard(0.9, 0.1, -PI / 2, { tilt: 0.2 }) },
        { t: 0.4, pose: stand(1.18, 0.12, -PI / 2, { y: 0.92, tilt: 0.55, armL: [0.95, 0.7, 0.5], armR: [0.85, 0.75, 0.5], legL: [0.35, 0.16, 0.5], legR: [0.1, 0.16, 0.45] }) },
        { t: 0.52, pose: down(1.5, 0.15, -PI / 2) },
        { t: 1, pose: down(1.5, 0.15, -PI / 2) }
      ], p);
      const refP = poseAt([
        { t: 0, pose: stand(2.0, 1.2, -PI * 0.64) },
        { t: 0.48, pose: stand(1.85, 1.1, -PI * 0.6, { armL: [0.95, 0.5, 0.85], armR: [0.9, 0.5, 0.85] }) },
        { t: 0.62, pose: crouch(1.5, 0.92, -PI * 0.32, { y: 0.82 }) },
        { t: 0.72, pose: crouch(1.48, 0.9, -PI * 0.32, { y: 0.76, armR: [2.15, 0.4, 0.6] }) },
        { t: 0.82, pose: crouch(1.48, 0.9, -PI * 0.32, { y: 0.78, armR: [2.15, 0.4, 0.6] }) },
        { t: 0.9, pose: stand(1.6, 1.0, -PI * 0.5, { armR: [2.6, 0.3, 0.3], armL: [0.65, 0.45, 0.85] }) },
        { t: 1, pose: stand(1.6, 1.0, -PI * 0.5, { armR: [2.5, 0.3, 0.38], armL: [0.65, 0.45, 0.85] }) }
      ], p);
      h.actor(def, PALETTES.defender);
      h.actor(atk, PALETTES.attacker);
      h.ref(refP);
      h.impact(0.85, 0.95, 0.12, (p - 0.33) / 0.26, 0.95);
    }
  };

  /* GUIDE_SCENES_REGISTRY */

  function phaseAt(phases, p) {
    let current = phases[0].label;
    for (const item of phases) {
      if (p >= item.t) current = item.label;
    }
    return current;
  }

  function renderGuideScene(ctx, width, height, sceneId, progress, view = {}) {
    const scene = SCENES[sceneId] || SCENES.singles;
    const p = clamp(Number(progress) || 0, 0, 1);
    const base = scene.cam || {};
    const sway = Math.sin(p * TAU);
    const dolly = smooth(clamp(Math.sin(p * PI), 0, 1));
    const cam = {
      azimuth: (base.azimuth != null ? base.azimuth : DEFAULT_CAM.azimuth)
        + sway * (base.sway != null ? base.sway : DEFAULT_CAM.sway)
        + (Number(view.userYaw) || 0),
      elevation: clamp((base.elevation != null ? base.elevation : DEFAULT_CAM.elevation) + (Number(view.userPitch) || 0), 0.08, 1.3),
      distance: Math.max(4.2, (base.distance != null ? base.distance : DEFAULT_CAM.distance) + dolly * (base.dolly != null ? base.dolly : DEFAULT_CAM.dolly)),
      target: {
        x: base.x || 0,
        y: base.y != null ? base.y : DEFAULT_CAM.y,
        z: base.z || 0
      },
      fov: base.fov || 40
    };
    const basis = cameraBasis(cam);
    const project = (pt) => projectWithBasis(pt, basis, width, height);

    drawArenaBackground(ctx, width, height, p, { compact: false });

    ctx.save();
    const light = ctx.createRadialGradient(width * 0.47, height * 0.34, 0, width * 0.47, height * 0.34, Math.max(width, height) * 0.68);
    light.addColorStop(0, "rgba(255,230,188,0.10)");
    light.addColorStop(0.42, "rgba(126,154,190,0.045)");
    light.addColorStop(1, "rgba(8,12,20,0)");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    const queue = [];
    if (scene.arena !== false) {
      addArenaProps(queue, project, { progress: p, label: scene.label || "WWE", steps: scene.steps !== false });
    }
    if (scene.ring !== false) {
      if (Array.isArray(scene.rings)) scene.rings.forEach((r) => addRing(queue, project, r));
      else addRing(queue, project, scene.ringOpts || {});
    }

    let actorCount = 0;
    const actorPositions = [];
    let impactShake = null;
    const helpers = {
      queue, project, p,
      actor(pose, palette, opts = {}) {
        const floorY = opts.floorY != null ? opts.floorY : 0;
        const duration = opts.duration != null ? opts.duration : (scene.duration || 6);
        actorCount += 1;
        let live = pose;
        if (pose && pose.__keys) {
          live = applyPosePhysics(pose, {
            samplePose: (q) => samplePoseKeys(pose.__keys, q, (k) => k.pose),
            p: pose.__p,
            duration,
            floorY,
            seed: opts.seed != null ? opts.seed : actorCount
          });
        }
        const overlap = actorPositions.find((other) => {
          const dx = live.x - other.x;
          const dz = live.z - other.z;
          return Math.hypot(dx, dz) < 0.18 && Math.abs(live.y - other.y) < 0.85;
        });
        if (overlap) {
          const dx = live.x - overlap.x;
          const dz = live.z - overlap.z;
          const distance = Math.hypot(dx, dz);
          const nx = distance > 0.001 ? dx / distance : (actorCount % 2 ? 1 : -1);
          const nz = distance > 0.001 ? dz / distance : 0;
          const push = (0.18 - distance) * 0.5;
          live = Object.assign({}, live, {
            x: clamp(live.x + nx * push, -3.05, 3.05),
            z: clamp(live.z + nz * push, -2.12, 2.12)
          });
        }
        actorPositions.push({ x: live.x, y: live.y, z: live.z });
        const rig = buildRig(live);
        addPersonShadow(queue, project, live, floorY, opts.shadowScale || 1);
        addWrestler(queue, rig, palette || PALETTES.attacker, project);
      },
      ref(pose, opts = {}) {
        helpers.actor(pose, PALETTES.referee, opts);
      },
      impact(x, y, z, progress01, strength) {
        const pr = clamp(progress01, 0, 1);
        if (pr <= 0 || pr >= 1) return;
        const s = strength || 1;
        addImpact(queue, { position: [x, y, z], progress: pr, strength: s }, project);
        const amp = Math.sin(pr * PI) * 3 * Math.min(1.3, s);
        if (amp > 0.2) impactShake = { x: Math.sin(pr * 42 + p * 19) * amp, y: Math.cos(pr * 34 + p * 13) * amp * 0.7 };
      },
      ring(opts) { addRing(queue, project, opts); },
      arena(opts) { addArenaProps(queue, project, opts); },
      ladder(opts) { addLadder(queue, project, opts); },
      chair(opts) { addChair(queue, project, opts); },
      table(opts) { addTable(queue, project, opts); },
      briefcase(opts) { addBriefcase(queue, project, opts); },
      title(opts) { addTitleBelt(queue, project, opts); },
      screen(opts) { addScreen(queue, project, opts); },
      cage(opts) { addCage(queue, project, opts); },
      cell(opts) { addCell(queue, project, opts); },
      chamber(opts) { addChamber(queue, project, opts); },
      trash(opts) { addTrashCan(queue, project, opts); },
      kendo(opts) { addKendo(queue, project, opts); },
      box(x, y, z, sx, sy, sz, color, opts) { addBox(queue, project, x, y, z, sx, sy, sz, color, opts); },
      quad(points, fill, opts) { pushQuad3(queue, project, points, fill, opts); },
      beam(a, b, radius, color, bias) {
        const pa = project(Array.isArray(a) ? vec(a[0], a[1], a[2]) : a);
        const pb = project(Array.isArray(b) ? vec(b[0], b[1], b[2]) : b);
        pushBone(queue, pa, pb, radius, color, bias || 0);
      },
      sphere(point, radius, fill, stroke, bias) {
        const pp = project(Array.isArray(point) ? vec(point[0], point[1], point[2]) : point);
        pushCircle(queue, pp, radius, fill, stroke, bias || 0);
      }
    };

    scene.build(helpers, p);

    queue.sort((a, b) => (b.depth - a.depth));
    if (impactShake) {
      ctx.save();
      ctx.translate(impactShake.x, impactShake.y);
      for (const item of queue) item.draw(ctx);
      ctx.restore();
    } else {
      for (const item of queue) item.draw(ctx);
    }

    // Vinheta de câmera
    const vignette = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.36, width / 2, height / 2, Math.max(width, height) * 0.74);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(0.72, "rgba(0,0,0,0.2)");
    vignette.addColorStop(1, "rgba(0,0,0,0.56)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

    return {
      id: sceneId,
      phase: phaseAt(scene.phases, p),
      label: scene.title || sceneId
    };
  }

  function getGuideScene(sceneId) {
    const scene = SCENES[sceneId] || SCENES.singles;
    return { id: SCENES[sceneId] ? sceneId : "singles", duration: scene.duration || 6, phases: scene.phases, title: scene.title || "" };
  }

  app.guideScenes3D = {
    renderGuideScene,
    getGuideScene,
    sceneIds: () => Object.keys(SCENES),
    hasScene: (id) => Boolean(SCENES[id]),
    scenes: SCENES,
    sampleGuideScene(sceneId, progress) {
      const scene = SCENES[sceneId] || SCENES.singles;
      const p = clamp(Number(progress) || 0, 0, 1);
      return { id: sceneId, phase: phaseAt(scene.phases, p), duration: scene.duration || 6 };
    }
  };
})(window.WWEApp);
