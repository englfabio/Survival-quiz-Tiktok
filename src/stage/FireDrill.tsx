import {useMemo} from 'react';
import * as THREE from 'three';
import {rng} from '../lib/anim';
import {Instances, Sky, type Inst} from './Forest';
import {FarHouses} from './Park';
import type {StageCam, StageDef} from './types';

/**
 * Bühne "uebungsplatz" (UEBUNG, Spezial „Nachbar brennt“, wiederverwendbar, Tageslicht, ohne Logos/Wappen):
 * Feuerwehr-Übungsgelände – heller Betonplatz (x ±20, z −14 … 16), rote Laufbahn-Markierungen, Pylonen-Slalom, Reifen-Hindernis,
 * Übungsturm aus rotem Backstein (Mitte UEBUNG.tower (−7, −9), 4 × 4 m, 12 m hoch, Fensteröffnungen), Gerätehaus mit drei roten
 * Rolltoren (UEBUNG.garage (7, −11), Front z −7.5), Hydrant UEBUNG.hydrant, Bank, Maschendrahtzaun hinten (z −15) + an den Seiten
 * (x ±21), Bäume + ferne Häuser dahinter. Vorn (z > 4) frei für Kameras.
 *  - Laufstrecke im Video: entlang x bei z UEBUNG.runZ (1.6), Pylonen bei z 0 (x −8 … 8).
 *  - Liegestütz-Platz: UEBUNG.pushup (0, 3.2); Schlauch-Bahn: entlang x bei z UEBUNG.hoseZ (5.0).
 */
export const UEBUNG = {
  tower: [-7, -9] as [number, number],
  garage: [7, -11] as [number, number],
  hydrant: [3.6, -3.2] as [number, number],
  runZ: 1.6,
  pushup: [0, 3.2] as [number, number],
  hoseZ: 5.0,
  bench: [-3.5, -4.6] as [number, number],
};

const std = (color: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({color, flatShading: true, roughness: 0.9, ...extra});

const FireDrillScene = (_: {cam?: StageCam}) => {
  const g = useMemo(() => {
    const box = new THREE.BoxGeometry(1, 1, 1);
    const cone = new THREE.ConeGeometry(0.5, 1, 8);
    cone.translate(0, 0.5, 0);
    const tire = new THREE.TorusGeometry(0.34, 0.13, 6, 12);
    const trunk = new THREE.CylinderGeometry(0.7, 1, 1, 6);
    trunk.translate(0, 0.5, 0);
    const crown = new THREE.IcosahedronGeometry(1, 0);
    return {box, cone, tire, trunk, crown};
  }, []);
  const m = useMemo(
    () => ({
      yard: std('#bfc1c0', {roughness: 0.95}),
      grass: std('#86b552', {roughness: 1}),
      line: std('#f4f2ec', {roughness: 0.8}),
      track: std('#c6553f', {roughness: 0.95}),
      brick: std('#a8452f'),
      brickDark: std('#7d3324'),
      hole: std('#2a2730', {roughness: 1}),
      concrete: std('#d9d6cf'),
      garage: std('#e9e4da'),
      door: std('#c8261c', {roughness: 0.6}),
      doorLine: std('#9b1d15'),
      roof: std('#5d5f66'),
      fence: std('#6b7a72', {roughness: 0.6, metalness: 0.3}),
      mesh: new THREE.MeshStandardMaterial({color: '#7f8d86', roughness: 0.7, transparent: true, opacity: 0.35, side: THREE.DoubleSide}),
      hydrant: std('#d32a1f', {roughness: 0.5}),
      wood: std('#8a5a32'),
      metal: std('#9aa3aa', {metalness: 0.6, roughness: 0.35}),
    }),
    [],
  );
  const L = useMemo(() => {
    const r = rng(91);
    const cones: Inst[] = [];
    for (let x = -8; x <= 8.01; x += 2) cones.push({pos: [x, 0, 0], scale: [0.36, 0.62, 0.36], rotY: 0, color: '#f0641e'});
    const tires: Inst[] = [];
    for (let i = 0; i < 6; i++) tires.push({pos: [-11 + (i % 2) * 0.95, 0.45, -2.5 - Math.floor(i / 2) * 0.75], scale: [1, 1, 1], rotY: 0, color: i % 2 ? '#26272b' : '#1c1d20'});
    const trunks: Inst[] = [];
    const crowns: Inst[] = [];
    for (let i = 0; i < 22; i++) {
      const x = -48 + i * 4.6 + (r() - 0.5) * 2;
      const z = -19 - r() * 6;
      const s = 1.0 + r() * 0.5;
      trunks.push({pos: [x, 0, z], scale: [0.25 * s, 3 * s, 0.25 * s], rotY: r() * 6, color: '#5a4230'});
      crowns.push({pos: [x, 3 * s + 1.4 * s, z], scale: [2.1 * s, 2.2 * s, 2.1 * s], rotY: r() * 6, color: ['#4f7d35', '#5d8c3c', '#46702f'][Math.floor(r() * 3)]});
    }
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const x = sx * (25 + r() * 6);
        const z = -12 + i * 5 + (r() - 0.5) * 2;
        const s = 0.9 + r() * 0.5;
        trunks.push({pos: [x, 0, z], scale: [0.25 * s, 3 * s, 0.25 * s], rotY: r() * 6, color: '#5a4230'});
        crowns.push({pos: [x, 3 * s + 1.3 * s, z], scale: [2 * s, 2.1 * s, 2 * s], rotY: r() * 6, color: ['#4f7d35', '#5d8c3c'][Math.floor(r() * 2)]});
      }
    }
    return {cones, tires, trunks, crowns};
  }, []);
  const [tx, tz] = UEBUNG.tower;
  const [gx, gz] = UEBUNG.garage;
  return (
    <>
      <color attach="background" args={['#e8ece4']} />
      <fog attach="fog" args={['#e8ece4', 60, 200]} />
      <Sky c={{skyTop: '#6eaee6', skyHorizon: '#eef2ea'}} />
      <hemisphereLight args={['#dbe8ff', '#6d6a5a', 1.2]} />
      <ambientLight intensity={0.45} color="#fff3df" />
      <directionalLight
        position={[-16, 20, 14]}
        intensity={2.2}
        color="#fff0d6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-camera-near={1}
        shadow-camera-far={100}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[12, 8, -10]} intensity={0.55} color="#cfe0ff" />
      {/* Boden: Wiese ringsum, Betonplatz */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} material={m.grass} receiveShadow>
        <planeGeometry args={[220, 220]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 1]} material={m.yard} receiveShadow>
        <planeGeometry args={[42, 30]} />
      </mesh>
      {/* Laufbahn (rot) mit weißen Linien */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, UEBUNG.runZ]} material={m.track} receiveShadow>
        <planeGeometry args={[34, 1.6]} />
      </mesh>
      {[-0.8, 0.8].map((dz) => (
        <mesh key={dz} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.009, UEBUNG.runZ + dz]} material={m.line}>
          <planeGeometry args={[34, 0.08]} />
        </mesh>
      ))}
      {/* Schlauch-Bahn: weiße Startlinie + Markierungen */}
      {[-6, -2, 2, 6].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.008, UEBUNG.hoseZ]} material={m.line}>
          <planeGeometry args={[0.1, 1.2]} />
        </mesh>
      ))}
      <Instances geometry={g.cone} items={L.cones} />
      <Instances geometry={g.tire} items={L.tires} />
      {/* Übungsturm (Backstein) */}
      <group position={[tx, 0, tz]}>
        <mesh material={m.brick} position={[0, 6, 0]} castShadow receiveShadow>
          <boxGeometry args={[4, 12, 4]} />
        </mesh>
        <mesh material={m.brickDark} position={[0, 12.15, 0]} castShadow>
          <boxGeometry args={[4.3, 0.3, 4.3]} />
        </mesh>
        {[2.2, 5.2, 8.2].map((y) =>
          [-0.85, 0.85].map((x) => (
            <mesh key={`${x}${y}`} material={m.hole} position={[x, y, 2.01]}>
              <boxGeometry args={[1.0, 1.4, 0.04]} />
            </mesh>
          )),
        )}
        {[2.2, 5.2, 8.2].map((y) => (
          <mesh key={`s${y}`} material={m.concrete} position={[0, y - 0.78, 2.15]}>
            <boxGeometry args={[3.2, 0.12, 0.35]} />
          </mesh>
        ))}
        {/* Leiter außen */}
        {[-0.25, 0.25].map((x) => (
          <mesh key={x} material={m.metal} position={[2.05 + 0.05, 4.5, x]}>
            <boxGeometry args={[0.06, 9, 0.06]} />
          </mesh>
        ))}
        {Array.from({length: 22}, (_, i) => (
          <mesh key={`r${i}`} material={m.metal} position={[2.1, 0.3 + i * 0.4, 0]}>
            <boxGeometry args={[0.05, 0.04, 0.5]} />
          </mesh>
        ))}
      </group>
      {/* Gerätehaus mit drei roten Rolltoren */}
      <group position={[gx, 0, gz]}>
        <mesh material={m.garage} position={[0, 2.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[13, 5.2, 7]} />
        </mesh>
        <mesh material={m.roof} position={[0, 5.35, 0]} castShadow>
          <boxGeometry args={[13.6, 0.3, 7.6]} />
        </mesh>
        {[-4.2, 0, 4.2].map((x) => (
          <group key={x} position={[x, 0, 3.51]}>
            <mesh material={m.door} position={[0, 1.8, 0]}>
              <boxGeometry args={[3.4, 3.6, 0.05]} />
            </mesh>
            {Array.from({length: 8}, (_, i) => (
              <mesh key={i} material={m.doorLine} position={[0, 0.3 + i * 0.44, 0.03]}>
                <boxGeometry args={[3.4, 0.04, 0.02]} />
              </mesh>
            ))}
          </group>
        ))}
        {/* Fensterband oben */}
        {[-4.2, 0, 4.2].map((x) => (
          <mesh key={`w${x}`} material={m.hole} position={[x, 4.4, 3.52]}>
            <boxGeometry args={[2.6, 0.6, 0.04]} />
          </mesh>
        ))}
      </group>
      {/* Hydrant */}
      <group position={[UEBUNG.hydrant[0], 0, UEBUNG.hydrant[1]]}>
        <mesh material={m.hydrant} position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.17, 0.8, 8]} />
        </mesh>
        <mesh material={m.hydrant} position={[0, 0.86, 0]}>
          <sphereGeometry args={[0.15, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} material={m.hydrant} position={[s * 0.2, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.14, 8]} />
          </mesh>
        ))}
      </group>
      {/* Bank */}
      <group position={[UEBUNG.bench[0], 0, UEBUNG.bench[1]]}>
        <mesh material={m.wood} position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[2, 0.08, 0.45]} />
        </mesh>
        <mesh material={m.wood} position={[0, 0.8, -0.2]} castShadow>
          <boxGeometry args={[2, 0.4, 0.06]} />
        </mesh>
        {[-0.85, 0.85].map((x) => (
          <mesh key={x} material={m.metal} position={[x, 0.22, 0]}>
            <boxGeometry args={[0.06, 0.45, 0.4]} />
          </mesh>
        ))}
      </group>
      {/* Maschendrahtzaun hinten + seitlich */}
      {[
        {p: [0, 1.0, -15] as [number, number, number], s: [42, 2, 1] as [number, number, number], r: 0},
        {p: [-21, 1.0, 0.5] as [number, number, number], s: [31, 2, 1] as [number, number, number], r: Math.PI / 2},
        {p: [21, 1.0, 0.5] as [number, number, number], s: [31, 2, 1] as [number, number, number], r: Math.PI / 2},
      ].map((f, i) => (
        <group key={i} position={f.p} rotation={[0, f.r, 0]}>
          <mesh material={m.mesh}>
            <planeGeometry args={[f.s[0], f.s[1]]} />
          </mesh>
          {Array.from({length: Math.round(f.s[0] / 3) + 1}, (_, k) => (
            <mesh key={k} material={m.fence} position={[-f.s[0] / 2 + k * (f.s[0] / Math.round(f.s[0] / 3)), 0, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 2.1, 6]} />
            </mesh>
          ))}
        </group>
      ))}
      <Instances geometry={g.trunk} items={L.trunks} />
      <Instances geometry={g.crown} items={L.crowns} />
      <FarHouses z={-38} face={1} seed={17} day />
    </>
  );
};

export const fireDrillStage: StageDef = {id: 'uebungsplatz', Component: FireDrillScene, climbTrees: [], groundHeight: () => 0, ambience: 'wald-atmo'};
