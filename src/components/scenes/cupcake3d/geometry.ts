import * as THREE from "three";
import { seeded } from "@/lib/hooks";

/** Pleated paper liner: an open frustum with radial pleats. */
export function buildLiner() {
  const geo = new THREE.CylinderGeometry(0.98, 0.76, 1, 192, 4, true);
  const p = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.z, v.x);
    const pleat = 1 + 0.035 * Math.abs(Math.sin(a * 18));
    p.setXYZ(i, v.x * pleat, v.y, v.z * pleat);
  }
  geo.computeVertexNormals();
  return geo;
}

export interface Swirl {
  geometry: THREE.BufferGeometry;
  rings: number;
  indexPerRing: number;
  centers: THREE.Vector3[];
  radii: number[];
  outward: THREE.Vector3[];
}

/** A piped star-tip buttercream swirl, built ring by ring so it can be revealed as it is "piped". */
export function buildSwirl(N = 360, M = 20): Swirl {
  const turns = 3.15;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const centers: THREE.Vector3[] = [];
  const radii: number[] = [];
  const outward: THREE.Vector3[] = [];

  const center = (t: number) => {
    const th = t * turns * Math.PI * 2;
    const R = 0.7 * Math.pow(1 - t, 0.85) + 0.03;
    const taper = t > 0.86 ? (t - 0.86) / 0.14 : 0;
    const y = 0.9 + t * 0.78 + taper * taper * 0.18;
    return new THREE.Vector3(R * Math.cos(th), y, R * Math.sin(th));
  };

  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const c = center(t);
    const T = center(Math.min(1, t + 0.001)).sub(center(Math.max(0, t - 0.001))).normalize();
    const th = t * turns * Math.PI * 2;
    const O = new THREE.Vector3(Math.cos(th), 0, Math.sin(th));
    const Nn = O.clone().sub(T.clone().multiplyScalar(O.dot(T))).normalize();
    const B = new THREE.Vector3().crossVectors(T, Nn).normalize();
    if (B.dot(up) < 0) B.negate();
    let r = 0.34 * (1 - 0.5 * t);
    if (t > 0.86) r *= Math.max(0.05, Math.pow(1 - (t - 0.86) / 0.14, 0.75));
    if (t < 0.015) r *= 0.4 + (t / 0.015) * 0.6;
    centers.push(c);
    radii.push(r);
    outward.push(O);
    for (let j = 0; j <= M; j++) {
      const phi = (j / M) * Math.PI * 2;
      const star = 1 + 0.13 * Math.cos(phi * 8);
      // Near the peak the spiral radius is smaller than the tube; flatten the inner wall so it never folds through the axis.
      const R = Math.hypot(c.x, c.z);
      let nc = Math.cos(phi) * r * star;
      if (nc < 0) nc = -Math.min(-nc, R * 0.8 * (0.6 - 0.4 * Math.cos(phi)) + 0.004);
      const off = Nn.clone()
        .multiplyScalar(nc)
        .add(B.clone().multiplyScalar(Math.sin(phi) * 0.92 * r * star));
      positions.push(c.x + off.x, c.y + off.y, c.z + off.z);
      uvs.push(t, j / M);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
      const a = i * (M + 1) + j;
      const b = (i + 1) * (M + 1) + j;
      // Wound so face normals point away from the tube centre (verified: all vertex normals outward).
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return { geometry, rings: N, indexPerRing: M * 6, centers, radii, outward };
}

/** Speckled crumb texture generated on a canvas (no external image). */
export function buildCrumbTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  const rnd = seeded(7);
  for (let i = 0; i < 1800; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const r = 0.6 + rnd() * 2.4;
    const shade = 150 + Math.floor(rnd() * 90);
    ctx.fillStyle = `rgba(${shade},${shade - 30},${shade - 70},${0.25 + rnd() * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.5 + rnd() * 0.6), rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(255,250,235,${0.4 + rnd() * 0.4})`;
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface SprinkleTarget {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  delay: number;
  drop: number;
  colorIndex: number;
}

export function sprinkleTargets(swirl: Swirl, count: number, seed = 11): SprinkleTarget[] {
  const rnd = seeded(seed);
  const out: SprinkleTarget[] = [];
  for (let i = 0; i < count; i++) {
    const t = 0.08 + rnd() * 0.8;
    const k = Math.floor(t * swirl.rings);
    const c = swirl.centers[k];
    const r = swirl.radii[k];
    const dir = swirl.outward[k]
      .clone()
      .multiplyScalar(0.3 + rnd() * 0.7)
      .add(new THREE.Vector3(0, 0.6 + rnd() * 0.8, 0))
      .add(new THREE.Vector3((rnd() - 0.5) * 0.6, 0, (rnd() - 0.5) * 0.6))
      .normalize();
    const pos = c.clone().add(dir.multiplyScalar(r * 1.02));
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * Math.PI, rnd() * Math.PI, rnd() * Math.PI));
    out.push({ pos, quat, delay: rnd() * 0.55, drop: 1.6 + rnd() * 1.2, colorIndex: Math.floor(rnd() * 100) });
  }
  return out;
}

/** Berry profile: radius at height y (tip at y = -0.26, hull at y = 0.18). */
export const BERRY_BOTTOM = -0.26;
export function berryRadius(y: number) {
  const t = Math.min(1, Math.max(0, (y - BERRY_BOTTOM) / 0.44));
  return Math.max(0.001, Math.sin(Math.pow(t, 1.5) * Math.PI) * 0.17 * (0.55 + t * 0.6));
}

/** Seeds placed exactly on the berry surface, with outward-facing orientation. */
export function berrySeeds(count = 34) {
  const out: { pos: THREE.Vector3; rotY: number; tilt: number }[] = [];
  for (let i = 0; i < count; i++) {
    const y = BERRY_BOTTOM + 0.06 + (i / count) * 0.3;
    const a = i * 2.39996; // golden angle
    const w = berryRadius(y);
    out.push({ pos: new THREE.Vector3(Math.cos(a) * w, y, Math.sin(a) * w), rotY: -a, tilt: 0.4 });
  }
  return out;
}

/** Strawberry body: a lathe of a berry profile. */
export function buildBerry() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const y = BERRY_BOTTOM + (i / 24) * 0.44;
    pts.push(new THREE.Vector2(berryRadius(y), y));
  }
  const geo = new THREE.LatheGeometry(pts, 48);
  geo.computeVertexNormals();
  return geo;
}
