/**
 * SMOOTHIE THERAPY — Custom Interactive 3D Strawberry Smoothie Bowl Studio Engine
 * Renders a glazed artisanal ceramic bowl with muted olive-sage rim, creamy blush-pink
 * strawberry smoothie marbled with Greek yogurt, and dynamically animated boosters & toppings.
 */
(function () {
  'use strict';

  const BOWL_BOTTOM_Y = -0.66;
  const BOWL_TOP_Y = 0.42;
  const SURFACE_Y = 0.11;
  const SMOOTHIE_RADIUS = 1.078;

  // Deterministic pseudo-random helper for crisp organic placement
  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  // Organic chilled smoothie surface height with subtle yogurt pillow on left & rim meniscus
  function smoothieSurfaceHeight(x, z) {
    const r = Math.sqrt(x * x + z * z);
    const normR = Math.min(1, r / SMOOTHIE_RADIUS);
    const angle = Math.atan2(z, x);

    // Subtle chilled swirl contour
    const dome = (1 - normR * normR) * 0.026;
    const ripple = Math.sin(angle * 3 - normR * 6.2) * 0.008 * (1 - normR * 0.5);

    // Soft raised Greek yogurt cloud pillow on the left side (matching reference photo)
    const yogDist = Math.hypot((x + 0.48) * 1.15, (z - 0.04) * 0.85);
    const yogurtSwirl = Math.exp(-yogDist * yogDist * 4.5) * 0.022;

    // Gentle glossy meniscus climbing up the inner porcelain wall
    const meniscus = normR > 0.84 ? Math.pow((normR - 0.84) / 0.16, 2) * 0.024 : 0;

    return SURFACE_Y + dome + ripple + yogurtSwirl + meniscus;
  }

  // ==========================================================
  // PROCEDURAL TEXTURE GENERATORS
  // ==========================================================

  // High-res creamy blush strawberry smoothie with left-side Greek yogurt clouds & micro-bubbles
  function createStrawberrySurfaceTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    const cx = 512;
    const cy = 512;

    // Soft pastel strawberry-milk blush gradient (faithful to reference photos)
    const baseGrad = ctx.createRadialGradient(cx + 30, cy - 35, 30, cx, cy, 520);
    baseGrad.addColorStop(0.0, '#f5b5c0');
    baseGrad.addColorStop(0.45, '#eea0ae');
    baseGrad.addColorStop(0.78, '#e38c9c');
    baseGrad.addColorStop(1.0, '#d87d8f');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Warm slightly peach-strawberry creamy patch on lower-right (subtle natural blend variation)
    ctx.save();
    ctx.filter = 'blur(26px)';
    ctx.fillStyle = 'rgba(244, 165, 152, 0.34)';
    ctx.beginPath();
    ctx.ellipse(760, 725, 155, 110, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle organic frozen-strawberry pulp mottling
    const rand = seededRandom(2026);
    for (let i = 0; i < 620; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 495;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const rx = 6 + rand() * 26;
      const ry = 4 + rand() * 14;
      ctx.fillStyle =
        rand() > 0.48
          ? 'rgba(255, 224, 230, 0.14)'
          : 'rgba(196, 86, 110, 0.09)';
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Signature pillowy white Greek yogurt clouds swirled along the left side (from photo!)
    const yogurtBlobs = [
      { x: 310, y: 365, rx: 92, ry: 44, rot: -0.45, alpha: 0.92 },
      { x: 255, y: 445, rx: 80, ry: 56, rot: -0.25, alpha: 0.88 },
      { x: 222, y: 545, rx: 64, ry: 72, rot: 0.18,  alpha: 0.86 },
      { x: 272, y: 655, rx: 84, ry: 58, rot: 0.32,  alpha: 0.90 },
      { x: 345, y: 740, rx: 74, ry: 40, rot: 0.52,  alpha: 0.82 },
      { x: 356, y: 425, rx: 48, ry: 34, rot: -0.6,  alpha: 0.72 },
      { x: 204, y: 495, rx: 38, ry: 28, rot: 0.1,   alpha: 0.68 }
    ];

    // Soft feathered outer halo for yogurt folds
    ctx.save();
    ctx.filter = 'blur(20px)';
    yogurtBlobs.forEach((b) => {
      ctx.fillStyle = `rgba(255, 248, 246, ${b.alpha * 0.65})`;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.rx * 1.22, b.ry * 1.22, b.rot, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Richer creamy white inner yogurt ridges
    ctx.save();
    ctx.filter = 'blur(8px)';
    yogurtBlobs.forEach((b) => {
      ctx.fillStyle = `rgba(255, 253, 250, ${b.alpha})`;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.rx * 0.82, b.ry * 0.78, b.rot, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Delicate marbled pink-white swirl ribbons connecting yogurt into pink base
    ctx.save();
    ctx.filter = 'blur(9px)';
    ctx.strokeStyle = 'rgba(255, 248, 249, 0.45)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(395, 275);
    ctx.bezierCurveTo(280, 320, 210, 445, 235, 595);
    ctx.bezierCurveTo(255, 705, 340, 775, 445, 815);
    ctx.stroke();
    ctx.restore();

    // Authentic delicate blended smoothie micro-bubbles along rim & edges (seen in all 3 photos!)
    const bubbleClusters = [
      { cx: 345, cy: 235, spread: 95, count: 48 },
      { cx: 215, cy: 365, spread: 72, count: 36 },
      { cx: 175, cy: 565, spread: 68, count: 32 },
      { cx: 235, cy: 745, spread: 75, count: 28 },
      { cx: 745, cy: 770, spread: 80, count: 36 },
      { cx: 815, cy: 625, spread: 65, count: 26 },
      { cx: 510, cy: 200, spread: 75, count: 28 }
    ];

    bubbleClusters.forEach((cl) => {
      for (let i = 0; i < cl.count; i++) {
        const bx = cl.cx + (rand() - 0.5) * cl.spread * 2;
        const by = cl.cy + (rand() - 0.5) * cl.spread * 2;
        const distFromCenter = Math.hypot(bx - cx, by - cy);
        if (distFromCenter > 488) continue;

        const br = 2.0 + rand() * 5.2;
        // Soft rose shadow rim of tiny bubble
        ctx.fillStyle = 'rgba(182, 82, 102, 0.24)';
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();

        // Tiny bright specular pin-dot
        ctx.fillStyle = 'rgba(255, 246, 248, 0.58)';
        ctx.beginPath();
        ctx.arc(bx - br * 0.28, by - br * 0.28, br * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Real crushed frozen strawberry seed flecks across the pink smoothie
    for (let i = 0; i < 420; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 485;
      const sx = cx + Math.cos(a) * r;
      const sy = cy + Math.sin(a) * r;
      ctx.fillStyle =
        rand() > 0.35
          ? 'rgba(164, 48, 72, 0.26)'
          : 'rgba(255, 232, 236, 0.34)';
      ctx.beginPath();
      ctx.ellipse(sx, sy, 1.3 + rand() * 1.4, 0.9 + rand() * 1.0, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Subtle handcrafted stoneware glaze texture for the outer ceramic bowl
  function createCeramicOuterTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0.0, '#ede8de');
    grad.addColorStop(0.4, '#e5ded2');
    grad.addColorStop(0.85, '#d8d0c2');
    grad.addColorStop(1.0, '#c9c0b0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Delicate wheel-thrown horizontal ceramic striations
    const rand = seededRandom(88);
    for (let y = 0; y < 512; y += 3) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(120, 110, 92, 0.045)';
      ctx.fillRect(0, y, 512, 1.5);
    }

    // Subtle artisanal stoneware micro-speckles
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(118, 108, 90, 0.12)' : 'rgba(255, 252, 245, 0.18)';
      ctx.beginPath();
      ctx.arc(rand() * 512, rand() * 512, 0.8 + rand() * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Signature toasted puffed-grain & oat granola texture (golden with dark caramelized roast marks!)
  function createToastedGranolaTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Warm golden honey-toasted grain base
    const bg = ctx.createLinearGradient(0, 0, 256, 256);
    bg.addColorStop(0.0, '#ebd083');
    bg.addColorStop(0.5, '#d7a846');
    bg.addColorStop(1.0, '#ba8226');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 256);

    const rand = seededRandom(717);
    // Pale puffed-rice highlights
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = 'rgba(255, 243, 200, 0.34)';
      ctx.beginPath();
      ctx.ellipse(rand() * 256, rand() * 256, 6 + rand() * 16, 4 + rand() * 10, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Iconic dark espresso-caramel roasted stripes/spots seen on the granola in the user's photo!
    for (let i = 0; i < 115; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      const rw = 5 + rand() * 14;
      const rh = 2.5 + rand() * 6;
      ctx.fillStyle = rand() > 0.35 ? 'rgba(54, 30, 12, 0.86)' : 'rgba(92, 52, 18, 0.78)';
      ctx.beginPath();
      ctx.ellipse(x, y, rw, rh, (rand() - 0.5) * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Pale creamy natural banana slice texture (matching the real soft ivory banana coins in photo!)
  function createBananaSliceTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const cx = 128;
    const cy = 128;

    // Natural pale creamy-ivory flesh (authentic to photo, not neon yellow)
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 126);
    grad.addColorStop(0.0, '#eae3be');
    grad.addColorStop(0.32, '#f5f1d8');
    grad.addColorStop(0.78, '#f1eccf');
    grad.addColorStop(0.94, '#e5ddba');
    grad.addColorStop(1.0, '#d8ceaa');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle organic fiber ring & classic 3-lobed carpel core
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2 + 0.15;
      ctx.save();
      ctx.rotate(a);

      // Soft translucent creamy inner petal
      ctx.beginPath();
      ctx.ellipse(0, -30, 17, 29, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(222, 212, 168, 0.45)';
      ctx.fill();

      // Delicate brownish-amber inner banana center ray & tiny seeds
      ctx.strokeStyle = 'rgba(138, 106, 62, 0.34)';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(0, -34);
      ctx.stroke();

      ctx.fillStyle = 'rgba(112, 74, 34, 0.56)';
      ctx.beginPath();
      ctx.ellipse(-6, -26, 2.8, 1.7, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(5, -20, 2.4, 1.5, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Center star pit shadow
    ctx.fillStyle = 'rgba(128, 96, 54, 0.32)';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Fresh ruby strawberry slice texture
  function createStrawberrySliceTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const cx = 128;
    const cy = 124;

    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 122);
    grad.addColorStop(0.0, '#fff1f2');
    grad.addColorStop(0.28, '#fda4af');
    grad.addColorStop(0.55, '#fb7185');
    grad.addColorStop(0.78, '#e11d48');
    grad.addColorStop(1.0, '#9f1239');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
      ctx.lineTo(Math.cos(a) * 92, Math.sin(a) * 92);
      ctx.strokeStyle = 'rgba(255, 228, 230, 0.45)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 104, Math.sin(a) * 104, 3.2, 1.8, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Soft studio contact shadow underneath the ceramic bowl
  function createContactShadowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const cx = 128;
    const cy = 128;

    const grad = ctx.createRadialGradient(cx, cy, 14, cx, cy, 122);
    grad.addColorStop(0.0, 'rgba(28, 22, 19, 0.28)');
    grad.addColorStop(0.52, 'rgba(28, 22, 19, 0.14)');
    grad.addColorStop(0.78, 'rgba(217, 56, 90, 0.06)');
    grad.addColorStop(1.0, 'rgba(28, 22, 19, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    return new THREE.CanvasTexture(canvas);
  }

  // ==========================================================
  // CUSTOM 3D GEOMETRY BUILDERS
  // ==========================================================

  // Smooth velvety sculpted strawberry smoothie top disc
  function createSmoothieTopGeometry() {
    const radialSegs = 72;
    const rings = 20;
    const positions = [];
    const uvs = [];
    const indices = [];

    positions.push(0, smoothieSurfaceHeight(0, 0), 0);
    uvs.push(0.5, 0.5);

    for (let ir = 1; ir <= rings; ir++) {
      const frac = ir / rings;
      const r = frac * SMOOTHIE_RADIUS;
      for (let ia = 0; ia <= radialSegs; ia++) {
        const theta = (ia / radialSegs) * Math.PI * 2;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;
        const y = smoothieSurfaceHeight(x, z);
        positions.push(x, y, z);
        // Map +x -> right (u=1), +z -> bottom of canvas (v=0 because CanvasTexture flipY=true)
        uvs.push(
          0.5 + x / (SMOOTHIE_RADIUS * 2),
          0.5 - z / (SMOOTHIE_RADIUS * 2)
        );
      }
    }

    const stride = radialSegs + 1;
    for (let ia = 0; ia < radialSegs; ia++) {
      indices.push(0, 1 + ia + 1, 1 + ia);
    }
    for (let ir = 1; ir < rings; ir++) {
      const startA = 1 + (ir - 1) * stride;
      const startB = 1 + ir * stride;
      for (let ia = 0; ia < radialSegs; ia++) {
        const a = startA + ia;
        const b = startA + ia + 1;
        const c = startB + ia;
        const d = startB + ia + 1;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Sculpted heart-shaped strawberry slice geometry
  function createStrawberrySliceGeometry() {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.22);
    shape.bezierCurveTo(0.16, -0.14, 0.24, 0.04, 0.17, 0.16);
    shape.bezierCurveTo(0.11, 0.24, 0.02, 0.21, 0, 0.14);
    shape.bezierCurveTo(-0.02, 0.21, -0.11, 0.24, -0.17, 0.16);
    shape.bezierCurveTo(-0.24, 0.04, -0.16, -0.14, 0, -0.22);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.044,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.014,
      bevelThickness: 0.014
    });

    geo.center();
    const pos = geo.attributes.position;
    const uvs = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      uvs.push((x + 0.24) / 0.48, (y + 0.24) / 0.48);
    }
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.rotateX(-Math.PI / 2);
    geo.computeVertexNormals();
    return geo;
  }

  // Elongated toasted puffed-grain & crunchy granola cluster geometries
  function createPuffedGrainGeometry(seed, length, radius) {
    const geo = new THREE.SphereGeometry(radius, 10, 8);
    const pos = geo.attributes.position;
    const rand = seededRandom(seed);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const jitter = 0.82 + rand() * 0.36;
      v.x *= length * jitter;
      v.y *= 0.72 * jitter;
      // Subtle puffed-rice natural arch
      v.z *= 0.88 * jitter;
      v.z += Math.pow(v.x / Math.max(0.05, length * radius), 2) * radius * 0.32;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function createGranolaClusterGeometry(seed, radius) {
    const geo = new THREE.DodecahedronGeometry(radius, 1);
    const pos = geo.attributes.position;
    const rand = seededRandom(seed);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const noise = 0.74 + rand() * 0.48;
      v.x *= noise * 1.18;
      v.y *= noise * 0.68;
      v.z *= noise * 1.06;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Smooth tapered ribbon along a 3D curve (for milk swirls & golden honey drizzle)
  function createTaperedDrizzleGeometry(points, maxRadius, tubularSegs, radialSegs) {
    const curve = new THREE.CatmullRomCurve3(points);
    const frames = curve.computeFrenetFrames(tubularSegs, false);
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    const p = new THREE.Vector3();
    const n = new THREE.Vector3();
    const v = new THREE.Vector3();

    for (let i = 0; i <= tubularSegs; i++) {
      const u = i / tubularSegs;
      curve.getPointAt(u, p);
      const N = frames.normals[i];
      const B = frames.binormals[i];
      const taper =
        Math.sin(Math.min(1, u * 6.5) * (Math.PI / 2)) *
        Math.sin(Math.min(1, (1 - u) * 6.5) * (Math.PI / 2));
      const r = Math.max(0.004, maxRadius * (0.28 + 0.72 * taper));

      for (let j = 0; j <= radialSegs; j++) {
        const theta = (j / radialSegs) * Math.PI * 2;
        const sin = Math.sin(theta);
        const cos = -Math.cos(theta);
        n.x = cos * N.x + sin * B.x;
        n.y = cos * N.y + sin * B.y;
        n.z = cos * N.z + sin * B.z;
        n.normalize();

        v.x = p.x + r * n.x;
        v.y = p.y + r * n.y * 0.66;
        v.z = p.z + r * n.z;

        positions.push(v.x, v.y, v.z);
        normals.push(n.x, n.y, n.z);
        uvs.push(u, j / radialSegs);
      }
    }

    const row = radialSegs + 1;
    for (let i = 0; i < tubularSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * row + j;
        const b = (i + 1) * row + j;
        const c = (i + 1) * row + (j + 1);
        const d = i * row + (j + 1);
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  // Procedural warm boutique studio lightbox environment for porcelain & chilled smoothie sheen
  function buildStudioEnvironment(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xfaf2f3);

    // Overhead warm cream studio softbox
    const topPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: 0xfffaf6, side: THREE.DoubleSide })
    );
    topPanel.position.set(0, 8, 0);
    topPanel.rotation.x = Math.PI / 2;
    envScene.add(topPanel);

    // Front-right crisp key highlight card
    const rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 11),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    rightStrip.position.set(7.2, 3.2, 5.2);
    rightStrip.lookAt(0, 0, 0);
    envScene.add(rightStrip);

    // Back-left soft rose-blush rim reflector
    const leftStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(4.0, 10),
      new THREE.MeshBasicMaterial({ color: 0xffdfe6, side: THREE.DoubleSide })
    );
    leftStrip.position.set(-7.2, 3.0, -3.5);
    leftStrip.lookAt(0, 0, 0);
    envScene.add(leftStrip);

    // Soft neutral warm fill card front-left
    const fillStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 9),
      new THREE.MeshBasicMaterial({ color: 0xfef3e2, side: THREE.DoubleSide })
    );
    fillStrip.position.set(-5.8, 2.2, 6.0);
    fillStrip.lookAt(0, 0, 0);
    envScene.add(fillStrip);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT;
  }

  // ==========================================================
  // MAIN 3D STUDIO CONTROLLER
  // ==========================================================

  const Strawberry3DStudio = {
    mounted: false,
    container: null,
    renderer: null,
    scene: null,
    camera: null,
    envRT: null,
    rafId: null,
    resizeObserver: null,
    clock: null,

    // Interactive orbit state (elevated editorial angle showcasing bowl + toppings)
    yaw: 0.14,
    targetYaw: 0.14,
    pitch: 0.78, // ~45 deg editorial 3/4 bowl view
    targetPitch: 0.78,
    radius: 4.55,
    targetRadius: 4.55,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    idleResumeAt: 0,
    viewMode: 'hero', // 'hero' | 'top'

    // Scene groups
    bowlGroup: null,
    boosterGroups: {},
    toppingGroups: {},
    animatedItems: [],

    // Active ingredients state
    activeBooster: null,
    activeToppings: new Set(),

    isAvailable() {
      return typeof window.THREE !== 'undefined';
    },

    mount(container, initialState) {
      if (!container || !this.isAvailable()) return false;

      // Seamlessly update toppings without rebuilding WebGL if already mounted here
      if (this.mounted && this.container === container && container.querySelector('.strawberry-3d-canvas-wrap')) {
        this.updateIngredients(initialState);
        return true;
      }

      this.unmount();
      this.container = container;
      this.animatedItems = [];
      this.boosterGroups = {};
      this.toppingGroups = {};
      this.activeBooster = null;
      this.activeToppings = new Set();

      // Build clean wrapper + gliding view pill bar matching Malibu3DStudio
      container.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'malibu-3d-canvas-wrap strawberry-3d-canvas-wrap';

      const controlsBar = document.createElement('div');
      controlsBar.className = 'malibu-3d-view-bar';
      controlsBar.setAttribute('data-active-index', '0');
      controlsBar.innerHTML = `
        <span class="malibu-view-thumb" aria-hidden="true"></span>
        <button type="button" class="malibu-view-pill active" data-view="hero" data-index="0" title="Sudut 3/4 Mangkuk">Mangkuk</button>
        <button type="button" class="malibu-view-pill" data-view="top" data-index="1" title="Lihat Topping dari Atas">Atas</button>
      `;

      wrap.appendChild(controlsBar);
      container.appendChild(wrap);

      controlsBar.querySelectorAll('.malibu-view-pill').forEach((btn) => {
        btn.addEventListener('pointerdown', (e) => e.stopPropagation());
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const mode = btn.getAttribute('data-view');
          const idx = btn.getAttribute('data-index') || '0';
          controlsBar.setAttribute('data-active-index', idx);
          this.setViewMode(mode);
          controlsBar.querySelectorAll('.malibu-view-pill').forEach((b) =>
            b.classList.toggle('active', b === btn)
          );
        });
      });

      const width = Math.max(240, container.clientWidth || 340);
      const height = Math.max(220, container.clientHeight || 290);

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        });
      } catch (err) {
        console.warn('WebGL unavailable for Strawberry 3D Studio:', err);
        return false;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.domElement.className = 'malibu-3d-canvas';
      renderer.domElement.setAttribute('aria-label', 'Model 3D Interaktif Strawberry Smoothie Bowl');
      wrap.insertBefore(renderer.domElement, controlsBar);

      this.renderer = renderer;
      this.scene = new THREE.Scene();
      this.clock = new THREE.Clock();

      // Studio environment reflections
      this.envRT = buildStudioEnvironment(renderer);
      this.scene.environment = this.envRT.texture;

      // Editorial food macro lens
      this.camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);

      // Soft bright 3-point food-photography lighting
      const hemi = new THREE.HemisphereLight(0xfffcf9, 0x3b2a2d, 0.96);
      this.scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff9f2, 1.38);
      keyLight.position.set(4.2, 7.6, 4.6);
      this.scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xffe4ec, 0.72);
      rimLight.position.set(-4.8, 5.2, -4.2);
      this.scene.add(rimLight);

      const warmBounce = new THREE.PointLight(0xfda4af, 0.45, 9);
      warmBounce.position.set(1.2, 1.8, 2.8);
      this.scene.add(warmBounce);

      // Main 3D Bowl assembly
      this.bowlGroup = new THREE.Group();
      this.bowlGroup.position.y = 0.04;
      this.scene.add(this.bowlGroup);

      this._buildPedestalShadow();
      this._buildCeramicBowl();
      this._buildSmoothieSurface();
      this._buildBoosters();
      this._buildToppings();

      this._bindInteractions(wrap);

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this._handleResize());
        this.resizeObserver.observe(container);
      }

      this.mounted = true;
      this.viewMode = 'hero';
      this.yaw = 0.14;
      this.targetYaw = 0.14;
      this.pitch = 0.78;
      this.targetPitch = 0.78;
      this.radius = 4.55;
      this.targetRadius = 4.55;

      this.updateIngredients(initialState, true);
      this._animate();
      return true;
    },

    setViewMode(mode) {
      this.viewMode = mode;
      if (mode === 'top') {
        this.targetPitch = 1.32; // Overhead flat-lay view matching reference photos
        this.targetRadius = 4.35;
      } else {
        this.targetPitch = 0.78; // Editorial 3/4 view showing olive-rimmed ceramic bowl + toppings
        this.targetRadius = 4.55;
      }
      this.idleResumeAt = performance.now() + 2600;
    },

    _buildPedestalShadow() {
      const shadowMat = new THREE.MeshBasicMaterial({
        map: createContactShadowTexture(),
        transparent: true,
        depthWrite: false
      });
      const shadowDisc = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), shadowMat);
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.y = BOWL_BOTTOM_Y - 0.015;
      this.bowlGroup.add(shadowDisc);
    },

    _buildCeramicBowl() {
      // 1. Outer rounded stoneware ceramic shell (bottom -> top for outward normals)
      const outerPoints = [
        new THREE.Vector2(0.0,   BOWL_BOTTOM_Y + 0.02),
        new THREE.Vector2(0.56,  BOWL_BOTTOM_Y + 0.02),
        new THREE.Vector2(0.60,  BOWL_BOTTOM_Y),
        new THREE.Vector2(0.67,  BOWL_BOTTOM_Y),
        new THREE.Vector2(0.71,  BOWL_BOTTOM_Y + 0.06),
        new THREE.Vector2(0.86,  BOWL_BOTTOM_Y + 0.18),
        new THREE.Vector2(1.02,  BOWL_BOTTOM_Y + 0.36),
        new THREE.Vector2(1.13,  BOWL_BOTTOM_Y + 0.58),
        new THREE.Vector2(1.20,  BOWL_BOTTOM_Y + 0.82),
        new THREE.Vector2(1.235, BOWL_TOP_Y - 0.02)
      ];
      const outerGeo = new THREE.LatheGeometry(outerPoints, 72);
      const outerMat = new THREE.MeshPhysicalMaterial({
        map: createCeramicOuterTexture(),
        color: 0xf7f3ec,
        roughness: 0.22,
        metalness: 0.02,
        clearcoat: 0.78,
        clearcoatRoughness: 0.14
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      this.bowlGroup.add(outerMesh);

      // 2. Clean glossy off-white inner porcelain wall (top -> bottom for inward normals)
      const innerPoints = [
        new THREE.Vector2(1.148, BOWL_TOP_Y - 0.015),
        new THREE.Vector2(1.125, BOWL_TOP_Y - 0.12),
        new THREE.Vector2(1.095, BOWL_TOP_Y - 0.24),
        new THREE.Vector2(1.068, SURFACE_Y),
        new THREE.Vector2(1.02,  SURFACE_Y - 0.16),
        new THREE.Vector2(0.88,  BOWL_BOTTOM_Y + 0.24),
        new THREE.Vector2(0.0,   BOWL_BOTTOM_Y + 0.16)
      ];
      const innerGeo = new THREE.LatheGeometry(innerPoints, 72);
      const innerMat = new THREE.MeshPhysicalMaterial({
        color: 0xfaf7f1,
        roughness: 0.14,
        metalness: 0.0,
        clearcoat: 0.92,
        clearcoatRoughness: 0.08
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      this.bowlGroup.add(innerMesh);

      // 3. Signature muted olive-sage glazed ceramic rim lip (faithful to all 3 photos!)
      const rimGeo = new THREE.TorusGeometry(1.192, 0.047, 22, 84);
      const rimMat = new THREE.MeshPhysicalMaterial({
        color: 0x868162,
        roughness: 0.18,
        metalness: 0.04,
        clearcoat: 0.88,
        clearcoatRoughness: 0.1
      });
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = BOWL_TOP_Y - 0.008;
      this.bowlGroup.add(rimMesh);

      // Subtle inner bevel hairline transition under the olive rim
      const rimLineGeo = new THREE.TorusGeometry(1.152, 0.012, 10, 72);
      const rimLineMat = new THREE.MeshStandardMaterial({
        color: 0x6f6b50,
        roughness: 0.26
      });
      const rimLine = new THREE.Mesh(rimLineGeo, rimLineMat);
      rimLine.rotation.x = Math.PI / 2;
      rimLine.position.y = BOWL_TOP_Y - 0.028;
      this.bowlGroup.add(rimLine);
    },

    _buildSmoothieSurface() {
      const topGeo = createSmoothieTopGeometry();
      const topMat = new THREE.MeshPhysicalMaterial({
        map: createStrawberrySurfaceTexture(),
        roughness: 0.25,
        metalness: 0.0,
        clearcoat: 0.52,
        clearcoatRoughness: 0.2
      });
      const topMesh = new THREE.Mesh(topGeo, topMat);
      this.bowlGroup.add(topMesh);
    },

    // ==========================================================
    // DYNAMIC BOOSTERS (Fresh Milk Swirl & Pure Honey Drizzle)
    // ==========================================================
    _buildBoosters() {
      // 1. FRESH MILK CREAMY SWIRL
      const milkGroup = new THREE.Group();
      const milkMat = new THREE.MeshPhysicalMaterial({
        color: 0xfffefb,
        roughness: 0.14,
        metalness: 0.0,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1
      });

      // Flowing velvety milk ribbon arcing along the left yogurt side & around the bowl rim
      const milkPts1 = [];
      for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const angle = 2.05 + t * Math.PI * 1.45; // sweeps gracefully across left/bottom/front
        const r = 0.78 - Math.sin(t * Math.PI) * 0.24;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        milkPts1.push(new THREE.Vector3(x, smoothieSurfaceHeight(x, z) + 0.015, z));
      }
      const milkSwirl1 = new THREE.Mesh(
        createTaperedDrizzleGeometry(milkPts1, 0.048, 64, 10),
        milkMat
      );
      milkGroup.add(milkSwirl1);

      // Secondary inner cream figure-S swirl near left crescent
      const milkPts2 = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const x = -0.68 + Math.sin(t * Math.PI * 1.8) * 0.22 + t * 0.28;
        const z = -0.52 + t * 1.06;
        milkPts2.push(new THREE.Vector3(x, smoothieSurfaceHeight(x, z) + 0.016, z));
      }
      const milkSwirl2 = new THREE.Mesh(
        createTaperedDrizzleGeometry(milkPts2, 0.036, 46, 10),
        milkMat
      );
      milkGroup.add(milkSwirl2);

      // Creamy milk foam drops
      const milkDrops = [
        [-0.78, -0.14, 0.042],
        [-0.58, 0.56, 0.038],
        [-0.32, -0.66, 0.034],
        [0.14, 0.74, 0.032],
        [-0.22, 0.70, 0.036]
      ];
      milkDrops.forEach(([x, z, r]) => {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), milkMat);
        dot.scale.set(1.3, 0.42, 1.3);
        dot.position.set(x, smoothieSurfaceHeight(x, z) + 0.014, z);
        milkGroup.add(dot);
      });

      this._registerAnimatedGroup(milkGroup, 'booster', 'fresh-milk', 0.24);
      this.boosterGroups['fresh-milk'] = milkGroup;
      this.bowlGroup.add(milkGroup);

      // 2. PURE HONEY AMBER DRIZZLE
      const honeyGroup = new THREE.Group();
      const honeyMat = new THREE.MeshPhysicalMaterial({
        color: 0xd97706,
        emissive: new THREE.Color(0x78350f),
        emissiveIntensity: 0.2,
        roughness: 0.06,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.92
      });

      // Glossy golden honey ribbon zig-zagging gently across center & right toppings
      const honeyPts = [];
      for (let i = 0; i <= 36; i++) {
        const t = i / 36;
        const z = -0.66 + t * 1.32;
        const x = -0.05 + Math.sin(t * Math.PI * 5.0) * (0.48 * Math.sin(t * Math.PI) + 0.14);
        const r = Math.hypot(x, z);
        const clamp = r > 0.88 ? 0.88 / r : 1;
        const fx = x * clamp;
        const fz = z * clamp;
        // Elevated softly (+0.072) over central banana & granola peaks so honey glistens cleanly on top
        const bump = fx > -0.25 ? 0.056 : 0.026;
        honeyPts.push(new THREE.Vector3(fx, smoothieSurfaceHeight(fx, fz) + bump, fz));
      }
      const honeyRibbon = new THREE.Mesh(
        createTaperedDrizzleGeometry(honeyPts, 0.024, 80, 10),
        honeyMat
      );
      honeyGroup.add(honeyRibbon);

      // Glistening amber honey teardrops
      const honeyDrops = [
        [-0.36, -0.44, 0.032],
        [0.44, 0.64, 0.028],
        [-0.48, 0.34, 0.028],
        [0.30, -0.66, 0.026],
        [0.64, 0.34, 0.026]
      ];
      honeyDrops.forEach(([x, z, r]) => {
        const drop = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), honeyMat);
        drop.scale.set(1.2, 0.48, 1.2);
        drop.position.set(x, smoothieSurfaceHeight(x, z) + 0.024, z);
        honeyGroup.add(drop);
      });

      this._registerAnimatedGroup(honeyGroup, 'booster', 'pure-honey', 0.28);
      this.boosterGroups['pure-honey'] = honeyGroup;
      this.bowlGroup.add(honeyGroup);
    },

    // ==========================================================
    // DYNAMIC TOPPINGS — Zoned to Match the User's Photos with Zero Clipping!
    //   • granola:          Right crescent (puffed toasted honey grains + oat clusters)
    //   • fresh-banana:     Iconic central curved column of 4 shingled creamy banana slices
    //   • fresh-strawberry: Left-side vibrant ruby heart slices + fresh calyx berry half
    // ==========================================================
    _buildToppings() {
      this._buildGranolaTopping();
      this._buildBananaTopping();
      this._buildStrawberryTopping();
    },

    _buildGranolaTopping() {
      const group = new THREE.Group();
      const rand = seededRandom(909);
      const toastedTex = createToastedGranolaTexture();

      // Textured toasted puffed-rice/wheat material + roasted honey oat cluster shades
      const puffedMat = new THREE.MeshStandardMaterial({
        map: toastedTex,
        roughness: 0.66,
        metalness: 0.04
      });
      const clusterMats = [
        new THREE.MeshStandardMaterial({ map: toastedTex, color: 0xf4e3b8, roughness: 0.72 }),
        new THREE.MeshStandardMaterial({ map: toastedTex, color: 0xdcb464, roughness: 0.74 }),
        new THREE.MeshStandardMaterial({ color: 0xc88a2e, roughness: 0.76 }),
        new THREE.MeshStandardMaterial({ color: 0x8a5219, roughness: 0.78 })
      ];

      // Curated right-crescent distribution faithfully echoing the user's photo!
      const pieceSpecs = [
        // Upper-right trailing grains (just like photo's top-right edge)
        { x: 0.08, z: -0.78, type: 'puff', len: 2.1, r: 0.048 },
        { x: 0.19, z: -0.72, type: 'puff', len: 2.2, r: 0.052 },
        { x: 0.28, z: -0.60, type: 'cluster', r: 0.072 },
        { x: 0.40, z: -0.66, type: 'puff', len: 1.9, r: 0.046 },
        // Mid-upper dense toasted cluster bed
        { x: 0.34, z: -0.44, type: 'cluster', r: 0.086 },
        { x: 0.48, z: -0.46, type: 'puff', len: 2.3, r: 0.054 },
        { x: 0.60, z: -0.42, type: 'cluster', r: 0.082 },
        { x: 0.70, z: -0.34, type: 'puff', len: 2.0, r: 0.050 },
        { x: 0.26, z: -0.28, type: 'puff', len: 2.2, r: 0.052 },
        { x: 0.42, z: -0.26, type: 'cluster', r: 0.094 },
        { x: 0.56, z: -0.24, type: 'puff', len: 2.4, r: 0.056 },
        { x: 0.72, z: -0.18, type: 'cluster', r: 0.084 },
        { x: 0.84, z: -0.10, type: 'puff', len: 2.1, r: 0.048 },
        // Core right-center crunchy heap (richest concentration)
        { x: 0.18, z: -0.12, type: 'puff', len: 2.2, r: 0.052 },
        { x: 0.32, z: -0.08, type: 'cluster', r: 0.096 },
        { x: 0.48, z: -0.06, type: 'cluster', r: 0.092 },
        { x: 0.64, z: -0.04, type: 'puff', len: 2.3, r: 0.056 },
        { x: 0.78, z:  0.04, type: 'cluster', r: 0.086 },
        { x: 0.24, z:  0.08, type: 'puff', len: 2.1, r: 0.050 },
        { x: 0.38, z:  0.10, type: 'cluster', r: 0.094 },
        { x: 0.54, z:  0.12, type: 'puff', len: 2.3, r: 0.054 },
        { x: 0.70, z:  0.16, type: 'cluster', r: 0.088 },
        { x: 0.86, z:  0.18, type: 'puff', len: 2.0, r: 0.048 },
        // Lower-right tapering crunch
        { x: 0.22, z:  0.24, type: 'puff', len: 2.2, r: 0.052 },
        { x: 0.38, z:  0.26, type: 'cluster', r: 0.086 },
        { x: 0.56, z:  0.28, type: 'cluster', r: 0.088 },
        { x: 0.72, z:  0.30, type: 'puff', len: 2.2, r: 0.052 },
        { x: 0.84, z:  0.32, type: 'puff', len: 1.9, r: 0.046 },
        { x: 0.34, z:  0.40, type: 'puff', len: 2.1, r: 0.048 },
        { x: 0.50, z:  0.42, type: 'cluster', r: 0.078 },
        { x: 0.66, z:  0.44, type: 'puff', len: 2.3, r: 0.050 },
        { x: 0.78, z:  0.46, type: 'cluster', r: 0.068 },
        // Upper second-layer crunchy pieces resting slightly higher for organic 3D pile depth
        { x: 0.44, z: -0.18, type: 'puff', len: 2.2, r: 0.048, lift: 0.046 },
        { x: 0.58, z: -0.10, type: 'cluster', r: 0.072, lift: 0.048 },
        { x: 0.46, z:  0.04, type: 'puff', len: 2.3, r: 0.050, lift: 0.050 },
        { x: 0.62, z:  0.08, type: 'cluster', r: 0.068, lift: 0.046 },
        { x: 0.36, z:  0.18, type: 'puff', len: 2.0, r: 0.046, lift: 0.042 },
        { x: 0.52, z:  0.20, type: 'puff', len: 2.2, r: 0.048, lift: 0.044 },
        { x: 0.68, z:  0.22, type: 'cluster', r: 0.064, lift: 0.042 },
        { x: 0.48, z: -0.34, type: 'puff', len: 2.0, r: 0.046, lift: 0.042 },
        // Scattered loose toasted puffed grains near the inner edge
        { x: 0.14, z:  0.16, type: 'puff', len: 2.0, r: 0.044 },
        { x: 0.28, z:  0.34, type: 'puff', len: 2.1, r: 0.044 },
        { x: 0.42, z:  0.52, type: 'puff', len: 2.0, r: 0.044 },
        { x: 0.60, z:  0.54, type: 'puff', len: 1.9, r: 0.042 }
      ];

      pieceSpecs.forEach((spec, idx) => {
        const geo =
          spec.type === 'puff'
            ? createPuffedGrainGeometry(1100 + idx * 19, spec.len, spec.r)
            : createGranolaClusterGeometry(1500 + idx * 23, spec.r);

        const mat =
          spec.type === 'puff' ? puffedMat : clusterMats[idx % clusterMats.length];

        const baseY =
          smoothieSurfaceHeight(spec.x, spec.z) + spec.r * 0.42 + (spec.lift || 0);

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(spec.x, baseY, spec.z);
        mesh.rotation.set(
          (rand() - 0.5) * 0.65,
          rand() * Math.PI * 2,
          (rand() - 0.5) * 0.65
        );
        group.add(mesh);

        this._registerAnimatedPiece(mesh, 'topping', 'granola', {
          restY: baseY,
          dropHeight: 0.52 + (idx % 5) * 0.06,
          delay: (idx / pieceSpecs.length) * 0.18,
          restScale: 1
        });
      });

      this.toppingGroups['granola'] = group;
      this.bowlGroup.add(group);
    },

    _buildBananaTopping() {
      // Iconic curved center spine of 4 creamy shingled banana medallions (matching all 3 photos!)
      const group = new THREE.Group();
      const bananaTex = createBananaSliceTexture();

      const coinGeo = new THREE.CylinderGeometry(0.245, 0.252, 0.056, 32);
      const topMat = new THREE.MeshPhysicalMaterial({
        map: bananaTex,
        roughness: 0.24,
        metalness: 0.0,
        clearcoat: 0.58,
        clearcoatRoughness: 0.18
      });
      const sideMat = new THREE.MeshStandardMaterial({
        color: 0xf0ead0,
        roughness: 0.4
      });
      const materials = [sideMat, topMat, topMat];

      // 4 overlapping coins following the graceful C-curve down the middle of the bowl
      const coinSpecs = [
        // Top coin (resting highest slightly over #2)
        { x:  0.00, z: -0.44, tiltX:  0.06, tiltZ: -0.05, rotY: 0.35, sc: 1.00, layer: 0.022 },
        // Upper-mid coin (curving left)
        { x: -0.19, z: -0.13, tiltX:  0.05, tiltZ:  0.06, rotY: 1.55, sc: 1.02, layer: 0.015 },
        // Lower-mid coin (tucked slightly beneath #2 & #4, exactly like photo!)
        { x: -0.13, z:  0.19, tiltX: -0.04, tiltZ:  0.04, rotY: 2.75, sc: 0.98, layer: 0.004 },
        // Bottom prominent coin (resting slightly on top of #3, glossy highlight!)
        { x:  0.08, z:  0.50, tiltX: -0.06, tiltZ: -0.04, rotY: 0.95, sc: 1.05, layer: 0.020 }
      ];

      coinSpecs.forEach((spec, idx) => {
        const mesh = new THREE.Mesh(coinGeo, materials);
        const restY = smoothieSurfaceHeight(spec.x, spec.z) + 0.022 + spec.layer;
        mesh.position.set(spec.x, restY, spec.z);
        mesh.rotation.set(spec.tiltX, spec.rotY, spec.tiltZ);
        mesh.scale.setScalar(spec.sc);
        group.add(mesh);

        this._registerAnimatedPiece(mesh, 'topping', 'fresh-banana', {
          restY,
          dropHeight: 0.56,
          delay: idx * 0.055,
          restScale: spec.sc
        });
      });

      this.toppingGroups['fresh-banana'] = group;
      this.bowlGroup.add(group);
    },

    _buildStrawberryTopping() {
      // Zone: Left crescent resting gracefully over the creamy Greek yogurt marble (zero clipping with banana/granola!)
      const group = new THREE.Group();
      const sliceGeo = createStrawberrySliceGeometry();
      const sliceTex = createStrawberrySliceTexture();
      const sliceMat = new THREE.MeshPhysicalMaterial({
        map: sliceTex,
        roughness: 0.22,
        metalness: 0.0,
        clearcoat: 0.68,
        clearcoatRoughness: 0.16
      });

      // 4 vibrant ruby heart strawberry slices fanned along the left arc
      const sliceSpecs = [
        { x: -0.52, z: -0.44, rotY:  0.52, tiltX:  0.14, tiltZ:  0.12, sc: 1.08 },
        { x: -0.68, z: -0.10, rotY:  0.96, tiltX:  0.10, tiltZ:  0.16, sc: 1.14 },
        { x: -0.62, z:  0.26, rotY:  1.48, tiltX: -0.08, tiltZ:  0.14, sc: 1.10 },
        { x: -0.40, z:  0.56, rotY:  2.10, tiltX: -0.14, tiltZ:  0.08, sc: 1.02 }
      ];

      sliceSpecs.forEach((spec, idx) => {
        const mesh = new THREE.Mesh(sliceGeo, sliceMat);
        const restY = smoothieSurfaceHeight(spec.x, spec.z) + 0.032 + idx * 0.006;
        mesh.position.set(spec.x, restY, spec.z);
        mesh.rotation.set(spec.tiltX, spec.rotY, spec.tiltZ);
        mesh.scale.setScalar(spec.sc);
        group.add(mesh);

        this._registerAnimatedPiece(mesh, 'topping', 'fresh-strawberry', {
          restY,
          dropHeight: 0.58,
          delay: idx * 0.055,
          restScale: spec.sc
        });
      });

      // Lush fresh berry crown perched at upper-left near rim
      const berryGroup = new THREE.Group();
      const berryBodyGeo = new THREE.ConeGeometry(0.155, 0.30, 18);
      berryBodyGeo.rotateX(Math.PI);
      const berryBodyMat = new THREE.MeshPhysicalMaterial({
        color: 0xe11d48,
        roughness: 0.24,
        clearcoat: 0.75,
        clearcoatRoughness: 0.18
      });
      berryGroup.add(new THREE.Mesh(berryBodyGeo, berryBodyMat));

      const seedMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
      const seedGeo = new THREE.SphereGeometry(0.012, 6, 6);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + (i % 2) * 0.2;
        const h = -0.06 + (i % 3) * 0.065;
        const r = 0.085 + (h + 0.13) * 0.36;
        const seed = new THREE.Mesh(seedGeo, seedMat);
        seed.position.set(Math.cos(a) * r, h, Math.sin(a) * r);
        berryGroup.add(seed);
      }

      const leafMat = new THREE.MeshStandardMaterial({
        color: 0x16a34a,
        roughness: 0.52,
        side: THREE.DoubleSide
      });
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 5), leafMat);
        leaf.position.set(Math.cos(a) * 0.062, 0.155, Math.sin(a) * 0.062);
        leaf.rotation.z = -Math.cos(a) * 1.15;
        leaf.rotation.x = Math.sin(a) * 1.15;
        berryGroup.add(leaf);
      }

      const bx = -0.44;
      const bz = -0.64;
      const bRestY = smoothieSurfaceHeight(bx, bz) + 0.115;
      berryGroup.position.set(bx, bRestY, bz);
      berryGroup.rotation.set(0.32, 0.55, 0.28);
      group.add(berryGroup);

      this._registerAnimatedPiece(berryGroup, 'topping', 'fresh-strawberry', {
        restY: bRestY,
        dropHeight: 0.66,
        delay: 0.22,
        restScale: 1
      });

      this.toppingGroups['fresh-strawberry'] = group;
      this.bowlGroup.add(group);
    },

    // ==========================================================
    // SEAMLESS ANIMATION STATE REGISTRY
    // ==========================================================
    _registerAnimatedGroup(obj, kind, key, dropHeight) {
      obj.visible = false;
      this.animatedItems.push({
        obj,
        kind,
        key,
        isGroup: true,
        restY: obj.position.y,
        dropHeight,
        delay: 0,
        restScale: 1,
        progress: 0,
        target: 0,
        timer: 0
      });
    },

    _registerAnimatedPiece(obj, kind, key, cfg) {
      obj.visible = false;
      this.animatedItems.push({
        obj,
        kind,
        key,
        isGroup: false,
        restY: cfg.restY,
        dropHeight: cfg.dropHeight,
        delay: cfg.delay,
        restScale: cfg.restScale,
        progress: 0,
        target: 0,
        timer: 0
      });
    },

    updateIngredients(state, instant = false) {
      if (!this.mounted || !state) return;

      const nextBooster = state.booster || null;
      const nextToppings = new Set(Array.isArray(state.toppings) ? state.toppings : []);

      let addedSomething = false;
      if (nextBooster && nextBooster !== this.activeBooster) addedSomething = true;
      nextToppings.forEach((t) => {
        if (!this.activeToppings.has(t)) addedSomething = true;
      });
      if (!instant && addedSomething && this.targetPitch < 0.72) {
        this.targetPitch = 0.82;
      }

      this.activeBooster = nextBooster;
      this.activeToppings = nextToppings;

      this.animatedItems.forEach((item) => {
        const shouldShow =
          item.kind === 'booster'
            ? nextBooster === item.key
            : nextToppings.has(item.key);

        const nextTarget = shouldShow ? 1 : 0;
        if (nextTarget !== item.target) {
          item.target = nextTarget;
          item.timer = 0;
        }
        if (instant) {
          item.progress = nextTarget;
          this._applyItemTransform(item);
        }
      });
    },

    _applyItemTransform(item) {
      const p = item.progress;
      if (p <= 0.002) {
        item.obj.visible = false;
        return;
      }
      item.obj.visible = true;

      const easeOutBack = (t) => {
        const c1 = 1.35;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      };

      const eased = item.target === 1 ? easeOutBack(Math.min(1, p)) : p * p * (3 - 2 * p);
      const dropT = Math.pow(1 - Math.min(1, p), 2.2);

      item.obj.position.y = item.restY + dropT * item.dropHeight;
      const sc = Math.max(0.001, eased * item.restScale);
      if (item.isGroup) {
        item.obj.scale.set(sc, Math.min(1.05, sc), sc);
      } else {
        item.obj.scale.setScalar(sc);
      }
    },

    // ==========================================================
    // POINTER DRAG INTERACTION & RENDER LOOP
    // ==========================================================
    _bindInteractions(el) {
      const onPointerDown = (e) => {
        this.isDragging = true;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        el.classList.add('is-dragging');
        if (el.setPointerCapture) {
          try {
            el.setPointerCapture(e.pointerId);
          } catch (_) {}
        }
      };

      const onPointerMove = (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;

        this.targetYaw -= dx * 0.011;
        this.targetPitch = Math.max(0.18, Math.min(1.42, this.targetPitch + dy * 0.009));
      };

      const onPointerUp = (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        el.classList.remove('is-dragging');
        this.idleResumeAt = performance.now() + 2600;
        if (el.releasePointerCapture) {
          try {
            el.releasePointerCapture(e.pointerId);
          } catch (_) {}
        }
      };

      el.addEventListener('pointerdown', onPointerDown);
      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerup', onPointerUp);
      el.addEventListener('pointercancel', onPointerUp);
    },

    _handleResize() {
      if (!this.mounted || !this.container || !this.renderer || !this.camera) return;
      const w = Math.max(200, this.container.clientWidth);
      const h = Math.max(200, this.container.clientHeight);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    },

    _animate() {
      if (!this.mounted) return;
      this.rafId = requestAnimationFrame(() => this._animate());

      const dt = Math.min(0.05, this.clock.getDelta());
      const now = performance.now();

      // Gentle editorial turntable rotation when idle
      if (!this.isDragging && now > this.idleResumeAt) {
        this.targetYaw += dt * 0.24;
      }

      const damp = 1 - Math.exp(-8.5 * dt);
      this.yaw += (this.targetYaw - this.yaw) * damp;
      this.pitch += (this.targetPitch - this.pitch) * damp;
      this.radius += (this.targetRadius - this.radius) * damp;

      const lookY = -0.04;
      const horizR = Math.cos(this.pitch) * this.radius;
      this.camera.position.set(
        Math.sin(this.yaw) * horizR,
        lookY + Math.sin(this.pitch) * this.radius,
        Math.cos(this.yaw) * horizR
      );
      this.camera.lookAt(0, lookY, 0);

      // Gentle buoyant micro-bob
      const elapsed = this.clock.elapsedTime;
      if (this.bowlGroup) {
        this.bowlGroup.position.y = 0.04 + Math.sin(elapsed * 1.55) * 0.022;
      }

      // Animate dynamic toppings & boosters drop-in / fade-out
      for (let i = 0; i < this.animatedItems.length; i++) {
        const item = this.animatedItems[i];
        if (Math.abs(item.progress - item.target) > 0.001) {
          if (item.target === 1 && item.timer < item.delay) {
            item.timer += dt;
            continue;
          }
          const speed = item.target === 1 ? 3.4 : 4.8;
          if (item.progress < item.target) {
            item.progress = Math.min(1, item.progress + dt * speed);
          } else {
            item.progress = Math.max(0, item.progress - dt * speed);
          }
          this._applyItemTransform(item);
        }
      }

      this.renderer.render(this.scene, this.camera);
    },

    unmount() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      if (this.envRT) {
        this.envRT.dispose();
        this.envRT = null;
      }
      if (this.scene) {
        this.scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => {
              if (m.map) m.map.dispose();
              m.dispose();
            });
          }
        });
        this.scene = null;
      }
      if (this.renderer) {
        this.renderer.dispose();
        this.renderer = null;
      }
      this.mounted = false;
      this.container = null;
      this.bowlGroup = null;
      this.animatedItems = [];
    }
  };

  window.Strawberry3DStudio = Strawberry3DStudio;
})();
