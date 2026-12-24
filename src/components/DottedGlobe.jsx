import { useEffect, useRef } from 'react';

const CONTINENTS = [
  [
    [35, 42], [58, 55], [75, 68], [115, 72], [145, 65], [162, 58], [142, 48],
    [130, 38], [122, 30], [118, 22], [108, 16], [103, 2], [98, 12], [90, 22],
    [81, 8], [76, 8], [71, 22], [62, 25], [52, 24], [46, 32], [35, 36],
  ],
  [[131, 31], [139, 35], [145, 44], [141, 45], [136, 37], [130, 33]],
  [[96, 5], [106, -6], [118, -8], [126, -6], [119, 1], [104, 1]],
  [[114, -22], [129, -12], [142, -11], [153, -24], [150, -37], [136, -35], [115, -34]],
  [
    [-9, 37], [-5, 44], [2, 50], [10, 56], [20, 62], [32, 66], [42, 60],
    [40, 46], [28, 42], [16, 42], [8, 44], [0, 39],
  ],
  [
    [-16, 16], [-6, 35], [10, 37], [25, 32], [34, 30], [43, 12], [51, 10],
    [40, -10], [32, -26], [20, -34], [14, -22], [10, -4], [2, 6], [-10, 5],
  ],
  [
    [-165, 62], [-140, 70], [-95, 70], [-65, 58], [-62, 44], [-76, 34],
    [-82, 24], [-96, 20], [-88, 14], [-105, 19], [-116, 32], [-126, 48], [-148, 60],
  ],
  [
    [-80, 10], [-62, 10], [-48, 0], [-35, -8], [-40, -22], [-54, -35],
    [-66, -52], [-73, -50], [-72, -22], [-81, -4],
  ],
  [[-52, 61], [-38, 66], [-20, 76], [-40, 82], [-64, 76]],
];

function pointInPolygon(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon, lat) {
  for (let i = 0; i < CONTINENTS.length; i++) {
    if (pointInPolygon(lon, lat, CONTINENTS[i])) return true;
  }
  return false;
}

function buildGlobePoints() {
  const pts = [];
  const latSteps = 68;
  for (let i = 1; i < latSteps; i++) {
    const lat = -90 + (180 * i) / latSteps;
    const latRad = (lat * Math.PI) / 180;
    const cosLat = Math.cos(latRad);
    const sinLat = Math.sin(latRad);
    const lonCount = Math.max(8, Math.round(136 * cosLat));

    for (let j = 0; j < lonCount; j++) {
      const lon = -180 + (360 * j) / lonCount;
      const lonRad = (lon * Math.PI) / 180;
      const land = isLand(lon, lat);
      if (!land && (i % 2 !== 0 || j % 2 !== 0)) continue;
      pts.push({
        x: cosLat * Math.sin(lonRad),
        y: -sinLat,
        z: cosLat * Math.cos(lonRad),
        land,
      });
    }
  }
  return pts;
}

const GLOBE_POINTS = buildGlobePoints();

function quatFromAxisAngle(ax, ay, az, angle) {
  const half = angle * 0.5;
  const s = Math.sin(half);
  return [Math.cos(half), ax * s, ay * s, az * s];
}

function quatMul(a, b) {
  return [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
  ];
}

function quatNormalize(q) {
  const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
}

export default function DottedGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 460;
    let height = 460;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let orientation = quatNormalize(
      quatMul(quatFromAxisAngle(1, 0, 0, 0.24), quatFromAxisAngle(0, 1, 0, -1.65))
    );
    let velX = 0;
    let velY = 0.0024;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const applyScreenRotation = (angleX, angleY) => {
      const mag = Math.hypot(angleX, angleY);
      if (mag < 1e-6) return;
      const dq = quatFromAxisAngle(angleX / mag, angleY / mag, 0, mag);
      orientation = quatNormalize(quatMul(dq, orientation));
    };

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const sensitivity = 0.0075;
      const angleY = dx * sensitivity;
      const angleX = -dy * sensitivity;

      applyScreenRotation(angleX, angleY);
      velX = angleX * 0.45;
      velY = angleY * 0.45;

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const endDrag = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    const lightX = -0.62;
    const lightY = -0.45;
    const lightZ = 0.64;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previousTime = null;
    let floatPhase = 0;
    let rafId = 0;

    const render = (time) => {
      const elapsed = previousTime === null ? 0 : Math.min(time - previousTime, 50);
      previousTime = time;
      ctx.clearRect(0, 0, width, height);

      if (!isDragging && !reducedMotion.matches) {
        const frames = elapsed * 0.06;
        applyScreenRotation(velX * frames, velY * frames);
        const damp = Math.pow(0.95, frames);
        velX *= damp;
        velY = 0.0024 + (velY - 0.0024) * damp;
        floatPhase += elapsed * 0.0007;
      }

      const cx = width * 0.5;
      const cy = height * 0.5 + (reducedMotion.matches ? 0 : 4 * Math.sin(floatPhase));
      const radius = Math.min(width, height) * 0.44;

      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.42,
        cy - radius * 0.35,
        radius * 0.08,
        cx,
        cy,
        radius * 1.04
      );
      sphereGrad.addColorStop(0, 'rgba(28, 28, 30, 0.38)');
      sphereGrad.addColorStop(0.7, 'rgba(6, 6, 6, 0.85)');
      sphereGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.03, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      const rimGrad = ctx.createLinearGradient(
        cx - radius,
        cy - radius * 0.6,
        cx + radius * 0.4,
        cy + radius * 0.6
      );
      rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.38)');
      rimGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.08)');
      rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const [qw, qx, qy, qz] = orientation;
      const xx = qx * qx;
      const yy = qy * qy;
      const zz = qz * qz;
      const xy = qx * qy;
      const xz = qx * qz;
      const yz = qy * qz;
      const wx = qw * qx;
      const wy = qw * qy;
      const wz = qw * qz;

      const m00 = 1 - 2 * (yy + zz);
      const m01 = 2 * (xy - wz);
      const m02 = 2 * (xz + wy);
      const m10 = 2 * (xy + wz);
      const m11 = 1 - 2 * (xx + zz);
      const m12 = 2 * (yz - wx);
      const m20 = 2 * (xz - wy);
      const m21 = 2 * (yz + wx);
      const m22 = 1 - 2 * (xx + yy);

      for (let i = 0; i < GLOBE_POINTS.length; i++) {
        const p = GLOBE_POINTS[i];
        const x1 = m00 * p.x + m01 * p.y + m02 * p.z;
        const y2 = m10 * p.x + m11 * p.y + m12 * p.z;
        const z2 = m20 * p.x + m21 * p.y + m22 * p.z;
        if (z2 < -0.05) continue;

        const px = cx + x1 * radius;
        const py = cy + y2 * radius;
        const lightDot = x1 * lightX + y2 * lightY + z2 * lightZ;
        const diffuse = Math.max(0, lightDot);
        const rim =
          Math.pow(1 - Math.max(0, z2), 2.2) * Math.max(0, -x1 * 0.8 - y2 * 0.35 + 0.3);

        let alpha;
        let size;
        if (p.land) {
          alpha = Math.min(0.96, 0.08 + diffuse * 0.85 + rim * 0.7);
          size = 0.95 + diffuse * 0.95 + (z2 > 0.5 ? 0.25 : 0);
        } else {
          alpha = Math.min(0.45, 0.015 + diffuse * 0.14 + rim * 0.55);
          size = 0.72 + rim * 0.55;
        }
        if (alpha < 0.03) continue;

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endDrag);
      canvas.removeEventListener('pointercancel', endDrag);
    };
  }, []);

  return (
    <div className="globe-wrapper" title="Drag in any direction to rotate globe">
      <canvas ref={canvasRef} id="globeCanvas" aria-label="Interactive 3D Dotted Globe" />
    </div>
  );
}
