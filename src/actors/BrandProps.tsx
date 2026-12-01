import {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {clamp, easeInOut, rng} from '../lib/anim';
import {FlameTongues, type Tongue} from './ChristmasProps';
import {HOUSE_DIM} from './HausProps';
import {useFontTexture} from './ToothProps';
import {canvasTex, fitText} from './WgProps';

/**
 * Spezial „Nachbar brennt“ (wiederverwendbar, alles comichaft + harmlos, ohne Logos):
 *  - HouseFire ("hausfeuer", "hausfeuer2" … "hausfeuer4"): bunte Cartoon-Flammen + dicke Comic-Rauchwolken für ein Einfamilienhaus
 *    (FamilyHouse, gleiche Lage + Blickrichtung wie das Haus, Vorderseite +z). Werte: fire 0 … 1 (bis 1.5 = riesig) = Flammen aus
 *    Fenstern + Dach, smoke 0 … 1.5 = Rauchsäule über dem Dach, size = kleiner/größer (z. B. −0.5 = nur kleine Flämmchen).
 *  - BurntRuin ("ruine"): comichaft abgebranntes Haus – schwarzer Kohlehaufen, einsamer Kamin, die Haustür steht allein im Rahmen,
 *    ein paar glimmende Punkte. Wert smoke 0 … 1 = dünne Rauchfähnchen.
 *  - FireHelmet: roter Feuerwehrhelm mit Krempe, Nackenschutz + Reflexstreifen (Dummy-Wert "firehelm", Uniform-Feld firehelmet).
 *  - HoseRoll ("schlauch"): Übungsschlauch-Rolle (Mitte am Ursprung, rollt nach +z), Wert fill = Meter flach ausgerollter Schlauch
 *    hinter der Rolle (−z), turn = Drehung der Rolle (Grad).
 *  - MarshStick: extralanger Holzstock mit Marshmallow an der Spitze (toast 0 = weiß … 1 = goldbraun), Länge MARSH.len.
 *  - MarshBag: Papiertüte mit herausragenden Marshmallow-Stöcken.
 *  - GrillSign ("grillschild"): Holz-Aufsteller „NACHBARSCHAFTS-GRILLEN“ mit Wimpelkette, ploppt auf (motion "show").
 */

const std = (color: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({color, roughness: 0.8, flatShading: true, ...extra});
const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------------------------
// Comic-Rauch: dicke graue Wolken steigen auf und werden größer + heller
// ---------------------------------------------------------------------------------------------
export const CartoonSmoke = ({amount, time, spread = 1.6, height = 9, count = 46, seed = 5, dark = 1}: {amount: number; time: number; spread?: number; height?: number; count?: number; seed?: number; dark?: number}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 0), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({roughness: 1, flatShading: true}), []);
  const seeds = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: count}, () => ({x: (r() - 0.5) * 2, z: (r() - 0.5) * 2, ph: r(), s: 0.7 + r() * 0.6, sp: 0.09 + r() * 0.05, rot: r() * 6, drift: (r() - 0.3) * 1.2}));
  }, [count, seed]);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const col = new THREE.Color();
    const a = clamp(amount, 0, 1.6);
    seeds.forEach((p, i) => {
      const k = (p.ph + time * p.sp) % 1;
      const y = k * height * (0.6 + 0.4 * Math.min(1, a));
      const grow = (0.45 + k * 1.5) * p.s * Math.min(1.25, a) * spread * 0.62;
      const fade = clamp(k / 0.08) * clamp((1 - k) / 0.25);
      o.position.set(p.x * spread * (0.4 + k * 0.7) + p.drift * k * 1.6, y, p.z * spread * (0.4 + k * 0.6));
      o.rotation.set(p.rot + time * 0.3, p.rot * 2, 0);
      const s = grow * fade + 0.0001;
      o.scale.set(s, s * 0.85, s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      const g = dark > 0.5 ? 0.34 + k * 0.32 : 0.62 + k * 0.22;
      m.setColorAt(i, col.setRGB(g, g, g * 1.04));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [seeds, time, amount, spread, height, dark]);
  if (amount < 0.01) return null;
  return <instancedMesh ref={ref} args={[geo, mat, seeds.length]} frustumCulled={false} castShadow={false} />;
};

// ---------------------------------------------------------------------------------------------
// Haus-Feuer (passt auf FamilyHouse: w 7, d 7, Wandhöhe 5, Dach 2,6; Vorderseite +z)
// ---------------------------------------------------------------------------------------------
const FRONT_WINDOWS: [number, number][] = [[-2.3, 1.5], [2.3, 1.5], [-2.3, 3.8], [0, 3.8], [2.3, 3.8]];

export const HouseFire = ({fire, smoke, time, size = 0, seed = 1}: {fire: number; smoke: number; time: number; size?: number; seed?: number}) => {
  const {w, d, wallH, roofH} = HOUSE_DIM;
  const big = Math.max(0.15, 1 + size);
  const seeds = useMemo(() => {
    const r = rng(seed * 17 + 3);
    return Array.from({length: 140}, () => ({u: r(), v: r(), s: 0.7 + r() * 0.6, h: 0.6 + r() * 0.7, ph: r() * 9, f: 6 + r() * 6, c: Math.floor(r() * 4), lean: (r() - 0.5) * 0.35, dir: r() * TAU}));
  }, [seed]);
  const tongues = useMemo(() => {
    const out: Tongue[] = [];
    const f = clamp(fire, 0, 1.6);
    if (f < 0.01) return out;
    let i = 0;
    const take = () => seeds[i++ % seeds.length];
    // aus jedem Fenster vorn: Zungen an der Oberkante, schlagen an der Fassade hoch
    FRONT_WINDOWS.forEach(([x, y]) => {
      for (let k = 0; k < 5; k++) {
        const p = take();
        out.push({x: x + (p.u - 0.5) * 0.9, y: y - 0.5 + p.v * 0.45, z: d / 2 + 0.12 + p.v * 0.2, s: (1.6 + p.s * 1.3) * big, h: (0.55 + p.h * 0.85) * big, ph: p.ph, f: p.f, c: p.c, lean: -0.28 + p.lean * 0.5, dir: Math.PI / 2});
      }
    });
    // Seitenfenster (je eines unten) für Rundum-Ansichten
    [-1, 1].forEach((sx) => {
      for (let k = 0; k < 5; k++) {
        const p = take();
        out.push({x: sx * (w / 2 + 0.12), y: 1.0 + p.v * 0.5, z: -1.6 + (p.u - 0.5) * 1.0, s: (1.5 + p.s * 1.2) * big, h: (0.5 + p.h * 0.8) * big, ph: p.ph, f: p.f, c: p.c, lean: p.lean * 0.5, dir: 0});
      }
    });
    // Dach: entlang der Dachflächen + am First riesige Zungen
    const nRoof = Math.round(22 * Math.min(1, f + 0.2));
    for (let k = 0; k < nRoof; k++) {
      const p = take();
      const along = (p.u - 0.5) * (w + 0.2);
      const side = p.v < 0.5 ? -1 : 1;
      const up = Math.abs(p.v - 0.5) * 2; // 0 = First … 1 = Traufe
      const yy = wallH + roofH * (1 - up) - 0.15;
      const zz = side * (d / 2 + 0.4) * up;
      out.push({x: along, y: yy, z: zz, s: (2.0 + p.s * 1.8) * big, h: (0.9 + p.h * 1.5) * big * (1 + Math.max(0, f - 1) * 0.8), ph: p.ph, f: p.f, c: p.c, lean: p.lean, dir: p.dir});
    }
    return out;
  }, [seeds, fire, big, w, d, wallH, roofH]);
  const glow = useMemo(() => new THREE.MeshBasicMaterial({color: '#ff8a1e', toneMapped: false}), []);
  const flick = 0.75 + 0.25 * Math.sin(time * 17 + seed) * Math.sin(time * 7.3);
  const f = clamp(fire, 0, 1.6);
  return (
    <group>
      {/* Fenster leuchten orange (Feuer drinnen) */}
      {f > 0.05 &&
        FRONT_WINDOWS.map(([x, y], k) => (
          <mesh key={k} material={glow} position={[x, y, d / 2 + 0.075]} scale={[1.0, 1.1, 1]}>
            <planeGeometry args={[1, 1]} />
          </mesh>
        ))}
      <FlameTongues tongues={tongues} time={time} amount={Math.min(1, f * 1.4)} />
      {f > 0.05 && <pointLight position={[0, 3, d / 2 + 2]} intensity={18 * f * flick * big} distance={16} color="#ff8a2a" />}
      <group position={[0.3, wallH + roofH * 0.7, -0.4]}>
        <CartoonSmoke amount={smoke} time={time} spread={1.9 * big} height={11 * Math.min(1.3, big)} seed={seed * 3 + 1} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------------------------
// Abgebranntes Haus (Comic-Ruine)
// ---------------------------------------------------------------------------------------------
export const BurntRuin = ({smoke = 0, time = 0, seed = 2}: {smoke?: number; time?: number; seed?: number}) => {
  const {w, d} = HOUSE_DIM;
  const m = useMemo(
    () => ({
      char: [std('#1f1e21', {roughness: 1}), std('#2c2a2d', {roughness: 1}), std('#3a3533', {roughness: 1}), std('#171619', {roughness: 1})],
      ash: std('#6f6b68', {roughness: 1}),
      brick: std('#5a3a32'),
      soot: std('#232023'),
      door: std('#2f6db5', {roughness: 0.6}),
      frame: std('#f0efe9', {roughness: 0.6}),
      knob: std('#d9c27a', {metalness: 0.6, roughness: 0.4}),
      ember: new THREE.MeshBasicMaterial({color: '#ff7a1a', toneMapped: false}),
    }),
    [],
  );
  const parts = useMemo(() => {
    const r = rng(seed * 11 + 5);
    const blocks = Array.from({length: 70}, () => {
      const x = (r() - 0.5) * (w - 0.4);
      const z = (r() - 0.5) * (d - 0.4);
      const edge = Math.max(Math.abs(x) / (w / 2), Math.abs(z) / (d / 2));
      const h = (0.25 + r() * 0.9) * (1.25 - edge * 0.8);
      return {x, z, h, sx: 0.5 + r() * 1.1, sz: 0.5 + r() * 1.1, ry: r() * 3, rx: (r() - 0.5) * 0.5, c: Math.floor(r() * 4)};
    });
    const beams = Array.from({length: 7}, () => ({x: (r() - 0.5) * (w - 1.5), z: (r() - 0.5) * (d - 1.5), ry: r() * 3, tilt: 0.35 + r() * 0.5, len: 2.2 + r() * 1.6}));
    const embers = Array.from({length: 26}, () => ({x: (r() - 0.5) * (w - 1), z: (r() - 0.5) * (d - 1), y: 0.3 + r() * 0.9, ph: r() * 9}));
    return {blocks, beams, embers};
  }, [seed, w, d]);
  return (
    <group>
      {/* Aschefläche */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} material={m.ash} receiveShadow>
        <planeGeometry args={[w + 0.8, d + 0.8]} />
      </mesh>
      {parts.blocks.map((b, i) => (
        <mesh key={i} material={m.char[b.c]} position={[b.x, b.h / 2, b.z]} rotation={[b.rx, b.ry, 0]} scale={[b.sx, b.h, b.sz]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
      {parts.beams.map((b, i) => (
        <group key={`b${i}`} position={[b.x, 0.4, b.z]} rotation={[0, b.ry, b.tilt]}>
          <mesh material={m.char[3]} position={[0, b.len / 2, 0]} castShadow>
            <boxGeometry args={[0.22, b.len, 0.22]} />
          </mesh>
        </group>
      ))}
      {/* einsamer Kamin (wie beim Haus bei x 1.9, z −1.0) */}
      <mesh material={m.brick} position={[1.9, 3.3, -1.0]} castShadow>
        <boxGeometry args={[0.6, 6.6, 0.6]} />
      </mesh>
      <mesh material={m.soot} position={[1.9, 6.65, -1.0]}>
        <boxGeometry args={[0.7, 0.14, 0.7]} />
      </mesh>
      {/* die Haustür steht ganz allein im Rahmen (Comic-Klassiker) */}
      <group position={[0, 0, d / 2]}>
        <mesh material={m.frame} position={[-0.62, 1.15, 0]} castShadow>
          <boxGeometry args={[0.12, 2.3, 0.14]} />
        </mesh>
        <mesh material={m.frame} position={[0.62, 1.15, 0]} castShadow>
          <boxGeometry args={[0.12, 2.3, 0.14]} />
        </mesh>
        <mesh material={m.frame} position={[0, 2.33, 0]} castShadow>
          <boxGeometry args={[1.36, 0.12, 0.14]} />
        </mesh>
        <mesh material={m.door} position={[0, 1.1, 0]} castShadow>
          <boxGeometry args={[1.1, 2.2, 0.06]} />
        </mesh>
        <mesh material={m.knob} position={[0.38, 1.05, 0.05]}>
          <sphereGeometry args={[0.05, 6, 4]} />
        </mesh>
        <mesh material={m.soot} position={[0, 0.06, 0.3]} receiveShadow>
          <boxGeometry args={[1.6, 0.12, 0.6]} />
        </mesh>
      </group>
      {/* Glutpunkte */}
      {parts.embers.map((e, i) => (
        <mesh key={`e${i}`} material={m.ember} position={[e.x, e.y, e.z]} scale={0.05 + 0.03 * Math.max(0, Math.sin(time * 3 + e.ph))}>
          <icosahedronGeometry args={[1, 0]} />
        </mesh>
      ))}
      <group position={[0, 0.8, 0]}>
        <CartoonSmoke amount={smoke * 0.55} time={time} spread={1.4} height={6} count={18} seed={seed + 40} dark={0} />
      </group>
      <group position={[1.9, 6.8, -1.0]}>
        <CartoonSmoke amount={smoke * 0.35} time={time} spread={0.5} height={3} count={8} seed={seed + 41} dark={0} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------------------------
// Feuerwehrhelm (Kopf-System des Dummys: Kopfmitte am Ursprung, Kopfradius ca. 0,13)
// ---------------------------------------------------------------------------------------------
export const FireHelmet = ({color = '#d32a1f'}: {color?: string}) => {
  const m = useMemo(
    () => ({
      shell: std(color, {roughness: 0.35, metalness: 0.1}),
      dark: std('#2a2c30', {roughness: 0.7}),
      refl: std('#e8f25a', {roughness: 0.3, emissive: '#c8d63a', emissiveIntensity: 0.25}),
      visor: new THREE.MeshStandardMaterial({color: '#f2c24a', roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.75, flatShading: true}),
    }),
    [color],
  );
  return (
    <group position={[0, 0.04, -0.005]}>
      {/* Helmschale */}
      <mesh material={m.shell} scale={[1, 0.92, 1.08]} castShadow>
        <sphereGeometry args={[0.165, 12, 8, 0, TAU, 0, Math.PI / 2]} />
      </mesh>
      {/* Kamm oben */}
      <mesh material={m.shell} position={[0, 0.15, -0.01]} scale={[0.35, 0.35, 1.05]}>
        <sphereGeometry args={[0.16, 8, 6, 0, TAU, 0, Math.PI / 2]} />
      </mesh>
      {/* Reflexstreifen */}
      <mesh material={m.refl} position={[0, 0.035, 0]} scale={[1.02, 1, 1.1]}>
        <cylinderGeometry args={[0.167, 0.167, 0.03, 14, 1, true]} />
      </mesh>
      {/* breite Krempe, hinten länger (Nackenschutz) */}
      <mesh material={m.shell} position={[0, -0.005, -0.03]} scale={[1, 1, 1.25]}>
        <cylinderGeometry args={[0.215, 0.215, 0.022, 16]} />
      </mesh>
      <mesh material={m.dark} position={[0, -0.06, -0.17]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[0.28, 0.1, 0.02]} />
      </mesh>
      {/* hochgeklapptes Visier vorn */}
      <mesh material={m.visor} position={[0, 0.09, 0.15]} rotation={[-0.55, 0, 0]}>
        <boxGeometry args={[0.22, 0.07, 0.01]} />
      </mesh>
    </group>
  );
};

// ---------------------------------------------------------------------------------------------
// Übungsschlauch: Rolle + flach ausgerollte Spur dahinter
// ---------------------------------------------------------------------------------------------
export const HOSE = {r: 0.26, w: 0.11};
export const HoseRoll = ({fill = 0, turn = 0}: {fill?: number; turn?: number}) => {
  const m = useMemo(
    () => ({
      hose: std('#e9e6dc', {roughness: 0.75}),
      stripe: std('#d3392b', {roughness: 0.6}),
      metal: std('#c9c2a8', {metalness: 0.7, roughness: 0.3}),
    }),
    [],
  );
  const used = clamp(fill / 30);
  const r = HOSE.r * (1 - 0.45 * used);
  return (
    <group>
      <group position={[0, r, 0]} rotation={[(turn * Math.PI) / 180, 0, 0]}>
        <mesh material={m.hose} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[r, r, HOSE.w, 18]} />
        </mesh>
        {[0.55, 0.8].map((k) => (
          <mesh key={k} material={m.stripe} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[r * k, 0.012, 5, 18]} />
          </mesh>
        ))}
        <mesh material={m.metal} position={[0, r * 0.25, r * 0.2]}>
          <cylinderGeometry args={[0.03, 0.03, HOSE.w + 0.04, 8]} />
        </mesh>
      </group>
      {fill > 0.01 && (
        <group>
          <mesh material={m.hose} position={[0, 0.012, -fill / 2]} receiveShadow castShadow>
            <boxGeometry args={[HOSE.w * 0.95, 0.022, fill]} />
          </mesh>
          <mesh material={m.stripe} position={[0, 0.024, -fill / 2]}>
            <boxGeometry args={[0.02, 0.004, fill]} />
          </mesh>
          {/* Kupplung am Ende */}
          <mesh material={m.metal} position={[0, 0.05, -fill]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.12, 10]} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---------------------------------------------------------------------------------------------
// Marshmallow am extralangen Stock (Ursprung = Griff, Stock zeigt nach +z)
// ---------------------------------------------------------------------------------------------
export const MARSH = {len: 3.1};
const MALLOW_WHITE = new THREE.Color('#fbf6ee');
const MALLOW_GOLD = new THREE.Color('#d9933f');
export const MarshStick = ({toast = 0, len = MARSH.len, bite = 0}: {toast?: number; len?: number; bite?: number}) => {
  const wood = useMemo(() => std('#9a6a3c', {roughness: 0.85}), []);
  const mallow = useMemo(() => new THREE.MeshStandardMaterial({color: MALLOW_WHITE.clone().lerp(MALLOW_GOLD, clamp(toast)), roughness: 0.55, flatShading: true}), [toast]);
  return (
    <group>
      <mesh material={wood} position={[0, 0, len / 2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.018, len, 5]} />
      </mesh>
      {bite < 0.99 && (
        <mesh material={mallow} position={[0, 0, len - 0.05]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1 - 0.5 * bite, 1]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.085, 10]} />
        </mesh>
      )}
    </group>
  );
};

/** Papiertüte mit Marshmallow-Stöcken (Ursprung = Henkel oben, hängt nach unten) */
export const MarshBag = () => {
  const m = useMemo(() => ({paper: std('#d9b98a', {roughness: 0.95}), wood: std('#9a6a3c'), mallow: std('#fbf6ee', {roughness: 0.55}), band: std('#e0533d')}), []);
  return (
    <group position={[0, -0.27, 0]}>
      <mesh material={m.paper} castShadow>
        <boxGeometry args={[0.24, 0.3, 0.16]} />
      </mesh>
      <mesh material={m.band} position={[0, 0.0, 0.082]}>
        <boxGeometry args={[0.24, 0.07, 0.005]} />
      </mesh>
      {[-0.07, -0.02, 0.03, 0.08].map((x, i) => (
        <group key={x} position={[x, 0.15, (i % 2) * 0.04 - 0.02]} rotation={[0, 0, (i - 1.5) * 0.12]}>
          <mesh material={m.wood} position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.4, 4]} />
          </mesh>
          <mesh material={m.mallow} position={[0, 0.41, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.06, 8]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------------------------------------
// Aufsteller „NACHBARSCHAFTS-GRILLEN“ (Ursprung = Boden-Mitte, Schrift zeigt nach +z)
// ---------------------------------------------------------------------------------------------
const signTex = (text: string) =>
  canvasTex(900, 520, (g) => {
    g.fillStyle = '#f6e7c4';
    g.fillRect(0, 0, 900, 520);
    g.strokeStyle = '#b5482f';
    g.lineWidth = 18;
    g.strokeRect(24, 24, 852, 472);
    g.fillStyle = '#b5482f';
    fitText(g, text, 450, 262, 800, 210, 800, 1.02);
  });
export const GrillSign = ({text = 'NACHBARSCHAFTS-\nGRILLEN', time = 0, visible = true}: {text?: string; time?: number; visible?: boolean}) => {
  const tex = useFontTexture(useMemo(() => signTex(text), [text]), `Grillschild-${text}`);
  const m = useMemo(
    () => ({
      board: tex ? new THREE.MeshStandardMaterial({map: tex, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.3}) : std('#f6e7c4'),
      wood: std('#8a5a32'),
      flags: ['#e85d4a', '#f2c14e', '#4fa3d9', '#6cc06a', '#b07ad8'].map((c) => std(c, {side: THREE.DoubleSide})),
    }),
    [tex],
  );
  if (!visible) return null;
  const k = clamp(time / 0.35);
  const pop = k >= 1 ? 1 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
  const W = 2.3;
  const H = 1.33;
  return (
    <group scale={Math.max(0.001, pop)} rotation={[0, 0, Math.sin(time * 2.2) * 0.02 * (1 - clamp(time / 2.5))]}>
      {[-1, 1].map((s) => (
        <mesh key={s} material={m.wood} position={[s * (W / 2 - 0.12), 1.0, -0.02]} castShadow>
          <boxGeometry args={[0.1, 2.0, 0.1]} />
        </mesh>
      ))}
      <mesh material={m.wood} position={[0, 1.38, -0.05]} castShadow>
        <boxGeometry args={[W + 0.12, H + 0.12, 0.06]} />
      </mesh>
      <mesh material={m.board} position={[0, 1.38, -0.015]}>
        <planeGeometry args={[W, H]} />
      </mesh>
      {/* Wimpelkette oben */}
      {Array.from({length: 9}, (_, i) => i).map((i) => {
        const x = -W / 2 - 0.05 + (i + 0.5) * ((W + 0.1) / 9);
        const sag = 0.08 * Math.sin((Math.PI * (i + 0.5)) / 9);
        return (
          <mesh key={i} material={m.flags[i % 5]} position={[x, 2.16 - sag, 0]} rotation={[0, 0, Math.PI]}>
            <circleGeometry args={[0.13, 3]} />
          </mesh>
        );
      })}
    </group>
  );
};

/** kleine Hilfe: Einblend-Faktor (für Props, die per Zeit ploppen) */
export const popIn = (t: number) => easeInOut(clamp(t / 0.3));
