import {ResearchGoggles} from './BlackHoleProps';
import {Drill} from './DoorProps';
import {AngelWings, InvoicePad, ShoulderSplat} from './KleckerProps';
import {FoodCan} from './FishProps';
import type {ThreeElements} from '@react-three/fiber';
import {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import type {Motion} from '../data/types';
import {clamp, easeInOut} from '../lib/anim';
import {CompressPad, PlasterStrip, SprayBottle, SprayMist, VaccinationPass} from './FirstAidProps';
import {PAINT_GREEN, SprayCan} from './NeighborProps';
import {Smartphone, Spade} from './GardenProps';
import {Bucket, Gift} from './ChristmasProps';
import {Broom, towelPoints, WetTowel} from './ShockProps';
import {ZapAura} from '../effects/Zap';
import {BoxingGlove, RescueBox, Tissue, Tooth} from './ToothProps';
import {DishTab, MilkGlass, PaperSheet, TabPack} from './TabProps';
import {Foam} from '../effects/Foam';
import {ColdWaterGlass, CoolPack} from './PanicProps';
import {BodyHint} from '../effects/BodyHint';
import {rng} from '../lib/anim';
import {MoneyBundle, Pen} from './MoneyProps';
import {Glint, NeedleCap, Syringe, SYRINGE_SCALE, SYRINGE_TIP} from './SyringeProps';
import {ConfettiBurst, ConfettiCannon, GardenHat, Hammer, PartyHat} from './WeckerProps';
import {Binder, Coin, Envelope, FatMarker, HeadSplat, ReadingGlasses, RubberStamp, Spoon, YogurtCup} from './WgProps';
import {FLAT_DOOR, flapCutPoint, Parcel, Saw} from './PaketProps';
import {CoffeeMug, LocoCap, WristWatch} from './BahnProps';
import {RaceHelmet, WineGlass} from './TruckProps';
import {FoodBit, type FoodKind} from './SpueleProps';
import {BRICK_COLS, BrickPiece, DoormatMesh} from './HausProps';
import {ShotCup} from './MuellProps';
import {FireHelmet, MarshBag, MarshStick} from './BrandProps';

/**
 * Crashtest-Dummy aus einfachen Körperformen. Kein Gesicht.
 * Gelb mit schwarz-gelben Kreismarkierungen. Blickt im eigenen Koordinatensystem nach +z.
 * Größe ca. 1,80 m.
 */

const YELLOW = '#f3bf12';
const JOINT = '#2a2a2c';
const BLACK = '#151515';
/** Kleidung: Winterjacke (rot) und lange Hose (dunkelblau) */
const JACKET = '#c63b2c';
const PANTS = '#34405a';

// ---------- Pose ----------
type Limb = {sx: number; sz: number; bend: number};
export type DummyPose = {
  hipY: number;
  pitch: number; // ganzer Körper nach vorn kippen
  torsoX: number;
  torsoY: number;
  torsoZ: number;
  headX: number;
  headY: number;
  armL: Limb; // linker Arm liegt auf +x
  armR: Limb;
  legL: Limb;
  legR: Limb;
  foreZ: number; // Unterarm rechts seitlich (Winken)
  /** Unterarm links seitlich (für genaues Greifen) */
  foreZL: number;
  /** Band am rechten Oberschenkel: 0 = keins, 1 = fertig gewickelt */
  band: number;
  /** Handy in der rechten Hand */
  phone: boolean;
  /** Sicherheitsgurt: 0 = keiner, 1 = angelegt (dazwischen: rollt sich auf) */
  belt: number;
  /** Pinzette in der rechten Hand */
  tweezers: boolean;
  /** Eisbeutel in der linken Hand */
  ice: boolean;
  /** Spaten in der rechten Hand (Garten) */
  spade: boolean;
  /** Neigung des Spatens in der Welt (Bogenmaß): 0 = senkrecht, negativ = Blatt zeigt nach vorn */
  spadeTilt: number;
  /** Smartphone in der rechten Hand (Garten, "call") */
  smartphone: boolean;
  /** Brustkorb hebt sich (schnelles Atmen): 0 = normal … 1 = ganz eingeatmet */
  chest: number;
  /** Gegenstand in der rechten Hand (Erste Hilfe): Pflaster, Desinfektionsspray, Kompresse, Impfpass */
  item: '' | 'plaster' | 'spray' | 'compress' | 'pass' | 'towel' | 'tooth' | 'tissue' | 'box' | 'tab' | 'milk' | 'paper' | 'tabpack' | 'finger' | 'coolpack' | 'water' | 'wad' | 'pen' | 'syringe' | 'recap' | 'photo' | 'spraycan' | 'emptycup' | 'spoon' | 'marker' | 'stamp' | 'folder' | 'cupnote' | 'coin' | 'letterread' | 'saw' | 'letter' | 'parcelR' | 'stir' | 'mug' | 'wine' | 'foodbit' | 'gunk' | 'washup' | 'foodcan' | 'marshstick';
  /** Beschriftung des Gegenstands in der Hand (z. B. Brief "1. Mahnung") */
  label?: string;
  /** Glas in der Hand kippen (Trinken): 0 = aufrecht … 1 = stark gekippt */
  cup: number;
  /** Füllstand des Glases in der Hand: 1 = voll … 0 = leer */
  fill: number;
  /** Gegenstand in beiden Händen (Feuer): Eimer mit Wasser, Geschenkpaket */
  both: '' | 'bucket' | 'gift' | 'broom' | 'parcel' | 'stack' | 'stackL' | 'stackL2' | 'parcelL' | 'mat' | 'brick' | 'notepad';
  /** Baustein in den Händen (both 'brick'): Farbe = BRICK_COLS[brickColor % n] */
  brickColor?: number;
  /** offener Mund (staunen, „Mund offen“): 0 … 1 – dunkles Oval vorn am Kopf */
  mouthO?: number;
  /** Sprühnebel aus dem Desinfektionsspray: 0 = aus … 1 = voll */
  mist: number;
  /** Bauchatmung: Bauch zeigen (Panik-Video) + wie weit er sich hebt 0 … 1 */
  bellyOn?: boolean;
  belly?: number;
  /** Fäuste ballen (Hände runder, Knöchel) */
  fists?: boolean;
  /** ruhige Atemwolken im Takt der Bauchatmung: Atemzüge (Phase, Wolke beim Ausatmen) – sonst über "breath" */
  puffPhase?: number;
  /** Spritze (item 'recap'): Zielpunkt der Nadel im Dummy-System (Kappe bzw. abgerutscht Richtung Finger) */
  aim?: P3;
  /** Handy-Foto (item 'photo'): Blitz 0 … 1 */
  snap?: number;
  /** Wecker-Video: Werkzeug in der rechten Hand als Verlängerung des Unterarms ('hammer' | 'cannon') */
  tool?: '' | 'hammer' | 'cannon' | 'drill';
  /** Konfetti: Sekunden seit dem Schuss der Konfetti-Kanone (0 = noch kein Schuss) */
  confetti?: number;
  /** Smartphone in der LINKEN Hand (z. B. im Bett telefonieren, wenn die linke Seite zur Kamera zeigt) */
  phoneL?: boolean;
  /** Armbanduhr am linken Handgelenk zeigen */
  watchL?: boolean;
  /** ausgestreckter Zeigefinger an der LINKEN Hand (Spezial USB: tippt auf den Stecker) */
  fingerL?: boolean;
  /** ganzer Körper um die Hochachse drehen (Bogenmaß, z. B. Drehung vor dem Roundhouse-Kick) */
  yaw?: number;
  /** Gegenstand in der LINKEN Hand (Spezial Müll: Shot-Becher, kippt mit pose.cup, Füllstand pose.fill) */
  itemL?: '' | 'shot' | 'marshbag';
  /** Marshmallow-Stock in der rechten Hand (Spezial Nachbar brennt): Neigung nach oben (Bogenmaß), Stock zeigt nach vorn */
  stickPitch?: number;
};

const base = (): DummyPose => ({
  hipY: 0.98,
  pitch: 0,
  torsoX: 0,
  torsoY: 0,
  torsoZ: 0,
  headX: 0,
  headY: 0,
  armL: {sx: 0, sz: 0.1, bend: -0.15},
  armR: {sx: 0, sz: -0.1, bend: -0.15},
  legL: {sx: 0, sz: 0.03, bend: 0},
  legR: {sx: 0, sz: -0.03, bend: 0},
  foreZ: 0,
  foreZL: 0,
  band: 0,
  phone: false,
  belt: 0,
  tweezers: false,
  ice: false,
  spade: false,
  spadeTilt: -0.25,
  smartphone: false,
  chest: 0,
  item: '',
  both: '',
  mist: 0,
  cup: 0,
  fill: 1,
});

/** Zwei Haltungen mischen (k = 0 → a, 1 → b) */
export const mixPose = (a: DummyPose, b: DummyPose, k: number) => mix(a, b, k);
const mix = (a: DummyPose, b: DummyPose, k: number): DummyPose => {
  const L = (x: number, y: number) => x + (y - x) * k;
  const limb = (x: Limb, y: Limb): Limb => ({sx: L(x.sx, y.sx), sz: L(x.sz, y.sz), bend: L(x.bend, y.bend)});
  return {
    hipY: L(a.hipY, b.hipY),
    pitch: L(a.pitch, b.pitch),
    torsoX: L(a.torsoX, b.torsoX),
    torsoY: L(a.torsoY, b.torsoY),
    torsoZ: L(a.torsoZ, b.torsoZ),
    headX: L(a.headX, b.headX),
    headY: L(a.headY, b.headY),
    armL: limb(a.armL, b.armL),
    armR: limb(a.armR, b.armR),
    legL: limb(a.legL, b.legL),
    legR: limb(a.legR, b.legR),
    foreZ: L(a.foreZ, b.foreZ),
    foreZL: L(a.foreZL ?? 0, b.foreZL ?? 0),
    band: L(a.band, b.band),
    phone: k < 0.5 ? a.phone : b.phone,
    belt: L(a.belt, b.belt),
    tweezers: k < 0.5 ? a.tweezers : b.tweezers,
    ice: k < 0.5 ? a.ice : b.ice,
    spade: k < 0.5 ? a.spade : b.spade,
    spadeTilt: L(a.spadeTilt, b.spadeTilt),
    smartphone: k < 0.5 ? a.smartphone : b.smartphone,
    chest: L(a.chest, b.chest),
    item: k < 0.5 ? a.item : b.item,
    both: k < 0.5 ? a.both : b.both,
    mist: L(a.mist, b.mist),
    cup: L(a.cup ?? 0, b.cup ?? 0),
    fill: L(a.fill ?? 1, b.fill ?? 1),
    bellyOn: k < 0.5 ? a.bellyOn : b.bellyOn,
    belly: L(a.belly ?? 0, b.belly ?? 0),
    fists: k < 0.5 ? a.fists : b.fists,
    puffPhase: k < 0.5 ? a.puffPhase : b.puffPhase,
    aim: k < 0.5 ? a.aim : b.aim,
    snap: L(a.snap ?? 0, b.snap ?? 0),
    tool: k < 0.5 ? a.tool : b.tool,
    confetti: k < 0.5 ? a.confetti : b.confetti,
    phoneL: k < 0.5 ? a.phoneL : b.phoneL,
    watchL: k < 0.5 ? a.watchL : b.watchL,
    label: k < 0.5 ? a.label : b.label,
    yaw: L(a.yaw ?? 0, b.yaw ?? 0),
    mouthO: L(a.mouthO ?? 0, b.mouthO ?? 0),
    brickColor: k < 0.5 ? a.brickColor : b.brickColor,
    itemL: k < 0.5 ? a.itemL : b.itemL,
    fingerL: k < 0.5 ? a.fingerL : b.fingerL,
  };
};

/**
 * Sitzen auf einem Autositz (Fahrer). Hüfte 0,56 m über dem Ursprung → mit "attach": "car"
 * bei x 0.3, z −0.2, y 0 sitzt er genau auf dem Fahrersitz. Hände am Lenkrad.
 */
const carSeat = (time = 0): DummyPose => {
  const p = base();
  const breathe = Math.sin(time * 2.2) * 0.01;
  p.hipY = 0.56;
  p.legL = {sx: -1.72, sz: 0.07, bend: 0.72};
  p.legR = {sx: -1.72, sz: -0.07, bend: 0.72};
  p.torsoX = -0.2 + breathe;
  p.headX = 0.14;
  p.armL = {sx: -1.15, sz: -0.14, bend: -0.3};
  p.armR = {sx: -1.15, sz: 0.14, bend: -0.3};
  p.belt = 1;
  return p;
};

/** Hände ruhig auf den Oberschenkeln */
const lapArms = (p: DummyPose) => {
  p.armL = {sx: -0.62, sz: 0.02, bend: -0.75};
  p.armR = {sx: -0.62, sz: -0.02, bend: -0.75};
  return p;
};

/** Sitzen auf dem Boden: Beine nach vorn gestreckt, Hände hinten aufgestützt */
const seated = (time = 0): DummyPose => {
  const p = base();
  const breathe = Math.sin(time * 2.2) * 0.012;
  p.hipY = 0.14;
  p.legL = {sx: -1.5, sz: 0.1, bend: 0.05};
  p.legR = {sx: -1.52, sz: -0.12, bend: 0.0};
  p.torsoX = -0.12 + breathe;
  p.armL = {sx: 0.55, sz: 0.25, bend: -0.1};
  p.armR = {sx: 0.55, sz: -0.25, bend: -0.1};
  return p;
};

/** In die Hocke (Zwischenschritt beim Hinsetzen) */
const squat = (): DummyPose => {
  const p = base();
  p.hipY = 0.5;
  p.legL = {sx: -1.35, sz: 0.12, bend: 2.2};
  p.legR = {sx: -1.35, sz: -0.12, bend: 2.2};
  p.torsoX = 0.45;
  p.headX = -0.2;
  p.armL = {sx: -0.7, sz: 0.2, bend: -0.6};
  p.armR = {sx: -0.7, sz: -0.2, bend: -0.6};
  return p;
};

/** Ruhig sitzen: gebissenes rechtes Bein gestreckt und still, linkes Knie angewinkelt */
const restSit = (time: number): DummyPose => {
  const p = seated(time);
  p.legL = {sx: -2.35, sz: 0.18, bend: 2.45};
  p.torsoX = -0.04 + Math.sin(time * 2.2) * 0.012;
  // linker Unterarm liegt locker auf dem Knie
  p.armL = {sx: -0.95, sz: 0.12, bend: -0.55};
  return p;
};

// ---------- Strand (Petermännchen) ----------
/** Sitzt am Strand und hat den rechten Fuß zu sich herangezogen (Hände am Fuß) */
const footHold = (time: number): DummyPose => {
  const p = seated(time);
  p.legR = {sx: -2.25, sz: -0.12, bend: 2.35};
  p.legL = {sx: -1.62, sz: 0.32, bend: 0.35};
  p.torsoX = 0.5;
  p.torsoY = -0.12;
  p.headX = 0.4;
  p.headY = -0.15;
  p.armR = {sx: -1.05, sz: 0.05, bend: -0.55};
  p.armL = {sx: -1.15, sz: -0.3, bend: -0.45};
  return p;
};

/** Sitzt mit Blick auf die Schüssel (Schüssel steht ca. 0,32 m vor der Hüfte) */
const basinSit = (time: number): DummyPose => {
  const p = seated(time);
  p.torsoX = 0.08 + Math.sin(time * 2.2) * 0.012;
  p.headX = 0.32;
  p.armL = {sx: 0.6, sz: 0.3, bend: -0.1};
  p.armR = {sx: 0.6, sz: -0.3, bend: -0.1};
  return p;
};

/** Bein angewinkelt, Fuß in der Schüssel (Fuß steht ca. 0,28 m vor der Hüfte) */
const IN_BASIN = (side: 1 | -1): Limb => ({sx: -2.3, sz: side * -0.08, bend: 2.4});
/** Bein angewinkelt und nach außen gestellt (neben der Schüssel) */
const BESIDE_BASIN = (side: 1 | -1): Limb => ({sx: -2.15, sz: side * 0.62, bend: 2.15});

const TAU = Math.PI * 2;
const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- Garten (Fliegerbombe) ----------
const L3 = (sx: number, sz: number, bend: number): Limb => ({sx, sz, bend});

/** Umgraben: Spaten anheben */
const digRaise = (): DummyPose => {
  const p = base();
  p.armR = L3(-1.05, -0.05, -0.55);
  p.armL = L3(-0.95, -0.12, -0.85);
  p.torsoX = 0.1;
  p.headX = 0.35;
  p.spade = true;
  p.spadeTilt = -0.3;
  return p;
};
/** Umgraben: Spaten in die Erde stoßen */
const digThrust = (): DummyPose => {
  const p = base();
  p.armR = L3(-0.5, -0.05, -0.15);
  p.armL = L3(-0.55, -0.12, -0.5);
  p.torsoX = 0.5;
  p.hipY = 0.9;
  p.legL = L3(-0.3, 0.05, 0.5);
  p.legR = L3(0.05, -0.05, 0.3);
  p.headX = 0.45;
  p.spade = true;
  p.spadeTilt = -0.3;
  return p;
};
/** Umgraben: Erde aushebeln */
const digLever = (): DummyPose => {
  const p = base();
  p.armR = L3(-0.85, -0.05, -0.95);
  p.armL = L3(-0.75, -0.12, -1.0);
  p.torsoX = 0.3;
  p.hipY = 0.95;
  p.legL = L3(-0.15, 0.05, 0.25);
  p.headX = 0.4;
  p.spade = true;
  p.spadeTilt = -0.75;
  return p;
};
/** Umgraben: Erde zur Seite werfen */
const digToss = (): DummyPose => {
  const p = digLever();
  p.torsoY = -0.55;
  p.armR = L3(-0.95, -0.3, -0.85);
  p.headY = -0.3;
  p.spadeTilt = -1.0;
  return p;
};
/** Erstarrt: aufrecht, Spaten steckt vor ihm in der Erde, Blick nach unten */
const stiffPose = (time: number): DummyPose => {
  const p = base();
  p.armR = L3(-0.7, -0.05, -0.35);
  p.armL = L3(-0.65, -0.12, -0.6);
  p.torsoX = -0.06 + Math.sin(time * 1.6) * 0.006;
  p.headX = 0.55;
  p.legL = L3(0, 0.07, 0);
  p.legR = L3(0, -0.07, 0);
  p.spade = true;
  p.spadeTilt = -0.38;
  return p;
};
/** Kniet auf beiden Knien, Oberkörper weit nach vorn */
const kneelPose = (): DummyPose => {
  const p = base();
  p.hipY = 0.53;
  p.legL = L3(-0.18, 0.1, 1.6);
  p.legR = L3(-0.18, -0.1, 1.6);
  p.torsoX = 0.85;
  p.headX = 0.35;
  p.armL = L3(-1.1, 0.15, -0.3);
  p.armR = L3(-1.1, -0.15, -0.3);
  return p;
};
/** Hocke, Hände unten am Gegenstand */
const squatReach = (): DummyPose => {
  const p = base();
  p.hipY = 0.56;
  p.legL = L3(-1.3, 0.2, 2.1);
  p.legR = L3(-1.3, -0.2, 2.1);
  p.torsoX = 0.8;
  p.headX = 0.1;
  p.armL = L3(-0.8, 0.12, -0.15);
  p.armR = L3(-0.8, -0.12, -0.15);
  return p;
};
/** Hält etwas Schweres vor dem Bauch (Arme angewinkelt, leicht nach hinten gelehnt) */
const carryPose = (time: number): DummyPose => {
  const p = base();
  const strain = Math.sin(time * 21) * 0.015;
  p.hipY = 0.95;
  p.legL = L3(-0.12, 0.08, 0.22);
  p.legR = L3(-0.05, -0.08, 0.18);
  p.torsoX = -0.14 + strain;
  p.headX = 0.15;
  p.armL = L3(-0.5, 0.0, -1.05 + strain);
  p.armR = L3(-0.5, 0.0, -1.05 - strain);
  return p;
};
/** Nach vorn gebeugt, Arme ausgestreckt (Ablegen) */
const lowerPose = (): DummyPose => {
  const p = base();
  p.hipY = 0.86;
  p.legL = L3(-0.4, 0.08, 0.6);
  p.legR = L3(-0.25, -0.08, 0.45);
  p.torsoX = 0.62;
  p.headX = 0.2;
  p.armL = L3(-0.95, 0.0, -0.4);
  p.armR = L3(-0.95, 0.0, -0.4);
  return p;
};
/** Warnstab mit beiden Händen oben greifen */
const markHigh = (): DummyPose => {
  const p = base();
  p.armL = L3(-1.0, -0.22, -0.95);
  p.armR = L3(-1.0, 0.22, -0.95);
  p.torsoX = 0.08;
  p.headX = 0.3;
  return p;
};
/** Warnstab in die Erde drücken */
const markLow = (): DummyPose => {
  const p = base();
  p.armL = L3(-0.8, -0.2, -0.35);
  p.armR = L3(-0.8, 0.2, -0.35);
  p.torsoX = 0.5;
  p.hipY = 0.88;
  p.legL = L3(-0.3, 0.06, 0.45);
  p.legR = L3(-0.05, -0.06, 0.3);
  p.headX = 0.4;
  return p;
};

const gardenPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'dig': {
      const u = (time / 1.8) % 1;
      if (u < 0.3) return mix(digRaise(), digThrust(), easeInOut(u / 0.3) ** 1.6);
      if (u < 0.45) return digThrust();
      if (u < 0.65) return mix(digThrust(), digLever(), easeInOut((u - 0.45) / 0.2));
      if (u < 0.8) return mix(digLever(), digToss(), easeInOut((u - 0.65) / 0.15));
      return mix(digToss(), digRaise(), easeInOut((u - 0.8) / 0.2));
    }
    case 'hithard': {
      // Stoß nach unten (0–0,4 s), abrupt gestoppt + Vibration, dann erstarren (bis 1,6 s)
      if (time < 0.4) return mix(digRaise(), digThrust(), easeInOut(time / 0.4) ** 1.6);
      const tt = time - 0.4;
      const hit = digThrust();
      const kick = Math.exp(-tt * 7);
      const shake = Math.sin(tt * 48) * 0.09 * Math.exp(-tt * 4.5);
      hit.armR.bend += -0.25 * kick + shake;
      hit.armL.bend += -0.25 * kick - shake;
      hit.torsoX += -0.12 * kick + shake * 0.4;
      hit.headX += shake * 0.5;
      if (tt < 0.5) return hit;
      return mix(hit, stiffPose(time), easeInOut((tt - 0.5) / 0.7));
    }
    case 'stiff':
      return stiffPose(time);
    case 'uncover': {
      // hinknien (0–1 s), dann abwechselnd mit beiden Händen Erde zur Seite schieben
      const kneel = kneelPose();
      if (time < 1.0) {
        const st = base();
        if (time < 0.5) return mix(st, squatReach(), easeInOut(time / 0.5));
        return mix(squatReach(), kneel, easeInOut((time - 0.5) / 0.5));
      }
      const ph = (time - 1.0) * TAU * 0.85;
      const s = Math.sin(ph);
      const c = Math.cos(ph);
      kneel.armL = L3(-1.2 + 0.18 * c, 0.15 + 0.35 * Math.max(0, s), -0.25 - 0.2 * Math.max(0, -s));
      kneel.armR = L3(-1.2 - 0.18 * c, -0.15 - 0.35 * Math.max(0, -s), -0.25 - 0.2 * Math.max(0, s));
      kneel.torsoY = 0.12 * s;
      kneel.torsoX = 0.85 + 0.05 * c;
      kneel.headX = 0.35 + 0.05 * s;
      return kneel;
    }
    case 'lift': {
      const st = base();
      if (time < 0.8) return mix(st, squatReach(), easeInOut(time / 0.8));
      if (time < 1.2) return squatReach();
      if (time < 2.2) {
        const q = mix(squatReach(), carryPose(time), easeInOut((time - 1.2) / 1.0));
        q.torsoX += Math.sin(time * 23) * 0.02;
        return q;
      }
      return carryPose(time);
    }
    case 'carry':
      return carryPose(time);
    case 'lower': {
      if (time < 0.9) return mix(carryPose(time), lowerPose(), easeInOut(time / 0.9));
      if (time < 1.15) return lowerPose();
      const rel = lowerPose();
      rel.armL = L3(-0.75, 0.15, -0.25);
      rel.armR = L3(-0.75, -0.15, -0.25);
      return mix(lowerPose(), rel, easeInOut((time - 1.15) / 0.4));
    }
    case 'push': {
      const p = base();
      const ph = time * TAU * Math.max(0.7, speed * 0.62);
      const s = speed > 0.05 ? Math.sin(ph) : 0;
      p.legL = L3(-0.38 * s - 0.1, 0.05, 0.45 * Math.max(0, Math.sin(ph + 1.2)) * (speed > 0.05 ? 1 : 0));
      p.legR = L3(0.38 * s - 0.1, -0.05, 0.45 * Math.max(0, Math.sin(ph + 1.2 + Math.PI)) * (speed > 0.05 ? 1 : 0));
      p.hipY = 0.96 - 0.025 * Math.abs(Math.cos(ph));
      p.torsoX = 0.3;
      p.headX = -0.05;
      p.armL = L3(-0.55, 0.06, -0.08);
      p.armR = L3(-0.55, -0.06, -0.08);
      return p;
    }
    case 'retreat': {
      const p = base();
      const ph = time * TAU * 0.42;
      const s = Math.sin(ph);
      p.legL = L3(0.22 * s, 0.05, 0.3 * Math.max(0, s));
      p.legR = L3(-0.22 * s, -0.05, 0.3 * Math.max(0, -s));
      p.hipY = 0.94 - 0.02 * Math.abs(s);
      p.torsoX = 0.12;
      p.headX = 0.35;
      p.armL = L3(-0.45, 0.45, -0.5 + Math.sin(time * 1.3) * 0.05);
      p.armR = L3(-0.3, -0.1, -0.55);
      return p;
    }
    case 'mark': {
      const from = gardenPose('retreat', 0, 0)!;
      if (time < 0.3) return mix(from, markHigh(), easeInOut(time / 0.3));
      if (time < 0.9) return mix(markHigh(), markLow(), easeInOut((time - 0.3) / 0.6));
      if (time < 1.1) return markLow();
      const end = base();
      end.headX = 0.3;
      end.torsoX = 0.05 + breathe;
      return mix(markLow(), end, easeInOut((time - 1.1) / 0.5));
    }
    case 'warn': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      p.armR = L3(-0.25 * k, -0.1 - 2.55 * k + Math.sin(time * 7) * 0.32 * k, -0.15);
      p.foreZ = Math.sin(time * 7 + 0.6) * 0.35 * k;
      p.armL = L3(-1.25 * k, 0.1 + 0.35 * k, -0.05);
      p.torsoX = -0.04;
      p.torsoZ = 0.05 * k;
      p.headX = -0.08;
      return p;
    }
    case 'call': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      p.armR = L3(-2.0 * k, -0.1 + 0.4 * k, -0.15 - 2.15 * k);
      p.armL = L3(-0.45 * k + Math.sin(time * 1.9) * 0.12 * k, 0.12, -0.15 - 1.0 * k);
      p.headY = 0.12 * k;
      p.headX = 0.1 * k + Math.sin(time * 1.7) * 0.03;
      p.torsoZ = -0.03 * k;
      p.torsoX = breathe;
      p.hipY = 0.98 + Math.sin(time * 0.9) * 0.004;
      p.smartphone = k > 0.15;
      return p;
    }
  }
  return null;
};


// ---------- Burggraben (Kälteschock) ----------
/** Aufrecht im tiefen Wasser "Wasser treten": Beine kreisen, Hände paddeln an der Oberfläche */
const treadPose = (time: number, effort = 1): DummyPose => {
  const p = base();
  const ph = time * TAU * (0.75 + 0.35 * effort);
  const s = Math.sin(ph);
  p.legL = L3(-0.55 + 0.22 * s, 0.14, 1.25 + 0.35 * s);
  p.legR = L3(-0.55 - 0.22 * s, -0.14, 1.25 - 0.35 * s);
  p.armL = L3(-0.45 + 0.18 * s * effort, 0.95 + 0.12 * Math.cos(ph), -0.45);
  p.armR = L3(-0.45 - 0.18 * s * effort, -0.95 - 0.12 * Math.cos(ph), -0.45);
  p.torsoX = 0.04;
  p.headX = -0.15;
  return p;
};
/** Flach auf dem Rücken, Arme und Beine ausgestreckt, Kinn hoch */
const backFlat = (time: number): DummyPose => {
  const p = base();
  const scull = Math.sin(time * 1.5);
  p.pitch = -1.47 + Math.sin(time * 0.9) * 0.025;
  p.armL = L3(0.05, 1.42 + 0.07 * scull, -0.12);
  p.armR = L3(0.05, -1.42 - 0.07 * scull, -0.12);
  p.legL = L3(0.02, 0.3, 0.05);
  p.legR = L3(0.02, -0.3, 0.05);
  p.torsoX = 0.02;
  p.headX = -0.42;
  p.chest = 0.25 + 0.25 * Math.sin(time * 1.2);
  return p;
};
/** Aufrecht am Rand: beide Hände liegen oben auf der Mauerkante */
const edgeGrip = (time: number): DummyPose => {
  const p = treadPose(time, 0.4);
  p.armL = L3(-2.5, 0.22, -0.32);
  p.armR = L3(-2.5, -0.22, -0.32);
  p.torsoX = 0.12;
  p.headX = 0.05;
  return p;
};

const moatPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  switch (motion) {
    case 'cross': {
      // vorsichtig gehen, Arme leicht zur Seite (Gleichgewicht auf der Brücke)
      const p = base();
      const ph = time * TAU * Math.max(0.7, speed * 0.62);
      const s = Math.sin(ph);
      p.legL = L3(-0.36 * s, 0.04, 0.45 * Math.max(0, Math.sin(ph + 1.2)));
      p.legR = L3(0.36 * s, -0.04, 0.45 * Math.max(0, Math.sin(ph + 1.2 + Math.PI)));
      p.armL = L3(0.2 * s, 0.42, -0.35);
      p.armR = L3(-0.2 * s, -0.42, -0.35);
      p.hipY = 0.97 - 0.025 * Math.abs(Math.cos(ph));
      p.torsoX = 0.08;
      p.torsoY = 0.05 * s;
      p.headX = 0.2;
      return p;
    }
    case 'slip': {
      // Fuß rutscht weg (0–0,35 s), dann fällt er mit rudernden Armen
      const k = easeInOut(clamp(time / 0.35));
      const p = base();
      p.legR = L3(-0.95 * k, -0.08, 0.15);
      p.legL = L3(0.15 * k, 0.1, 0.55 * k);
      p.torsoX = -0.4 * k;
      p.headX = -0.35 * k;
      p.hipY = 0.98 - 0.1 * k;
      const w = time * 15;
      p.armL = L3(-0.6 * k + 0.5 * Math.sin(w) * k, 0.2 + 1.9 * k + 0.35 * Math.cos(w) * k, -0.3);
      p.armR = L3(-0.6 * k - 0.5 * Math.sin(w + 1) * k, -0.2 - 1.9 * k - 0.35 * Math.cos(w + 1) * k, -0.3);
      if (time > 0.35) {
        const f = easeInOut(clamp((time - 0.35) / 0.3));
        const b = Math.sin(time * 11);
        p.legL = L3(-0.6 - 0.4 * b * f, 0.12, 0.9 + 0.4 * b);
        p.legR = L3(-0.9 + 0.4 * b * f, -0.12, 0.6 - 0.3 * b);
        p.torsoZ = 0.12 * f;
      }
      return p;
    }
    case 'gasp': {
      // aufrecht im Wasser, schnappt schnell nach Luft: Brustkorb hebt sich, Kopf nach hinten, Schultern zucken hoch
      const p = treadPose(time, 1.2);
      const br = Math.pow((Math.sin(time * TAU * 1.5) + 1) / 2, 1.6);
      p.chest = br;
      p.torsoX = -0.1 - 0.12 * br;
      p.headX = -0.38 - 0.16 * br;
      const fl = Math.sin(time * 9.5);
      p.armL.sz += 0.25 * fl;
      p.armR.sz -= 0.25 * fl;
      p.armL.sx -= 0.25 * br;
      p.armR.sx -= 0.25 * br;
      return p;
    }
    case 'crawl': {
      // hektisch kraulen: Bauchlage, Arme kreisen schnell abwechselnd über Wasser, Kopf wirft hin und her
      const q = base();
      const cyc = 0.62;
      const th = (time / cyc) * TAU;
      q.pitch = 1.32;
      q.hipY = 0.98;
      q.torsoX = -0.18;
      q.torsoY = 0.32 * Math.sin(th);
      q.headX = -0.75;
      q.headY = 0.55 * Math.sin(th + 0.4);
      const arm = (off: number, side: 1 | -1): Limb => {
        const a = th + off;
        const sx = -Math.PI + (a % TAU);
        const rec = Math.max(0, Math.sin(a - Math.PI));
        return L3(sx, side * (0.18 + 0.35 * rec), -0.15 - 0.7 * rec);
      };
      q.armL = arm(0, 1);
      q.armR = arm(Math.PI, -1);
      const kick = Math.sin(time * TAU * 3.2);
      q.legL = L3(0.3 * kick, 0.1, 0.35 + 0.3 * Math.max(0, kick));
      q.legR = L3(-0.3 * kick, -0.1, 0.35 + 0.3 * Math.max(0, -kick));
      return q;
    }
    case 'tug': {
      // im Wasser an der Jacke zerren: rechte Hand reißt am linken Ärmel, Oberkörper dreht ruckartig
      const p = treadPose(time, 0.7);
      const j = Math.sin(time * TAU * 1.3);
      const jerk = Math.sign(j) * Math.pow(Math.abs(j), 0.4);
      p.armL = L3(-0.55 + 0.15 * jerk, 0.55 + 0.25 * jerk, -0.5);
      p.armR = L3(-1.2 - 0.1 * jerk, 0.45 - 0.3 * jerk, -1.15 + 0.25 * jerk);
      p.torsoY = 0.28 * jerk;
      p.torsoX = 0.18;
      p.headX = 0.42;
      p.headY = 0.25 * jerk;
      p.legL.bend += 0.25 * jerk;
      p.legR.bend -= 0.25 * jerk;
      return p;
    }
    case 'backfloat': {
      // legt sich in ca. 1,2 s zurück, dann ruhig treiben
      const flat = backFlat(time);
      if (time >= 1.2) return flat;
      return mix(treadPose(time, 0.6), flat, easeInOut(time / 1.2));
    }
    case 'backswim': {
      // ruhig in Rückenlage schwimmen: Arme gleiten an den Seiten hoch, strecken sich aus, ziehen zum Körper (Kopf voraus)
      const p = backFlat(time);
      const u = (time / 2.2) % 1;
      let sz: number;
      let bend: number;
      if (u < 0.45) {
        const k = easeInOut(u / 0.45);
        sz = 0.25 + 1.0 * k;
        bend = -1.2 * Math.sin(Math.PI * k);
      } else if (u < 0.55) {
        sz = 1.25 + 0.4 * easeInOut((u - 0.45) / 0.1);
        bend = 0;
      } else {
        sz = 1.65 - 1.4 * easeInOut((u - 0.55) / 0.45);
        bend = -0.1;
      }
      p.armL = L3(0.05, sz, bend);
      p.armR = L3(0.05, -sz, bend);
      const kick = Math.sin(u * TAU - 1.0);
      const kk = Math.max(0, kick);
      p.legL = L3(-0.35 * kk, 0.15 + 0.35 * kk, 1.3 * kk);
      p.legR = L3(-0.35 * kk, -0.15 - 0.35 * kk, 1.3 * kk);
      return p;
    }
    case 'edgehold':
    case 'edgewave': {
      // aus der Rückenlage aufrichten (ca. 1 s) und am Rand festhalten; "edgewave": rechts um Hilfe winken
      const hold = edgeGrip(time);
      if (motion === 'edgewave') {
        const k = easeInOut(clamp((time - 1.0) / 0.5));
        const w = Math.sin(time * 8.5);
        hold.armR = L3(-0.35 * k - 2.5 * (1 - k), -0.22 - 2.35 * k + 0.25 * w * k, -0.25);
        hold.foreZ = (-0.35 + 0.45 * w) * k;
        hold.torsoZ = 0.05 * k;
        hold.headX = 0.05 - 0.15 * k;
      }
      if (time >= 1.0) return hold;
      return mix(backFlat(time), hold, easeInOut(time / 1.0));
    }
  }
  return null;
};

// ---------- Erste Hilfe (Zombie-Biss) ----------
// Bissstelle: linker Unterarm, Oberseite. Haltungen mit Python-Vorwärtsrechnung abgestimmt:
// PRESENT_L = linker Unterarm waagerecht vor dem Körper (Mitte ca. 0,25 m vor, 1,2 m hoch), Oberseite zeigt nach oben.
const PRESENT_L = (): Limb => L3(-0.35, -0.25, -1.2);
/** rechte Hand liegt auf der Bissstelle */
const HOLD_R = (): Limb => L3(-0.4, 0.95, -0.65);
/** rechte Hand ca. 20 cm über der Bissstelle (Sprühen, Pflaster/Kompresse bereithalten) */
const ABOVE_R = (): Limb => L3(-0.3, 1.25, -1.05);
/** Unterarm unter dem Wasserhahn (Oberkörper 0,3 nach vorn gebeugt) */
const SINK_L = (): Limb => L3(-0.5, -0.2, -1.35);
const mixLimb = (a: Limb, b: Limb, k: number): Limb => ({sx: lerpN(a.sx, b.sx, k), sz: lerpN(a.sz, b.sz, k), bend: lerpN(a.bend, b.bend, k)});

/** Steht und hält den gebissenen linken Unterarm mit der rechten Hand, Blick zur Bissstelle */
const armHoldPose = (time: number): DummyPose => {
  const p = base();
  const breathe = Math.sin(time * 2.2) * 0.012;
  p.armL = PRESENT_L();
  p.armR = HOLD_R();
  p.torsoX = 0.12 + breathe;
  p.torsoY = 0.1;
  p.headX = 0.5;
  p.headY = 0.28 + Math.sin(time * 0.9) * 0.04;
  p.legL = L3(0, 0.07, 0.04);
  p.legR = L3(0, -0.07, 0.04);
  return p;
};

/** Sitzen auf Stuhl/Sofa: Sitzfläche 0,45 m hoch, Füße auf dem Boden, Hände auf den Oberschenkeln */
const chairSit = (time: number): DummyPose => {
  const p = base();
  p.hipY = 0.56;
  p.legL = L3(-1.57, 0.08, 1.5);
  p.legR = L3(-1.57, -0.08, 1.5);
  p.torsoX = -0.1 + Math.sin(time * 2.2) * 0.01;
  p.headX = 0.08;
  p.armL = L3(-0.62, 0.04, -0.75);
  p.armR = L3(-0.62, -0.04, -0.75);
  return p;
};

/** Sprühstöße: 0 … 1 (drei kurze Stöße ab 0,5 s) */
const sprayPulses = (time: number) => {
  let m = 0;
  for (const s of [0.5, 1.15, 1.8]) {
    const u = (time - s) / 0.4;
    if (u > 0 && u < 1) m = Math.max(m, Math.sin(Math.PI * u));
  }
  return m;
};

const firstAidPose = (motion: Motion, time: number, _speed: number): DummyPose | null => {
  switch (motion) {
    case 'armflinch': {
      // gebissen: Arm zurückreißen (0–0,15 s), Zittern, dann Unterarm halten und hinschauen
      const yank = base();
      yank.hipY = 1.02;
      yank.armL = L3(-1.1, 0.55, -1.9);
      yank.armR = L3(-0.3, -0.45, -0.5);
      yank.torsoX = -0.18;
      yank.torsoY = 0.25;
      yank.headX = -0.15;
      yank.headY = 0.3;
      if (time < 0.15) return mix(base(), yank, easeInOut(time / 0.15));
      const shake = Math.sin(time * 40) * 0.05 * Math.max(0, 1 - (time - 0.15) / 0.5);
      if (time < 0.3) {
        yank.torsoX += shake;
        return yank;
      }
      const q = mix(yank, armHoldPose(time), easeInOut(clamp((time - 0.3) / 0.55)));
      q.torsoX += shake;
      return q;
    }
    case 'armhold':
      return armHoldPose(time);
    case 'armlook': {
      // steht, hält den linken Unterarm vor sich und schaut auf die Bissstelle (rechte Hand locker unten)
      const q = armHoldPose(time);
      q.armR = L3(-0.15, -0.12, -0.3);
      q.torsoY = 0.05;
      return q;
    }
    case 'applyplaster': {
      // Pflaster über die Bissstelle (bis 0,45 s), aufdrücken (bis 0,85 s), glattstreichen, Arm sinken lassen (ab 1,5 s)
      const hold = armHoldPose(time);
      const above = armHoldPose(time);
      above.armR = ABOVE_R();
      let q: DummyPose;
      if (time < 0.45) q = mix(hold, above, easeInOut(time / 0.45));
      else if (time < 0.85) q = mix(above, hold, easeInOut((time - 0.45) / 0.4));
      else if (time < 1.5) {
        q = hold;
        const st = Math.sin((time - 0.85) * TAU * 2.3);
        q.armR = L3(-0.4 - 0.08 * st, 0.95, -0.65 + 0.12 * st);
      } else {
        const end = base();
        end.torsoX = -0.03;
        end.headX = 0.05;
        end.armL = L3(-0.2, 0.12, -0.5);
        q = mix(hold, end, easeInOut(clamp((time - 1.5) / 0.5)));
      }
      q.item = time < 0.85 ? 'plaster' : '';
      return q;
    }
    case 'couchsit':
    case 'chairsit':
      return chairSit(time);
    case 'couchwait': {
      // sitzt zurückgelehnt auf dem Sofa, wartet: trommelt mit den Fingern, schaut abwechselnd zur Uhr und zum Arm
      const q = chairSit(time);
      q.torsoX = -0.24 + Math.sin(time * 1.6) * 0.012;
      q.armL = L3(-0.95, -0.05, -0.75);
      q.armR = L3(-0.55, -0.06, -0.78 + 0.07 * Math.max(0, Math.sin(time * 15)));
      const look = (Math.sin(time * 0.75) + 1) / 2;
      q.headY = lerpN(-0.45, 0.3, look);
      q.headX = lerpN(-0.05, 0.45, look);
      q.chest = 0.3 * Math.max(0, Math.sin(time * 0.5));
      return q;
    }
    case 'showpass': {
      // sitzt und hält mit rechts den Impfpass nach vorn (zeigt ihn dem Arzt)
      const q = chairSit(time);
      const k = easeInOut(clamp(time / 0.6));
      q.armR = mixLimb(q.armR, L3(-1.05, 0.25, -0.55), k);
      q.armL = L3(-0.75, 0.0, -0.9);
      q.torsoX = -0.05 + 0.08 * k;
      q.headX = 0.12 + Math.sin(time * 1.4) * 0.03;
      q.item = 'pass';
      return q;
    }
    case 'chairnod': {
      // sitzt, nickt zustimmend und erklärt mit der rechten Hand (z. B. Arzt)
      const q = chairSit(time);
      q.torsoX = 0.05;
      q.headX = 0.1 + 0.13 * Math.max(0, Math.sin(time * 5.2)) * (Math.sin(time * 0.9) > -0.3 ? 1 : 0);
      q.armR = L3(-0.9 + 0.12 * Math.sin(time * 2.1), -0.15, -1.1 + 0.15 * Math.sin(time * 2.6));
      q.foreZ = 0.2 * Math.sin(time * 2.1);
      return q;
    }
    case 'rinse': {
      // vorgebeugt am Waschbecken, linker Unterarm unter dem Wasserstrahl, rechte Hand spült/reibt sanft
      const q = base();
      const k = easeInOut(clamp(time / 0.6));
      q.torsoX = 0.3 * k;
      q.hipY = 0.97;
      q.legL = L3(-0.08, 0.08, 0.1);
      q.legR = L3(0.04, -0.08, 0.06);
      q.armL = mixLimb(base().armL, SINK_L(), k);
      const r = (Math.sin(time * 5.5) + 1) / 2;
      q.armR = mixLimb(base().armR, L3(lerpN(-0.6, -0.3, r), lerpN(1.0, 1.1, r), -0.6), k);
      q.headX = 0.55 * k;
      q.headY = 0.15 * k;
      return q;
    }
    case 'disinfect': {
      // hält den Unterarm vor sich, sprüht mit rechts drei Stöße Desinfektionsspray auf die Bissstelle
      const q = armHoldPose(time);
      const k = easeInOut(clamp(time / 0.4));
      q.armR = mixLimb(HOLD_R(), ABOVE_R(), k);
      q.armR.bend += 0.05 * sprayPulses(time);
      q.item = 'spray';
      q.mist = sprayPulses(time);
      return q;
    }
    case 'compress': {
      // Kompresse auflegen (bis 0,9 s), mit Mullbinde umwickeln (bis 2,4 s), andrücken
      const q = armHoldPose(time);
      if (time < 0.45) q.armR = mixLimb(HOLD_R(), ABOVE_R(), easeInOut(time / 0.45));
      else if (time < 0.9) q.armR = mixLimb(ABOVE_R(), HOLD_R(), easeInOut((time - 0.45) / 0.45));
      else if (time < 2.4) {
        const ph = (time - 0.9) * TAU * 1.4;
        q.armR = L3(-0.42, 0.95 + 0.22 * Math.cos(ph), -0.7 - 0.3 * Math.sin(ph));
      } else q.armR = HOLD_R();
      q.item = time < 0.9 ? 'compress' : '';
      return q;
    }
  }
  return null;
};

/** Berechnet die Körperhaltung für eine Bewegung. time = Sekunden seit Bewegungsbeginn. */
// ---------- Feuer (Weihnachtsbaum-Brand) ----------
/** Arme abwehrend/erschrocken vor Brust und Gesicht */
const shieldArms = (p: DummyPose, k: number, jit = 0) => {
  p.armL = L3(-1.35 * k + jit, 0.1 + 0.35 * k, -0.15 - 1.25 * k);
  p.armR = L3(-1.35 * k - jit, -0.1 - 0.35 * k, -0.15 - 1.25 * k);
};

const firePose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'recoil': {
      // Zusammenzucken (0–0,25 s), dann mit abwehrenden Armen rückwärts weichen (Weg über Zeitpunkte)
      const p = base();
      const jolt = time < 0.18 ? easeInOut(time / 0.18) : 1 - 0.5 * easeInOut(clamp((time - 0.18) / 0.5));
      const k = easeInOut(clamp(time / 0.3));
      const moving = speed > 0.05 ? 1 : 0;
      const ph = time * TAU * 0.9;
      const s = Math.sin(ph) * moving;
      p.legL = L3(0.3 * s, 0.06, 0.35 * Math.max(0, s));
      p.legR = L3(-0.3 * s, -0.06, 0.35 * Math.max(0, -s));
      p.hipY = 0.97 - 0.02 * Math.abs(s) + 0.03 * jolt * (time < 0.4 ? 1 : 0);
      p.torsoX = -0.22 * jolt - 0.08 * k;
      p.headX = -0.25 * jolt - 0.05 * k;
      shieldArms(p, k, Math.sin(time * 17) * 0.05 * Math.max(0, 1 - time / 1.2));
      return p;
    }
    case 'runbucket': {
      // rennen, Eimer mit beiden Händen vor dem Bauch
      const p = dummyPose('run', time, speed);
      p.armL = L3(-0.55 + 0.06 * Math.sin(time * 9), -0.18, -1.05);
      p.armR = L3(-0.55 + 0.06 * Math.sin(time * 9), 0.18, -1.05);
      p.torsoX = 0.22;
      p.headX = -0.05;
      p.both = 'bucket';
      return p;
    }
    case 'pullgift': {
      // kniet, greift unter den Baum, zieht ein Geschenk heraus, legt es zur Seite – wiederholt sich (1,8 s)
      const kneel = kneelPose();
      kneel.torsoX = 0.6;
      kneel.headX = -0.15;
      if (time < 0.7) {
        const st = base();
        return mix(st, kneel, easeInOut(time / 0.7));
      }
      const u = ((time - 0.7) % 1.8) / 1.8;
      const reach = L3(-1.45, 0.12, -0.1);
      const reachR = L3(-1.45, -0.12, -0.1);
      const pull = L3(-0.75, 0.15, -0.85);
      const pullR = L3(-0.75, -0.15, -0.85);
      const side = L3(-0.6, 0.55, -0.6);
      const sideR = L3(-0.75, 0.1, -0.7);
      let a: [Limb, Limb];
      let torso = 0.6;
      if (u < 0.3) {
        const k = easeInOut(u / 0.3);
        a = [mixLimb(pull, reach, k), mixLimb(pullR, reachR, k)];
        torso = 0.6 + 0.35 * k;
        kneel.both = '';
      } else if (u < 0.65) {
        const k = easeInOut((u - 0.3) / 0.35);
        a = [mixLimb(reach, pull, k), mixLimb(reachR, pullR, k)];
        torso = 0.95 - 0.45 * k;
        kneel.both = 'gift';
      } else if (u < 0.85) {
        const k = easeInOut((u - 0.65) / 0.2);
        a = [mixLimb(pull, side, k), mixLimb(pullR, sideR, k)];
        torso = 0.5;
        kneel.torsoY = 0.45 * k;
        kneel.both = 'gift';
      } else {
        const k = easeInOut((u - 0.85) / 0.15);
        a = [mixLimb(side, pull, k), mixLimb(sideR, pullR, k)];
        kneel.torsoY = 0.45 * (1 - k);
        kneel.both = '';
      }
      kneel.armL = a[0];
      kneel.armR = a[1];
      kneel.torsoX = torso;
      kneel.headX = -0.2 + Math.sin(time * 5) * 0.04;
      return kneel;
    }
    case 'closedoor': {
      // rechte Hand greift den Griff vorne rechts (0–0,4 s), zieht die Tür zu (bis 1,2 s), lässt los
      const p = base();
      const reach = L3(-1.45, -0.25, -0.15);
      const pulled = L3(-0.9, -0.05, -0.95);
      let r: Limb;
      if (time < 0.4) r = mixLimb(p.armR, reach, easeInOut(time / 0.4));
      else if (time < 1.2) r = mixLimb(reach, pulled, easeInOut((time - 0.4) / 0.8));
      else r = mixLimb(pulled, base().armR, easeInOut(clamp((time - 1.2) / 0.5)));
      p.armR = r;
      const lean = time < 0.4 ? easeInOut(time / 0.4) : time < 1.2 ? 1 - 0.6 * easeInOut((time - 0.4) / 0.8) : 0.4 * (1 - easeInOut(clamp((time - 1.2) / 0.5)));
      p.torsoX = 0.15 * lean + breathe;
      p.torsoY = -0.15 * lean;
      p.headX = 0.1 * lean;
      p.legR = L3(-0.25 * lean, -0.05, 0.1 * lean);
      return p;
    }
    case 'callwave': {
      // Handy rechts am Ohr, links groß winken
      const p = gardenPose('call', time, speed)!;
      const k = easeInOut(clamp((time - 0.2) / 0.5));
      p.armL = L3(-0.3 * k, 0.1 + 2.4 * k + Math.sin(time * 8) * 0.35 * k, -0.25 - 0.2 * Math.sin(time * 8 + 0.8) * k);
      p.torsoZ = -0.06 * k;
      return p;
    }
  }
  return null;
};

// ---------- Strom (Zitteraal) ----------
/**
 * Bewegungen für Strom-Szenen:
 *  - stuck:      hängt mit der rechten Hand fest (Arm gestreckt nach vorn, ca. 1,15 m hoch), linker Arm zappelt,
 *                lehnt sich leicht zurück. Zittern + Blitze kommen über den Wert "zap".
 *  - grabarms:   greift von hinten mit beiden Händen nach vorn (Oberarme der Person vor ihm, 0–0,45 s), zieht dann
 *  - towelswing: nasses Handtuch rechts: ausholen (0–0,45 s), Schlag nach vorn (bis 0,7 s, Treffer ca. 1,2 m hoch)
 *  - switchoff:  rechte Hand zum Schalter vorn (0–0,45 s, ca. 1,39 m hoch, 0,67 m vor ihm, 0,28 m rechts), nach unten
 *                drücken (bis 0,7 s, auf ca. 1,30 m), loslassen ab 1,0 s
 *  - broompush:  Besen mit beiden Händen waagrecht nach vorn, schiebt (Stoß alle 1,4 s)
 *  - kneelcall:  kniet (in 0,7 s), Handy rechts am Ohr, linke Hand vorn unten (z. B. auf der Schulter der Person)
 */
const stromPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'stuck': {
      const p = base();
      p.armR = L3(-1.05 + Math.sin(time * 5) * 0.02, -0.06, -0.05);
      p.armL = L3(-0.5 + Math.sin(time * 6.3) * 0.35, 0.75 + Math.sin(time * 4.1) * 0.35, -0.7 + Math.sin(time * 5.2) * 0.3);
      p.torsoX = -0.06;
      p.torsoY = -0.12;
      p.headX = -0.22 + Math.sin(time * 3.3) * 0.06;
      p.headY = 0.1;
      p.hipY = 0.95;
      p.legL = L3(0.12, 0.08, 0.15);
      p.legR = L3(-0.08, -0.08, 0.12);
      return p;
    }
    case 'grabarms': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      const pull = easeInOut(clamp((time - 0.45) / 0.5));
      p.armL = mixLimb(p.armL, L3(-1.1 + 0.1 * pull, -0.1, -0.4 - 0.25 * pull), k);
      p.armR = mixLimb(p.armR, L3(-1.1 + 0.1 * pull, 0.1, -0.4 - 0.25 * pull), k);
      p.torsoX = 0.12 * k - 0.22 * pull + breathe;
      p.headX = -0.05 * k;
      p.legL = L3(-0.25 * k + 0.1 * pull, 0.06, 0.1);
      p.legR = L3(0.3 * pull, -0.06, 0.2 * pull);
      p.hipY = 0.98 - 0.04 * pull;
      return p;
    }
    case 'towelswing': {
      const p = base();
      p.item = 'towel';
      const rest = L3(-0.35, -0.1, -0.6);
      const wind = L3(-3.35, -0.12, -0.55);
      const hit = L3(-1.6, -0.02, -0.08);
      let r: Limb;
      let twist = 0;
      let lean = 0;
      if (time < 0.45) {
        const k = easeInOut(time / 0.45);
        r = mixLimb(rest, wind, k);
        twist = -0.35 * k;
        lean = -0.1 * k;
      } else if (time < 0.7) {
        const k = easeInOut((time - 0.45) / 0.25);
        r = mixLimb(wind, hit, k);
        twist = -0.35 + 0.5 * k;
        lean = -0.1 + 0.32 * k;
      } else {
        r = hit;
        twist = 0.15;
        lean = 0.22;
      }
      p.armR = r;
      p.armL = L3(-0.7, 0.25, -0.5);
      p.torsoY = twist;
      p.torsoX = lean;
      p.headX = 0.1;
      const step = easeInOut(clamp((time - 0.4) / 0.3));
      p.legR = L3(-0.35 * step, -0.05, 0.1 * step);
      p.legL = L3(0.2 * step, 0.05, 0.05);
      p.hipY = 0.98 - 0.03 * step;
      return p;
    }
    case 'switchoff': {
      const p = base();
      const reach = L3(-1.45, -0.02, -0.12);
      const down = L3(-1.33, -0.02, -0.12);
      let r: Limb;
      if (time < 0.45) r = mixLimb(p.armR, reach, easeInOut(time / 0.45));
      else if (time < 0.7) r = mixLimb(reach, down, easeInOut((time - 0.45) / 0.25));
      else if (time < 1.0) r = down;
      else r = mixLimb(down, base().armR, easeInOut(clamp((time - 1.0) / 0.4)));
      p.armR = r;
      const lean = time < 1.0 ? easeInOut(clamp(time / 0.45)) : 1 - easeInOut(clamp((time - 1.0) / 0.4));
      p.torsoX = 0.08 * lean + breathe;
      p.headX = -0.18 * lean;
      return p;
    }
    case 'broompush': {
      const p = base();
      p.both = 'broom';
      const k = easeInOut(clamp(time / 0.4));
      const ph = Math.max(0, time - 0.4);
      const push = 0.5 - 0.5 * Math.cos((ph / 1.4) * TAU);
      p.armL = mixLimb(p.armL, L3(-1.15 - 0.25 * push, -0.05, -0.35 + 0.25 * push), k);
      p.armR = mixLimb(p.armR, L3(-0.55 - 0.25 * push, 0.2, -1.05 + 0.3 * push), k);
      p.torsoX = (0.12 + 0.1 * push) * k;
      p.legL = L3(-0.3 * k, 0.06, 0.12 * k);
      p.legR = L3(0.25 * k, -0.06, 0.05);
      p.hipY = 0.98 - 0.04 * k;
      return p;
    }
    case 'kneelcall': {
      const kneel = kneelPose();
      kneel.torsoX = 0.18;
      kneel.headX = 0.05;
      const st = base();
      const k = easeInOut(clamp(time / 0.7));
      const p = mix(st, kneel, k);
      const c = easeInOut(clamp((time - 0.6) / 0.6));
      p.armR = L3(-2.0 * c - 0.3 * (1 - c), -0.1 + 0.4 * c, -0.15 - 2.15 * c);
      p.smartphone = c > 0.15;
      p.armL = L3(-1.0 * k + Math.sin(time * 1.7) * 0.04, 0.12, -0.35 * k);
      p.headY = 0.12 * c;
      p.headX = 0.1 * c + Math.sin(time * 1.6) * 0.03 + 0.05;
      return p;
    }
  }
  return null;
};

// ---------- Zahnunfall (Känguru) ----------
/** Punkt (im Dummy-System: Ursprung am Boden, +z = vorn) → Oberkörper-System der Haltung */
const torsoLocal = (p: DummyPose, v: THREE.Vector3) =>
  v
    .clone()
    .applyEuler(new THREE.Euler(-p.pitch, 0, 0))
    .sub(new THREE.Vector3(0, p.hipY + 0.06, 0))
    .applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(p.torsoX, p.torsoY, p.torsoZ)).invert());

/**
 * Arm so ausrichten, dass die Hand (along = Abstand ab Ellbogen, 0,33 = Handmitte) den Punkt target trifft.
 * target im Dummy-System (Ursprung am Boden zwischen den Füßen, +z = vorn, rechte Hand liegt bei −x).
 * Zwei-Gelenk-Rechnung: Ellbogen zeigt in Richtung "pole" (Oberkörper-System, Standard: unten, leicht außen + hinten).
 * Ergebnis: Oberarm (sx, sz), Ellbogen (bend) und seitliche Unterarm-Drehung (foreZ).
 */
const reach = (p: DummyPose, side: 1 | -1, target: [number, number, number], along = 0.33, pole: [number, number, number] = [0.45, -1, -0.35]): {limb: Limb; fz: number} => {
  const T = torsoLocal(p, new THREE.Vector3(...target));
  const S = new THREE.Vector3(0.27 * side, 0.44, 0);
  const a = 0.31;
  const b = along;
  const d0 = T.clone().sub(S);
  const d = Math.min(Math.max(d0.length(), Math.abs(a - b) + 0.01), (a + b) * 0.999);
  const n = d0.normalize();
  const pv = new THREE.Vector3(pole[0] * side, pole[1], pole[2]);
  const perp = pv.sub(n.clone().multiplyScalar(pv.dot(n))).normalize();
  const ca = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const al = Math.acos(ca);
  const E = S.clone().add(n.clone().multiplyScalar(a * Math.cos(al))).add(perp.clone().multiplyScalar(a * Math.sin(al)));
  const H = S.clone().add(n.clone().multiplyScalar(d));
  const u = E.clone().sub(S).normalize();
  const sz = Math.asin(clamp(u.x, -1, 1));
  const sx = Math.atan2(-u.z, -u.y);
  const f = H.clone().sub(E).normalize();
  // Unterarm-Richtung ins Oberarm-System (R = Rx(sx)·Rz(sz) → R⁻¹ = Rz(−sz)·Rx(−sx))
  const fl = f.applyEuler(new THREE.Euler(-sx, 0, 0)).applyEuler(new THREE.Euler(0, 0, -sz));
  const fz = Math.asin(clamp(fl.x, -1, 1));
  const bend = Math.atan2(-fl.z, -fl.y);
  return {limb: {sx, sz, bend}, fz};
};
/** Rechte Hand an einen Punkt (setzt armR + foreZ) */
const reachR = (p: DummyPose, target: [number, number, number], along = 0.33, pole?: [number, number, number]) => {
  const r = reach(p, -1, target, along, pole);
  p.armR = r.limb;
  p.foreZ = r.fz;
};
/** Linke Hand an einen Punkt (setzt armL + foreZL) */
const reachL = (p: DummyPose, target: [number, number, number], along = 0.33, pole?: [number, number, number]) => {
  const r = reach(p, 1, target, along, pole);
  p.armL = r.limb;
  p.foreZL = r.fz;
};

/**
 *  - boxguard:    Boxhaltung, Fäuste vor dem Gesicht, wippt
 *  - hitstagger:  getroffen: Kopf fliegt zurück (0–0,25 s), Arme fliegen auseinander, taumelt (Weg über Zeitpunkte),
 *                 ab ca. 1,4 s benommen wie "dazed"
 *  - dazed:       benommen stehen, schwankt, linke Hand am Mund
 *  - searchkneel: hinknien (0,7 s), mit beiden Händen im Gras suchen, Kopf schaut hin und her
 *  - pickcrown:   kniet; rechte Hand greift den Zahn ca. 0,5 m vor ihm am Boden an der Krone (bis 0,9 s),
 *                 hebt ihn vor die Augen (bis 1,7 s, Zahn ca. 0,35 m vor ihm auf 1,05 m Höhe)
 *  - holdtooth:   steht und hält den Zahn mit spitzen Fingern vor sich (ca. 0,35 m vor ihm, 1,3 m hoch)
 *  - rinsetooth:  vorgebeugt, beide Hände unter dem Wasserhahn (Hände ca. 0,45 m vor ihm auf 0,85 m Höhe), reibt den Zahn
 *  - wraptooth:   linke Hand hält das Taschentuch (0,33 m vor ihm, 1,0 m hoch), rechte Hand faltet (Wert "wrap" am Dummy)
 *  - placetooth:  legt den Zahn ab: Ablagestelle 0,42 m vor ihm, 0,1 m rechts, 0,72 m hoch (Hand dort bei 0,7 s,
 *                 loslassen bei 0,8 s, zurück bis 1,3 s)
 *  - dentalsit:   halb liegend im Behandlungsstuhl (Sitz 0,5 m hoch, Lehne nach hinten), Hände auf dem Bauch
 */
export const PLACE_SPOT: [number, number, number] = [-0.1, 0.72, 0.42];
const zahnPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'boxguard': {
      const p = base();
      const b = Math.abs(Math.sin(time * 4.6));
      p.hipY = 0.93 - 0.025 * b;
      p.torsoX = 0.12 + breathe;
      p.torsoY = 0.12;
      p.headX = 0.12;
      p.legL = L3(-0.28, 0.08, 0.3);
      p.legR = L3(0.2, -0.08, 0.28);
      const jab = 0.03 * Math.sin(time * 3);
      reachL(p, [0.12, 1.5 + jab, 0.36 + jab], 0.28, [0.6, -1, 0.1]);
      reachR(p, [-0.1, 1.42 - jab, 0.28], 0.28, [0.6, -1, 0.1]);
      return p;
    }
    case 'hitstagger': {
      const p = base();
      const hit = easeInOut(clamp(time / 0.22));
      const rec = easeInOut(clamp((time - 0.5) / 0.9));
      const k = hit * (1 - rec);
      p.headX = -0.75 * k + 0.15 * rec;
      p.headY = 0.3 * k;
      p.torsoX = -0.38 * k + 0.08 * rec;
      p.torsoZ = 0.12 * k + Math.sin(time * 5) * 0.06 * (1 - rec * 0.5);
      p.armL = mixLimb(L3(-0.6, 0.9, -0.6), L3(-1.0, -0.45, -2.3), rec);
      p.armR = mixLimb(L3(-0.4, -1.0, -0.4), L3(0, -0.12, -0.25), rec);
      const step = Math.sin(time * 9) * (1 - rec);
      p.legL = L3(0.35 * step, 0.1, 0.25 * Math.max(0, step));
      p.legR = L3(-0.35 * step, -0.1, 0.25 * Math.max(0, -step));
      p.hipY = 0.96 - 0.04 * k;
      if (time > 1.4) return mix(p, zahnPose('dazed', time - 1.4)!, easeInOut(clamp((time - 1.4) / 0.4)));
      return p;
    }
    case 'dazed': {
      const p = base();
      p.torsoZ = Math.sin(time * 1.6) * 0.07;
      p.torsoX = 0.06 + Math.sin(time * 1.1) * 0.03;
      p.headX = 0.18 + Math.sin(time * 1.3) * 0.06;
      p.headY = Math.sin(time * 0.9) * 0.2;
      p.headY += 0;
      reachL(p, [0.13, 1.64, 0.1], 0.3, [0.8, -1, 0]);
      p.armR = L3(0, -0.12, -0.25 + Math.sin(time * 1.6) * 0.1);
      p.legL = L3(0.05, 0.12, 0.05);
      p.legR = L3(-0.05, -0.12, 0.08);
      p.hipY = 0.97;
      return p;
    }
    case 'searchkneel': {
      const kneel = kneelPose();
      kneel.torsoX = 0.75;
      const k = easeInOut(clamp(time / 0.7));
      const p = mix(base(), kneel, k);
      const s = Math.max(0, time - 0.6);
      const sw = Math.sin(s * 3.2);
      p.armL = mixLimb(p.armL, L3(-0.95 + 0.15 * sw, 0.15 + 0.25 * sw, -0.35), k);
      p.armR = mixLimb(p.armR, L3(-0.95 - 0.15 * sw, -0.15 + 0.25 * sw, -0.35), k);
      p.headY = 0.45 * Math.sin(s * 1.4) * k;
      p.headX = 0.35 * k;
      p.torsoY = 0.12 * Math.sin(s * 1.4) * k;
      return p;
    }
    case 'pickcrown': {
      const kneel = kneelPose();
      const k0 = easeInOut(clamp(time / 0.5));
      const up = easeInOut(clamp((time - 0.9) / 0.8));
      kneel.torsoX = 0.75 - 0.55 * up;
      kneel.headX = 0.45 - 0.05 * up;
      const p = mix(base(), kneel, k0);
      const ground: [number, number, number] = [-0.08, 0.06, 0.52];
      const eye: [number, number, number] = [-0.08, 1.1, 0.44];
      const g = easeInOut(clamp(time / 0.9));
      const rest: [number, number, number] = [-0.2, 0.55, 0.3];
      const lerp3 = (a: [number, number, number], b: [number, number, number], q: number) => a.map((v, i) => v + (b[i] - v) * q) as [number, number, number];
      reachR(p, time < 0.9 ? lerp3(rest, ground, g) : lerp3(ground, eye, up), 0.36);
      p.armL = L3(-0.75, 0.2, -0.5 - 0.6 * up);
      p.item = time > 0.85 ? 'tooth' : '';
      return p;
    }
    case 'holdtooth': {
      const p = base();
      p.torsoX = 0.04 + breathe;
      p.headX = 0.32;
      reachR(p, [-0.04, 1.3 + Math.sin(time * 1.5) * 0.01, 0.36], 0.36);
      p.armL = L3(-0.3, 0.12, -0.5);
      p.item = 'tooth';
      return p;
    }
    case 'rinsetooth': {
      const p = base();
      p.torsoX = 0.38 + breathe;
      p.headX = 0.35;
      p.hipY = 0.96;
      p.legL = L3(-0.08, 0.08, 0.06);
      p.legR = L3(0.1, -0.08, 0.08);
      const rub = Math.sin(time * 9) * 0.025;
      reachR(p, [-0.03 + rub, 0.86, 0.45], 0.36);
      reachL(p, [0.05 - rub, 0.84, 0.43], 0.33);
      p.item = 'tooth';
      return p;
    }
    case 'wraptooth': {
      const p = base();
      p.torsoX = 0.1 + breathe;
      p.headX = 0.4;
      reachL(p, [0.04, 1.0, 0.33], 0.36);
      const c = Math.min(1, time / 0.5);
      reachR(p, [-0.03 + Math.sin(time * 5) * 0.04 * c, 1.1 + Math.cos(time * 5) * 0.02 * c, 0.33], 0.36);
      p.item = 'tissue';
      return p;
    }
    case 'placetooth': {
      const p = base();
      const k = easeInOut(clamp(time / 0.7));
      const back = easeInOut(clamp((time - 0.85) / 0.45));
      const lean = k * (1 - back);
      p.torsoX = 0.42 * lean + breathe;
      p.headX = 0.25 + 0.2 * lean;
      p.hipY = 0.98 - 0.03 * lean;
      const start: [number, number, number] = [-0.04, 1.2, 0.33];
      const tgt: [number, number, number] = [PLACE_SPOT[0], PLACE_SPOT[1] + 0.05, PLACE_SPOT[2]];
      const mixT = (a: [number, number, number], b: [number, number, number], q: number) => a.map((v, i) => v + (b[i] - v) * q) as [number, number, number];
      reachR(p, mixT(start, tgt, lean), 0.36);
      p.armL = L3(-0.3, 0.12, -0.5);
      p.item = time < 0.8 ? 'tooth' : '';
      return p;
    }
    case 'dentalsit': {
      const p = base();
      p.hipY = 0.6;
      p.pitch = -0.55;
      p.legL = L3(-1.0, 0.06, 0.75);
      p.legR = L3(-1.0, -0.06, 0.75);
      p.torsoX = 0.1 + breathe * 0.5;
      p.headX = 0.08 + Math.sin(time * 0.8) * 0.03;
      p.armL = L3(-0.35, -0.12, -1.25);
      p.armR = L3(-0.35, 0.12, -1.25);
      return p;
    }
  }
  return null;
};


// ---------- Spülmaschinentab (Vergiftung) ----------
/**
 *  - tabstare:    erschrocken: zuckt zurück (0–0,3 s), hält den angebissenen Tab mit rechts vor sich (ca. 0,34 m vor ihm,
 *                 1,42 m hoch) und starrt darauf, linke Hand erschrocken erhoben, leichtes Zittern
 *  - fingermouth: führt die rechte Hand mit ausgestrecktem Finger bis kurz vor den Mund (bis 1,0 s) und zögert dort
 *                 (nur angedeutet – der Finger geht NICHT in den Mund), linke Hand am Bauch
 *  - drinkmilk:   hebt das Glas Milch zum Mund (bis 0,8 s), kippt es (0,8–1,4 s), Kopf nach hinten, trinkt (Glas leert sich bis 3,2 s)
 *  - spit:        beugt sich vor, hält mit rechts ein Blatt Küchenpapier vor den Mund (bis 0,6 s), spuckt bei 0,9 / 1,6 / 2,3 s
 *  - stowtabs:    steht links vor dem Oberschrank, hebt die Tab-Packung mit rechts hinein (0,24 m rechts, 0,5 m vor ihm, 1,68 m hoch,
 *                 Hand dort bei 0,9 s, loslassen bei 1,0 s), drückt die Tür zu (1,2–1,7 s), Hand runter bis 2,3 s
 */
const L3t = (sx: number, sz: number, bend: number): Limb => ({sx, sz, bend});
type P3 = [number, number, number];
const lerp3t = (a: P3, b: P3, q: number) => a.map((v, i) => v + (b[i] - v) * q) as P3;
const tabPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'tabstare': {
      const p = base();
      const jolt = easeInOut(clamp(time / 0.18)) * (1 - easeInOut(clamp((time - 0.25) / 0.6)));
      const tr = Math.sin(time * 31) * 0.004 + Math.sin(time * 23) * 0.003;
      p.torsoX = -0.04 - 0.12 * jolt + breathe;
      p.headX = 0.3 - 0.25 * jolt + Math.sin(time * 1.3) * 0.02;
      p.headY = Math.sin(time * 0.9) * 0.05;
      p.legL = L3t(-0.06, 0.08, 0.04);
      p.legR = L3t(0.06, -0.08, 0.04);
      reachR(p, [-0.03 + tr, 1.58 + tr + 0.05 * jolt, 0.44], 0.36);
      reachL(p, [0.2, 1.62 + 0.06 * jolt, 0.22], 0.3);
      p.item = 'tab';
      return p;
    }
    case 'fingermouth': {
      const p = base();
      const k = easeInOut(clamp(time / 1.0));
      const hes = time > 1.0 ? Math.sin((time - 1.0) * 4.5) * 0.012 : 0;
      p.torsoX = 0.03 + breathe;
      p.headX = -0.06 * k;
      const rest: P3 = [-0.22, 1.0, 0.12];
      const near: P3 = [-0.035, 1.68 + hes * 0.5, 0.27 + hes];
      reachR(p, lerp3t(rest, near, k), 0.33, [0.7, -1, -0.1]);
      reachL(p, [0.08, 1.12, 0.2], 0.33);
      p.item = k > 0.25 ? 'finger' : '';
      return p;
    }
    case 'drinkmilk': {
      const p = base();
      const up = easeInOut(clamp(time / 0.8));
      const tilt = easeInOut(clamp((time - 0.8) / 0.6));
      p.torsoX = -0.05 * tilt + breathe;
      p.headX = 0.15 * (1 - up) - 0.42 * tilt;
      const low: P3 = [-0.07, 1.2, 0.33];
      const mouth: P3 = [-0.03, 1.6 + 0.04 * tilt, 0.3 - 0.03 * tilt];
      reachR(p, lerp3t(low, mouth, up), 0.33);
      p.armL = L3t(-0.1, 0.12, -0.3);
      p.item = 'milk';
      p.cup = tilt;
      p.fill = 1 - 0.85 * clamp((time - 1.1) / 2.1);
      return p;
    }
    case 'spit': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      let pulse = 0;
      for (const s0 of [0.9, 1.6, 2.3]) {
        const d = time - s0;
        if (d > -0.15 && d < 0.35) pulse = Math.max(pulse, Math.sin(((d + 0.15) / 0.5) * Math.PI));
      }
      p.torsoX = 0.32 * k + 0.06 * pulse + breathe;
      p.headX = 0.3 * k + 0.16 * pulse;
      p.hipY = 0.98 - 0.02 * k;
      const mouth: P3 = [-0.02, 1.48 - 0.02 * pulse, 0.42 + 0.01 * pulse];
      reachR(p, lerp3t([-0.2, 1.0, 0.2], mouth, k), 0.36);
      reachL(p, lerp3t([0.2, 1.0, 0.2], [0.09, 1.44, 0.42], k), 0.33);
      p.item = 'paper';
      return p;
    }
    case 'stowtabs': {
      const p = base();
      const up = easeInOut(clamp(time / 0.9));
      const push = easeInOut(clamp((time - 1.15) / 0.55));
      const down = easeInOut(clamp((time - 1.8) / 0.5));
      p.torsoX = 0.02 + breathe;
      p.headX = -0.28 * up * (1 - down) + 0.02;
      const low: P3 = [-0.1, 1.12, 0.3];
      const shelf: P3 = [-0.24, 1.68, 0.5];
      const door: P3 = [-0.5, 1.78, 0.4];
      let tgt = lerp3t(low, shelf, up);
      if (time > 1.0) tgt = lerp3t(shelf, door, easeInOut(clamp((time - 1.0) / 0.25)));
      if (time > 1.15) tgt = lerp3t(door, [-0.36, 1.78, 0.46], push);
      if (time > 1.8) tgt = lerp3t([-0.36, 1.78, 0.46], [-0.22, 1.0, 0.12], down);
      reachR(p, tgt, 0.33, [0.6, -1, -0.3]);
      p.armL = L3t(-0.05, 0.12, -0.25);
      p.item = time < 1.0 ? 'tabpack' : '';
      return p;
    }
  }
  return null;
};

// ---------- Panikattacke (Wal im Zimmer) ----------
/**
 *  - wallpress:  Rücken an der Wand (Wand ca. 0,15 m hinter ihm), Handflächen flach an der Wand, Kopf an die Wand gedrückt,
 *                schaut zum Wal (leicht nach oben/links), zittert leicht. Schnelles Atmen über die Werte "breath" + "heave".
 *  - clench:     verkrampft: Fäuste vor der Brust (bis 0,6 s), Ellbogen raus, Kopf eingezogen, zittert immer stärker
 *  - bedsitdown: hinsetzen auf eine Sitzfläche 0,45 m (Hüfte über der Kante, ca. 1,2 s), danach = sitbreathe (Zeit ab 1,2 s)
 *  - sitbreathe: aufrecht sitzen, Hände auf dem Bauch; Atemzyklus 6 s: 0–2 s einatmen (Bauch hebt sich), 2–6 s lang ausatmen
 *                (ruhige Atemwolke beim Ausatmen). Coolpack/Wasser über die Werte "pack"/"sip" (siehe sitExtras)
 *  - uneasy:     angespannt stehen, Arme eng, Hände vor dem Bauch verschränkt, Blick wandert (Aufzug)
 *  - holdstrap:  stehen, rechte Hand hält einen Griff über dem Kopf (ca. 1,95 m), leichtes Schwanken (Bahn)
 */
/** Bauch-Atemzyklus 6 s: 2 s ein, 4 s aus → 0 … 1 */
export const calmBreath = (time: number) => {
  const c = ((time % 6) + 6) % 6;
  return c < 2 ? easeInOut(c / 2) : 1 - easeInOut((c - 2) / 4);
};
/** Rest-Haltung im Sitzen (Hände auf dem Bauch) – Zeit ab dem Hinsetzen */
const sitBreathePose = (time: number): DummyPose => {
  const p = chairSit(time);
  const b = calmBreath(time);
  p.torsoX = -0.03 - 0.02 * b;
  p.headX = 0.06 - 0.05 * b;
  p.chest = 0.15 * b;
  p.bellyOn = true;
  p.belly = b;
  p.legL = L3(-1.57, 0.1, 1.55);
  p.legR = L3(-1.57, -0.1, 1.55);
  reachR(p, [-0.06, 0.78, 0.2 + 0.03 * b], 0.36, [0.6, -1, -0.5]);
  reachL(p, [0.07, 0.8, 0.2 + 0.03 * b], 0.36, [0.6, -1, -0.5]);
  // Atemwolke beim Ausatmen (ab 2 s jedes Zyklus)
  p.puffPhase = time >= 2 ? Math.floor((time - 2) / 6) + 1 + (((time - 2) % 6) / 6) : 0;
  return p;
};
/** Wo Coolpack/Glas neben dem sitzenden Dummy liegen (rechts neben ihm, z. B. Beistelltisch 0,72 m hoch) */
export const SIT_SPOT_PACK: [number, number, number] = [-0.55, 0.78, 0.05];
export const SIT_SPOT_GLASS: [number, number, number] = [-0.55, 0.8, 0.25];
/**
 * Coolpack (pack) bzw. Wasserglas (sip) über die Sitz-Haltung mischen: 0 … 0,35 = Hand greift zur Ablage rechts neben ihm,
 * 0,35 … 1 = Coolpack in den Nacken bzw. Glas zum Mund (bei 1 gekippt). Ab 0,35 ist der Gegenstand in der Hand.
 */
export const sitExtras = (p: DummyPose, pack: number, sip: number): DummyPose => {
  const use = pack > sip ? 'pack' : 'sip';
  const k = Math.max(pack, sip);
  if (k < 0.002) return p;
  const q: DummyPose = {...p, armL: {...p.armL}, armR: {...p.armR}};
  const rest: P3 = [-0.06, 0.78, 0.22];
  const spot = use === 'pack' ? SIT_SPOT_PACK : SIT_SPOT_GLASS;
  const goal: P3 = use === 'pack' ? [-0.16, 1.26, -0.04] : [-0.02, 1.3, 0.26];
  let tgt: P3;
  if (k < 0.35) tgt = lerp3t(rest, spot, easeInOut(k / 0.35));
  else tgt = lerp3t(spot, goal, easeInOut((k - 0.35) / 0.65));
  const pole: [number, number, number] = use === 'pack' && k > 0.5 ? [1, 0.6, 0.2] : [0.7, -1, -0.2];
  reachR(q, tgt, use === 'pack' ? 0.38 : 0.33, pole);
  if (use === 'pack') {
    q.headX = p.headX + 0.18 * clamp((k - 0.5) * 2);
    q.item = k >= 0.35 ? 'coolpack' : '';
  } else {
    const tilt = clamp((k - 0.8) / 0.2);
    q.headX = p.headX - 0.35 * tilt;
    q.item = k >= 0.35 ? 'water' : '';
    q.cup = tilt;
    q.fill = 1 - 0.3 * tilt;
  }
  return q;
};
const panicPose = (motion: Motion, time: number): DummyPose | null => {
  switch (motion) {
    case 'wallpress': {
      const p = base();
      const tr = Math.sin(time * 29) * 0.006 + Math.sin(time * 37) * 0.004;
      p.hipY = 0.96;
      p.torsoX = -0.1 + tr;
      p.headX = -0.16 + Math.sin(time * 0.7) * 0.03;
      p.headY = 0.22 + Math.sin(time * 0.55) * 0.12;
      p.legL = L3(0.05, 0.1, 0.06);
      p.legR = L3(0.05, -0.1, 0.06);
      reachR(p, [-0.55 + tr, 1.3, -0.14], 0.36, [0.6, -0.9, 0.1]);
      reachL(p, [0.55 - tr, 1.33, -0.14], 0.36, [0.6, -0.9, 0.1]);
      return p;
    }
    case 'clench': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const amp = (0.006 + 0.01 * clamp((time - 0.6) / 2.5)) * k;
      const tr = Math.sin(time * 31) * amp + Math.sin(time * 43) * amp * 0.7;
      p.hipY = 0.97 - 0.02 * k;
      p.torsoX = 0.14 * k + tr;
      p.headX = 0.32 * k + tr * 2;
      p.headY = Math.sin(time * 1.3) * 0.04 * k;
      p.legL = L3(-0.05 * k, 0.1, 0.1 * k);
      p.legR = L3(-0.05 * k, -0.1, 0.1 * k);
      reachR(p, lerp3t([-0.25, 0.95, 0.05], [-0.13 + tr, 1.3, 0.24], k), 0.33, [1, -0.5, -0.3]);
      reachL(p, lerp3t([0.25, 0.95, 0.05], [0.13 - tr, 1.31, 0.24], k), 0.33, [1, -0.5, -0.3]);
      p.fists = k > 0.3;
      p.chest = 0.3 * k;
      return p;
    }
    case 'bedsitdown': {
      if (time >= 1.2) return sitBreathePose(time - 1.2);
      const stand = base();
      const mid = squat();
      mid.hipY = 0.68;
      mid.torsoX = 0.35;
      if (time < 0.6) return mix(stand, mid, easeInOut(time / 0.6));
      return mix(mid, sitBreathePose(0), easeInOut((time - 0.6) / 0.6));
    }
    case 'sitbreathe':
      return sitBreathePose(time);
    case 'uneasy': {
      const p = base();
      p.torsoX = 0.03 + Math.sin(time * 3.2) * 0.012;
      p.headX = -0.12 + Math.sin(time * 0.8) * 0.08;
      p.headY = Math.sin(time * 0.6) * 0.25;
      p.legL = L3(0, 0.05, 0.03);
      p.legR = L3(0, -0.05, 0.03);
      reachR(p, [-0.03, 1.0, 0.2], 0.33);
      reachL(p, [0.04, 1.02, 0.21], 0.33);
      return p;
    }
    case 'holdstrap': {
      const p = base();
      const sway = Math.sin(time * 1.1) * 0.03;
      p.torsoZ = sway;
      p.torsoX = 0.02 + Math.sin(time * 2.6) * 0.01;
      p.headX = 0.05;
      p.headY = Math.sin(time * 0.5) * 0.15;
      p.legL = L3(0, 0.1, 0.03);
      p.legR = L3(0, -0.1, 0.03);
      reachR(p, [-0.14, 1.93, 0.06], 0.36, [0.8, 0.2, -0.3]);
      reachL(p, [0.06, 1.0, 0.2], 0.33);
      return p;
    }
  }
  return null;
};


// ---------- Magnetfischen (Granate) ----------
/**
 *  - magthrow:  Magnet an der Leine werfen: ausholen (0–0,55 s), Wurf (bis 0,8 s, loslassen ca. 0,7 s), danach Seil vorn halten
 *  - haul:      Seil Hand über Hand hochziehen (Takt 1 s), Blick nach unten ins Wasser
 *  - startle:   erschrocken erstarren: zuckt zurück (0–0,3 s), rechte Hand hält das Seil weit vor sich (Magnet + Granate hängen
 *               darunter), linke Hand abwehrend gehoben, zittert leicht
 *  - lowerset:  ganz langsam in die Hocke und das Hängende vorsichtig auf den Boden setzen (bis 1,8 s), rechte Hand dann
 *               ca. 0,55 m vor ihm auf 0,36 m Höhe
 *  - unhook:    in der Hocke: links hält die Granate fest, rechts zieht den Magneten ab (0,4–1,2 s), aufstehen bis 2,2 s
 *  - holdgren:  steht, hält die Granate mit rechts vor der Brust (links stützt), starrt darauf
 *  - windup:    hält die Granate, holt weit aus zum Werfen (0,3–1,3 s), Ausfallschritt, linker Arm zeigt nach vorn
 *  - placeseat: beugt sich durchs offene Beifahrerfenster und legt etwas auf den Sitz (Hand vorn bei 1,2 s), zurück bis 2,4 s
 *  Hand-Position für Gegenstände ("hand" am Gegenstand) = rechte Hand (rightHandLocal).
 */
export const ROPE_HOLD: P3 = [-0.1, 1.15, 0.42];
const crouchBody = (): DummyPose => {
  const p = base();
  p.hipY = 0.56;
  p.legL = L3t(-1.3, 0.2, 2.1);
  p.legR = L3t(-1.3, -0.2, 2.1);
  p.torsoX = 0.78;
  p.headX = 0.15;
  return p;
};
const startleBody = (time: number): DummyPose => {
  const p = base();
  const k = clamp(time / 0.25);
  const jolt = Math.sin(Math.PI * k) * (1 - k) * 0.6 + k;
  const tr = Math.sin(time * 31) * 0.007 + Math.sin(time * 23) * 0.005;
  p.torsoX = -0.18 * jolt + tr;
  p.headX = 0.45 - 0.12 * jolt + tr;
  p.legL = L3t(-0.08, 0.1, 0.08);
  p.legR = L3t(0.22 * jolt, -0.1, 0.12 * jolt);
  p.hipY = 0.97;
  return p;
};
const magnetPose = (motion: Motion, time: number): DummyPose | null => {
  switch (motion) {
    case 'magthrow': {
      const p = base();
      const back: P3 = [-0.36, 1.62, -0.2];
      const rest: P3 = [-0.24, 1.02, 0.28];
      const fwd: P3 = [-0.12, 1.6, 0.62];
      let tgt: P3;
      let tw = 0;
      let lean = 0;
      if (time < 0.55) {
        const k = easeInOut(time / 0.55);
        tgt = lerp3t(rest, back, k);
        tw = -0.4 * k;
        lean = -0.12 * k;
      } else if (time < 0.8) {
        const k = easeInOut((time - 0.55) / 0.25);
        tgt = lerp3t(back, fwd, k);
        tw = -0.4 + 0.62 * k;
        lean = -0.12 + 0.3 * k;
      } else {
        const k = easeInOut(clamp((time - 0.8) / 0.6));
        tgt = lerp3t(fwd, ROPE_HOLD, k);
        tw = 0.22 * (1 - k);
        lean = 0.18 - 0.12 * k;
      }
      p.torsoY = tw;
      p.torsoX = lean;
      p.headX = 0.3;
      p.legL = L3t(-0.25, 0.08, 0.15);
      p.legR = L3t(0.15, -0.08, 0.05);
      reachR(p, tgt, 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.06, 1.08, 0.3], 0.33);
      return p;
    }
    case 'haul': {
      const p = base();
      const ph = (time / 1.0) % 1;
      const far: P3 = [-0.06, 0.98, 0.56];
      const near: P3 = [-0.1, 1.36, 0.16];
      const handAt = (u: number, side: 1 | -1): P3 => {
        const q = u < 0.5 ? easeInOut(u / 0.5) : 1 - easeInOut((u - 0.5) / 0.5);
        const lift = u < 0.5 ? 0 : Math.sin(Math.PI * (u - 0.5) / 0.5) * 0.12;
        const a = lerp3t(far, near, q);
        return [a[0] * -side + (side === 1 ? 0.08 : 0), a[1] + lift, a[2] - (u >= 0.5 ? 0.06 : 0)];
      };
      p.torsoX = -0.06 + Math.sin(ph * TAU) * 0.04;
      p.headX = 0.5;
      p.hipY = 0.95;
      p.legL = L3t(-0.22, 0.1, 0.25);
      p.legR = L3t(0.12, -0.1, 0.18);
      reachR(p, handAt(ph, -1), 0.33, [0.6, -1, -0.3]);
      reachL(p, handAt((ph + 0.5) % 1, 1), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'startle': {
      const p = startleBody(time);
      const k = clamp(time / 0.25);
      const tr = Math.sin(time * 29) * 0.006;
      reachR(p, lerp3t(ROPE_HOLD, [-0.08 + tr, 1.32, 0.56], easeInOut(k)), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.1, 1.1, 0.32], [0.3, 1.48 + tr, 0.26], easeInOut(k)), 0.33, [0.8, -0.6, -0.5]);
      return p;
    }
    case 'lowerset': {
      const k = easeInOut(clamp(time / 1.8));
      const p = mix(startleBody(1), crouchBody(), k);
      p.headX = lerpN(0.45, 0.25, k);
      reachR(p, lerp3t([-0.08, 1.32, 0.56], [-0.06, 0.36, 0.56], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.3, 1.48, 0.26], [0.08, 0.32, 0.5], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'unhook': {
      const up = easeInOut(clamp((time - 1.25) / 0.95));
      const p = mix(crouchBody(), base(), up);
      p.headX = lerpN(0.25, 0.5, up);
      const tug = time < 0.4 ? 0 : easeInOut(clamp((time - 0.4) / 0.8));
      const wig = time > 0.4 && time < 1.2 ? Math.sin(time * 15) * 0.035 : 0;
      const pulled: P3 = [-0.12 + wig, 0.62, 0.5];
      reachR(p, lerp3t(lerp3t([-0.06, 0.36, 0.56], pulled, tug), [-0.22, 1.0, 0.25], up), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.08, 0.26, 0.54], [0.22, 0.95, 0.12], up), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'holdgren': {
      const p = base();
      const tr = Math.sin(time * 27) * 0.004;
      p.headX = 0.42;
      p.torsoX = 0.02 + Math.sin(time * 2.2) * 0.01;
      reachR(p, [-0.07 + tr, 1.16, 0.38], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.04, 1.09, 0.36], 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'windup': {
      const p = base();
      const k = easeInOut(clamp((time - 0.3) / 1.0));
      const tr = time > 1.3 ? Math.sin(time * 25) * 0.004 : 0;
      p.torsoY = -0.55 * k;
      p.torsoX = 0.02 - 0.2 * k;
      p.headX = lerpN(0.42, -0.05, k);
      p.headY = 0.4 * k;
      p.legL = L3t(-0.38 * k, 0.1, 0.12 * k);
      p.legR = L3t(0.28 * k, -0.1, 0.1 * k);
      p.hipY = 0.98 - 0.04 * k;
      reachR(p, lerp3t([-0.07, 1.16, 0.38], [-0.4 + tr, 1.74, -0.32], k), 0.33, [0.6, -0.4, -0.8]);
      reachL(p, lerp3t([0.04, 1.09, 0.36], [0.22, 1.45, 0.62], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'placeseat': {
      const lean = time < 1.6 ? easeInOut(clamp(time / 0.9)) : 1 - easeInOut(clamp((time - 1.6) / 0.8));
      const p = base();
      p.pitch = 0.18 * lean;
      p.torsoX = 0.9 * lean;
      p.headX = 0.2 * lean;
      p.hipY = 0.97 - 0.05 * lean;
      p.legL = L3t(-0.15 * lean, 0.1, 0.15 * lean);
      p.legR = L3t(0.35 * lean, -0.1, 0.05);
      const reachK = time < 1.6 ? easeInOut(clamp((time - 0.2) / 1.0)) : 1 - easeInOut(clamp((time - 1.6) / 0.6));
      reachR(p, lerp3t([-0.07, 1.16, 0.38], [-0.05, 0.62, 0.95], reachK), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.04, 1.09, 0.36], [0.3, 1.0, 0.5], lean), 0.33, [0.6, -1, -0.3]);
      return p;
    }
  }
  return null;
};

// ---------- Bahnhof (herrenloser Koffer) ----------
/**
 * Bewegungen für das Bahnhof-Video (wiederverwendbar):
 *  - lookaround: steht, schaut sich um (links 0–1 s, rechts 1–2 s), bemerkt dann etwas vor sich am Boden (2,2 s: kleines
 *                Zusammenzucken, Blick nach vorn unten, linke Hand kurz hoch)
 *  - bendopen:   beugt sich vor (bis 0,8 s) und fummelt mit beiden Händen an den Schnallen eines Koffers 0,55 m vor ihm
 *                (Hände ca. 0,7 m hoch)
 *  - grabcase:   greift den Koffergriff oben (Koffer 0,55 m vor ihm, Hand bei 0,5 s), zieht den Teleskopgriff hoch (0,6–1,2 s),
 *                dreht sich mit dem Koffer – danach "rollcase"
 *  - rollcase:   geht und zieht einen Rollkoffer hinter sich her (rechte Hand hinten bei CASE_HAND). Koffer dazu mit
 *                "attach": "dummy" bei x −0.2, y 0, z −1.04, face 0, tilt 40, handle 1
 *  - pointtalk:  steht, zeigt mit rechts nach vorn, dreht den Kopf zwischendurch nach rechts (redet mit jemandem rechts neben sich)
 *  - sheepish:   verlegen: linke Hand kratzt am Hinterkopf, Kopf gesenkt, rechte Hand ab 0,8 s nach vorn (nimmt etwas entgegen)
 *  - handover:   streckt die rechte Hand nach vorn und reicht etwas (bis 0,6 s), Hand bleibt vorn
 *  - tapewalk:   geht und hält mit rechts eine Rolle Absperrband seitlich vor sich (Band wird abgerollt)
 *  - listen:     steht, hört zu, nickt leicht, Hände vor dem Bauch verschränkt
 */
export const CASE_HAND: P3 = [-0.2, 0.97, -0.3];
const stationPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  switch (motion) {
    case 'lookaround': {
      const p = base();
      const br = Math.sin(time * 2.2) * 0.012;
      let hy = 0;
      if (time < 1.0) hy = 0.75 * Math.sin((Math.PI / 2) * easeInOut(time / 1.0));
      else if (time < 2.0) hy = 0.75 * Math.cos(Math.PI * easeInOut(time - 1.0));
      else hy = -0.75 * (1 - easeInOut(clamp((time - 2.0) / 0.35)));
      const notice = easeInOut(clamp((time - 2.1) / 0.3));
      const jolt = time > 2.1 ? Math.sin(Math.PI * clamp((time - 2.1) / 0.35)) : 0;
      p.headY = hy;
      p.torsoY = hy * 0.3;
      p.headX = 0.05 + 0.4 * notice;
      p.torsoX = 0.02 + br - 0.08 * jolt + 0.06 * notice;
      p.armL = L3t(-0.5 * jolt - 0.2 * notice, 0.15, -0.4 - 0.6 * jolt - 0.3 * notice);
      return p;
    }
    case 'bendopen': {
      const k = easeInOut(clamp(time / 0.8));
      const p = base();
      p.pitch = 0.12 * k;
      p.torsoX = 0.62 * k;
      p.headX = 0.25 * k;
      p.hipY = 0.98 - 0.16 * k;
      p.legL = L3t(-0.32 * k, 0.12, 0.55 * k);
      p.legR = L3t(-0.32 * k, -0.12, 0.55 * k);
      const f = time > 0.8 ? Math.sin(time * 13) * 0.025 : 0;
      const g = time > 0.8 ? Math.sin(time * 11 + 1.3) * 0.025 : 0;
      reachR(p, lerp3t([-0.2, 0.95, 0.15], [-0.14 + f, 0.74 + g, 0.47], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.2, 0.95, 0.15], [0.14 - g, 0.74 + f, 0.47], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'grabcase': {
      const p = base();
      const bend = time < 0.5 ? easeInOut(time / 0.5) : 1 - easeInOut(clamp((time - 0.5) / 0.7));
      p.torsoX = 0.45 * bend;
      p.hipY = 0.98 - 0.08 * bend;
      p.headX = 0.3;
      p.legL = L3t(-0.15 * bend, 0.1, 0.3 * bend);
      p.legR = L3t(-0.15 * bend, -0.1, 0.3 * bend);
      const reachK = easeInOut(clamp(time / 0.5));
      const pull = easeInOut(clamp((time - 0.6) / 0.6));
      const top: P3 = [-0.06, 0.82, 0.5];
      reachR(p, lerp3t(lerp3t([-0.2, 0.95, 0.15], top, reachK), [-0.08, 1.2, 0.42], pull), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'rollcase': {
      const p = dummyPose('walk', time, speed);
      reachR(p, CASE_HAND, 0.33, [0.3, -1, 0.4]);
      p.headX = 0.05;
      return p;
    }
    case 'pointtalk': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const look = Math.sin(Math.max(0, time - 0.6) * 1.6);
      p.headY = -0.6 * Math.max(0, look) * k;
      p.headX = 0.1;
      p.torsoX = Math.sin(time * 2.2) * 0.01;
      p.torsoY = -0.12 * Math.max(0, look) * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.14, 1.38, 0.62], k), 0.4, [0.6, -1, -0.3]);
      // linke Hand gestikuliert
      reachL(p, [0.24, 1.0 + 0.06 * Math.sin(time * 4) * k, 0.25 + 0.05 * Math.sin(time * 3.1) * k], 0.33);
      return p;
    }
    case 'sheepish': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const scratch = Math.sin(time * 9) * 0.03 * k;
      p.headX = 0.32 * k;
      p.headY = -0.12 * k;
      p.torsoX = 0.08 * k;
      p.torsoZ = 0.04 * k;
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.1 + scratch, 1.86, -0.06], k), 0.33, [0.8, 0.2, -0.5]);
      const give = easeInOut(clamp((time - 0.8) / 0.5));
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.1, 1.15, 0.45], give), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'handover': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      p.torsoX = 0.06 * k;
      p.headX = 0.15;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.1, 1.18, 0.55], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'tapewalk': {
      const p = dummyPose('walk', time, speed);
      reachR(p, [-0.38, 1.1, 0.38], 0.33, [0.6, -1, -0.3]);
      p.headX = 0.1;
      return p;
    }
    case 'listen': {
      const p = base();
      p.headX = 0.08 + Math.max(0, Math.sin(time * 3.2)) * 0.12;
      p.torsoX = Math.sin(time * 2.2) * 0.01;
      reachR(p, [-0.05, 1.0, 0.24], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.05, 1.0, 0.24], 0.33, [0.6, -1, -0.3]);
      return p;
    }
  }
  return null;
};

// ---------- Fundstück im Wald (Pistole) ----------
/**
 * Bewegungen für das Pistolen-Video (wiederverwendbar für alle Fundstücke):
 *  - spotpoint:  beim Gehen erschrocken stehen bleiben (Zusammenzucken 0–0,3 s), mit rechts auf den Boden ca. 1 m vor sich zeigen,
 *                linke Hand erschrocken vor der Brust, Blick nach unten
 *  - pickup:     hinknien (bis 0,5 s), rechte Hand greift etwas am Boden ca. 0,52 m vor ihm (PICK_SPOT, Griff bei 0,9 s),
 *                aufstehen (1,0–2,0 s) und es vor sich halten (HOLD_SPOT)
 *  - pocket:     steckt den Gegenstand aus HOLD_SPOT in die rechte Jackentasche (POCKET_SPOT, Hand dort bei 0,7 s), Arm sinkt bis 1,3 s
 *  - fiddle:     steht, hält etwas mit beiden Händen vor dem Bauch (rechts Griff bei FIDDLE_SPOT, links 0,1 m weiter links) und
 *                fummelt daran herum, Blick nach unten
 *  - stepback:   einen Schritt zurücktreten (Weg über Zeitpunkte, Schritt 0–0,9 s), Hände vorsichtig leicht gehoben, dann ruhig stehen
 *  - markphone:  hält ein Handy mit rechts vor der Brust (PHONE_SPOT), tippt mit dem Daumen, Blick aufs Handy (Handy mit "drop" −0.1 = über der Hand)
 *  - stophand:   hebt die linke Hand nach vorn – "Stopp, nicht weitergehen!" (Handfläche nach vorn), Kopf nach vorn
 */
export const PICK_SPOT: P3 = [-0.08, 0.06, 0.52];
export const HOLD_SPOT: P3 = [-0.1, 1.05, 0.34];
export const POCKET_SPOT: P3 = [-0.21, 0.86, 0.1];
export const FIDDLE_SPOT: P3 = [-0.05, 1.0, 0.33];
export const PHONE_SPOT: P3 = [-0.04, 1.14, 0.3];
const pistolPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'spotpoint': {
      const p = startleBody(time);
      const k = easeInOut(clamp((time - 0.15) / 0.45));
      const tr = Math.sin(time * 27) * 0.006;
      p.headX = 0.25 + 0.3 * k;
      p.torsoX += 0.08 * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.13 + tr, 0.72, 0.66], k), 0.4, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.1, 1.28 + tr, 0.2], easeInOut(clamp(time / 0.3))), 0.33, [0.8, -0.6, -0.5]);
      return p;
    }
    case 'pickup': {
      const kneel = kneelPose();
      const k0 = easeInOut(clamp(time / 0.5));
      const up = easeInOut(clamp((time - 1.0) / 1.0));
      kneel.torsoX = 0.75;
      kneel.headX = 0.45;
      const p = mix(mix(base(), kneel, k0), base(), up);
      p.headX = lerpN(0.45 * k0, 0.42, up);
      const g = easeInOut(clamp(time / 0.9));
      const rest: P3 = [-0.2, 0.55, 0.3];
      reachR(p, time < 0.95 ? lerp3t(rest, PICK_SPOT, g) : lerp3t(PICK_SPOT, HOLD_SPOT, up), 0.36);
      reachL(p, lerp3t([0.24, 0.6, 0.25], [0.2, 0.95, 0.15], up), 0.33);
      return p;
    }
    case 'pocket': {
      const p = base();
      const k = easeInOut(clamp(time / 0.7));
      const back = easeInOut(clamp((time - 0.8) / 0.5));
      p.headX = lerpN(0.42, 0.1, back);
      p.torsoX = breathe + 0.04 * k * (1 - back);
      reachR(p, lerp3t(lerp3t(HOLD_SPOT, POCKET_SPOT, k), [-0.24, 0.9, 0.06], back), 0.33, [0.6, -1, -0.6]);
      return p;
    }
    case 'fiddle': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const a = Math.sin(time * 9) * 0.012;
      const b = Math.sin(time * 12.5 + 1) * 0.014;
      p.headX = 0.48;
      p.headY = Math.sin(time * 1.3) * 0.05;
      p.torsoX = 0.08 + breathe;
      reachR(p, lerp3t(HOLD_SPOT, [FIDDLE_SPOT[0] + a * 0.3, FIDDLE_SPOT[1] + b * 0.3, FIDDLE_SPOT[2]], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.15], [FIDDLE_SPOT[0] + 0.12 + a, FIDDLE_SPOT[1] + 0.035 + b, FIDDLE_SPOT[2] + 0.02], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'stepback': {
      const p = base();
      const u = clamp(time / 0.9);
      const st = Math.sin(Math.PI * u);
      p.legR = L3(0.38 * st, -0.05, 0.35 * st);
      p.legL = L3(-0.12 * st, 0.05, 0.1 * st);
      p.hipY = 0.98 - 0.03 * st;
      const k = easeInOut(clamp(time / 0.35)) * (1 - 0.6 * easeInOut(clamp((time - 1.1) / 0.6)));
      p.torsoX = -0.06 * k + breathe;
      p.headX = 0.35;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.2, 1.12, 0.32], k), 0.33);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.2, 1.12, 0.32], k), 0.33);
      return p;
    }
    case 'markphone': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const tap = time > 0.8 ? Math.max(0, Math.sin((time - 0.8) * 7)) * 0.02 : 0;
      p.headX = 0.1 + 0.45 * k;
      p.torsoX = 0.04 * k + breathe;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], PHONE_SPOT, k), 0.33, [0.6, -1, -0.3]);
      // linke Hand bleibt locker unten (Kamera kann von links aufs Handy schauen); Daumen-Tippen = kleines Nicken der rechten Hand
      reachL(p, [0.24, 0.9, 0.12], 0.33);
      p.armR.bend -= tap;
      return p;
    }
    case 'stophand': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      const w = time > 0.5 ? Math.sin((time - 0.5) * 5) * 0.025 : 0;
      p.headX = 0.05;
      p.torsoX = -0.03 * k + breathe;
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.16, 1.48 + w, 0.56], k), 0.36, [0.8, -1, -0.2]);
      return p;
    }
  }
  return null;
};

// ---------- Bahnsteigkante (Sog eines durchfahrenden Zuges) ----------
/**
 * Bewegungen für das Bahnsteig-Video (wiederverwendbar für alle Bahnsteig-Szenen):
 *  - pant:       außer Atem stehen bleiben (nach "run"): vorgebeugt, Hände auf den Knien (ab 0,5 s), Oberkörper hebt sich schnell,
 *                Kopf schaut nach vorn. Passt zu den Werten "breath" (Atemwolken) + "heave".
 *  - perkup:     hört eine Durchsage: richtet sich auf (0–0,5 s), Kopf hebt sich und dreht nach links oben (Lautsprecher links),
 *                linke Hand hinters Ohr (bis 0,8 s), ab 2,2 s Blick nach links das Gleis entlang.
 *  - hurryback:  zügig rückwärts gehen (Weg über Zeitpunkte, Blick bleibt zum Gleis), Arme leicht angewinkelt, Kopf schaut nach links
 *                (dort kommt der Zug). Ohne Weg = auf der Stelle stehen.
 *  - brace:      steht ruhig und sicher (Füße etwas breiter), Arme am Körper, Kopf folgt nach links → rechts (Zug fährt vorbei, 0,8–2,6 s).
 *  - edgelean:   steht an der Kante und neigt sich leicht nach vorn, Hände locker, Blick nach links das Gleis entlang (Zug kommt).
 *  - filmphone:  hebt ein Handy (quer) mit beiden Händen vor das Gesicht (bis 0,6 s) und filmt, Blick aufs Display; mit Weg über
 *                Zeitpunkte = kleine Schlurf-Schritte (rutscht unbemerkt Richtung Kante). Handy-Objekt "filmhandy" mit "hand" 1.
 */
export const FILM_SPOT: P3 = [-0.05, 1.56, 0.44];
const platformPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'pant': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const hv = Math.sin(time * 8.5) * 0.035 * k;
      p.pitch = 0.04 * k;
      p.torsoX = (0.55 + hv) * k;
      p.headX = -0.38 * k + hv * 0.6;
      p.hipY = 0.98 - 0.1 * k;
      p.legL = L3t(-0.22 * k, 0.14, 0.42 * k);
      p.legR = L3t(-0.22 * k, -0.14, 0.42 * k);
      reachR(p, lerp3t([-0.24, 0.9, 0.05], [-0.15, 0.6, 0.26 + hv * 0.4], k), 0.33, [0.8, -0.2, -0.6]);
      reachL(p, lerp3t([0.24, 0.9, 0.05], [0.15, 0.6, 0.26 + hv * 0.4], k), 0.33, [0.8, -0.2, -0.6]);
      return p;
    }
    case 'perkup': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const ear = easeInOut(clamp((time - 0.15) / 0.65)) * (1 - easeInOut(clamp((time - 2.0) / 0.5)));
      const down = easeInOut(clamp((time - 2.2) / 0.6));
      p.headX = lerpN(-0.42 * k, 0.05, down);
      p.headY = lerpN(0.45 * k, 0.75, down);
      p.torsoY = 0.12 * k + 0.12 * down;
      p.torsoX = breathe;
      reachL(p, lerp3t([0.24, 0.92, 0.08], [0.17, 1.72, -0.02], ear), 0.33, [0.9, -0.3, -0.6]);
      return p;
    }
    case 'hurryback': {
      const p = base();
      const mv = clamp(speed / 0.6);
      const ph = time * TAU * 1.25;
      const s = Math.sin(ph) * mv;
      p.legL.sx = 0.38 * s;
      p.legR.sx = -0.38 * s;
      p.legL.bend = 0.35 * Math.max(0, Math.sin(ph + 1.2)) * mv;
      p.legR.bend = 0.35 * Math.max(0, Math.sin(ph + 1.2 + Math.PI)) * mv;
      p.hipY = 0.97 - 0.025 * Math.abs(s);
      p.torsoX = 0.06;
      p.headY = 0.55;
      p.headX = 0.05;
      p.armL = L3t(-0.35 - 0.15 * s, 0.25, -0.75);
      p.armR = L3t(-0.35 + 0.15 * s, -0.25, -0.75);
      return p;
    }
    case 'brace': {
      const p = base();
      const follow = easeInOut(clamp((time - 0.8) / 1.8));
      p.legL = L3t(0, 0.1, 0.05);
      p.legR = L3t(0, -0.1, 0.05);
      p.headY = lerpN(0.6, -0.6, follow);
      p.torsoY = lerpN(0.12, -0.12, follow);
      p.headX = 0.04;
      p.torsoX = -0.02 + breathe;
      p.armL = L3t(0.02, 0.14, -0.12);
      p.armR = L3t(0.02, -0.14, -0.12);
      return p;
    }
    case 'edgelean': {
      const p = base();
      const k = easeInOut(clamp(time / 0.8));
      const sway = Math.sin(time * 1.6) * 0.015;
      p.pitch = 0.07 * k + sway;
      p.torsoX = 0.12 * k + breathe;
      p.headX = 0.12 * k;
      p.headY = 0.62 * k;
      p.torsoY = 0.1 * k;
      p.legL = L3t(-0.04 * k, 0.06, 0.05);
      p.legR = L3t(0.04 * k, -0.06, 0.05);
      p.armL = L3t(0.08 * k, 0.12, -0.2);
      p.armR = L3t(0.08 * k, -0.12, -0.2);
      return p;
    }
    case 'filmphone': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const mv = clamp(speed / 0.25);
      const ph = time * TAU * 0.9;
      const st = Math.sin(ph) * mv;
      p.legL.sx = -0.12 * st;
      p.legR.sx = 0.12 * st;
      p.legL.bend = 0.12 * Math.max(0, Math.sin(ph + 1.2)) * mv;
      p.legR.bend = 0.12 * Math.max(0, Math.sin(ph + 1.2 + Math.PI)) * mv;
      p.hipY = 0.98 - 0.01 * Math.abs(st);
      p.torsoX = 0.03 * k + breathe;
      p.headX = 0.22 * k;
      const jit = Math.sin(time * 3.1) * 0.006;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [FILM_SPOT[0], FILM_SPOT[1] + jit, FILM_SPOT[2]], k), 0.33, [0.7, -1, -0.2]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [FILM_SPOT[0] + 0.15, FILM_SPOT[1] + jit, FILM_SPOT[2]], k), 0.33, [0.7, -1, -0.2]);
      return p;
    }
  }
  return null;
};

// ---------- Geldkoffer (Fundstücke) ----------
/**
 * Bewegungen für das Geldkoffer-Video (wiederverwendbar):
 *  - opencase:   hinknien (0–0,5 s), Hände oben an den stehenden Koffer 0,55 m vor ihm, Koffer zu sich kippen (0,6–1,0 s),
 *                Deckel aufklappen (1,0–1,55 s, Deckel-Wert "lid" am Koffer passend setzen), ab 1,65 s erstarrt: Hände fliegen hoch,
 *                Blick starr auf den Inhalt, leichtes Zittern
 *  - kneellook:  kniet aufrecht, Hände auf den Oberschenkeln, schaut sich nach links und rechts um (ertappt?)
 *  - closecase:  kniet vorgebeugt, drückt den offenen Deckel mit beiden Händen zu (0–0,6 s)
 *  - tuckcase:   greift den liegenden Koffer (bis 0,35 s), steht auf und hebt ihn vor die Brust (bis 0,9 s),
 *                klemmt ihn unter den linken Arm (bis 1,3 s). Koffer: "attach": "dummy" (siehe Choreo-Skript)
 *  - sneak:      schleicht geduckt auf Zehenspitzen (Weg über Zeitpunkte), Koffer unterm linken Arm, rechte Hand vorn, Kopf schaut hin und her
 *  - grabwads:   kniet am offenen Koffer 0,55 m vor ihm; alle 1,5 s (ab 0,3 s) ein Bündel greifen und vorn in die Jacke stecken,
 *                linke Hand hält die Jacke auf. Bündel ist zwischen 0,55 und 1,05 s im Takt in der Hand (Wert "stash" zählt die Bündel in der Jacke)
 *  - carrycase / holdcase: gehen / stehen, Koffer hängt in der rechten Hand (Arm locker gestreckt)
 *  - setcounter: hebt den Koffer am Griff auf einen Tresen (Hand bei 0,7 s 1,45 m hoch, 0,48 m vor ihm), lässt bei 0,75 s los, Arm zurück bis 1,4 s
 *  - fillform:   steht am Tresen (Platte 1,05 m), vorgebeugt, schreibt mit dem Kugelschreiber auf ein Formular ca. 0,5 m vor ihm
 *  - cheer:      jubelt: Fäuste hoch (0–0,35 s), kleine Hüpfer
 */
export const CASE_TOP: P3 = [0, 0.38, 0.55];
export const FORM_SPOT: P3 = [-0.02, 1.08, 0.5];
const kneelUp = (lean = 0.6): DummyPose => {
  const p = kneelPose();
  p.torsoX = lean;
  p.headX = 0.4;
  return p;
};
const caseArm = (p: DummyPose, swing = 0) => {
  p.armR = L3(-0.06 + swing, -0.13, -0.04);
  p.foreZ = 0;
};
const tuckArm = (p: DummyPose) => {
  p.armL = L3(-0.05, 0.42, -1.25);
  p.foreZL = -0.25;
};
const geldPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'opencase': {
      const k0 = easeInOut(clamp(time / 0.5));
      const p = mix(base(), kneelUp(0.55), k0);
      const tip = easeInOut(clamp((time - 0.6) / 0.4));
      const open = easeInOut(clamp((time - 1.0) / 0.55));
      const st = clamp((time - 1.65) / 0.22);
      const jolt = Math.sin(Math.PI * st) * 0.5 * (1 - st) + easeInOut(st);
      const tr = time > 1.65 ? Math.sin(time * 29) * 0.006 + Math.sin(time * 21) * 0.004 : 0;
      p.torsoX = lerpN(p.torsoX, 0.12, jolt) + tr;
      p.headX = lerpN(0.4, 0.55, jolt) + tr;
      const reachK = easeInOut(clamp((time - 0.25) / 0.35));
      const hTop = (s: 1 | -1): P3 => [0.12 * s, 0.37, 0.55];
      const hEdge = (s: 1 | -1): P3 => [0.15 * s, 0.15, 0.4];
      const hLid = (s: 1 | -1): P3 => [0.15 * s, 0.36, 0.56];
      const hUp = (s: 1 | -1): P3 => [0.3 * s, 1.08 + tr, 0.3];
      const rest = (s: 1 | -1): P3 => [0.22 * s, 0.55, 0.25];
      const hand = (s: 1 | -1) =>
        lerp3t(lerp3t(lerp3t(lerp3t(rest(s), hTop(s), reachK), hEdge(s), tip), hLid(s), open), hUp(s), jolt);
      reachR(p, hand(-1), 0.33, [0.6, -1, -0.3]);
      reachL(p, hand(1), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'kneellook': {
      const p = kneelUp(0.18);
      const k = easeInOut(clamp(time / 0.4));
      const look = Math.sin(time * 1.9) * 0.85 * k;
      p.headY = look;
      p.torsoY = look * 0.25;
      p.headX = 0.12;
      p.torsoX = 0.18 + breathe;
      reachR(p, [-0.18, 0.62, 0.32], 0.33);
      reachL(p, [0.18, 0.62, 0.32], 0.33);
      return p;
    }
    case 'closecase': {
      const p = kneelUp(0.62);
      const k = easeInOut(clamp(time / 0.6));
      const look = time > 0.7 ? Math.sin((time - 0.7) * 2.2) * 0.6 : 0;
      p.headY = look;
      p.headX = 0.45 - 0.25 * Math.abs(look);
      const hand = (s: 1 | -1) => lerp3t([0.15 * s, 0.45, 0.62], [0.15 * s, 0.15, 0.42], k);
      reachR(p, hand(-1), 0.33, [0.6, -1, -0.3]);
      reachL(p, hand(1), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'tuckcase': {
      const grab = easeInOut(clamp(time / 0.35));
      const up = easeInOut(clamp((time - 0.35) / 0.55));
      const tuck = easeInOut(clamp((time - 0.9) / 0.4));
      const p = mix(kneelUp(0.62), base(), up);
      p.headX = lerpN(0.45, 0.1, up);
      const low = (s: 1 | -1): P3 => [0.2 * s, 0.1, 0.52];
      const chest = (s: 1 | -1): P3 => [0.2 * s, 0.95, 0.3];
      const r = lerp3t(lerp3t(lerp3t([-0.2, 0.5, 0.3], low(-1), grab), chest(-1), up), [-0.24, 0.92, 0.08], tuck);
      reachR(p, r, 0.33, [0.6, -1, -0.3]);
      const l = lerp3t(lerp3t([0.2, 0.5, 0.3], low(1), grab), chest(1), up);
      reachL(p, l, 0.33, [0.6, -1, -0.3]);
      if (tuck > 0) {
        const q = {...p, armL: {...p.armL}};
        tuckArm(q);
        p.armL = {sx: lerpN(p.armL.sx, q.armL.sx, tuck), sz: lerpN(p.armL.sz, q.armL.sz, tuck), bend: lerpN(p.armL.bend, q.armL.bend, tuck)};
        p.foreZL = lerpN(p.foreZL, q.foreZL, tuck);
      }
      return p;
    }
    case 'sneak': {
      const ph = time * TAU * Math.max(0.9, speed * 1.1);
      const s = Math.sin(ph);
      const p = base();
      p.hipY = 0.86 - 0.02 * Math.abs(Math.cos(ph));
      p.legL = L3(-0.45 - 0.3 * s, 0.05, 0.75 + 0.35 * Math.max(0, Math.sin(ph + 1.2)));
      p.legR = L3(-0.45 + 0.3 * s, -0.05, 0.75 + 0.35 * Math.max(0, Math.sin(ph + 1.2 + Math.PI)));
      p.pitch = 0.05;
      p.torsoX = 0.2;
      p.torsoY = 0.05 * s;
      p.headY = Math.sin(time * 1.6) * 0.7;
      p.headX = -0.05;
      reachR(p, [-0.16, 1.02 + 0.03 * s, 0.32], 0.33, [0.6, -1, -0.3]);
      tuckArm(p);
      return p;
    }
    case 'grabwads': {
      const p = kneelUp(0.42);
      const P = 1.5;
      const tt = Math.max(0, time - 0.3);
      const ph = tt % P;
      const into: P3 = [-0.1 + 0.06 * Math.sin(Math.floor(tt / P) * 2.1), 0.14, 0.52];
      const chestIn: P3 = [0.04, 0.86, 0.2];
      const rest: P3 = [-0.18, 0.6, 0.32];
      let r: P3;
      if (time < 0.3) r = lerp3t(rest, into, easeInOut(time / 0.3) * 0.3);
      else if (ph < 0.45) r = lerp3t(time < 0.75 ? rest : chestIn, into, easeInOut(ph / 0.45));
      else if (ph < 0.6) r = into;
      else if (ph < 1.05) r = lerp3t(into, chestIn, easeInOut((ph - 0.6) / 0.45));
      else r = chestIn;
      reachR(p, r, 0.33, [0.6, -1, -0.3]);
      // linke Hand hält die Jacke vorn auf
      reachL(p, [0.13, 0.86, 0.2], 0.33, [0.8, -0.6, -0.5]);
      p.headX = ph > 0.6 && ph < 1.2 ? 0.25 : 0.45;
      p.headY = ph > 1.05 ? Math.sin((ph - 1.05) / 0.45 * Math.PI) * 0.7 : 0;
      p.item = time > 0.3 && ph > 0.55 && ph < 1.08 ? 'wad' : '';
      return p;
    }
    case 'carrycase': {
      const p = dummyPose('walk', time, speed);
      const ph = time * TAU * Math.max(0.8, speed * 0.62);
      caseArm(p, -0.08 * Math.sin(ph));
      p.torsoZ = 0.04;
      return p;
    }
    case 'holdcase': {
      const p = base();
      p.torsoX = 0.02 + breathe;
      p.torsoZ = 0.04;
      caseArm(p);
      return p;
    }
    case 'setcounter': {
      const p = base();
      const k = easeInOut(clamp(time / 0.7));
      const back = easeInOut(clamp((time - 0.85) / 0.55));
      p.torsoX = 0.05 * k * (1 - back) + breathe;
      p.headX = 0.2;
      const hang: P3 = [-0.25, 0.84, 0.05];
      const top: P3 = [-0.1, 1.45, 0.48];
      reachR(p, lerp3t(lerp3t(hang, top, k), [-0.22, 0.95, 0.12], back), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.08, 1.3, 0.45], k * (1 - back)), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'fillform': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = 0.28 * k + breathe;
      p.pitch = 0.04 * k;
      p.headX = 0.1 + 0.4 * k;
      const w = Math.max(0, time - 0.5);
      const line = (w * 0.7) % 1;
      const pen: P3 = [FORM_SPOT[0] + 0.06 - 0.12 * line, FORM_SPOT[1] + 0.006 * Math.sin(w * 26) + 0.01 * (1 - k), FORM_SPOT[2] + 0.03 * Math.floor(w * 0.7 % 3) * -1];
      reachR(p, lerp3t([-0.22, 0.95, 0.12], pen, k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.12], [0.14, 1.07, 0.48], k), 0.33, [0.6, -1, -0.3]);
      p.item = 'pen';
      return p;
    }
    case 'cheer': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      const hop = time > 0.35 ? Math.abs(Math.sin((time - 0.35) * 5.2)) : 0;
      p.hipY = 0.98 + 0.07 * hop * k - 0.04 * (1 - hop) * k;
      p.legL = L3(-0.15 * (1 - hop) * k, 0.06, 0.3 * (1 - hop) * k);
      p.legR = L3(-0.15 * (1 - hop) * k, -0.06, 0.3 * (1 - hop) * k);
      p.headX = -0.2 * k;
      p.torsoX = -0.06 * k;
      const pump = 0.06 * Math.sin(time * 10.4);
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.36, 1.95 + pump, 0.12], k), 0.33, [0.6, 0.2, -0.6]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.36, 1.95 - pump, 0.12], k), 0.33, [0.6, 0.2, -0.6]);
      p.fists = true;
      return p;
    }
  }
  return null;
};

// ---------- Spritze auf dem Spielplatz (Fundstücke) ----------
/**
 * Bewegungen für das Spritzen-Video (wiederverwendbar):
 *  - notice:     bleibt stehen (aus dem Gehen), zuckt kurz, beugt sich leicht vor und schaut auf den Boden ca. 0,6–1 m vor sich,
 *                Hände vorsichtig etwas gehoben (nicht zeigen), bleibt so stehen (leichtes Atmen)
 *  - pinchpick:  geht in die Hocke (bis 0,6 s), rechte Hand greift mit spitzen Fingern etwas 0,55 m vor ihm am Boden (PINCH_SPOT,
 *                Griff bei 0,9 s – ab da Spritze in der Hand: item 'syringe'), steht auf (1,0–2,0 s) und hält sie weit von sich weg (PINCH_HOLD)
 *  - pinchcarry: geht und hält die Spritze mit spitzen Fingern weit vor sich (rechter Arm gestreckt), linker Arm schwingt
 *  - recap:      steht leicht vorgebeugt, linke Hand hält die Kappe (RECAP_L), rechte Hand die Spritze; schiebt die Nadel bis 1,4 s
 *                bis an die Kappenöffnung, ab 1,45 s rutscht sie ab und gleitet Richtung linke Finger (bei 1,9 s wäre sie dort –
 *                im Video vorher einfrieren, ca. 1,65 s)
 *  - shoo:       breitet freundlich die Arme aus (bis 0,5 s), Hände winken sanft "geht bitte da rüber", Kopf leicht geneigt
 *  - photo:      hebt das Handy mit beiden Händen vor das Gesicht (bis 0,6 s), Blitz bei 1,0 s (und alle 2 s erneut)
 *  - swingsit:   (Kind) sitzt auf einem Schaukelsitz (Sitz 0,42 m bei Kind-Maßstab 0,6 → Figur y ≈ 0,15), hält die Ketten,
 *                baumelt fröhlich mit den Beinen
 *  - sandplay:   (Kind) kniet und buddelt fröhlich mit beiden Händen, Kopf wippt
 */
export const PINCH_SPOT: P3 = [-0.06, 0.07, 0.55];
export const PINCH_HOLD: P3 = [-0.22, 1.12, 0.55];
export const RECAP_L: P3 = [0.07, 1.12, 0.36];
const spritzePose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'notice': {
      const p = base();
      const jolt = Math.sin(Math.PI * clamp(time / 0.3)) * (1 - clamp(time / 0.3));
      const k = easeInOut(clamp((time - 0.1) / 0.5));
      p.torsoX = 0.16 * k + breathe - 0.08 * jolt;
      p.headX = 0.55 * k;
      p.hipY = 0.98 - 0.02 * k;
      const tr = time > 0.6 ? Math.sin(time * 1.7) * 0.01 : 0;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.24, 1.0 + tr, 0.32], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.24, 1.0 - tr, 0.32], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'pinchpick': {
      const down = easeInOut(clamp(time / 0.6));
      const up = easeInOut(clamp((time - 1.0) / 1.0));
      const sq = squatReach();
      sq.torsoX = 0.55;
      sq.headX = 0.45;
      const p = mix(mix(base(), sq, down), base(), up);
      p.headX = lerpN(0.45 * down, 0.25, up);
      p.torsoX = lerpN(p.torsoX, -0.05, up);
      const g = easeInOut(clamp((time - 0.2) / 0.7));
      const rest: P3 = [-0.2, 0.55, 0.3];
      reachR(p, time < 0.95 ? lerp3t(rest, PINCH_SPOT, g) : lerp3t(PINCH_SPOT, PINCH_HOLD, up), 0.37, [0.6, -1, -0.3]);
      // linke Hand stützt sich auf dem Knie ab, dann locker
      reachL(p, lerp3t([0.22, 0.6, 0.3], [0.24, 0.9, 0.05], up), 0.33);
      p.item = time > 0.9 ? 'syringe' : '';
      return p;
    }
    case 'pinchcarry': {
      const p = dummyPose('walk', time, speed);
      const ph = time * TAU * Math.max(0.8, speed * 0.62);
      p.torsoX = -0.04;
      p.headX = 0.25;
      reachR(p, [PINCH_HOLD[0] - 0.02, PINCH_HOLD[1] + 0.02 * Math.sin(ph * 2), PINCH_HOLD[2]], 0.37, [0.6, -1, -0.3]);
      p.item = 'syringe';
      return p;
    }
    case 'recap': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const push = easeInOut(clamp((time - 0.5) / 0.9));
      const slip = easeInOut(clamp((time - 1.45) / 0.45));
      const tr = time > 0.5 ? Math.sin(time * 23) * 0.004 : 0;
      p.torsoX = 0.14 * k + breathe;
      p.headX = 0.1 + 0.5 * k;
      const L: P3 = RECAP_L;
      // Kappe steckt mit dem geschlossenen Ende in der linken Hand, Öffnung zeigt nach rechts (−x)
      const mouth: P3 = [L[0] - 0.065, L[1], L[2]];
      const finger: P3 = [L[0] - 0.01, L[1] + 0.045, L[2] + 0.01];
      // Nadelspitze (Dummy-System): nähert sich der Kappenöffnung, rutscht dann ab Richtung Finger (bleibt 2 cm davor)
      const t0: P3 = [mouth[0] - 0.13, mouth[1] + 0.01, mouth[2] + 0.02];
      const t1: P3 = [mouth[0] - 0.008, mouth[1], mouth[2]];
      const t2: P3 = [finger[0] - 0.02, finger[1], finger[2]];
      const tip = lerp3t(lerp3t(t0, t1, push), t2, slip);
      const R: P3 = [tip[0] - 0.168, tip[1] - 0.012 + tr, tip[2] + 0.02];
      reachR(p, lerp3t([-0.22, 0.95, 0.1], R, k), 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], L, k), 0.36, [0.6, -1, -0.3]);
      p.aim = tip;
      p.item = 'recap';
      return p;
    }
    case 'shoo': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const w = time > 0.5 ? Math.sin((time - 0.5) * 5.5) : 0;
      p.torsoX = 0.06 * k + breathe;
      p.headX = 0.15 * k;
      p.torsoZ = 0.03 * w * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.72, 1.32 + 0.04 * w, 0.32], k), 0.33, [0.3, -1, -0.6]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.72, 1.32 - 0.04 * w, 0.32], k), 0.33, [0.3, -1, -0.6]);
      p.foreZ -= 0.35 * w * k;
      p.foreZL += 0.35 * w * k;
      return p;
    }
    case 'photo': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      p.torsoX = -0.02 * k + breathe;
      p.headX = 0.05 * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.03, 1.5, 0.36], k), 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.06, 1.47, 0.34], k), 0.33, [0.6, -1, -0.3]);
      p.item = k > 0.2 ? 'photo' : '';
      const f = time >= 1.0 ? (time - 1.0) % 2 : 9;
      p.snap = f < 0.25 ? 1 - f / 0.25 : 0;
      return p;
    }
    case 'swingsit': {
      const p = chairSit(time);
      const kick = Math.sin(time * 4.2);
      p.legL = L3(-1.45 + 0.35 * kick, 0.06, 1.25 - 0.45 * kick);
      p.legR = L3(-1.45 - 0.35 * kick, -0.06, 1.25 + 0.45 * kick);
      p.torsoX = -0.05 + 0.04 * kick;
      p.headX = -0.1 + Math.sin(time * 2.1) * 0.06;
      p.headY = Math.sin(time * 1.3) * 0.25;
      // Hände an den Ketten (seitlich, ca. 0,23 m neben der Mitte, etwas über Schulterhöhe)
      reachR(p, [-0.24, 1.25, 0.02], 0.33, [0.6, -1, 0.3]);
      reachL(p, [0.24, 1.25, 0.02], 0.33, [0.6, -1, 0.3]);
      return p;
    }
    case 'sandplay': {
      const kneel = kneelPose();
      kneel.torsoX = 0.6;
      const k = easeInOut(clamp(time / 0.5));
      const p = mix(base(), kneel, k);
      const s = Math.max(0, time - 0.4);
      const a = Math.sin(s * 5.2);
      const b = Math.sin(s * 5.2 + Math.PI);
      reachR(p, lerp3t([-0.2, 0.55, 0.3], [-0.14 + 0.05 * a, 0.12 + 0.12 * Math.max(0, a), 0.45 + 0.08 * a], k), 0.33);
      reachL(p, lerp3t([0.2, 0.55, 0.3], [0.14 + 0.05 * b, 0.12 + 0.12 * Math.max(0, b), 0.45 + 0.08 * b], k), 0.33);
      p.headX = 0.3 + 0.08 * Math.sin(s * 2.6);
      p.headY = 0.2 * Math.sin(s * 1.1);
      return p;
    }
  }
  return null;
};

// ---------- Wecker (Spezial: verschlafen) ----------
/**
 * Bewegungen für das Wecker-Spezial (wiederverwendbar). Bett-Haltungen: Dummy liegt/sitzt auf einer Matratze; Hüfte 0,56 m über dem
 * Ursprung (Matratze ca. 0,45–0,5 m hoch), Beine gestreckt nach vorn (+z), Kopf zum Kissen (−z).
 *  - bedsleep:   liegt im Kissen, schläft (ruhiges Atmen)
 *  - bedwake:    schreckt hoch (0–0,3 s, Arme fliegen hoch), sitzt aufrecht und starrt nach vorn auf die Uhr (ab 0,9 s Hände an die Wangen)
 *  - bedsit:     sitzt aufrecht im Bett, Hände auf der Decke
 *  - bedflop:    lässt sich aus dem Sitzen zurück ins Kissen fallen (0,25–0,8 s, federt nach), Arme locker ausgebreitet
 *  - bedwrite:   halb aufgerichtet im Kissen, schaut auf den Kalender auf dem Schoß (LAP_CAL); rechte Hand mit Stift zieht
 *                0,3–1,4 s einen Kringel um die Zahl, schreibt 1,5–3,3 s "FEIERTAG" darunter (links → rechts)
 *  - bedhat:     setzt mit beiden Händen ein Partyhütchen auf (Hände am Kopf 0,4–0,9 s) – Hütchen über den Wert "partyhat" (0 → 1)
 *  - bedconfetti: hält die Konfetti-Kanone hoch (bis 0,5 s), Schuss bei 0,6 s, jubelt
 *  - bedcall:    gemütlich halb liegend, Handy links am Ohr (phoneL), rechte Hand hinter dem Kopf, nickt beim Reden
 *  - bedpoint:   Handy links am Ohr, zeigt mit rechts zufrieden auf den Kalender auf dem Schoß
 *  - bedwave:    halb liegend, winkt mit links (zur Kamera), rechte Hand hinter dem Kopf
 *  - throwclock: steht, holt mit rechts über dem Kopf aus (bis 0,5 s) und wirft (Abwurf bei 0,62 s), schaut hinterher
 *  - hammer:     steht, schlägt mit dem Hammer zweimal von oben auf etwas ca. 0,8 m vor ihm auf 0,7 m Höhe (Treffer 0,6 s + 1,6 s),
 *                ab 2,1 s richtet er sich auf, Hammer locker in der Hand
 *  - watering:   steht, gießt mit der Gießkanne in der rechten Hand (vor ihm), schaut nach unten
 *  - lookup:     richtet sich aus dem Gießen auf, Kopf hoch (schaut etwas in der Luft nach), Kanne sinkt
 *  - calsearch:  steht, Handy rechts am Ohr, linker Zeigefinger fährt über einen Wandkalender ca. 0,5 m vor ihm (Reihe für Reihe)
 *  - chefhm:     steht, Handy rechts am Ohr, linke Hand in die Hüfte, Kopf leicht schief ("Hm?") – mit Wert "brow"
 */
export const LAP_CAL = {x: -0.02, y: 0.66, z: 0.4, lean: 0.62};
/** Punkt auf dem Kalenderblatt (u nach rechts aus Sicht des Betrachters, v nach oben, Meter ab Unterkante) → Dummy-System */
export const lapCalPoint = (u: number, v: number, out = 0.014): P3 => {
  const l = LAP_CAL.lean;
  const y = v * Math.cos(l) + out * Math.sin(l);
  const z = -v * Math.sin(l) + out * Math.cos(l);
  // Kalender schaut zum Dummy (Drehung 180° um y)
  return [LAP_CAL.x - u, LAP_CAL.y + y, LAP_CAL.z - z];
};
const BED_HIP = 0.56;
const bedBody = (lean: number, time: number): DummyPose => {
  const p = base();
  p.hipY = BED_HIP;
  p.legL = L3(-1.57, 0.06, 0.02);
  p.legR = L3(-1.57, -0.06, 0.02);
  p.torsoX = lean + Math.sin(time * 1.6) * 0.006;
  p.headX = 0.1;
  // Hände liegen auf der Decke neben den Oberschenkeln
  p.armL = L3(-0.35 - lean * 0.75, 0.25, -0.5);
  p.armR = L3(-0.35 - lean * 0.75, -0.25, -0.5);
  return p;
};
const LIE = -1.3;
const RECLINE = -0.62;
const headTop = (lean: number, up = 0.88): P3 => [0, BED_HIP + 0.06 + up * Math.cos(lean), up * Math.sin(lean)];
const handsLap = (p: DummyPose, lean: number) => {
  void lean;
  reachR(p, [-0.17, 0.66, 0.3], 0.33, [0.6, -1, -0.4]);
  reachL(p, [0.17, 0.66, 0.3], 0.33, [0.6, -1, -0.4]);
};
const behindHead = (p: DummyPose, lean: number, side: 1 | -1) => {
  const h = headTop(lean, 0.74);
  const t: P3 = [side * 0.13, h[1] - 0.02 * Math.cos(lean), h[2] - 0.06];
  if (side < 0) reachR(p, t, 0.33, [1, 0.5, -0.5]);
  else reachL(p, t, 0.33, [1, 0.5, -0.5]);
};
const phoneEarL = (p: DummyPose, lean: number, talk: number) => {
  const h = headTop(lean, 0.74);
  reachL(p, [0.15, h[1] - 0.02, h[2] + 0.04 + talk], 0.33, [0.8, -0.6, -0.3]);
  p.phoneL = true;
};
const weckerPose = (motion: Motion, time: number): DummyPose | null => {
  switch (motion) {
    case 'bedsleep': {
      const p = bedBody(LIE, time);
      const b = Math.sin(time * 1.7);
      p.chest = 0.25 + 0.25 * b;
      p.headX = 0.3;
      p.headY = -0.25;
      p.armL = L3(-0.15, 0.35, -0.3);
      p.armR = L3(-0.15, -0.35, -0.3);
      return p;
    }
    case 'bedsit': {
      const p = bedBody(-0.06, time);
      p.headX = 0.12 + Math.sin(time * 0.9) * 0.03;
      handsLap(p, -0.06);
      return p;
    }
    case 'bedwake': {
      const j = easeInOut(clamp(time / 0.28));
      const settle = easeInOut(clamp((time - 0.28) / 0.4));
      const lean = LIE + (0.14 - LIE) * j - 0.18 * settle;
      const p = bedBody(lean, time);
      const tr = time > 0.6 ? Math.sin(time * 31) * 0.006 + Math.sin(time * 23) * 0.004 : 0;
      p.torsoX += tr;
      p.headX = 0.3 - 0.2 * j + 0.12 * settle;
      p.headY = 0;
      const fling = Math.sin(clamp(time / 0.7) * Math.PI);
      const cheeks = easeInOut(clamp((time - 0.9) / 0.4));
      p.armL = L3(-0.6 - 1.6 * fling, 0.3 + 0.9 * fling, -0.4 - 0.6 * fling);
      p.armR = L3(-0.6 - 1.6 * fling, -0.3 - 0.9 * fling, -0.4 - 0.6 * fling);
      if (cheeks > 0.001) {
        const q = {...p};
        const h = headTop(lean, 0.74);
        reachR(q, [-0.13, h[1] - 0.04, h[2] + 0.06], 0.33, [0.9, -0.8, -0.2]);
        reachL(q, [0.13, h[1] - 0.04, h[2] + 0.06], 0.33, [0.9, -0.8, -0.2]);
        p.armR = mixLimb(p.armR, q.armR, cheeks);
        p.armL = mixLimb(p.armL, q.armL, cheeks);
        p.foreZ = q.foreZ * cheeks;
        p.foreZL = q.foreZL * cheeks;
      }
      p.chest = 0.4 * j;
      return p;
    }
    case 'bedflop': {
      const f = clamp((time - 0.25) / 0.55);
      const fall = f * f;
      const bounce = time > 0.8 ? Math.sin(clamp((time - 0.8) / 0.45) * Math.PI) * 0.07 * (1 - clamp((time - 0.8) / 0.45)) : 0;
      const lean = -0.06 + (LIE - 0.06 + 0.06) * fall + bounce;
      const p = bedBody(lean, time);
      const spread = easeInOut(clamp((time - 0.3) / 0.6));
      p.armL = L3(-0.6 + 0.5 * spread, 0.25 + 0.9 * spread, -0.5 + 0.2 * spread);
      p.armR = L3(-0.6 + 0.5 * spread, -0.25 - 0.9 * spread, -0.5 + 0.2 * spread);
      p.headX = 0.12 + 0.18 * fall;
      p.chest = time > 0.8 ? 0.3 * Math.max(0, Math.sin((time - 0.8) * 2)) : 0;
      return p;
    }
    case 'bedwrite': {
      const p = bedBody(RECLINE, time);
      p.headX = 0.62;
      p.headY = -0.05;
      // Stiftspitze auf dem Blatt: Kringel um die Zahl, dann Schrift
      const {numY, writeY, w} = {numY: 0.155, writeY: 0.063, w: 0.18};
      let u = 0.06;
      let v = numY + 0.06;
      let lift = 0.03;
      if (time >= 0.3 && time < 1.4) {
        const a = ((time - 0.3) / 1.1) * Math.PI * 2 * 1.08 + 0.3;
        u = Math.sin(a) * 0.055;
        v = numY + Math.cos(a) * 0.063;
        lift = 0;
      } else if (time >= 1.4 && time < 1.5) {
        const k = (time - 1.4) / 0.1;
        u = lerpN(Math.sin(Math.PI * 2 * 1.08 + 0.3) * 0.055, -w * 0.44, k);
        v = lerpN(numY + Math.cos(Math.PI * 2 * 1.08 + 0.3) * 0.063, writeY, k);
        lift = 0.02 * Math.sin(k * Math.PI);
      } else if (time >= 1.5 && time < 3.3) {
        const k = (time - 1.5) / 1.8;
        u = -w * 0.44 + w * 0.88 * k;
        v = writeY + Math.sin(time * 38) * 0.012;
        lift = 0;
      } else if (time >= 3.3) {
        const k = easeInOut(clamp((time - 3.3) / 0.5));
        u = w * 0.44 + 0.03 * k;
        v = writeY + 0.08 * k;
        lift = 0.05 * k;
      }
      const tip = lapCalPoint(u, v, 0.016 + lift);
      // Hand sitzt über/hinter der Stiftspitze (Stift zeigt nach unten vorn)
      reachR(p, [tip[0] - 0.01, tip[1] + 0.085, tip[2] - 0.05], 0.36, [0.6, -1, -0.5]);
      // linke Hand hält den Kalender seitlich fest
      const hold = lapCalPoint(-0.11, 0.12, 0.0);
      reachL(p, hold, 0.33, [0.6, -1, -0.3]);
      p.item = 'pen';
      return p;
    }
    case 'bedhat': {
      const p = bedBody(RECLINE, time);
      const up = easeInOut(clamp(time / 0.4)) * (1 - easeInOut(clamp((time - 0.9) / 0.4)));
      const h = headTop(RECLINE, 0.86);
      const low: P3 = [0, 0.75, 0.25];
      const q = {...p};
      reachR(q, lerp3t([-0.12, low[1], low[2]], [-0.09, h[1], h[2] + 0.02], up), 0.33, [1, 0.3, -0.5]);
      reachL(q, lerp3t([0.12, low[1], low[2]], [0.09, h[1], h[2] + 0.02], up), 0.33, [1, 0.3, -0.5]);
      const base0 = bedBody(RECLINE, time);
      handsLap(base0, RECLINE);
      const k = easeInOut(clamp(time / 0.25));
      p.armR = mixLimb(base0.armR, q.armR, k);
      p.armL = mixLimb(base0.armL, q.armL, k);
      p.foreZ = q.foreZ * k;
      p.foreZL = q.foreZL * k;
      p.headX = 0.15 - 0.1 * up;
      return p;
    }
    case 'bedconfetti': {
      const p = bedBody(RECLINE, time);
      const up = easeInOut(clamp(time / 0.5));
      p.armR = L3(-0.5 - 2.35 * up, -0.25 + 0.05 * up, -0.4 + 0.3 * up);
      p.foreZ = 0;
      const jolt = time > 0.6 ? Math.sin(clamp((time - 0.6) / 0.25) * Math.PI) : 0;
      p.armR.sx += 0.12 * jolt;
      p.armL = L3(-0.5 - 2.1 * easeInOut(clamp((time - 0.7) / 0.4)), 0.35, -0.6);
      p.headX = -0.2 * up;
      p.tool = 'cannon';
      p.fists = false;
      return p;
    }
    case 'bedcall': {
      const lean = -0.78;
      const p = bedBody(lean, time);
      const talk = Math.sin(time * 5.5) * 0.004;
      phoneEarL(p, lean, talk);
      behindHead(p, lean, -1);
      p.headX = 0.12 + Math.sin(time * 3.1) * 0.05;
      p.headY = 0.1 + Math.sin(time * 1.3) * 0.06;
      p.legR = L3(-1.45, -0.04, 0.35);
      return p;
    }
    case 'bedpoint': {
      const lean = RECLINE;
      const p = bedBody(lean, time);
      phoneEarL(p, lean, 0);
      const k = easeInOut(clamp(time / 0.5));
      const tgt = lapCalPoint(0.0, 0.24, 0.12);
      const tap = Math.sin(time * 7) * 0.012 * k;
      const q = {...p};
      reachR(q, [tgt[0] - 0.02, tgt[1] + 0.06 + tap, tgt[2] - 0.12], 0.33, [0.6, -1, -0.5]);
      const b0 = bedBody(lean, time);
      handsLap(b0, lean);
      p.armR = mixLimb(b0.armR, q.armR, k);
      p.foreZ = q.foreZ * k;
      p.headX = 0.25 + Math.sin(time * 2.4) * 0.06;
      p.headY = 0.05;
      return p;
    }
    case 'bedwave': {
      const lean = -0.72;
      const p = bedBody(lean, time);
      behindHead(p, lean, -1);
      const k = easeInOut(clamp(time / 0.5));
      p.armL = L3(-0.6 - 1.2 * k, 0.3 + 1.2 * k, -0.4 - 1.0 * k);
      p.foreZL = (0.3 + Math.sin(time * 8) * 0.45) * k;
      p.headX = 0.05;
      p.headY = 0.25;
      return p;
    }
    case 'throwclock': {
      const p = base();
      const wind = easeInOut(clamp(time / 0.5));
      const thr = easeInOut(clamp((time - 0.5) / 0.22));
      const fol = easeInOut(clamp((time - 0.72) / 0.5));
      p.torsoX = -0.18 * wind + 0.42 * thr - 0.2 * fol;
      p.torsoY = -0.25 * wind + 0.35 * thr - 0.1 * fol;
      p.legL = L3(-0.35 * wind, 0.08, 0.1);
      p.legR = L3(0.3 * wind, -0.08, 0.15);
      p.armR = L3(-0.3 - 2.5 * wind + 1.2 * thr + 0.6 * fol, -0.25 - 0.1 * wind, -0.2 - 1.6 * wind + 1.5 * thr);
      p.armL = L3(-1.3 * wind + 0.6 * thr + 0.5 * fol, 0.25, -0.4);
      p.headX = -0.12 - 0.15 * fol;
      return p;
    }
    case 'hammer': {
      const p = base();
      // Ausholen/Schlag: Winkel des rechten Arms (Oberarm) über die Zeit
      const hit = (t0: number, t1: number) => {
        const up = easeInOut(clamp((time - t0) / 0.45));
        const down = clamp((time - t0 - 0.45) / 0.15);
        return {up: up * (1 - down), down};
      };
      const h1 = hit(0, 0.6);
      const h2 = hit(1.0, 1.6);
      const cur = time < 1.0 ? h1 : h2;
      const lift = cur.up;
      const impact = time < 1.0 ? (time > 0.6 ? 1 : 0) : time > 1.6 ? 1 : 0;
      const relax = easeInOut(clamp((time - 2.1) / 0.6));
      const bendFwd = 0.4 * (time < 0.25 ? easeInOut(time / 0.25) : 1) * (1 - relax);
      p.torsoX = bendFwd - 0.25 * lift + (impact ? 0.03 : 0);
      p.hipY = 0.98 - 0.05 * (1 - relax);
      p.legL = L3(-0.25, 0.1, 0.2);
      p.legR = L3(0.15, -0.1, 0.2);
      // Treffer: Arm + Hammer in einer Linie schräg nach unten (Kopf ca. 0,77 m vor ihm, 0,25 m rechts, 0,74 m hoch)
      p.armR = L3(-1.1 - 1.8 * lift, -0.05 - 0.1 * lift, -0.05 - 1.45 * lift);
      if (relax > 0) p.armR = mixLimb(p.armR, L3(-0.1, -0.12, -0.25), relax);
      p.armL = L3(-0.5 * (1 - relax), 0.3, -0.5);
      p.headX = 0.35 * (1 - relax);
      p.tool = 'hammer';
      return p;
    }
    case 'holdhammer': {
      const p = weckerPose('hammer', 3.0 + time)!;
      p.torsoX = Math.sin(time * 2.2) * 0.012;
      p.headX = 0.15 + Math.sin(time * 0.8) * 0.04;
      return p;
    }
    case 'watering': {
      const p = base();
      p.torsoX = 0.12 + Math.sin(time * 2.2) * 0.01;
      p.headX = 0.45;
      p.armR = L3(-0.95, -0.12, -0.25);
      p.armL = L3(-0.1, 0.12, -0.2);
      return p;
    }
    case 'lookup': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = 0.12 * (1 - k) - 0.05 * k;
      p.headX = 0.45 * (1 - k) - 0.15 * k;
      p.headY = 0.15 * k;
      p.armR = L3(-0.95 + 0.6 * k, -0.12, -0.25);
      p.armL = L3(-0.1, 0.12, -0.2);
      return p;
    }
    case 'calsearch': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      p.armR = L3(-2.0, 0.3, -2.3);
      p.smartphone = true;
      // Finger fährt Reihe für Reihe über den Kalender (Reihe alle 0,9 s)
      const row = Math.floor(time / 0.9) % 5;
      const ph = (time % 0.9) / 0.9;
      const x = 0.42 - 0.42 * ph;
      const y = 1.56 - row * 0.084;
      const tgt: P3 = lerp3t([0.25, 1.0, 0.2], [x, y, 0.44], k);
      reachL(p, tgt, 0.36, [0.6, -1, -0.2]);
      p.headX = -0.05 + 0.1 * (row / 4);
      p.headY = 0.25 * k + (x - 0.2) * 0.6 * k;
      p.torsoX = 0.03;
      return p;
    }
    case 'chefhm': {
      const p = base();
      p.armR = L3(-2.0, 0.3, -2.3);
      p.smartphone = true;
      p.armL = L3(0.15, 0.55, -1.5);
      p.torsoZ = 0.03;
      p.headX = 0.05;
      p.headY = 0;
      p.torsoX = Math.sin(time * 2.2) * 0.01;
      return p;
    }
  }
  return null;
};

// ---------- WG-Küche (Spezial: Mitbewohner-Joghurt) ----------
/**
 * Bewegungen für Dummy UND Mitbewohner (Kumpel) – alles comichaft:
 *  - fridgeopen:  steht vor dem Kühlschrank (Dummy bei WG_FRIDGE_STAND, face 0): linke Hand greift den Griff (bis 0,4 s), zieht die Tür auf
 *                 (0,4–1,2 s, Tür-Wert "door" 0 → 1 genau in dieser Zeit), beugt sich hinein (1,3–2,0 s), nimmt den Becher (Griff 2,0 s),
 *                 richtet sich auf und hält den leeren Becher vor die Augen (bis 2,8 s) – Becher links (item 'emptycup')
 *  - aghast:      entsetzt erstarren: zuckt zurück (0–0,25 s), leerer Becher links hoch, rechte Hand an den Kopf, zittert
 *  - pressbutton: rechte Faust hoch (bis 0,6 s), knallt auf den großen Knopf 0,5 m vor ihm (Treffer 0,72 s), bleibt drauf
 *  - writenote:   steht am Tisch (Platte 0,76 m), vorgebeugt, schreibt mit dickem Stift auf einen Zettel 0,42 m vor ihm (kritzelt)
 *  - sticknote:   klebt den Zettel auf den Becher 0,4 m vor ihm (drücken bei 0,5 s, glattstreichen bis 1,0 s)
 *  - typedesk:    sitzt (Stuhl 0,45 m) und tippt auf dem Laptop 0,45 m vor ihm (Hände abwechselnd), Kopf leicht gesenkt
 *  - slideletter: kniet (0,6 s), schiebt mit rechts einen Brief über den Boden nach vorn (0,6–1,0 s), alle 1,0 s erneut
 *  - stamp:       Stempel rechts hoch (bis 0,45 s), kräftig runter auf den Tisch 0,42 m vor ihm (Treffer 0,58 s), hoch ab 0,9 s
 *  - shelve:      hebt den Ordner rechts ins Regal (Brett 1,55 m, 0,32 m vor ihm; oben bei 0,8 s), schiebt ihn hinein (bis 1,3 s),
 *                 loslassen 1,35 s, dann Hände in die Hüften + zufrieden nicken
 *  - spoon:       (Mitbewohner) verstohlen Joghurt löffeln: Becher links vor der Brust, Löffel rechts zum Mund (alle 1,4 s), Blick hin und her
 *  - readnote:    hält den Becher mit Zettel rechts vor das Gesicht und liest (bis 1,2 s), dann erschrocken zurückzucken, Arm weit weg
 *  - putback:     stellt den Becher ganz langsam 0,5 m vor sich auf 1,05 m ab (bis 2,2 s, loslassen 2,3 s), Hände vorsichtig gehoben
 *  - openletters: öffnet Briefe mit beiden Händen (alle 1,8 s ein neuer: Rechnung → 1. Mahnung → 2. Mahnung), wird immer entsetzter
 *  - countcoins:  sitzt am Tisch, legt mit rechts Münzen einzeln vom Häufchen (0,38 m vor ihm) nach rechts (alle 0,8 s eine)
 *  - wipebrow:    wischt sich mit rechts Joghurt von der Stirn (0–0,9 s), probiert vom Finger (1,1–1,6 s), dann Daumen hoch (ab 2,1 s)
 */
export const WG_FRIDGE_STAND: P3 = [-1.55, 0, -1.05];
const FRIDGE_HINGE: [number, number] = [0.93, 0.55]; // Scharnier im Dummy-System (x, z) bei WG_FRIDGE_STAND, face 0
const doorAngleAt = (time: number) => 1.85 * easeInOut(clamp((time - 0.4) / 0.8));
export const WG_LETTERS = ['Rechnung', '1. Mahnung', '2. Mahnung'];
const wgPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'fridgeopen': {
      const p = base();
      const lean = easeInOut(clamp((time - 1.25) / 0.7)) * (1 - easeInOut(clamp((time - 2.05) / 0.7)));
      p.torsoX = 0.05 + 0.42 * lean + breathe;
      p.headX = 0.1 + 0.25 * lean - 0.15 * easeInOut(clamp((time - 2.1) / 0.6));
      p.torsoY = 0.18 * lean;
      const a = doorAngleAt(time);
      const handle: P3 = [FRIDGE_HINGE[0] - 0.64 * Math.cos(a), 1.17, FRIDGE_HINGE[1] - 0.64 * Math.sin(a)];
      const shelf: P3 = [0.36, 1.08, 0.74];
      const look: P3 = [0.12, 1.55, 0.34];
      let L: P3;
      if (time < 0.4) L = lerp3t(restL, handle, easeInOut(time / 0.4));
      else if (a < 0.62) L = handle;
      else if (time < 2.0) L = lerp3t(lerp3t(restL, handle, 0.4), shelf, easeInOut(clamp((time - 1.25) / 0.75)));
      else L = lerp3t(shelf, look, easeInOut(clamp((time - 2.0) / 0.8)));
      reachL(p, L, 0.33, [0.6, -1, -0.3]);
      reachR(p, [-0.24, 0.93 + 0.02 * lean, 0.1 + 0.1 * lean], 0.33);
      p.item = time >= 2.0 ? 'emptycup' : '';
      return p;
    }
    case 'aghast': {
      const p = base();
      const jolt = Math.sin(Math.PI * clamp(time / 0.35)) * (1 - clamp(time / 0.35));
      const k = easeInOut(clamp(time / 0.35));
      const tr = time > 0.35 ? Math.sin(time * 31) * 0.008 : 0;
      p.torsoX = -0.1 * k - 0.15 * jolt + tr;
      p.headX = -0.05 * k - 0.2 * jolt;
      p.hipY = 0.98 + 0.02 * jolt;
      p.legL = L3(0.08 * k, 0.1, 0.05);
      p.legR = L3(-0.05 * k, -0.1, 0.05);
      reachL(p, lerp3t([0.12, 1.55, 0.34], [0.2, 1.72 + tr, 0.36], k), 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t(rest, [-0.17, 1.82 + tr, 0.05], k), 0.33, [0.4, -0.6, -0.8]);
      p.item = 'emptycup';
      return p;
    }
    case 'pressbutton': {
      const p = base();
      const up = easeInOut(clamp(time / 0.6));
      const down = clamp((time - 0.6) / 0.12);
      const hit = down * down;
      p.torsoX = 0.05 - 0.08 * up + 0.32 * hit + breathe;
      p.headX = 0.25 + 0.15 * hit;
      const high: P3 = [-0.16, 1.85, 0.25];
      const top: P3 = [-0.04, 1.03, 0.5];
      reachR(p, time < 0.6 ? lerp3t(rest, high, up) : lerp3t(high, top, hit), 0.33, [0.5, -0.6, -0.6]);
      reachL(p, lerp3t(restL, [0.25, 1.0, 0.18], up), 0.33);
      p.fists = true;
      return p;
    }
    case 'writenote': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = 0.45 * k + breathe;
      p.headX = 0.35 * k;
      p.hipY = 0.98 - 0.03 * k;
      const s = Math.max(0, time - 0.5);
      const scr: P3 = [-0.05 + 0.04 * Math.sin(s * 9), 0.81 + 0.012 * Math.abs(Math.sin(s * 18)), 0.42 + 0.02 * Math.sin(s * 4.5)];
      reachR(p, lerp3t(rest, scr, k), 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.12, 0.79, 0.4], k), 0.33, [0.6, -1, -0.3]);
      p.item = 'marker';
      return p;
    }
    case 'sticknote': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const sw = easeInOut(clamp((time - 0.55) / 0.45));
      const back = easeInOut(clamp((time - 1.1) / 0.5));
      p.torsoX = 0.38 * k * (1 - 0.6 * back) + breathe;
      p.headX = 0.3 * k;
      const press: P3 = [-0.06 + 0.07 * sw, 0.83, 0.37];
      reachR(p, lerp3t(lerp3t(rest, press, k), [-0.22, 1.0, 0.25], back), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.1, 0.86, 0.42], k * (1 - back)), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'typedesk': {
      const p = chairSit(time);
      p.torsoX = 0.12 + Math.sin(time * 2.2) * 0.008;
      p.headX = 0.32 + 0.03 * Math.sin(time * 1.3);
      p.headY = 0.06 * Math.sin(time * 0.7);
      const tapR = Math.max(0, Math.sin(time * 15));
      const tapL = Math.max(0, Math.sin(time * 15 + 2.1));
      reachR(p, [-0.11 + 0.02 * Math.sin(time * 3.1), 0.8 + 0.03 * tapR, 0.43], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.11 + 0.02 * Math.sin(time * 2.3), 0.8 + 0.03 * tapL, 0.43], 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'slideletter': {
      const kn = kneelPose();
      kn.torsoX = 0.75;
      kn.headX = 0.2;
      const k = easeInOut(clamp(time / 0.6));
      const p = mix(base(), kn, k);
      const c = time < 0.6 ? 0 : ((time - 0.6) % 1.0) / 1.0;
      const push = easeInOut(clamp(c / 0.4));
      const ret = easeInOut(clamp((c - 0.45) / 0.45));
      const floor: P3 = [-0.06, 0.04, 0.42 + 0.33 * push];
      const R = lerp3t(floor, [-0.12, 0.35, 0.35], ret);
      reachR(p, time < 0.6 ? lerp3t([-0.2, 0.55, 0.3], [-0.06, 0.05, 0.42], k) : R, 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.2, 0.55, 0.3], [0.2, 0.12, 0.42], k), 0.33);
      return p;
    }
    case 'stamp': {
      const p = base();
      const up = easeInOut(clamp(time / 0.45));
      const down = clamp((time - 0.45) / 0.13);
      const lift = easeInOut(clamp((time - 0.9) / 0.4));
      p.torsoX = 0.2 + 0.18 * down * (1 - lift) + breathe;
      p.headX = 0.35;
      const high: P3 = [-0.12, 1.32, 0.33];
      const hit: P3 = [-0.04, 0.9, 0.42];
      const R = time < 0.45 ? lerp3t(rest, high, up) : lerp3t(lerp3t(high, hit, down * down), [-0.12, 1.12, 0.34], lift);
      reachR(p, R, 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.17, 0.8, 0.4], up), 0.33, [0.6, -1, -0.3]);
      p.item = 'stamp';
      p.fists = true;
      return p;
    }
    case 'shelve': {
      const p = base();
      const lift = easeInOut(clamp(time / 0.8));
      const push = easeInOut(clamp((time - 0.8) / 0.5));
      const done = easeInOut(clamp((time - 1.4) / 0.5));
      p.torsoX = -0.06 * lift * (1 - done) + breathe;
      p.headX = -0.25 * lift * (1 - done) + 0.08 * done * Math.sin(Math.max(0, time - 1.9) * 6);
      const hold: P3 = [-0.12, 1.0, 0.3];
      const at: P3 = [-0.02, 1.73, 0.27 + 0.1 * push];
      const hip: P3 = [-0.25, 1.0, -0.02];
      reachR(p, done > 0 ? lerp3t(at, hip, done) : lerp3t(hold, at, lift), 0.33, done > 0 ? [0.7, -0.2, -0.8] : [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.25, 1.0, -0.02], done), 0.33, [0.7, -0.2, -0.8]);
      p.item = time < 1.35 ? 'folder' : '';
      return p;
    }
    case 'spoon': {
      const p = base();
      const c = (time % 1.4) / 1.4;
      const toMouth = Math.sin(Math.PI * clamp(c / 0.6));
      p.hipY = 0.95;
      p.legL = L3(-0.2, 0.08, 0.35);
      p.legR = L3(-0.2, -0.08, 0.35);
      p.torsoX = 0.18 + breathe;
      p.headX = 0.12 + 0.1 * toMouth;
      p.headY = 0.5 * Math.sin(time * 1.9) * (1 - toMouth * 0.7);
      const cup: P3 = [0.06, 1.2, 0.3];
      reachL(p, cup, 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t([-0.02, 1.25, 0.32], [-0.02, 1.62, 0.2], toMouth), 0.36, [0.6, -1, -0.3]);
      p.item = 'spoon';
      return p;
    }
    case 'readnote': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const sh = clamp((time - 1.2) / 0.25);
      const jolt = Math.sin(Math.PI * sh) * (1 - sh * 0.5);
      const away = easeInOut(clamp((time - 1.2) / 0.4));
      const tr = time > 1.4 ? Math.sin(time * 29) * 0.006 : 0;
      p.torsoX = 0.08 * k * (1 - away) - 0.18 * away + breathe;
      p.headX = 0.05 * k - 0.15 * jolt;
      p.hipY = 0.98 + 0.02 * jolt;
      reachR(p, lerp3t(lerp3t(rest, [-0.22, 1.5, 0.32], k), [-0.24, 1.45 + tr, 0.5], away), 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.22, 1.55, 0.25], away), 0.33, [0.5, -0.8, -0.6]);
      p.item = 'cupnote';
      return p;
    }
    case 'putback': {
      const p = base();
      const k = easeInOut(clamp(time / 2.2));
      const back = easeInOut(clamp((time - 2.35) / 0.6));
      p.torsoX = -0.15 + 0.3 * k * (1 - back) + breathe;
      p.headX = -0.1 + 0.2 * k;
      const tr = Math.sin(time * 29) * 0.004 * (1 - back);
      const R = lerp3t(lerp3t([-0.24, 1.45, 0.5], [-0.02, 1.08 + tr, 0.55], k), [-0.24, 1.25, 0.25], back);
      reachR(p, R, 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 1.55, 0.25], [0.24, 1.3, 0.25], back), 0.33, [0.5, -0.8, -0.6]);
      p.item = time < 2.3 ? 'cupnote' : '';
      return p;
    }
    case 'openletters': {
      const p = base();
      const n = Math.min(2, Math.floor(time / 1.8));
      const c = (time % 1.8) / 1.8;
      const tear = Math.sin(Math.PI * clamp(c / 0.3));
      const horror = clamp(time / 5.4);
      const shock = Math.sin(Math.PI * clamp((c - 0.35) / 0.3)) * (0.5 + horror);
      const tr = Math.sin(time * 27) * 0.01 * horror;
      p.torsoX = -0.04 - 0.16 * horror - 0.06 * shock + tr;
      p.headX = 0.25 - 0.2 * horror - 0.08 * shock;
      p.hipY = 0.98 - 0.02 * horror;
      p.legL = L3(0.1 * horror, 0.1, 0.06);
      p.legR = L3(-0.05 * horror, -0.1, 0.06);
      reachR(p, [-0.09 - 0.05 * tear, 1.25 + tr, 0.3 + 0.05 * horror], 0.36, [0.6, -1, -0.3]);
      reachL(p, [0.09 + 0.05 * tear, 1.25 - tr, 0.3 + 0.05 * horror], 0.36, [0.6, -1, -0.3]);
      p.item = 'letterread';
      p.label = WG_LETTERS[n];
      return p;
    }
    case 'countcoins': {
      const p = chairSit(time);
      p.torsoX = 0.22 + Math.sin(time * 2.2) * 0.008;
      const c = (time % 0.8) / 0.8;
      const go = easeInOut(clamp((c - 0.1) / 0.5));
      const lift = Math.sin(Math.PI * clamp((c - 0.1) / 0.5));
      p.headX = 0.42 + 0.06 * Math.sin(Math.PI * clamp((c - 0.55) / 0.3));
      reachR(p, [-0.02 - 0.2 * go, 0.8 + 0.06 * lift, 0.4], 0.36, [0.6, -1, -0.3]);
      reachL(p, [0.14, 0.79, 0.36], 0.33, [0.6, -1, -0.3]);
      p.item = c > 0.08 && c < 0.62 ? 'coin' : '';
      return p;
    }
    case 'wipebrow': {
      const p = base();
      const a = easeInOut(clamp(time / 0.35));
      const wipe = clamp((time - 0.3) / 0.6);
      const toM = easeInOut(clamp((time - 1.0) / 0.35)) * (1 - easeInOut(clamp((time - 1.65) / 0.35)));
      void speed;
      const thumb = easeInOut(clamp((time - 2.0) / 0.4));
      p.torsoX = -0.04 + breathe;
      p.headX = -0.12 * a * (1 - thumb) + 0.08 * toM;
      p.headY = 0.12 * Math.sin(Math.max(0, time - 2.4) * 3) * thumb;
      const brow: P3 = [0.08 - 0.18 * wipe, 1.88, 0.2];
      const mouth: P3 = [-0.01, 1.73, 0.22];
      const up: P3 = [-0.3, 1.38, 0.3];
      let R: P3 = time < 0.3 ? lerp3t(rest, [0.08, 1.88, 0.2], a) : brow;
      if (time >= 0.95) R = lerp3t(brow, mouth, easeInOut(clamp((time - 1.0) / 0.35)));
      if (time >= 1.65) R = lerp3t(mouth, up, thumb);
      reachR(p, R, 0.33, [0.4, -0.6, -0.8]);
      reachL(p, lerp3t(restL, [0.24, 0.95, 0.12], a), 0.33);
      p.fists = thumb > 0.5;
      return p;
    }
  }
  return null;
};

/** Rechte Hand (Handmitte) im Dummy-System (Ursprung am Boden, +z = vorn) – für Gegenstände mit "hand" */
// ---------- Spezial "Nachbars Rasen" ----------
/**
 * Bewegungen für das Spezial-Video "Nachbars Rasen" (wiederverwendbar, alles comichaft):
 *  - envy:       steht am niedrigen Zaun (0,7 m), Hände auf der oberen Latte (0,3 m vor ihm), reckt sich auf die Zehenspitzen
 *                und schaut neidisch hinüber (Kopf wiegt langsam hin und her, Seufzer alle ca. 2,5 s)
 *  - tiptoe:     schleicht übertrieben auf Zehenspitzen (hohe Knie, Hände angewinkelt vor der Brust), Kopf schaut sich um (Weg über Zeitpunkte)
 *  - spraylawn:  vorgebeugt, sprüht mit der Sprühdose (rechte Hand, automatisch) hin und her auf den Rasen 0,6 m vor ihm, grüner Nebel
 *  - climbover:  steigt über einen niedrigen Zaun (2,2 s): Hände auf den Zaun, rechtes Bein hoch drüber (0,2–0,9 s), Körper nach vorn
 *                (Weg über Zeitpunkte: ca. 0,9–1,3 s über die Zaunlinie), linkes Bein nachziehen (1,3–1,9 s), aufrichten
 *  - mowsneak:   geduckt schleichen und dabei mit beiden Händen einen Rasenmäher schieben (Griff 0,36 m vor ihm auf 0,84 m),
 *                schaut sich ständig um (Weg über Zeitpunkte)
 *  - ringbell:   rechte Hand trägt den Aktenkoffer, linke Hand drückt die Klingel 0,42 m vor ihm (0,12 m links) auf 1,38 m
 *                (Druck bei 0,5–0,75 s), danach stolz warten (Kinn hoch, wippen)
 *  - postletter: rechte Hand schiebt einen Brief in einen Briefkasten-Schlitz 0,5 m vor ihm auf 1,08 m (drin bei 0,75 s), zurück bis 1,3 s
 *  - armscross:  triumphierend: Arme verschränkt, Brust raus, Kinn hoch, wippt zufrieden
 *  - snip:       (Nachbar) kniet und schneidet mit der Nagelschere (rechte Hand am Boden, 0,5 m vor ihm) Halm für Halm, rückt langsam weiter
 *  - waterplants: (Nachbar) steht und gießt: rechte Hand hält die Gießkanne vor sich (0,4 m, 0,95 m hoch), linke Hand in der Hüfte, summt (wippt)
 *  - holdboard:  hält mit beiden Händen ein Klemmbrett vor sich (0,42 m vor ihm auf 1,02 m) und schaut darauf
 */
export const BELL_SPOT: P3 = [0.12, 1.38, 0.42];
export const SLOT_SPOT: P3 = [-0.05, 1.08, 0.5];
export const BOARD_SPOT: P3 = [0, 1.02, 0.42];
export const MOWER_GRIP: P3 = [0, 0.84, 0.36];
const nachbarPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'envy': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const sigh = Math.pow(Math.max(0, Math.sin(time * 2.5)), 6);
      p.hipY = 0.98 + 0.05 * k + 0.01 * Math.sin(time * 1.3);
      p.legL = L3(0.06 * k, 0.04, 0.02);
      p.legR = L3(0.06 * k, -0.04, 0.02);
      p.torsoX = 0.2 * k + breathe - 0.05 * sigh;
      p.chest = 0.6 * sigh;
      p.headX = -0.05 * k + 0.1 * sigh;
      p.headY = Math.sin(time * 0.9) * 0.28 * k;
      p.headX += 0;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.2, 0.74, 0.34], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.2, 0.74, 0.34], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'tiptoe': {
      const ph = time * TAU * Math.max(0.75, speed * 0.75);
      const s = Math.sin(ph);
      const p = base();
      p.hipY = 1.0 + 0.04 * Math.abs(s);
      p.legL = L3(-0.85 * Math.max(0, s) + 0.12, 0.04, 1.35 * Math.max(0, s) + 0.05);
      p.legR = L3(-0.85 * Math.max(0, -s) + 0.12, -0.04, 1.35 * Math.max(0, -s) + 0.05);
      p.torsoX = 0.22;
      p.torsoY = 0.08 * s;
      p.headX = -0.05;
      p.headY = Math.sin(time * 1.4) * 0.6;
      reachR(p, [-0.24, 1.22 + 0.06 * s, 0.26], 0.33, [0.7, -0.6, -0.5]);
      reachL(p, [0.24, 1.22 - 0.06 * s, 0.26], 0.33, [0.7, -0.6, -0.5]);
      return p;
    }
    case 'spraylawn': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.hipY = 0.98 - 0.1 * k;
      p.legL = L3(-0.3 * k, 0.08, 0.45 * k);
      p.legR = L3(-0.3 * k, -0.08, 0.45 * k);
      p.pitch = 0.04 * k;
      p.torsoX = 0.5 * k + breathe;
      p.headX = 0.35 * k;
      const sw = Math.sin(time * 2.6);
      p.torsoY = 0.12 * sw * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.12 + 0.22 * sw, 0.5, 0.5], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.16, 0.58, 0.28], k), 0.33, [0.6, -1, -0.3]);
      p.item = 'spraycan';
      p.mist = time > 0.4 ? 1 : 0;
      return p;
    }
    case 'climbover': {
      const p = base();
      const t = time;
      const handsK = easeInOut(clamp(t / 0.3)) * (1 - easeInOut(clamp((t - 1.9) / 0.3)));
      const r1 = easeInOut(clamp((t - 0.2) / 0.5)) * (1 - easeInOut(clamp((t - 0.95) / 0.45)));
      const l1 = easeInOut(clamp((t - 1.2) / 0.4)) * (1 - easeInOut(clamp((t - 1.65) / 0.4)));
      p.hipY = 0.98 + 0.05 * Math.max(r1, l1);
      p.legR = L3(-1.55 * r1, -0.12 * r1, 1.5 * r1);
      // linkes Bein wird nach hinten oben nachgezogen
      p.legL = L3(0.9 * l1, 0.18 * l1, 1.6 * l1);
      p.torsoX = 0.25 * handsK + 0.1 * r1 - 0.08 * l1;
      p.torsoZ = 0.1 * r1 - 0.1 * l1;
      p.headX = 0.2 * handsK;
      p.headY = Math.sin(t * 3) * 0.25 * handsK;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.22, 0.74, 0.18], handsK), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.22, 0.74, 0.18], handsK), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'mowsneak': {
      const ph = time * TAU * Math.max(0.8, speed * 1.0);
      const s = Math.sin(ph);
      const p = base();
      p.hipY = 0.86 - 0.02 * Math.abs(Math.cos(ph));
      p.legL = L3(-0.45 - 0.3 * s, 0.05, 0.75 + 0.35 * Math.max(0, Math.sin(ph + 1.2)));
      p.legR = L3(-0.45 + 0.3 * s, -0.05, 0.75 + 0.35 * Math.max(0, Math.sin(ph + 1.2 + Math.PI)));
      p.pitch = 0.05;
      p.torsoX = 0.3;
      p.headY = Math.sin(time * 1.5) * 0.85;
      p.headX = -0.05;
      reachR(p, [-0.2, MOWER_GRIP[1], MOWER_GRIP[2]], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.2, MOWER_GRIP[1], MOWER_GRIP[2]], 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'ringbell': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      const back = easeInOut(clamp((time - 0.8) / 0.4));
      const press = time > 0.45 && time < 0.8 ? Math.sin(((time - 0.45) / 0.35) * Math.PI) * 0.03 : 0;
      p.torsoX = 0.04 * k * (1 - back) + breathe;
      p.headX = -0.1 * back;
      p.hipY = 0.98 + (time > 1.2 ? 0.012 * Math.sin(time * 5) : 0);
      p.chest = 0.4 * back;
      caseArm(p);
      const bell: P3 = [BELL_SPOT[0], BELL_SPOT[1], BELL_SPOT[2] + press];
      reachL(p, lerp3t(lerp3t([0.22, 0.95, 0.1], bell, k), [0.22, 0.95, 0.1], back), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'postletter': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const push = easeInOut(clamp((time - 0.5) / 0.25));
      const back = easeInOut(clamp((time - 0.85) / 0.45));
      p.torsoX = (0.08 * k + 0.06 * push) * (1 - back) + breathe;
      p.headX = 0.15 * (1 - back);
      const pre: P3 = [SLOT_SPOT[0], SLOT_SPOT[1] + 0.02, SLOT_SPOT[2] - 0.12];
      reachR(p, lerp3t(lerp3t(lerp3t([-0.22, 0.95, 0.1], pre, k), SLOT_SPOT, push), [-0.22, 0.95, 0.1], back), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'armscross': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const bob = Math.sin(time * 3.2) * 0.012 * k;
      p.hipY = 0.98 + bob;
      p.chest = 0.7 * k;
      p.torsoX = -0.06 * k + breathe;
      p.headX = -0.2 * k + Math.max(0, Math.sin(time * 3.2)) * 0.06 * k;
      p.headY = 0.12 * Math.sin(time * 0.8) * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [0.12, 1.06, 0.22], k), 0.33, [0.5, -1, 0.2]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [-0.12, 1.1, 0.24], k), 0.33, [0.5, -1, 0.2]);
      p.legL.sz = 0.07;
      p.legR.sz = -0.07;
      return p;
    }
    case 'carrywalk': {
      // Schweres vor dem Bauch tragen und dabei gehen (Arme wie "carry", Beine wie "walk", etwas kürzere Schritte)
      const w = dummyPose('walk', time, speed * 0.8);
      const c = carryPose(time);
      c.legL = w.legL;
      c.legR = w.legR;
      c.hipY = w.hipY - 0.02;
      c.torsoY = w.torsoY * 0.5;
      return c;
    }
    case 'leaftoss': {
      // Laub über den Zaun werfen: alle 1,6 s bücken + mit beiden Armen Laub schaufeln (0–0,5 s), aufrichten (bis 0,9 s),
      // über den Kopf nach vorn werfen (Abwurf ca. 1,0 s), zurück (bis 1,6 s)
      const P = 1.6;
      const ph = time % P;
      const low = (s: 1 | -1): P3 => [0.18 * s, 0.25, 0.5];
      const chest = (s: 1 | -1): P3 => [0.16 * s, 1.05, 0.32];
      const up = (s: 1 | -1): P3 => [0.22 * s, 1.85, 0.42];
      const k1 = easeInOut(clamp(ph / 0.5));
      const k2 = easeInOut(clamp((ph - 0.5) / 0.4));
      const k3 = easeInOut(clamp((ph - 0.9) / 0.25));
      const k4 = easeInOut(clamp((ph - 1.15) / 0.45));
      const bend = k1 * (1 - k2);
      const p = base();
      p.hipY = 0.98 - 0.22 * bend;
      p.legL = L3(-0.45 * bend, 0.08, 0.8 * bend);
      p.legR = L3(-0.45 * bend, -0.08, 0.8 * bend);
      p.torsoX = 0.7 * bend - 0.15 * k3 * (1 - k4);
      p.headX = 0.3 * bend - 0.25 * k3 * (1 - k4);
      const hand = (s: 1 | -1) => lerp3t(lerp3t(lerp3t(lerp3t(chest(s), low(s), k1), chest(s), k2), up(s), k3), chest(s), k4);
      reachR(p, hand(-1), 0.33, [0.6, -1, -0.3]);
      reachL(p, hand(1), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'snip': {
      const p = kneelUp(0.62);
      const sn = Math.sin(time * 14) * 0.012;
      const shift = Math.sin(time * 0.7) * 0.08;
      p.headX = 0.5;
      p.headY = shift * 1.5;
      reachR(p, [-0.08 + shift, 0.14 + sn, 0.5], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.16, 0.1, 0.42], 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'waterplants': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = 0.06 * k + breathe;
      p.torsoZ = 0.03 * Math.sin(time * 2.4);
      p.headX = 0.25 * k;
      p.headY = 0.1 * Math.sin(time * 2.4);
      p.hipY = 0.98 + 0.01 * Math.sin(time * 4.8);
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.16, 0.98, 0.4], k), 0.33, [0.6, -1, -0.3]);
      // linke Hand in die Hüfte
      reachL(p, [0.24, 0.98, 0.0], 0.33, [1, 0.2, -0.2]);
      return p;
    }
    case 'holdboard': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = 0.06 * k + breathe;
      p.headX = 0.32 * k;
      reachR(p, lerp3t([-0.22, 0.95, 0.1], [-0.13, BOARD_SPOT[1], BOARD_SPOT[2]], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.95, 0.1], [0.13, BOARD_SPOT[1], BOARD_SPOT[2]], k), 0.33, [0.6, -1, -0.3]);
      return p;
    }
  }
  return null;
};

export const rightHandLocal = (p: DummyPose) =>
  armPoint(p.armR, -1, p.foreZ, 0.33)
    .applyEuler(new THREE.Euler(p.torsoX, p.torsoY, p.torsoZ))
    .add(new THREE.Vector3(0, p.hipY + 0.06, 0))
    .applyEuler(new THREE.Euler(p.pitch, 0, 0));

/** Zittern unter Strom: Gliedmaßen zucken zufällig (amount 0 … 1), ändert sich jedes Bild */
export const zapPose = (p: DummyPose, amount: number, time: number, seed = 1): DummyPose => {
  if (amount < 0.01) return p;
  const r = rng(seed * 4241 + Math.floor(time * 30) * 15013);
  const n = () => (r() - 0.5) * 2 * amount;
  const j = (l: Limb, a: number): Limb => ({sx: l.sx + n() * a, sz: l.sz + n() * a, bend: l.bend + n() * a});
  return {
    ...p,
    armL: j(p.armL, 0.12),
    armR: j(p.armR, 0.05),
    legL: j(p.legL, 0.05),
    legR: j(p.legR, 0.05),
    headX: p.headX + n() * 0.12,
    headY: p.headY + n() * 0.15,
    torsoX: p.torsoX + n() * 0.04,
    torsoZ: p.torsoZ + n() * 0.05,
    hipY: p.hipY + n() * 0.01,
  };
};

// ---------- Spezial: Paket beim Nachbarn (Treppenhaus) ----------
/**
 * Bewegungen (wiederverwendbar). Koordinaten im Dummy-System (Ursprung Boden zwischen den Füßen, +z vorn, rechte Hand bei −x):
 *  Dummy:
 *  - ringwait:     klingelt mit rechts (Klingel 0,42 m vor ihm, 0,3 m rechts, 1,38 m hoch; Druck 0,35–0,65 s), wartet dann genervt mit
 *                  verschränkten Armen, tippt mit dem Fuß, seufzt – alle 3,4 s klingelt er erneut
 *  - pitchtent:    kniet (0,6 s), Hände am Packsack 0,45 m vor ihm (bis 1,2 s), reißt die Arme hoch (Zelt ploppt 1,2–2,0 s auf), dann stolz
 *  - tentsit:      sitzt auf dem Boden (Knie hoch, Hände auf den Knien), schaut sich ab und zu um; Hüfte 0,15 m
 *  - tentcook:     sitzt und rührt mit rechts im Topf 0,45 m vor ihm (Topf-Rand 0,26 m hoch), links auf dem Knie
 *  - tentslump:    sitzt zusammengesunken, Kopf hängt, döst (nickt ein, schreckt leicht hoch)
 *  - sawflap:      kniet vor der Tür (Türfläche 0,6 m vor ihm, Klappe mittig vor ihm), sägt ab 0,55 s in 2,2 s einmal rund um die Klappe
 *                  (Umriss wie FLAT_DOOR.flap, Tür-Wert "fill" passend 0 → 1; für die gespiegelte Tür "side" 1), drückt die Klappe
 *                  ab 2,85 s mit links auf (Tür-Wert "lid"), Säge in der Hand bis 3,0 s
 *  - flapgrab:     kniet, greift mit beiden Händen durch die Klappe (0,75 m vor ihm), zieht ein Paket heraus und stellt es links neben sich
 *                  (Paket abgestellt bei 1,36 s), alle 1,7 s ein neues
 *  - letterfreeze: hält einen Brief (Text aus Feld "text" der Figur, Standard „Gegenrechnung“), reißt ihn auf (0,5–1,0 s), liest,
 *                  zuckt bei 1,6 s und erstarrt (zittert leicht)
 *  - showletter:   steht und hält einen Brief mit rechts vor die Brust, Schrift zur Kamera (Text aus Feld "text")
 *  Paket-Nachbar:
 *  - doorpeek:     steht hinter dem Türspalt, linke Hand an der Türkante (0,3 m vor ihm), lugt vorsichtig hinaus
 *  - flappeek:     liegt bäuchlings, Kopf 0,8 m vor der Hüfte auf 0,38 m Höhe (= durch die Klappe), winkt mit links neben dem Kopf
 *  - parcelletter: hält ein Paket auf dem linken Unterarm und streckt ab 0,4 s mit rechts einen Brief nach vorn (0,5 m vor ihm)
 *  - holdparcel:   hält nur das Paket auf dem linken Unterarm (rechte Hand locker)
 *  Paketbote (Stapel automatisch in den Händen):
 *  - carrystack:   gehen (Weg über Zeitpunkte) bzw. stehen mit Paketstapel vor der Brust
 *  - stairsup:     Treppe hochsteigen mit hohen Schritten (Weg + Höhe über groundHeight der Bühne)
 *  - stepover:     übertrieben vorsichtig mit hohen Knien über etwas steigen (Weg + "y" über Zeitpunkte), Stapel hoch gehalten
 *  - botering:     Stapel auf dem linken Arm, klingelt mit rechts (wie ringwait, Druck 0,35–0,65 s), wartet und wippt
 *  - setparcel:    bückt sich und stellt mit rechts ein Paket 0,5 m vor sich ab (unten 0,9 s, loslassen 1,0 s), Rest-Stapel links
 */
export const PAKET_BELL: P3 = [-0.3, 1.38, 0.42];
const floorSit = (time: number): DummyPose => {
  const p = base();
  p.hipY = 0.15;
  p.legL = L3(-2.0, 0.16, 0.93);
  p.legR = L3(-2.0, -0.16, 0.93);
  p.torsoX = -0.08 + Math.sin(time * 2.0) * 0.01;
  p.headX = 0.1;
  return p;
};
const paketPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  const holdStack = (p: DummyPose, up = 0) => {
    reachR(p, [-0.2, 1.12 + up, 0.3], 0.33, [0.6, -1, -0.3]);
    reachL(p, [0.2, 1.12 + up, 0.3], 0.33, [0.6, -1, -0.3]);
    p.both = 'stack';
  };
  const stackOnLeft = (p: DummyPose) => {
    reachL(p, [0.14, 1.08, 0.3], 0.33, [0.7, -1, -0.1]);
    p.foreZL = 0.2;
  };
  const ring = (p: DummyPose, tc: number) => {
    const up = easeInOut(clamp(tc / 0.35));
    const press = Math.sin(Math.PI * clamp((tc - 0.35) / 0.3)) * 0.035;
    const back = easeInOut(clamp((tc - 0.65) / 0.35));
    const bell: P3 = [PAKET_BELL[0], PAKET_BELL[1], PAKET_BELL[2] - 0.04 + press];
    reachR(p, lerp3t(lerp3t(rest, bell, up), rest, back), 0.36, [0.6, -0.8, -0.5]);
    p.torsoX = 0.04 + 0.04 * up * (1 - back) + breathe;
    p.headY = -0.15 * up * (1 - back);
    return back;
  };
  switch (motion) {
    case 'ringwait': {
      const p = base();
      const tc = time % 3.4;
      const back = ring(p, tc);
      // genervt warten: Arme verschränken, Fuß tippt, Seufzer
      const w = easeInOut(clamp((tc - 1.0) / 0.4)) * (1 - easeInOut(clamp((tc - 3.15) / 0.25)));
      if (w > 0.001) {
        const q = base();
        reachR(q, [0.12, 1.06, 0.22], 0.33, [0.5, -1, 0.2]);
        reachL(q, [-0.12, 1.1, 0.24], 0.33, [0.5, -1, 0.2]);
        p.armR = mixLimb(p.armR, q.armR, w);
        p.armL = mixLimb(p.armL, q.armL, w);
        p.foreZ = q.foreZ * w + p.foreZ * (1 - w);
        p.foreZL = q.foreZL * w;
      } else {
        reachL(p, restL, 0.33);
      }
      const tap = Math.max(0, Math.sin(time * 10)) * w;
      p.legR = L3(-0.12 * tap, -0.05, 0.18 * tap);
      p.legL = L3(0, 0.06, 0);
      const sigh = Math.sin(Math.PI * clamp((tc - 2.0) / 0.9));
      p.chest = 0.6 * Math.max(0, sigh) * w;
      p.headX = -0.12 * Math.max(0, sigh) * w + 0.05;
      p.headY = (1 - w) * p.headY + w * (0.25 * Math.sin(time * 0.9));
      p.torsoX += -0.04 * w;
      void back;
      return p;
    }
    case 'pitchtent': {
      const kn = kneelUp(0.35);
      kn.headX = 0.3;
      const k = easeInOut(clamp(time / 0.6));
      const p = mix(base(), kn, k);
      const bag: P3 = [0, 0.2, 0.45];
      const pull = easeInOut(clamp((time - 1.15) / 0.35));
      const proud = easeInOut(clamp((time - 2.0) / 0.5));
      const up = Math.sin(Math.PI * clamp((time - 1.15) / 0.9));
      const hiR: P3 = [-0.45, 1.45, 0.3];
      const hiL: P3 = [0.45, 1.45, 0.3];
      const hipR: P3 = [-0.24, 0.6, -0.02];
      const hipL: P3 = [0.24, 0.6, -0.02];
      const R0 = lerp3t([-0.2, 0.55, 0.25], [bag[0] - 0.14, bag[1], bag[2]], easeInOut(clamp((time - 0.5) / 0.6)));
      const L0 = lerp3t([0.2, 0.55, 0.25], [bag[0] + 0.14, bag[1], bag[2]], easeInOut(clamp((time - 0.5) / 0.6)));
      const R = proud > 0 ? lerp3t(hiR, hipR, proud) : lerp3t(R0, hiR, pull);
      const L = proud > 0 ? lerp3t(hiL, hipL, proud) : lerp3t(L0, hiL, pull);
      reachR(p, R, 0.33, proud > 0 ? [0.8, -0.2, -0.8] : [0.6, -1, -0.3]);
      reachL(p, L, 0.33, proud > 0 ? [0.8, -0.2, -0.8] : [0.6, -1, -0.3]);
      p.torsoX = 0.35 * (1 - pull) - 0.15 * up + 0.05 * proud + breathe;
      p.headX = 0.3 - 0.5 * up * (1 - proud);
      p.chest = 0.6 * proud;
      return p;
    }
    case 'tentsit': {
      const p = floorSit(time);
      reachR(p, [-0.13, 0.36, 0.4], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.13, 0.36, 0.4], 0.33, [0.6, -1, -0.3]);
      p.headY = 0.35 * Math.sin(time * 0.6) * Math.max(0, Math.sin(time * 0.31 + 1));
      p.headX = 0.08 + 0.03 * Math.sin(time * 1.3);
      return p;
    }
    case 'tentcook': {
      const p = floorSit(time);
      p.torsoX = 0.12 + breathe;
      p.headX = 0.4;
      const a = time * 4.2;
      reachR(p, [-0.05 + Math.cos(a) * 0.04, 0.33, 0.5 + Math.sin(a) * 0.04], 0.4, [0.6, -1, -0.3]);
      reachL(p, [0.13, 0.36, 0.4], 0.33, [0.6, -1, -0.3]);
      p.item = 'stir';
      return p;
    }
    case 'tentslump': {
      const p = floorSit(time);
      const nod = (time % 3.2) / 3.2;
      const drop = easeInOut(clamp(nod / 0.8));
      const jerk = clamp((nod - 0.8) / 0.08) * (1 - clamp((nod - 0.88) / 0.12));
      p.torsoX = 0.32 + 0.12 * drop - 0.2 * jerk + Math.sin(time * 1.2) * 0.015;
      p.headX = 0.45 + 0.35 * drop - 0.6 * jerk;
      p.headY = 0.1;
      reachR(p, [-0.14, 0.33, 0.4], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.14, 0.33, 0.4], 0.33, [0.6, -1, -0.3]);
      p.chest = 0.3 * (0.5 + 0.5 * Math.sin(time * 1.4));
      return p;
    }
    case 'sawflap': {
      const kn = kneelUp(0.2);
      const k = easeInOut(clamp(time / 0.5));
      const p = mix(base(), kn, k);
      p.headX = 0.45;
      const u = clamp((time - 0.55) / 2.2);
      const cp = flapCutPoint(u);
      const zig = time > 0.55 && time < 2.75 ? Math.sin(time * 28) * 0.05 : 0;
      // gespiegelte Tür (Scharnier rechts vom Dummy): Tür-x wächst nach links (+x im Dummy-System)
      const at: P3 = [(cp[0] - FLAT_DOOR.flap.cx) * 0.9, cp[1] + 0.02, 0.27 + zig];
      const done = easeInOut(clamp((time - 2.8) / 0.35));
      const R = lerp3t(lerp3t([-0.2, 0.55, 0.25], at, easeInOut(clamp((time - 0.2) / 0.35))), [-0.28, 0.45, 0.12], done);
      reachR(p, R, 0.33, [0.6, -1, -0.3]);
      // links: an der Tür abstützen, ab 4,0 s die Klappe aufdrücken
      const push = easeInOut(clamp((time - 2.85) / 0.35));
      const L = lerp3t([0.3, 0.75, 0.5], [0.02, 0.22 + 0.05 * push, 0.55 + 0.12 * push], easeInOut(clamp((time - 2.75) / 0.25)));
      reachL(p, lerp3t([0.2, 0.55, 0.25], L, k), 0.33, [0.6, -1, -0.3]);
      p.headY = -at[0] * 0.8 * (1 - done);
      p.torsoX = 0.2 + 0.15 * push + breathe;
      p.item = time < 3.0 ? 'saw' : '';
      return p;
    }
    case 'flapgrab': {
      const kn = kneelUp(0.45);
      const k = easeInOut(clamp(time / 0.5));
      const p = mix(base(), kn, k);
      p.headX = 0.3;
      const c = (time % 1.7) / 1.7;
      const into = easeInOut(clamp(c / 0.27));
      const out = easeInOut(clamp((c - 0.3) / 0.25));
      const side = easeInOut(clamp((c - 0.58) / 0.22));
      const ret = easeInOut(clamp((c - 0.84) / 0.16));
      const hole: P3 = [0, 0.32, 0.74];
      const near: P3 = [0, 0.38, 0.38];
      const put: P3 = [0.42, 0.32, 0.22];
      let M = lerp3t(near, hole, into);
      if (c >= 0.3) M = lerp3t(hole, near, out);
      if (c >= 0.58) M = lerp3t(near, put, side);
      if (c >= 0.84) M = lerp3t(put, near, ret);
      reachR(p, [M[0] - 0.12, M[1], M[2]], 0.33, [0.6, -1, -0.3]);
      reachL(p, [M[0] + 0.12, M[1], M[2]], 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.45 + 0.3 * into * (1 - out) + breathe;
      p.torsoY = 0.5 * side * (1 - ret);
      p.both = c >= 0.29 && c < 0.8 ? 'parcel' : '';
      return p;
    }
    case 'letterfreeze': {
      const p = base();
      const up = easeInOut(clamp(time / 0.5));
      const tear = Math.sin(Math.PI * clamp((time - 0.5) / 0.5));
      const read = easeInOut(clamp((time - 1.0) / 0.4));
      const sh = clamp((time - 1.6) / 0.2);
      const jolt = Math.sin(Math.PI * sh) * (1 - 0.5 * sh);
      const frozen = time > 1.6;
      const tr = frozen ? Math.sin(time * 33) * 0.004 : 0;
      p.torsoX = -0.02 - 0.12 * (frozen ? 1 : 0) * sh + tr;
      p.headX = 0.15 + 0.15 * read - 0.25 * sh;
      p.hipY = 0.98 + 0.02 * jolt;
      p.legL = L3(0, 0.08 + 0.04 * sh, 0);
      p.legR = L3(0, -0.08 - 0.04 * sh, 0);
      const y = 1.2 + 0.08 * sh;
      reachR(p, lerp3t(rest, [-0.09 - 0.05 * tear - 0.02 * sh, y + tr, 0.3 + 0.04 * sh], up), 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.09 + 0.05 * tear + 0.02 * sh, y - tr, 0.3 + 0.04 * sh], up), 0.36, [0.6, -1, -0.3]);
      p.item = up > 0.3 ? 'letterread' : '';
      p.label = 'Gegenrechnung';
      return p;
    }
    case 'showletter': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = breathe;
      p.headX = 0.02;
      p.headY = 0.06 * Math.sin(time * 0.8);
      reachR(p, lerp3t(rest, [-0.06, 1.18, 0.3], k), 0.36, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.24, 0.98, -0.02], k), 0.33, [0.7, -0.2, -0.8]);
      p.item = 'letter';
      p.label = 'Rechnung';
      return p;
    }
    case 'doorpeek': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      p.torsoZ = 0.12 * k;
      p.torsoX = 0.12 * k + breathe;
      p.headX = 0.05;
      p.headY = 0.2 * Math.sin(time * 1.1) * k;
      reachL(p, lerp3t(restL, [0.12, 1.15, 0.32], k), 0.33, [0.6, -1, -0.3]);
      reachR(p, rest, 0.33);
      return p;
    }
    case 'flappeek': {
      const p = base();
      p.hipY = 0.2;
      p.legL = L3(1.5, 0.08, 0.05);
      p.legR = L3(1.5, -0.08, 0.05);
      p.torsoX = 1.47;
      p.headX = -1.25 + 0.05 * Math.sin(time * 1.5);
      p.headY = 0.18 * Math.sin(time * 1.2);
      const wave = Math.sin(time * 9) * 0.06;
      reachL(p, [0.15 + wave, 0.47, 0.84], 0.33, [0.6, -1, -0.3]);
      reachR(p, [-0.16, 0.06, 0.6], 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'parcelletter': {
      const p = base();
      const k = easeInOut(clamp((time - 0.4) / 0.5));
      p.torsoX = 0.04 * k + breathe;
      p.headX = 0.05;
      stackOnLeft(p);
      reachR(p, lerp3t(rest, [-0.12, 1.2, 0.5], k), 0.36, [0.6, -1, -0.3]);
      p.both = 'parcelL';
      p.item = 'letter';
      p.label = 'Gegenrechnung';
      return p;
    }
    case 'holdparcel': {
      const p = base();
      p.torsoX = -0.03 + breathe;
      p.headX = 0.02;
      p.headY = 0.08 * Math.sin(time * 0.9);
      stackOnLeft(p);
      reachR(p, rest, 0.33);
      p.both = 'parcelL';
      return p;
    }
    case 'carrystack': {
      const p = base();
      if (speed > 0.05) {
        const ph = time * TAU * Math.max(0.8, speed * 0.62);
        const s = Math.sin(ph);
        p.legL.sx = -0.42 * s;
        p.legR.sx = 0.42 * s;
        p.legL.bend = 0.5 * Math.max(0, Math.sin(ph + 1.2));
        p.legR.bend = 0.5 * Math.max(0, Math.sin(ph + 1.2 + Math.PI));
        p.hipY = 0.98 - 0.03 * Math.abs(Math.cos(ph));
        p.torsoY = 0.04 * s;
      }
      p.torsoX = -0.05 + breathe;
      p.headX = 0.05;
      holdStack(p);
      return p;
    }
    case 'stairsup': {
      const p = base();
      const ph = time * TAU * 0.85;
      const s = Math.sin(ph);
      const liftL = Math.max(0, Math.sin(ph + 0.6));
      const liftR = Math.max(0, Math.sin(ph + 0.6 + Math.PI));
      p.legL = L3(-0.25 - 0.55 * liftL + 0.2 * s, 0.05, 0.25 + 0.9 * liftL);
      p.legR = L3(-0.25 - 0.55 * liftR - 0.2 * s, -0.05, 0.25 + 0.9 * liftR);
      p.hipY = 0.93 - 0.04 * Math.abs(Math.cos(ph));
      p.torsoX = 0.12 + breathe;
      p.headX = -0.1;
      holdStack(p);
      return p;
    }
    case 'stepover': {
      const p = base();
      const ph = time * TAU * 0.6;
      const liftL = Math.max(0, Math.sin(ph));
      const liftR = Math.max(0, Math.sin(ph + Math.PI));
      p.legL = L3(-1.35 * liftL + 0.15, 0.12, 1.1 * liftL);
      p.legR = L3(-1.35 * liftR + 0.15, -0.12, 1.1 * liftR);
      p.hipY = 0.96 - 0.04 * Math.max(liftL, liftR);
      p.torsoX = -0.1 + 0.05 * Math.sin(ph * 2);
      p.torsoZ = 0.08 * Math.sin(ph);
      p.headX = 0.35;
      holdStack(p, 0.18);
      return p;
    }
    case 'botering': {
      const p = base();
      const tc = time % 3.4;
      ring(p, tc);
      stackOnLeft(p);
      p.both = 'stackL';
      const w = easeInOut(clamp((tc - 1.0) / 0.4));
      p.hipY = 0.98 + 0.012 * Math.sin(time * 6) * w;
      p.headY = 0.2 * Math.sin(time * 0.9) * w;
      return p;
    }
    case 'setparcel': {
      const p = base();
      const down = easeInOut(clamp(time / 0.9));
      const up = easeInOut(clamp((time - 1.1) / 0.7));
      const bend = down * (1 - up);
      p.torsoX = 0.75 * bend + breathe;
      p.hipY = 0.98 - 0.22 * bend;
      p.legL = L3(-0.5 * bend, 0.1, 0.9 * bend);
      p.legR = L3(-0.5 * bend, -0.1, 0.9 * bend);
      p.headX = 0.2;
      stackOnLeft(p);
      p.both = 'stackL2';
      reachR(p, lerp3t(lerp3t(rest, [-0.08, 0.16, 0.5], down), rest, up), 0.33, [0.6, -1, -0.3]);
      p.item = time < 1.0 ? 'parcelR' : '';
      return p;
    }
  }
  return null;
};


/**
 * Spezial "Bahn-Verspätung" (Dummy, Chef, Fahrgäste – alle Figuren mit Dummy-Körper):
 *  - watchtap:    genervt am Bahnsteig: Blick hoch zur Anzeigetafel, linkes Handgelenk mit Uhr vor die Brust, rechter Zeigefinger tippt
 *                 auf die Uhr (Takt 0,25 s), Kopf wechselt Tafel ↔ Uhr, Seufzer (Zyklus 3,2 s). Armbanduhr automatisch.
 *  - watchlook:   Chef: linkes Handgelenk hoch, auf die Uhr schauen, Kopf schütteln (Zyklus 2,6 s). Armbanduhr automatisch.
 *  - capon:       mit beiden Händen etwas auf den Kopf setzen (Hände am Kopf 0,35–0,9 s; Wert "lokcap" passend 0 → 1).
 *  - seatcapon:   wie capon, aber sitzend (z. B. in der Lok), danach Hände zurück ans Lenkrad.
 *  - lokhorn:     sitzt (Sitz 0,45 m), links am Lenkrad (0,47 m vor ihm, 1,0 m hoch), rechts zieht die Hupen-Schnur
 *                 (0,28 m vor / 0,18 m rechts, 1,36 m hoch → zieht 0,45–1,1 s nach unten), stolz, Zyklus 2,0 s.
 *  - wheeltap:    sitzt, beide Hände am Lenkrad, Finger tippen ungeduldig, Kopf geneigt + Seufzer.
 *  - seatwave:    sitzt gemütlich zurückgelehnt (z. B. im Bagger), winkt mit rechts, links locker auf dem Hebel.
 *  - pullpants:   vorgebeugt eine Hose von den Knien zur Hüfte ziehen (0,2–1,3 s), dann aufrichten (Wert "jogger" passend 0 → 1).
 *  - laptopopen:  sitzt am Schreibtisch, klappt mit beiden Händen den Laptop auf (Deckelkante 0,45 m vor ihm, hoch 0,35–1,0 s).
 *  - drinkcoffee: sitzt, Tasse rechts zum Mund (bis 0,8 s), trinkt (0,8–1,8 s), Tasse wieder runter (bis 2,4 s), zufrieden.
 *  - deskwave:    sitzt am Schreibtisch, beugt sich leicht zum Laptop und winkt mit rechts, links hält die Tasse auf dem Tisch.
 */
const bahnPose = (motion: Motion, time: number, _speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  const watchAt = (p: DummyPose, up: number, tap: number) => {
    const W: P3 = [0.04, 1.2, 0.3];
    reachL(p, lerp3t(restL, W, up), 0.3, [0.7, -1, -0.2]);
    const F: P3 = [0.03, 1.24 + 0.035 * tap, 0.33];
    reachR(p, lerp3t(rest, F, up), 0.36, [0.6, -1, -0.3]);
    p.watchL = true;
  };
  const seatedHands = (p: DummyPose, L: P3, R: P3) => {
    reachL(p, L, 0.33, [0.6, -1, -0.3]);
    reachR(p, R, 0.33, [0.6, -1, -0.3]);
  };
  const WHEEL: P3 = [0, 1.0, 0.47];
  switch (motion) {
    case 'watchtap': {
      const p = base();
      const c = time % 3.2;
      const up = easeInOut(clamp(time / 0.5));
      const tapOn = clamp((c - 0.9) / 0.15) * (1 - clamp((c - 2.4) / 0.2));
      const tap = Math.max(0, Math.sin(time * 25)) * tapOn;
      watchAt(p, up, tap);
      // Blick: 0–0.8 s hoch zur Tafel, 0.9–2.4 s auf die Uhr, dann wieder hoch + Seufzer
      const toWatch = easeInOut(clamp((c - 0.75) / 0.25)) * (1 - easeInOut(clamp((c - 2.4) / 0.3)));
      p.headX = -0.42 * (1 - toWatch) + 0.45 * toWatch;
      p.headY = 0.12 * (1 - toWatch) + 0.05 * Math.sin(time * 1.1);
      const sigh = Math.sin(Math.PI * clamp((c - 2.5) / 0.7));
      p.chest = 0.7 * Math.max(0, sigh);
      p.torsoX = 0.03 - 0.05 * Math.max(0, sigh) + breathe;
      p.legR = L3(-0.08 * Math.max(0, Math.sin(time * 9)) * (1 - toWatch), -0.05, 0.12 * Math.max(0, Math.sin(time * 9)) * (1 - toWatch));
      return p;
    }
    case 'watchlook': {
      const p = base();
      const c = time % 2.6;
      const up = easeInOut(clamp(time / 0.45));
      const tap = Math.max(0, Math.sin(time * 18)) * clamp((c - 0.8) / 0.1) * (1 - clamp((c - 1.6) / 0.1));
      watchAt(p, up, tap);
      p.headX = 0.42 * up;
      p.headY = 0.12 * Math.sin(time * 6) * clamp((c - 1.7) / 0.2) * (1 - clamp((c - 2.4) / 0.2));
      p.torsoX = 0.06 + breathe;
      return p;
    }
    case 'seatcapon':
    case 'capon': {
      const seat = motion === 'seatcapon';
      const p = seat ? chairSit(time) : base();
      const top = seat ? 1.56 : 1.98;
      const up = easeInOut(clamp(time / 0.35));
      const down = easeInOut(clamp((time - 0.9) / 0.4));
      const k = up * (1 - down);
      const pull = easeInOut(clamp((time - 0.35) / 0.5));
      const rL: P3 = seat ? [0.2, 0.7, 0.3] : restL;
      const rR: P3 = seat ? [-0.2, 0.7, 0.3] : rest;
      reachL(p, lerp3t(rL, [0.13, top - 0.08 * pull, 0.02], k), 0.33, [0.8, -0.3, -0.6]);
      reachR(p, lerp3t(rR, [-0.13, top - 0.08 * pull, 0.02], k), 0.33, [0.8, -0.3, -0.6]);
      p.headX = 0.08 * k;
      p.torsoX = -0.03 * k + breathe;
      if (down > 0 && seat) {
        // sitzend: Hände zurück aufs Lenkrad
        reachL(p, lerp3t([0.13, top - 0.08, 0.02], [0.14, 1.03, 0.44], down), 0.33, [0.6, -1, -0.3]);
        reachR(p, lerp3t([-0.13, top - 0.08, 0.02], [-0.14, 1.03, 0.44], down), 0.33, [0.6, -1, -0.3]);
        p.chest = 0.4 * down;
      } else if (down > 0) {
        // danach stolz: Hände in die Hüften
        reachL(p, lerp3t([0.13, 1.9, 0.02], [0.24, 1.0, -0.02], down), 0.33, [0.8, -0.2, -0.8]);
        reachR(p, lerp3t([-0.13, 1.9, 0.02], [-0.24, 1.0, -0.02], down), 0.33, [0.8, -0.2, -0.8]);
        p.chest = 0.4 * down;
      }
      return p;
    }
    case 'lokhorn': {
      const p = chairSit(time);
      p.torsoX = -0.06 + breathe;
      const c = time % 2.0;
      const reachUp = easeInOut(clamp(c / 0.4)) * (1 - easeInOut(clamp((c - 1.5) / 0.4)));
      const pull = easeInOut(clamp((c - 0.45) / 0.2)) * (1 - easeInOut(clamp((c - 1.1) / 0.3)));
      const cord: P3 = [-0.18, 1.36 - 0.16 * pull, 0.28];
      reachL(p, [0.12, WHEEL[1] + 0.02, WHEEL[2] - 0.02], 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t([-0.2, 0.75, 0.25], cord, reachUp), 0.33, [0.7, -0.6, -0.5]);
      p.headX = -0.2 * pull + 0.05;
      p.headY = -0.15 * reachUp;
      p.chest = 0.5 * pull;
      return p;
    }
    case 'wheeltap': {
      const p = chairSit(time);
      p.torsoX = 0.08 + breathe;
      const tl = Math.max(0, Math.sin(time * 14)) * 0.03;
      const tr = Math.max(0, Math.sin(time * 14 + 1.6)) * 0.03;
      seatedHands(p, [0.14, WHEEL[1] + 0.03 + tl, WHEEL[2] - 0.03], [-0.14, WHEEL[1] + 0.03 + tr, WHEEL[2] - 0.03]);
      const sigh = Math.max(0, Math.sin(Math.PI * clamp(((time % 3.0) - 1.6) / 0.9)));
      p.headX = 0.12 - 0.15 * sigh;
      p.headY = 0.0;
      p.torsoZ = 0.04 * Math.sin(time * 0.8);
      p.chest = 0.7 * sigh;
      return p;
    }
    case 'seatwave': {
      const p = chairSit(time);
      p.torsoX = -0.18 + breathe;
      p.headX = -0.05;
      p.headY = 0.12 * Math.sin(time * 0.7);
      reachL(p, [0.2, 0.86, 0.32], 0.33, [0.6, -1, -0.3]);
      const k = easeInOut(clamp(time / 0.5));
      p.armR = L3(-0.3 * k, -0.1 - 2.3 * k, -0.2 - 0.3 * k);
      p.foreZ = (-0.4 + Math.sin(time * 8) * 0.45) * k;
      return p;
    }
    case 'pullpants': {
      const p = base();
      const bend = easeInOut(clamp(time / 0.25)) * (1 - easeInOut(clamp((time - 1.25) / 0.45)));
      const pull = easeInOut(clamp((time - 0.2) / 1.1));
      p.torsoX = 0.85 * bend * (1 - 0.6 * pull) + breathe;
      p.hipY = 0.98 - 0.08 * bend;
      p.legL = L3(-0.25 * bend, 0.08, 0.5 * bend);
      p.legR = L3(-0.25 * bend, -0.08, 0.5 * bend);
      p.headX = 0.3 * bend;
      const yH = 0.45 + 0.5 * pull;
      reachL(p, lerp3t(restL, [0.2, yH, 0.12], bend), 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t(rest, [-0.2, yH, 0.12], bend), 0.33, [0.6, -1, -0.3]);
      p.fists = bend > 0.3;
      return p;
    }
    case 'laptopopen': {
      const p = chairSit(time);
      p.torsoX = 0.14 + breathe;
      p.headX = 0.3;
      const go = easeInOut(clamp(time / 0.3));
      const lift = easeInOut(clamp((time - 0.3) / 0.7));
      const back = easeInOut(clamp((time - 1.1) / 0.5));
      // Deckelkante: zu (0.45 vor ihm, y 0.79) → offen (0.29 vor ihm, y 0.98)
      const edge = (s: number): P3 => [s * 0.12, 0.79 + 0.19 * lift, 0.47 - 0.17 * lift];
      const lapR: P3 = [-0.12, 0.66, 0.3];
      const lapL: P3 = [0.12, 0.66, 0.3];
      reachL(p, lerp3t(lerp3t(lapL, edge(1), go), lapL, back), 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t(lerp3t(lapR, edge(-1), go), lapR, back), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'drinkcoffee': {
      const p = chairSit(time);
      const up = easeInOut(clamp(time / 0.8)) * (1 - easeInOut(clamp((time - 1.8) / 0.6)));
      const tilt = easeInOut(clamp((time - 0.8) / 0.4)) * (1 - easeInOut(clamp((time - 1.6) / 0.3)));
      p.torsoX = -0.05 - 0.05 * tilt + breathe;
      p.headX = 0.1 * (1 - up) - 0.35 * tilt;
      const low: P3 = [-0.14, 0.86, 0.36];
      const mouth: P3 = [-0.04, 1.36 + 0.03 * tilt, 0.24 - 0.02 * tilt];
      reachR(p, lerp3t(low, mouth, up), 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.14, 0.8, 0.36], 0.33, [0.6, -1, -0.3]);
      p.item = 'mug';
      p.cup = tilt * 0.8;
      // zufrieden: nach dem Trinken Kopf leicht zur Seite + Seufzer
      const happy = easeInOut(clamp((time - 1.9) / 0.4));
      p.headY = -0.12 * happy;
      p.chest = 0.5 * Math.max(0, Math.sin(Math.PI * clamp((time - 1.9) / 0.9)));
      return p;
    }
    case 'deskwave': {
      const p = chairSit(time);
      p.torsoX = 0.1 + breathe;
      p.headX = 0.18;
      p.headY = 0.06 * Math.sin(time * 1.2);
      reachL(p, [0.16, 0.8, 0.38], 0.33, [0.6, -1, -0.3]);
      const k = easeInOut(clamp(time / 0.45));
      p.armR = L3(-0.55 * k, -0.15 - 2.0 * k, -0.25 - 0.4 * k);
      p.foreZ = (-0.4 + Math.sin(time * 9) * 0.45) * k;
      p.torsoZ = 0.03 * k;
      return p;
    }
  }
  return null;
};

/**
 * Spezial "Monstertruck" (alle Figuren mit Dummy-Körper):
 *  - carshock:    fassungslos vor dem platten Auto: Hände auf den Kopf (bis 0,4 s), Kopf schüttelt langsam, Knie wackeln leicht, Seufzer.
 *  - truckclimb:  an einem riesigen Reifen/Monstertruck hochklettern: Hände greifen abwechselnd hoch (Takt 0,9 s), Beine steigen mit
 *                 (Höhe über "y" der Zeitpunkte, Blick zum Truck = face).
 *  - seattriumph: sitzt am Steuer (Sitz 0,45 m), links am Lenkrad, rechte Faust pumpt triumphierend nach oben (Takt 0,8 s).
 *  - seatdrive:   sitzt am Steuer, beide Hände am Lenkrad, lenkt hin und her, wippt (auch für Polizisten im Unimog).
 *  - hangframe:   etwas Großes mit beiden Händen über dem Kopf an die Wand drücken (Hände 0,32 m vor ihm, hoch 0–0,7 s auf 1,62 → 1,82 m),
 *                 ab 1,1 s loslassen, Arme bis 1,6 s runter, zufrieden die Hände abklopfen.
 *  - proud:       stolz: Hände in die Hüften, Brust raus, Kinn hoch, wippt leicht.
 *  - handshake:   rechte Hand 0,5 m vor ihm auf 1,02 m, schüttelt (auf und ab), leichte Verbeugung (Partner gegenüber, ca. 0,95 m Abstand).
 *  - callpoint:   telefoniert (Handy rechts am Ohr) und zeigt mit links energisch nach vorn (zur Straße).
 *  - wineadmire:  Museumsbesucher: Weinglas rechts vor der Brust, linke Hand am Kinn, nickt anerkennend, lehnt sich vor.
 *  - winegasp:    staunt: lehnt sich zurück, linke Hand an die Wange, Glas hoch, Kopf leicht schief.
 *  - winetoast:   hebt das Glas (Prost), Bewegung bei 0,3–0,7 s, dann trinken.
 */
const truckPose = (motion: Motion, time: number, _speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  const WHEEL: P3 = [0, 1.0, 0.47];
  const wineHold = (p: DummyPose, at: P3) => {
    reachR(p, at, 0.33, [0.6, -1, -0.3]);
    p.item = 'wine';
  };
  switch (motion) {
    case 'carshock': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const sh = Math.sin(time * 4.2) * 0.22 * clamp((time - 0.4) / 0.4);
      reachL(p, lerp3t(restL, [0.12, 1.9, 0.02], k), 0.33, [0.8, -0.3, -0.6]);
      reachR(p, lerp3t(rest, [-0.12, 1.9, 0.02], k), 0.33, [0.8, -0.3, -0.6]);
      p.headY = sh;
      p.headX = 0.1 * k + 0.05 * Math.sin(time * 1.3);
      const wob = Math.sin(time * 9) * 0.025 * k;
      p.hipY = 0.96 + wob * 0.3;
      p.legL = L3(-0.12 * k + wob, 0.1, 0.22 * k);
      p.legR = L3(-0.12 * k - wob, -0.1, 0.22 * k);
      p.torsoX = 0.08 * k + breathe;
      p.chest = 0.6 * Math.max(0, Math.sin(Math.PI * clamp(((time % 2.6) - 1.4) / 0.9)));
      return p;
    }
    case 'truckclimb': {
      const p = base();
      const c = (time / 0.9) * Math.PI * 2;
      const a = 0.5 + 0.5 * Math.sin(c);
      const b = 1 - a;
      reachL(p, [0.2, 1.55 + 0.6 * a, 0.36], 0.33, [0.6, -1, -0.3]);
      reachR(p, [-0.2, 1.55 + 0.6 * b, 0.36], 0.33, [0.6, -1, -0.3]);
      p.legL = L3(-1.0 * b, 0.12, 1.3 * b);
      p.legR = L3(-1.0 * a, -0.12, 1.3 * a);
      p.hipY = 0.92;
      p.torsoX = 0.12;
      p.headX = -0.35;
      p.fists = true;
      return p;
    }
    case 'seattriumph': {
      const p = chairSit(time);
      p.torsoX = -0.12 + breathe;
      reachL(p, [0.14, WHEEL[1] + 0.02, WHEEL[2] - 0.03], 0.33, [0.6, -1, -0.3]);
      const k = easeInOut(clamp(time / 0.4));
      const pump = 0.5 + 0.5 * Math.sin(time * 7.8);
      reachR(p, lerp3t([-0.2, 0.8, 0.3], [-0.25, 1.75 + 0.22 * pump, 0.12], k), 0.33, [0.7, -0.4, -0.6]);
      p.fists = true;
      p.headX = -0.25 * k;
      p.headY = 0.08 * Math.sin(time * 3.9);
      p.chest = 0.6 * k;
      return p;
    }
    case 'seatdrive': {
      const p = chairSit(time);
      p.torsoX = 0.06 + breathe;
      const steer = Math.sin(time * 2.4) * 0.45 + Math.sin(time * 5.3) * 0.12;
      const bump = Math.sin(time * 11) * 0.012;
      const at = (side: number): P3 => {
        const ang = steer + (side > 0 ? 0.4 : Math.PI - 0.4);
        return [Math.cos(ang) * 0.16, WHEEL[1] + Math.sin(ang) * 0.16 * 0.85 + bump, WHEEL[2] - 0.04 - Math.sin(ang) * 0.06];
      };
      reachL(p, at(1), 0.33, [0.6, -1, -0.3]);
      reachR(p, at(-1), 0.33, [0.6, -1, -0.3]);
      p.headX = 0.08;
      p.headY = steer * 0.25;
      p.torsoZ = -steer * 0.06;
      p.hipY += bump;
      return p;
    }
    case 'hangframe': {
      const p = base();
      const up = easeInOut(clamp(time / 0.45));
      const lift = easeInOut(clamp((time - 0.35) / 0.4));
      const down = easeInOut(clamp((time - 1.1) / 0.5));
      const H = (side: number): P3 => [side * 0.26, 1.62 + 0.2 * lift, 0.32];
      const restS = (side: number): P3 => (side > 0 ? restL : rest);
      const hand = (side: number) => lerp3t(lerp3t(restS(side), H(side), up), restS(side), down);
      reachL(p, hand(1), 0.33, [0.6, -1, -0.3]);
      reachR(p, hand(-1), 0.33, [0.6, -1, -0.3]);
      p.headX = -0.35 * up * (1 - down) - 0.15 * down;
      p.torsoX = -0.08 * up * (1 - down) + breathe;
      // danach: Hände abklopfen
      if (time > 1.6) {
        const c = Math.sin((time - 1.6) * 16) * clamp((2.4 - time) / 0.3);
        reachL(p, [0.06, 1.0 + 0.04 * c, 0.3], 0.33, [0.6, -1, -0.3]);
        reachR(p, [-0.06, 1.0 - 0.04 * c, 0.3], 0.33, [0.6, -1, -0.3]);
        p.headX = 0.15;
      }
      p.legL = L3(0.06 * up, 0.08, 0.05);
      p.legR = L3(-0.06 * up, -0.08, 0.05);
      return p;
    }
    case 'proud': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      reachL(p, lerp3t(restL, [0.24, 1.0, -0.02], k), 0.33, [0.8, -0.2, -0.8]);
      reachR(p, lerp3t(rest, [-0.24, 1.0, -0.02], k), 0.33, [0.8, -0.2, -0.8]);
      p.torsoX = -0.1 * k + breathe;
      p.headX = -0.18 * k;
      p.headY = 0.12 * Math.sin(time * 0.9) * k;
      p.chest = 0.7 * k;
      p.hipY = 0.98 + Math.sin(time * 3) * 0.008;
      return p;
    }
    case 'handshake': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const shake = Math.sin(time * 10) * 0.05 * clamp((time - 0.4) / 0.2);
      reachR(p, lerp3t(rest, [-0.05, 1.02 + shake, 0.5], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, restL, 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.12 * k + breathe;
      p.headX = 0.12 * k + 0.06 * Math.sin(time * 3.5) * k;
      return p;
    }
    case 'callpoint': {
      const p = gardenPose('call', time, 0)!;
      const k = easeInOut(clamp((time - 0.2) / 0.4));
      const jab = Math.max(0, Math.sin(time * 6)) * 0.06 * k;
      reachL(p, lerp3t(restL, [0.32, 1.48 + jab, 0.62 + jab], k), 0.33, [0.6, -1, -0.3]);
      p.torsoZ = -0.04 * k;
      p.headY = 0.15 * k;
      return p;
    }
    case 'wineadmire': {
      const p = base();
      wineHold(p, [-0.12, 1.12, 0.3]);
      reachL(p, [0.02, 1.5, 0.2], 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.1 + breathe;
      p.headX = 0.05 + 0.1 * Math.max(0, Math.sin(time * 2.4));
      p.headY = -0.15;
      return p;
    }
    case 'winegasp': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      wineHold(p, lerp3t([-0.12, 1.12, 0.3], [-0.2, 1.32, 0.3], k));
      reachL(p, lerp3t([0.2, 1.0, 0.2], [0.13, 1.68, 0.12], k), 0.33, [0.6, -1, -0.3]);
      p.torsoX = -0.12 * k + breathe;
      p.headX = -0.15 * k;
      p.headY = 0.12 * k;
      p.chest = 0.8 * k;
      return p;
    }
    case 'winetoast': {
      const p = base();
      const up = easeInOut(clamp((time - 0.3) / 0.4)) * (1 - easeInOut(clamp((time - 1.2) / 0.4)));
      const drink = easeInOut(clamp((time - 1.4) / 0.5));
      wineHold(p, lerp3t(lerp3t([-0.12, 1.12, 0.3], [-0.2, 1.75, 0.38], up), [-0.04, 1.45, 0.2], drink));
      p.cup = drink * 0.7;
      reachL(p, restL, 0.33, [0.6, -1, -0.3]);
      p.headX = -0.15 * up - 0.25 * drink;
      p.torsoX = breathe;
      return p;
    }
  }
  return null;
};

// ---------- Spezial "Spüle": Essensreste in der Spüle ----------
/** Mitte der Essensreste in der Spüle im Dummy-System, wenn er 0,55 m vor der Spülenmitte steht (Blick zur Spüle) */
export const SINK_FOOD: P3 = [-0.04, 1.0, 0.55];
const spuelePose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  const hipL: P3 = [0.3, 1.0, -0.02];
  switch (motion) {
    case 'sinkreach': {
      // in die Spüle greifen (0–0,9 s), kurz tasten, bei 1,15 s erstarren (zittern, Blick auf die Hand),
      // ab 2,6 s die Hand ganz langsam mit gespreizten Fingern herausheben und weit von sich halten
      const p = base();
      const k = easeInOut(clamp(time / 0.9));
      const fr = clamp((time - 1.15) / 0.2);
      const jolt = Math.sin(Math.PI * fr) * (1 - fr);
      const out = easeInOut(clamp((time - 2.6) / 1.0));
      const tr = time > 1.15 ? Math.sin(time * 33) * 0.007 : 0;
      p.torsoX = 0.4 * k - 0.08 * fr - 0.15 * out - 0.1 * jolt + tr;
      p.headX = 0.3 * k + 0.2 * fr - 0.1 * out;
      p.hipY = 0.98 + 0.015 * jolt;
      p.legL = L3(-0.04 * fr, 0.08 + 0.04 * fr, 0.02);
      p.legR = L3(0.03 * fr, -0.08 - 0.04 * fr, 0.02);
      const above: P3 = [SINK_FOOD[0] - 0.01, 1.18, SINK_FOOD[2]];
      const inSink: P3 = [SINK_FOOD[0] + 0.03 * Math.sin(time * 7) * (1 - fr), SINK_FOOD[1] - 0.02, SINK_FOOD[2] + 0.01];
      const away: P3 = [-0.34, 1.3 + tr, 0.36];
      let R: P3;
      if (time < 0.55) R = lerp3t(rest, above, easeInOut(time / 0.55));
      else if (time < 0.9) R = lerp3t(above, inSink, easeInOut((time - 0.55) / 0.35));
      else R = lerp3t(inSink, away, out);
      reachR(p, R, 0.33, [0.5, -1, -0.4]);
      // linker Arm: beim Erstarren steif zur Seite gespreizt
      reachL(p, lerp3t(restL, [0.42, 1.12 + tr, 0.12], easeInOut(fr)), 0.33, [0.7, -0.8, -0.2]);
      p.item = time > 0.85 ? 'gunk' : '';
      return p;
    }
    case 'pinchEat': {
      // ein Bissen: mit spitzen Fingern ein Stück aus der Spüle (0–0,75 s), hochheben + ernst betrachten (bis 1,35 s),
      // zum Mund (bis 1,8 s), abbeißen; danach kauen (wie "chew"). Art des Stücks = Dummy-Wert "mark" (0 Nudel, 1 Paprika, 2 Klumpen)
      const p = base();
      const lean = easeInOut(clamp(time / 0.45)) * (1 - easeInOut(clamp((time - 0.75) / 0.5)));
      p.torsoX = 0.38 * lean + breathe;
      p.headX = 0.3 * lean + 0.12 * clamp((time - 0.75) / 0.3) - 0.2 * easeInOut(clamp((time - 1.4) / 0.4)) * (1 - easeInOut(clamp((time - 1.9) / 0.3)));
      const pick: P3 = [SINK_FOOD[0], SINK_FOOD[1] + 0.02, SINK_FOOD[2]];
      const look: P3 = [-0.12, 1.6, 0.42];
      const mouth: P3 = [-0.04, 1.68, 0.2];
      let R: P3;
      if (time < 0.6) R = lerp3t(rest, pick, easeInOut(time / 0.6));
      else if (time < 0.75) R = pick;
      else if (time < 1.1) R = lerp3t(pick, look, easeInOut((time - 0.75) / 0.35));
      else if (time < 1.35) R = look;
      else if (time < 1.8) R = lerp3t(look, mouth, easeInOut((time - 1.35) / 0.45));
      else R = lerp3t(mouth, [-0.2, 1.05, 0.18], easeInOut(clamp((time - 1.85) / 0.5)));
      reachR(p, R, 0.36, [0.5, -1, -0.4]);
      reachL(p, hipL, 0.33, [0.9, -0.6, -0.4]);
      if (time > 1.9) {
        const c = time - 1.9;
        p.headX += Math.max(0, Math.sin(c * 11)) * 0.06 * clamp(c / 0.2);
      }
      p.item = time > 0.62 && time < 1.85 ? 'foodbit' : '';
      return p;
    }
    case 'chew': {
      // ernst kauen: aufrecht, linke Hand in der Hüfte, Kopf nickt im Kau-Takt
      const p = base();
      p.torsoX = 0.03 + breathe;
      p.headX = 0.05 + Math.max(0, Math.sin(time * 11)) * 0.06;
      reachL(p, hipL, 0.33, [0.9, -0.6, -0.4]);
      reachR(p, [-0.2, 1.05, 0.18], 0.33);
      return p;
    }
    case 'roundhouse': {
      // ZEITLUPE (echte Zeiten): Deckung (0–0,6 s) → volle Drehung um die Hochachse (0,6–2,4 s, rechtes Knie geht hoch) →
      // Roundhouse-Kick mit rechts zur rechten Seite (2,4–4,2 s, ganz gestreckt ca. 3,1–3,7 s auf Kopfhöhe) → Bein zurück, Deckung ab 5,1 s
      // Zeitlupe: alles 1,5-mal langsamer (Zeiten unten in "Normalzeit" – echte Zeit = × 1,5)
      const T = time / 1.5;
      const p = base();
      const g = easeInOut(clamp(T / 0.4));
      const spin = easeInOut(clamp((T - 0.4) / 1.2));
      const cham = easeInOut(clamp((T - 1.0) / 0.6)) * (1 - easeInOut(clamp((T - 2.8) / 0.5)));
      const lift = easeInOut(clamp((T - 1.5) / 0.6)) * (1 - easeInOut(clamp((T - 2.65) / 0.55)));
      const ext = easeInOut(clamp((T - 1.75) / 0.45)) * (1 - easeInOut(clamp((T - 2.45) / 0.4)));
      p.yaw = spin * Math.PI * 2;
      p.hipY = 0.98 - 0.04 * g + 0.02 * lift;
      p.torsoX = 0.05 * g;
      p.torsoZ = -0.5 * lift;
      p.headX = 0.05;
      p.headY = -0.35 * lift; // Blick zur Kick-Seite
      p.legL = L3(0, 0.06 + 0.08 * lift, 0.12 * g * (1 - lift));
      p.legR = L3(-1.1 * cham * (1 - lift), -0.05 - 1.55 * lift, 1.9 * cham - 1.8 * ext);
      p.fists = true;
      const guardR: P3 = [-0.14, 1.52, 0.3];
      const guardL: P3 = [0.13, 1.48, 0.33];
      reachR(p, lerp3t(lerp3t(rest, guardR, g), [-0.42, 1.05, -0.12], lift), 0.33, [0.5, -0.6, -0.6]);
      reachL(p, lerp3t(restL, guardL, g), 0.33, [0.5, -0.6, -0.6]);
      return p;
    }
    case 'spitarc': {
      // Backen voll: zurücklehnen (0–0,5 s), dann Kopf nach vorn und alles in hohem Bogen ausspucken (0,5–0,75 s),
      // vorgebeugt bleiben, ab 1,2 s aufrichten und mit dem Handrücken den Mund abwischen
      const p = base();
      const back = easeInOut(clamp(time / 0.5));
      const fw = easeInOut(clamp((time - 0.5) / 0.25));
      const up = easeInOut(clamp((time - 1.2) / 0.5));
      p.chest = 0.8 * back * (1 - fw);
      p.torsoX = -0.15 * back + 0.5 * fw * (1 - up) + 0.05 * up;
      p.headX = -0.35 * back + 0.75 * fw * (1 - up * 0.8);
      p.hipY = 0.98 - 0.03 * fw * (1 - up);
      const belly: P3 = [-0.12, 1.05, 0.2];
      const bellyL: P3 = [0.12, 1.05, 0.2];
      const flung: P3 = [-0.36, 0.95, -0.2];
      const flungL: P3 = [0.36, 0.95, -0.2];
      const wipe: P3 = [-0.06 + 0.07 * Math.sin(clamp((time - 1.5) / 0.4) * Math.PI), 1.66, 0.2];
      reachR(p, time < 1.2 ? lerp3t(lerp3t(rest, belly, back), flung, fw) : lerp3t(flung, wipe, easeInOut(clamp((time - 1.2) / 0.3))), 0.33);
      reachL(p, lerp3t(lerp3t(restL, bellyL, back), flungL, fw * (1 - up)), 0.33);
      return p;
    }
    case 'hazwash': {
      // im Schutzanzug ganz vorsichtig abspülen: links ein Teller über der Spüle, rechts der Schwamm in langsamen Kreisen
      const p = base();
      const k = easeInOut(clamp(time / 0.8));
      p.torsoX = 0.3 * k + breathe * 0.5;
      p.headX = 0.32 * k;
      const a = time * (Math.PI * 2 / 2.6);
      const plate: P3 = [0.08, 1.06, 0.48];
      const scrub: P3 = [-0.02 + 0.05 * Math.cos(a), 1.1 + 0.01 * Math.sin(a * 2), 0.5 + 0.035 * Math.sin(a)];
      reachL(p, lerp3t(restL, plate, k), 0.34, [0.7, -1, -0.3]);
      reachR(p, lerp3t(rest, scrub, k), 0.36, [0.5, -1, -0.4]);
      p.item = 'washup';
      return p;
    }
  }
  return null;
};

// ---------- Spezial "Chef" (alle Figuren mit Dummy-Körper) ----------
/**
 *  - seatthrow:   sitzt (Bagger), links locker am Hebel, rechts über dem Kopf ausholen (0–0,55 s), nach vorn werfen (Abwurf 0,7 s),
 *                 danach zufrieden mit dem Finger nach vorn zeigen. Brief bis zum Abwurf in der Hand (item 'letter', Text = Feld "text").
 *  - slapcard:    steht vor dem Tisch: Karte hoch über den Kopf (0–0,5 s), schwungvoll auf den Tisch 0,45 m vor ihm (Platte 0,78 m) knallen
 *                 (Treffer 0,75 s), kurz drauflassen, ab 1,2 s aufrichten + Arme verschränken. Karte = Objekt mit "hand" 1 bis 0,75 s.
 *  - holdcard:    Karte stolz mit rechts neben dem Kopf hochhalten (0,3 m rechts, 0,26 m vor ihm, 1,62 m hoch), linke Hand in der Hüfte.
 *  - spinswap:    wirbelt mit ausgebreiteten Armen um die eigene Achse (ca. 2 Umdrehungen/s).
 *  - desktap:     sitzt zurückgelehnt am Tisch, rechte Finger tippen ungeduldig auf die Platte (0,42 m vor ihm, 0,8 m hoch),
 *                 linke Hand zeigt alle 2,4 s energisch nach vorn ("Na los!").
 *  - pushstack:   sitzt, beugt sich vor, schiebt mit beiden Händen etwas über den Tisch nach vorn (0,3 → 0,62 m, Zyklus 1,6 s).
 *  - sweatstand:  steht nervös (Knie leicht gebeugt, Schultern hoch), Hände kneten vor dem Bauch, alle 2,4 s mit rechts über die Stirn
 *                 wischen (dazu Wert "sweat").
 *  - nagpoint:    Chef: linke Hand in der Hüfte, beugt sich vor, rechter Zeigefinger tippt nach vorn unten (Takt 0,5 s), Kopf nickt.
 *  - deskslump:   sitzt am Tisch, linker Ellbogen auf der Platte, Kopf in die Hand gestützt, seufzt (Zyklus 3 s).
 *  - doorhold:    Tür mit LINKS aufdrücken: Griff 0,5 m vor ihm, 0,35 m links auf 1,0 m (0–0,3 s), drücken bis 0,85 m vor ihm
 *                 (0,3–1,0 s), loslassen, dann mit rechts einladend zur Tür winken (Butler-Geste, ab 1,2 s).
 *  - boxpunch:    Boxhaltung, abwechselnd Gerade rechts/links (Zyklus 0,9 s, Faust ca. 0,6 m vor ihm auf 1,5 m), wippt.
 *  - pourcoffee:  Tasse rechts unter den Auslauf (0,42 m vor ihm, 1,02 m hoch), links drückt oben auf die Taste (0,5 m vor ihm, 1,36 m).
 *  - standcoffee: steht, Tasse rechts zum Mund (bis 0,8 s), trinkt (0,8–1,8 s), Tasse runter (bis 2,4 s), zufrieden.
 */
export const SLAP_HIT = 0.75;
export const THROW_RELEASE = 0.7;
const chefPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'seatthrow': {
      const p = chairSit(time);
      const wind = easeInOut(clamp(time / 0.55));
      const thr = easeInOut(clamp((time - 0.55) / 0.2));
      const point = easeInOut(clamp((time - 1.0) / 0.4));
      reachL(p, [0.2, 0.86, 0.32], 0.33, [0.6, -1, -0.3]);
      const low: P3 = [-0.2, 0.86, 0.32];
      const back: P3 = [-0.24, 1.72, -0.12];
      const fwd: P3 = [-0.14, 1.32, 0.55];
      const pt: P3 = [-0.12, 1.3, 0.52];
      const h = point > 0 ? lerp3t(fwd, pt, point) : thr > 0 ? lerp3t(back, fwd, thr) : lerp3t(low, back, wind);
      reachR(p, h, 0.33, [0.6, -0.6, -0.5]);
      p.torsoX = -0.15 * wind * (1 - thr) + 0.2 * thr * (1 - 0.6 * point) + breathe;
      p.torsoY = 0.2 * wind * (1 - thr) - 0.15 * thr;
      p.headX = -0.1 * wind + 0.15 * thr;
      if (time < THROW_RELEASE) p.item = 'letter';
      p.chest = 0.5 * point;
      return p;
    }
    case 'slapcard': {
      const p = base();
      const up = easeInOut(clamp(time / 0.5));
      const down = clamp((time - 0.5) / (SLAP_HIT - 0.5));
      const slam = down * down;
      const stay = clamp((time - SLAP_HIT) / 0.45);
      const rise = easeInOut(clamp((time - 1.2) / 0.5));
      const high: P3 = [-0.12, 1.95, 0.25];
      const table: P3 = [-0.05, 0.82, 0.45];
      reachL(p, rise > 0 ? lerp3t(restL, [0.14, 1.12, 0.2], rise) : lerp3t(restL, [0.3, 0.95, 0.1], up), 0.33, [0.6, -1, -0.3]);
      const hand = rise > 0 ? lerp3t(table, [-0.14, 1.14, 0.2], rise) : down > 0 ? lerp3t(high, table, slam) : lerp3t(rest, high, up);
      reachR(p, hand, 0.33, [0.6, -1, -0.3]);
      const bend = slam * (1 - rise);
      p.torsoX = -0.12 * up * (1 - down) + 0.5 * bend + breathe;
      p.hipY = 0.98 - 0.06 * bend;
      p.legL = L3(0.15 * bend, 0.08, 0.2 * bend);
      p.legR = L3(-0.25 * bend, -0.08, 0.3 * bend);
      p.headX = -0.15 * up * (1 - down) + 0.35 * bend - 0.1 * rise;
      p.chest = 0.6 * rise;
      if (stay > 0 && stay < 1) p.torsoX += Math.sin(stay * 30) * 0.01;
      return p;
    }
    case 'holdcard': {
      // Karte stolz mit rechts neben dem Kopf hochhalten (0,3 m rechts, 0,26 m vor ihm, 1,62 m hoch), linke Hand in der Hüfte
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      reachR(p, lerp3t(rest, [-0.3, 1.62 + Math.sin(time * 1.5) * 0.01, 0.26], k), 0.36);
      reachL(p, [0.24, 1.0, -0.02], 0.33, [0.8, -0.2, -0.8]);
      p.torsoX = -0.05 * k + breathe;
      p.headX = 0.18 * k;
      p.chest = 0.4 * k;
      return p;
    }
    case 'spinswap': {
      const p = base();
      const k = easeInOut(clamp(time / 0.3));
      p.armL = L3(-0.1, 1.35 * k, -0.2);
      p.armR = L3(-0.1, -1.35 * k, -0.2);
      p.legL = L3(-0.1, 0.25 * k, 0.1);
      p.legR = L3(0.1, -0.25 * k, 0.1);
      p.yaw = time * 13 * k;
      p.hipY = 0.98 + 0.05 * Math.abs(Math.sin(time * 8)) * k;
      p.headX = -0.15 * k;
      return p;
    }
    case 'desktap': {
      const p = chairSit(time);
      p.torsoX = -0.16 + breathe;
      const c = time % 2.4;
      const tap = Math.max(0, Math.sin(time * 22)) * 0.03;
      reachR(p, [-0.16, 0.8 + tap, 0.42], 0.33, [0.6, -1, -0.3]);
      const pt = Math.sin(Math.PI * clamp((c - 1.2) / 0.9));
      reachL(p, lerp3t([0.24, 0.78, 0.3], [0.12, 1.32, 0.62], Math.max(0, pt)), 0.33, [0.6, -1, -0.3]);
      p.headX = -0.06 + 0.1 * Math.max(0, pt);
      p.headY = 0.1 * Math.sin(time * 0.9);
      p.torsoZ = 0.03 * Math.sin(time * 0.8);
      return p;
    }
    case 'pushstack': {
      const p = chairSit(time);
      const c = (time % 1.6) / 1.6;
      const push = easeInOut(clamp(c / 0.45)) * (1 - easeInOut(clamp((c - 0.6) / 0.4)));
      const at = (sx: number): P3 => [sx, 0.84, 0.3 + 0.32 * push];
      reachL(p, at(0.14), 0.33, [0.6, -1, -0.3]);
      reachR(p, at(-0.14), 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.05 + 0.35 * push + breathe;
      p.headX = 0.2 + 0.1 * push;
      return p;
    }
    case 'sweatstand': {
      const p = base();
      const c = time % 2.4;
      const wipe = Math.sin(Math.PI * clamp((c - 1.3) / 0.9));
      const kn = Math.sin(time * 6) * 0.03;
      p.hipY = 0.94;
      p.legL = L3(-0.12, 0.1, 0.22);
      p.legR = L3(-0.12, -0.1, 0.22);
      p.torsoX = 0.1 + breathe;
      p.headX = 0.12 - 0.2 * Math.max(0, wipe);
      p.headY = 0.12 * Math.sin(time * 1.3);
      reachL(p, [0.06, 1.05 + kn, 0.26], 0.33, [0.6, -1, -0.3]);
      const knead: P3 = [-0.06, 1.05 - kn, 0.27];
      const brow: P3 = [0.02, 1.74, 0.15];
      reachR(p, wipe > 0 ? lerp3t(knead, [brow[0] + 0.12 * (c - 1.3), brow[1], brow[2]], Math.max(0, wipe)) : knead, 0.33, [0.6, -1, -0.3]);
      p.chest = 0.3 + 0.3 * Math.sin(time * 4);
      return p;
    }
    case 'nagpoint': {
      const p = base();
      const tap = Math.max(0, Math.sin(time * TAU * 2)) ;
      reachL(p, [0.24, 1.0, -0.02], 0.33, [0.8, -0.2, -0.8]);
      reachR(p, [-0.05, 0.98 - 0.06 * tap, 0.55], 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.32 + breathe;
      p.headX = 0.25 + 0.08 * tap;
      p.headY = 0.08 * Math.sin(time * 3);
      p.legR = L3(-0.15, -0.08, 0.1);
      return p;
    }
    case 'deskslump': {
      const p = chairSit(time);
      const sigh = Math.max(0, Math.sin(Math.PI * clamp(((time % 3.0) - 1.4) / 1.0)));
      p.torsoX = 0.18 - 0.05 * sigh + breathe;
      p.torsoZ = -0.08;
      reachL(p, [0.12, 1.28 + 0.02 * sigh, 0.3], 0.33, [0.6, -1, -0.3]);
      reachR(p, [-0.16, 0.8, 0.4], 0.33, [0.6, -1, -0.3]);
      p.headX = 0.1 - 0.12 * sigh;
      p.headY = 0.15;
      p.chest = 0.8 * sigh;
      return p;
    }
    case 'doorhold': {
      // Tür mit LINKS aufdrücken (Griff 0,5 m vor ihm, 0,35 m links, 1,0 m hoch; drücken 0,3–1,0 s bis 0,85 m vor ihm),
      // dann loslassen, einen halben Schritt zur Seite drehen und mit rechts einladend zur Tür winken (Butler-Geste)
      const p = base();
      const grab = easeInOut(clamp(time / 0.3));
      const push = easeInOut(clamp((time - 0.3) / 0.7));
      const let_ = easeInOut(clamp((time - 1.05) / 0.4));
      const inv = easeInOut(clamp((time - 1.2) / 0.5));
      const handle: P3 = [0.35, 1.0, 0.5];
      const pushed: P3 = [0.42, 1.02, 0.82];
      reachL(p, let_ > 0 ? lerp3t(pushed, restL, let_) : push > 0 ? lerp3t(handle, pushed, push) : lerp3t(restL, handle, grab), 0.33, [0.7, -1, -0.3]);
      const sw = Math.sin(time * 3.2) * 0.08 * inv;
      reachR(p, lerp3t(rest, [0.15 + sw, 1.05, 0.55 - sw], inv), 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.1 * grab + 0.22 * push * (1 - let_) + 0.12 * inv + breathe;
      p.torsoY = 0.15 * push * (1 - let_) - 0.3 * inv;
      p.headY = 0.2 * push * (1 - let_) + 0.3 * inv;
      p.headX = 0.08 + 0.05 * inv;
      p.legL = L3(-0.2 * push * (1 - let_), 0.08, 0.15 * push * (1 - let_));
      return p;
    }
    case 'boxpunch': {
      const p = base();
      const b = Math.abs(Math.sin(time * 5.2));
      p.hipY = 0.93 - 0.025 * b;
      p.legL = L3(-0.28, 0.08, 0.3);
      p.legR = L3(0.2, -0.08, 0.28);
      const c = (time % 0.9) / 0.9;
      const right = Math.floor(time / 0.9) % 2 === 0;
      const jab = Math.sin(Math.PI * clamp(c / 0.45));
      const gL: P3 = [0.12, 1.5, 0.36];
      const gR: P3 = [-0.1, 1.42, 0.28];
      reachL(p, right ? gL : lerp3t(gL, [0.05, 1.5, 0.66], jab), 0.28, [0.6, -1, 0.1]);
      reachR(p, right ? lerp3t(gR, [-0.05, 1.5, 0.66], jab) : gR, 0.28, [0.6, -1, 0.1]);
      p.torsoX = 0.12 + 0.12 * jab + breathe;
      p.torsoY = (right ? 0.25 : -0.15) * jab + 0.1;
      p.headX = 0.12;
      p.fists = true;
      return p;
    }
    case 'pourcoffee': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const press = Math.sin(Math.PI * clamp((time - 0.6) / 0.4));
      reachR(p, lerp3t(rest, [-0.02, 1.02, 0.42], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.12, 1.36 - 0.03 * Math.max(0, press), 0.5], k), 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.18 * k + breathe;
      p.headX = 0.3 * k;
      p.item = 'mug';
      p.cup = 0;
      return p;
    }
    case 'standcoffee': {
      const p = base();
      const up = easeInOut(clamp(time / 0.8)) * (1 - easeInOut(clamp((time - 1.8) / 0.6)));
      const tilt = easeInOut(clamp((time - 0.8) / 0.4)) * (1 - easeInOut(clamp((time - 1.6) / 0.3)));
      p.torsoX = -0.04 - 0.05 * tilt + breathe;
      p.headX = 0.08 * (1 - up) - 0.35 * tilt;
      const low: P3 = [-0.16, 1.05, 0.3];
      const mouth: P3 = [-0.04, 1.76 + 0.03 * tilt, 0.24 - 0.02 * tilt];
      reachR(p, lerp3t(low, mouth, up), 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.24, 1.0, -0.02], 0.33, [0.8, -0.2, -0.8]);
      p.item = 'mug';
      p.cup = tilt * 0.8;
      const happy = easeInOut(clamp((time - 1.9) / 0.4));
      p.headY = -0.12 * happy;
      p.chest = 0.5 * Math.max(0, Math.sin(Math.PI * clamp((time - 1.9) / 0.9)));
      return p;
    }
  }
  return null;
};

// ---------- Spezial "Haus weg": Siedlung, Fußmatte, Klemmbausteine, Gartenhaus, Nachbarn ----------
/** Baustein-Zyklus (Sekunden): stacklow 0,65 / stackbrick + stackhigh 0,9 / stackfast 0,42 (Zeitraffer) */
export const STACK_CYCLE = {low: 0.65, normal: 0.9, fast: 0.42};
/** Zeitpunkt im Zyklus (Anteil), an dem der Stein aufgesetzt wird (Klick) */
export const STACK_RELEASE = 0.62;
const hausPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'homefreeze': {
      // nach Hause kommen + erstarren: Ruck zurück (0–0,35 s), Arme halb zur Seite gespreizt, steif mit leichtem Zittern,
      // ab 1,2 s dreht sich der Kopf langsam suchend nach links und rechts
      const p = base();
      const jolt = Math.sin(Math.PI * clamp(time / 0.35)) * (1 - clamp(time / 0.35));
      const k = easeInOut(clamp(time / 0.35));
      const tr = time > 0.35 ? Math.sin(time * 29) * 0.006 : 0;
      p.torsoX = -0.08 * k - 0.14 * jolt + tr;
      p.headX = 0.05 * k - 0.15 * jolt;
      p.headY = Math.sin(Math.max(0, time - 1.2) * 1.4) * 0.45 * clamp((time - 1.2) / 0.6);
      p.hipY = 0.98 + 0.015 * jolt;
      p.legL = L3(0.06 * k, 0.1, 0.05);
      p.legR = L3(-0.04 * k, -0.1, 0.05);
      reachL(p, lerp3t(restL, [0.46, 1.0 + tr, 0.2], k), 0.33, [0.7, -0.8, -0.2]);
      reachR(p, lerp3t(rest, [-0.46, 1.0 - tr, 0.2], k), 0.33, [0.7, -0.8, -0.2]);
      return p;
    }
    case 'liftmat': {
      // Fußmatte (0,45 m vor ihm am Boden) hochheben: in die Hocke (0–0,7 s), greifen (0,7–0,9 s), aufrichten + Matte vor die Brust
      // (0,9–1,8 s, senkrecht, Schrift nach vorn), dann ratlos darunter/dahinter schauen (Kopf neigt sich, schaut zur Seite)
      const kneel = kneelPose();
      kneel.torsoX = 0.7;
      kneel.headX = 0.45;
      const down = easeInOut(clamp(time / 0.7));
      const up = easeInOut(clamp((time - 0.9) / 0.9));
      const p = mix(mix(base(), kneel, down), base(), up);
      const ground: P3 = [0, 0.12, 0.45];
      const held: P3 = [0, 1.25, 0.42];
      const g = lerp3t(ground, held, up);
      const reachK = easeInOut(clamp(time / 0.75));
      reachL(p, lerp3t(restL, [g[0] + 0.3, g[1], g[2]], reachK), 0.36, [0.7, -1, -0.3]);
      reachR(p, lerp3t(rest, [g[0] - 0.3, g[1], g[2]], reachK), 0.36, [0.6, -1, -0.3]);
      const look = clamp((time - 2.0) / 0.5);
      p.headX = lerpN(0.45 * down, 0.12, up) + 0.15 * look;
      p.headY = 0.35 * Math.sin(Math.max(0, time - 2.0) * 1.6) * look;
      p.torsoX += breathe;
      if (time > 0.75) p.both = 'mat';
      return p;
    }
    case 'stacklow':
    case 'stackbrick':
    case 'stackhigh':
    case 'stackfast': {
      // einen großen Baustein vor sich aufsetzen (0,55 m vor ihm): Stein kommt in die Hände, wird nach vorn auf die Höhe H gehoben und
      // bei STACK_RELEASE des Zyklus fest aufgedrückt (Klick), Hände zurück. stacklow = H 0,6 (bücken), stackbrick = 1,0, stackhigh = 2,05
      // (über Kopf), stackfast = Zeitraffer (schneller Zyklus, Höhe wechselt)
      const C = motion === 'stackfast' ? STACK_CYCLE.fast : motion === 'stacklow' ? STACK_CYCLE.low : STACK_CYCLE.normal;
      const n = Math.floor(time / C);
      const u = (time % C) / C;
      const Hs = motion === 'stacklow' ? 0.62 : motion === 'stackhigh' ? 2.05 : motion === 'stackbrick' ? 1.02 : [0.62, 1.02, 1.5, 1.02][n % 4];
      const p = base();
      const lowK = clamp((1.0 - Hs) / 0.4);
      const lift = easeInOut(clamp(u / STACK_RELEASE));
      const press = clamp((u - STACK_RELEASE + 0.08) / 0.08) * (1 - clamp((u - STACK_RELEASE) / 0.1));
      const back = easeInOut(clamp((u - STACK_RELEASE - 0.04) / (1 - STACK_RELEASE - 0.04)));
      const hold: P3 = [0, 1.05, 0.3];
      const at: P3 = [0, Hs + 0.28 - 0.05 * press, 0.55];
      const c = lerp3t(lerp3t(hold, at, lift), hold, back);
      reachL(p, [c[0] + 0.3, c[1], c[2]], 0.36, [0.7, -1, -0.3]);
      reachR(p, [c[0] - 0.3, c[1], c[2]], 0.36, [0.6, -1, -0.3]);
      const bend = lowK * lift * (1 - back);
      p.torsoX = 0.45 * bend + 0.06 * press + breathe - (Hs > 1.6 ? 0.12 * lift * (1 - back) : 0);
      p.hipY = 0.98 - 0.12 * bend;
      p.legL = L3(-0.35 * bend, 0.1, 0.55 * bend);
      p.legR = L3(-0.35 * bend, -0.1, 0.55 * bend);
      p.headX = 0.25 + 0.2 * bend - (Hs > 1.6 ? 0.45 * lift * (1 - back) : 0);
      if (u < STACK_RELEASE + 0.02) {
        p.both = 'brick';
        p.brickColor = n;
      }
      return p;
    }
    case 'shedopen': {
      // Gartenhaus-Tür mit LINKS öffnen: Griff 0,45 m vor ihm, 0,27 m links auf 0,9 m (0–0,5 s), Tür nach links außen aufziehen
      // (0,5–1,2 s, Oberkörper dreht leicht mit), danach Tür loslassen und überrascht kurz zurückzucken (ab 1,3 s)
      const p = base();
      const grab = easeInOut(clamp(time / 0.5));
      const pull = easeInOut(clamp((time - 0.5) / 0.7));
      const let_ = easeInOut(clamp((time - 1.3) / 0.4));
      const handle: P3 = [0.27, 0.9, 0.45];
      const opened: P3 = [0.62, 0.95, 0.12];
      reachL(p, let_ > 0 ? lerp3t(opened, restL, let_) : pull > 0 ? lerp3t(handle, opened, pull) : lerp3t(restL, handle, grab), 0.33, [0.7, -1, -0.3]);
      reachR(p, rest, 0.33);
      p.torsoX = 0.1 * grab * (1 - pull) + breathe - 0.06 * let_;
      p.torsoY = 0.25 * pull * (1 - let_);
      p.headX = 0.12 - 0.1 * let_;
      p.headY = 0.3 * pull;
      return p;
    }
    case 'peekin': {
      // durch eine Tür hineinschauen: Hände an den Türrahmen (links/rechts 0,42 m, 0,45 m vor ihm, 1,3 m hoch), vorbeugen, Kopf vor
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      reachL(p, lerp3t(restL, [0.42, 1.3, 0.45], k), 0.33, [0.7, -1, -0.3]);
      reachR(p, lerp3t(rest, [-0.42, 1.3, 0.45], k), 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.38 * k + breathe;
      p.headX = 0.15 + 0.2 * k;
      p.headY = 0.08 * Math.sin(time * 1.2) * k;
      p.legR = L3(-0.2 * k, -0.08, 0.08 * k);
      return p;
    }
    case 'gape': {
      // staunen mit offenem Mund: Hände an die Wangen (0–0,4 s), zurücklehnen, Kopf folgt langsam dem Geschehen, Mund offen
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const tr = Math.sin(time * 23) * 0.004 * k;
      reachL(p, lerp3t(restL, [0.13, 1.66 + tr, 0.13], k), 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t(rest, [-0.13, 1.66 - tr, 0.13], k), 0.33, [0.6, -1, -0.3]);
      p.torsoX = -0.1 * k + breathe;
      p.headX = -0.12 * k;
      p.headY = 0.18 * Math.sin(time * 0.7) * k;
      p.chest = 0.7 * k;
      p.mouthO = k;
      return p;
    }
    case 'relief': {
      // erleichtert („Gott sei Dank“): beide Hände flach auf die Brust (0–0,5 s), tief ausatmen – Schultern sinken, Kopf erst
      // zurück, dann leicht nach vorn
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const ex = easeInOut(clamp((time - 0.5) / 0.9));
      reachL(p, lerp3t(restL, [0.06, 1.42 - 0.04 * ex, 0.22], k), 0.33, [0.6, -1, -0.3]);
      reachR(p, lerp3t(rest, [-0.08, 1.38 - 0.04 * ex, 0.22], k), 0.33, [0.6, -1, -0.3]);
      p.headX = -0.3 * k * (1 - ex) + 0.18 * ex;
      p.torsoX = -0.06 * k * (1 - ex) + 0.08 * ex + breathe;
      p.chest = 0.9 * k * (1 - ex);
      p.hipY = 0.98 - 0.02 * ex;
      return p;
    }
  }
  return null;
};

// ---------- Spezial Waschmaschine (Dummy + Stiefbruder, alle Figuren mit Dummy-Körper) ----------
/**
 *  - drumpeek:   sitzt in der Trommel (Boden 0), beugt sich vor, Hände flach am Bullauge (0,62 m vor ihm, 0,63 m hoch),
 *                Kopf schaut neugierig hin und her
 *  - glassknock: kniet aufrecht, klopft mit rechts ans Glas (0,5 m vor ihm auf 1,05 m, Klopfer alle 0,32 s, Pause alle 1,6 s),
 *                linke Hand als Trichter am Mund (ruft)
 *  - takehand:   kniet, rechte Hand nach vorn-oben ausgestreckt (0,62 m vor ihm auf 0,85 m) – nimmt eine helfende Hand
 *  - drumexit:   wird herausgezogen: aus dem Knien über die Hocke zum Stehen (0–1,6 s), rechte Hand bleibt vorn gehalten
 *                (Weg über Zeitpunkte, y von der Trommel auf den Boden)
 *  - sockstomp:  stapft mit hohen Knien durch Sockenberge (Weg über Zeitpunkte), Arme rudern
 *  - sockraise:  hält mit rechts etwas triumphierend hoch über den Kopf (ab 0,5 s), links Faust, wippt vor Freude
 *  - drumlounge: sitzt mit ausgestreckten Beinen, lehnt sich in 1,2 s gemütlich zurück, Hände hinter dem Kopf, seufzt zufrieden
 *  - wmopen:     Waschmaschinen-Tür mit LINKS öffnen: Griff 0,5 m vor ihm, 0,27 m links auf 1,25 m (0–0,5 s), aufziehen nach links
 *                (0,5–1,3 s), loslassen
 *  - helphand:   beugt sich in die Öffnung, linke Hand am Rand (0,45 m links, 1,4 m), rechte Hand helfend hineingestreckt
 *                (0,62 m vor ihm auf 1,28 m), kleine „Komm schon“-Bewegung
 *  - pullback:   zieht mit der rechten Hand zurück (0–1,2 s), lehnt sich nach hinten, Füße fest
 */
export const WM_GLASS_HAND: P3 = [0, 0.63, 0.62];
export const WM_KNOCK: P3 = [-0.1, 1.05, 0.5];
export const WM_HELP: P3 = [-0.05, 1.28, 0.62];
const waschPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'drumpeek': {
      const p = floorSit(time);
      const k = easeInOut(clamp(time / 0.6));
      p.torsoX = -0.08 + 0.36 * k + breathe;
      const look = Math.sin(time * 1.1) * 0.35 * k;
      reachR(p, lerp3t([-0.13, 0.36, 0.4], [-0.2, 0.62, 0.62], k), 0.33, [0.7, -0.8, -0.3]);
      reachL(p, lerp3t([0.13, 0.36, 0.4], [0.2, 0.64, 0.62], k), 0.33, [0.7, -0.8, -0.3]);
      p.headX = 0.05 - 0.15 * k;
      p.headY = look;
      return p;
    }
    case 'glassknock': {
      const p = kneelUp(0.12);
      p.torsoX = 0.12 + breathe;
      const cyc = time % 1.6;
      const n = Math.floor(cyc / 0.32);
      const u = (cyc % 0.32) / 0.32;
      const knock = n < 3 ? Math.sin(Math.PI * u) : 0;
      reachR(p, [WM_KNOCK[0], WM_KNOCK[1], WM_KNOCK[2] - 0.12 * knock], 0.33, [0.7, -0.8, -0.3]);
      const call = n >= 3 ? 1 : 0.6;
      reachL(p, [0.07, 1.38, 0.2], 0.33, [0.9, -0.4, -0.2]);
      p.headX = -0.12 * call + 0.05 * knock;
      p.headY = 0.05 * Math.sin(time * 2.3);
      p.chest = 0.4 + 0.3 * call * Math.max(0, Math.sin(time * 5));
      return p;
    }
    case 'takehand': {
      const p = kneelUp(0.18);
      const k = easeInOut(clamp(time / 0.5));
      reachR(p, lerp3t([-0.2, 0.75, 0.15], [-0.05, 0.85, 0.62], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.22, 0.62, 0.15], 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.18 + 0.12 * k + breathe;
      p.headX = -0.1 * k;
      return p;
    }
    case 'drumexit': {
      const kn = kneelUp(0.25);
      const sq = squatReach();
      sq.torsoX = 0.4;
      const a = easeInOut(clamp(time / 0.7));
      const b = easeInOut(clamp((time - 0.7) / 0.9));
      const p = mix(mix(kn, sq, a), base(), b);
      reachR(p, [-0.05, lerpN(0.85, 1.1, b), lerpN(0.62, 0.45, b)], 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.3, 0.7, 0.25], restL, b), 0.33, [0.6, -1, -0.3]);
      p.headX = 0.1 - 0.1 * b;
      return p;
    }
    case 'sockstomp': {
      const ph = time * TAU * Math.max(0.6, speed * 0.55);
      const s = Math.sin(ph);
      const p = base();
      p.hipY = 0.98 + 0.05 * Math.abs(s);
      p.legL = L3(-1.0 * Math.max(0, s) + 0.15 * Math.max(0, -s), 0.08, 1.5 * Math.max(0, s));
      p.legR = L3(-1.0 * Math.max(0, -s) + 0.15 * Math.max(0, s), -0.08, 1.5 * Math.max(0, -s));
      p.torsoX = 0.12;
      p.torsoY = 0.1 * s;
      p.torsoZ = 0.05 * s;
      p.armL = L3(0.5 * s - 0.2, 0.35, -0.6);
      p.armR = L3(-0.5 * s - 0.2, -0.35, -0.6);
      p.headX = 0.1;
      p.headY = Math.sin(time * 0.9) * 0.3;
      return p;
    }
    case 'sockraise': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const hop = time > 0.6 ? Math.abs(Math.sin((time - 0.6) * 5.5)) : 0;
      p.hipY = 0.98 + 0.05 * hop;
      reachR(p, lerp3t(rest, [-0.14, 2.12 + 0.04 * hop, 0.12], k), 0.33, [0.8, 0.2, -0.6]);
      reachL(p, lerp3t(restL, [0.32, 1.15 + 0.08 * hop, 0.2], k), 0.33, [0.7, -0.8, -0.3]);
      p.fists = true;
      p.torsoX = -0.08 * k + breathe;
      p.torsoZ = 0.05 * k;
      p.headX = -0.35 * k;
      p.chest = 0.8 * k;
      p.legL = L3(0.1 * hop, 0.1, 0.15 * hop);
      p.legR = L3(-0.05 * hop, -0.1, 0.15 * hop);
      return p;
    }
    case 'drumlounge': {
      const p = base();
      p.hipY = 0.14;
      p.legL = L3(-1.5, 0.12, 0.05);
      p.legR = L3(-1.5, -0.12, 0.05);
      const k = easeInOut(clamp(time / 1.2));
      const sigh = Math.sin(time * 1.3);
      const lean = -0.05 - 0.75 * k + 0.02 * sigh;
      p.torsoX = lean;
      const up = 0.74;
      const hy = 0.14 + 0.06 + up * Math.cos(lean);
      const hz = up * Math.sin(lean);
      const behind = (side: 1 | -1): P3 => [side * 0.14, hy - 0.04, hz - 0.07];
      reachR(p, lerp3t([-0.2, 0.3, 0.3], behind(-1), k), 0.33, [1, 0.5, -0.5]);
      reachL(p, lerp3t([0.2, 0.3, 0.3], behind(1), k), 0.33, [1, 0.5, -0.5]);
      p.headX = 0.15 + 0.1 * k;
      p.headY = 0.1 * Math.sin(time * 0.4) * k;
      p.chest = 0.25 + 0.25 * sigh;
      return p;
    }
    case 'wmopen': {
      const p = base();
      const grab = easeInOut(clamp(time / 0.5));
      const pull = easeInOut(clamp((time - 0.5) / 0.8));
      const let_ = easeInOut(clamp((time - 1.4) / 0.4));
      const handle: P3 = [0.27, 1.25, 0.5];
      const opened: P3 = [0.72, 1.2, 0.1];
      reachL(p, let_ > 0 ? lerp3t(opened, restL, let_) : pull > 0 ? lerp3t(handle, opened, pull) : lerp3t(restL, handle, grab), 0.33, [0.7, -1, -0.3]);
      reachR(p, rest, 0.33);
      p.torsoX = 0.1 * grab * (1 - pull) + breathe;
      p.torsoY = 0.22 * pull * (1 - let_);
      p.headX = 0.15;
      p.headY = 0.2 * pull * (1 - let_);
      return p;
    }
    case 'helphand': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const come = Math.sin(time * 4) * 0.03 * clamp((time - 0.6) / 0.3);
      p.torsoX = 0.32 * k + breathe;
      p.hipY = 0.98 - 0.04 * k;
      p.legL = L3(0.05 * k, 0.1, 0.12 * k);
      p.legR = L3(-0.25 * k, -0.1, 0.12 * k);
      reachL(p, lerp3t(restL, [0.45, 1.4, 0.45], k), 0.33, [0.7, -1, -0.3]);
      reachR(p, lerp3t(rest, [WM_HELP[0], WM_HELP[1] + come, WM_HELP[2]], k), 0.33, [0.6, -1, -0.3]);
      p.headX = 0.3 * k;
      return p;
    }
    case 'pullback': {
      const p = base();
      const k = easeInOut(clamp(time / 1.2));
      const tug = Math.sin(Math.PI * clamp(time / 0.5)) * 0.05;
      p.torsoX = 0.32 * (1 - k) - 0.14 * k + breathe;
      p.hipY = 0.94 - 0.06 * Math.sin(Math.PI * k);
      p.legL = L3(-0.25 * (1 - k) + 0.05, 0.12, 0.25 * Math.sin(Math.PI * k));
      p.legR = L3(0.25, -0.12, 0.15);
      reachR(p, lerp3t([WM_HELP[0], WM_HELP[1], WM_HELP[2] - tug], [-0.08, 1.15, 0.38], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.45, 1.4, 0.45], restL, k), 0.33, [0.7, -1, -0.3]);
      p.headX = 0.25 - 0.2 * k;
      p.chest = 0.5 * k;
      return p;
    }
  }
  return null;
};

// ---------- Spezial: Pirat-Token (Gaming-Zimmer) ----------
/**
 * Alle sitzend auf dem Gaming-Stuhl (Sitz 0,45 m, wie chairSit), Laptop-Tastatur 0,43 m vor ihm auf 0,78 m (GamingLaptop, Scharnier
 * 0,565 m vor ihm auf 0,774 m, Deckel 0,27 m):
 *  - keyhammer:  hämmert hektisch abwechselnd mit beiden Händen auf die Tastatur, vorgebeugt, Kopf wippt, Körper zittert leicht
 *  - screenstare: vorgebeugt, Gesicht nah am Bildschirm, starrt wie gebannt (kaum Bewegung, Finger zucken auf den Tasten)
 *  - fansteam:   lehnt sich zurück und wedelt mit rechts hektisch Dampf vor dem Gesicht weg, links bleibt auf der Tastatur
 *  - pushaside:  schiebt den Laptop mit beiden Händen 0,4 m nach links (Hände am Laptop 0,15 s, Schub 0,2–0,9 s), Hände zurück bis 1,2 s
 *  - grablaptop: beugt sich nach rechts unten (0–0,8 s), greift einen Laptop vom Stapel (0,48 m vor ihm, 0,4 m rechts, ca. 0,18 m hoch,
 *                Griff 0,85 s), hebt ihn hoch (bis 1,7 s) und setzt ihn vor sich auf den Tisch (0,43 m vor ihm, abgesetzt 2,0 s)
 *  - lidopen:    klappt mit beiden Händen den Deckel auf (0,15–0,85 s, Deckel-Wert lid 0 → 1 genau dann), danach Hände auf die Tasten
 *  - closelean:  klappt den Deckel mit rechts LANGSAM zu (0,2–1,5 s, lid 1 → 0), lehnt sich dann zurück (1,7–2,9 s), Hände hinter den Kopf,
 *                Blick nach oben zum Plakat über dem Tisch
 *  - seatcheer:  reißt triumphierend beide Arme hoch (Fäuste, 0–0,35 s), wippt vor Freude
 */
export const GAME_KEYS: P3 = [0, 0.8, 0.43];
const GL_HINGE: [number, number] = [0.565, 0.774];
const glLidTop = (lid: number, side: number): P3 => {
  const a = ((-16 + (1 - clamp(lid)) * 106) * Math.PI) / 180;
  return [side * 0.15, GL_HINGE[1] + 0.27 * Math.cos(a) + 0.01, GL_HINGE[0] - 0.27 * Math.sin(a) - 0.01];
};
const gamePose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const keysAt = (p: DummyPose, tapR: number, tapL: number, spread = 0.11) => {
    reachR(p, [-spread + 0.03 * Math.sin(time * 7.1), 0.8 + 0.06 * tapR, 0.42], 0.33, [0.6, -1, -0.3]);
    reachL(p, [spread + 0.03 * Math.sin(time * 6.3), 0.8 + 0.06 * tapL, 0.42], 0.33, [0.6, -1, -0.3]);
  };
  switch (motion) {
    case 'keyhammer': {
      const p = chairSit(time);
      const sh = Math.sin(time * 27) * 0.012;
      p.torsoX = 0.24 + sh;
      p.torsoZ = 0.03 * Math.sin(time * 5.1);
      p.headX = 0.22 + 0.05 * Math.sin(time * 9);
      p.headY = 0.06 * Math.sin(time * 3.3);
      keysAt(p, Math.abs(Math.sin(time * 17)), Math.abs(Math.sin(time * 17 + 1.4)));
      p.chest = 0.3 + 0.2 * Math.sin(time * 6);
      return p;
    }
    case 'screenstare': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = 0.15 + 0.3 * k + breathe * 0.4;
      p.headX = 0.15 - 0.12 * k + Math.sin(time * 31) * 0.006;
      keysAt(p, 0.3 * Math.max(0, Math.sin(time * 23)), 0.3 * Math.max(0, Math.sin(time * 19 + 1)), 0.1);
      return p;
    }
    case 'fansteam': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.35));
      p.torsoX = 0.12 - 0.22 * k + breathe;
      p.headX = 0.1 - 0.12 * k;
      p.headY = -0.18 * k + 0.05 * Math.sin(time * 4);
      const w = Math.sin(time * 13);
      reachR(p, lerp3t([-0.11, 0.8, 0.42], [-0.08 + 0.17 * w, 1.28 + 0.04 * Math.abs(w), 0.36], k), 0.33, [0.6, -0.6, -0.6]);
      reachL(p, [0.11, 0.8, 0.42], 0.33, [0.6, -1, -0.3]);
      p.chest = 0.3;
      return p;
    }
    case 'pushaside': {
      const p = chairSit(time);
      const go = easeInOut(clamp(time / 0.2));
      const sh = easeInOut(clamp((time - 0.2) / 0.7));
      const back = easeInOut(clamp((time - 0.95) / 0.35));
      p.torsoX = 0.2 + breathe;
      p.torsoY = 0.25 * sh * (1 - back);
      p.headX = 0.2;
      p.headY = 0.3 * sh * (1 - back);
      const dx = 0.4 * sh;
      const R: P3 = lerp3t(lerp3t([-0.11, 0.8, 0.42], [-0.2 + dx, 0.82, 0.42], go), [-0.11, 0.8, 0.42], back);
      const L: P3 = lerp3t(lerp3t([0.11, 0.8, 0.42], [0.2 + dx, 0.82, 0.42], go), [0.11, 0.8, 0.42], back);
      reachR(p, R, 0.33, [0.6, -1, -0.3]);
      reachL(p, L, 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'grablaptop': {
      const p = chairSit(time);
      const down = easeInOut(clamp(time / 0.8));
      const up = easeInOut(clamp((time - 0.9) / 0.8));
      const set = easeInOut(clamp((time - 1.7) / 0.3));
      const rel = easeInOut(clamp((time - 2.05) / 0.35));
      const bend = down * (1 - up);
      p.torsoX = 0.15 + 0.75 * bend + 0.1 * up * (1 - set) + breathe;
      p.torsoZ = -0.35 * bend;
      p.torsoY = -0.2 * bend;
      p.headX = 0.2 + 0.2 * bend;
      const low = (s: number): P3 => [-0.4 + s * 0.13, 0.2, 0.42];
      const high = (s: number): P3 => [s * 0.17, 0.95, 0.38];
      const desk = (s: number): P3 => [s * 0.17, 0.81, 0.43];
      const rest = (s: number): P3 => [s * 0.11, 0.8, 0.42];
      const at = (s: number): P3 => {
        if (time < 0.9) return lerp3t(rest(s), low(s), down);
        if (time < 1.7) return lerp3t(low(s), high(s), up);
        if (time < 2.05) return lerp3t(high(s), desk(s), set);
        return lerp3t(desk(s), rest(s), rel);
      };
      reachR(p, at(-1), 0.33, [0.6, -1, -0.3]);
      reachL(p, at(1), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'lidopen': {
      const p = chairSit(time);
      p.torsoX = 0.18 + breathe;
      p.headX = 0.22;
      const go = easeInOut(clamp(time / 0.15));
      const lift = easeInOut(clamp((time - 0.15) / 0.7));
      const back = easeInOut(clamp((time - 0.95) / 0.35));
      const lid = lift;
      const at = (s: number): P3 => lerp3t(lerp3t([s * 0.11, 0.8, 0.42], glLidTop(lid, s), go), [s * 0.11, 0.8, 0.42], back);
      reachR(p, at(-1), 0.33, [0.6, -1, -0.3]);
      reachL(p, at(1), 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'closelean': {
      const p = chairSit(time);
      const go = easeInOut(clamp(time / 0.2));
      const shut = easeInOut(clamp((time - 0.2) / 1.3));
      const lean = easeInOut(clamp((time - 1.7) / 1.2));
      const sigh = Math.sin(time * 1.3);
      p.torsoX = 0.2 * (1 - lean) - 0.42 * lean + 0.015 * sigh;
      p.headX = 0.2 * (1 - lean) - 0.42 * lean;
      const up = 0.6;
      const behind = (side: number): P3 => [side * 0.14, 0.56 + 0.06 + up * Math.cos(-0.42) - 0.03, up * Math.sin(-0.42) - 0.08];
      const R0: P3 = [-0.11, 0.8, 0.42];
      const Rlid = glLidTop(1 - shut, -0.3);
      reachR(p, lean > 0 ? lerp3t(glLidTop(0, -0.3), behind(-1), lean) : lerp3t(R0, Rlid, go), 0.33, lean > 0.3 ? [1, 0.5, -0.5] : [0.6, -1, -0.3]);
      reachL(p, lean > 0 ? lerp3t([0.2, 0.68, 0.3], behind(1), lean) : lerp3t([0.11, 0.8, 0.42], [0.2, 0.68, 0.3], go), 0.33, lean > 0.3 ? [1, 0.5, -0.5] : [0.6, -1, -0.3]);
      p.chest = 0.2 + 0.3 * lean * (0.5 + 0.5 * sigh);
      return p;
    }
    case 'seatcheer': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.35));
      const pump = 0.5 + 0.5 * Math.sin(time * 8);
      p.torsoX = 0.15 * (1 - k) - 0.2 * k + breathe;
      p.hipY = 0.56 + 0.03 * pump * k;
      reachR(p, lerp3t([-0.11, 0.8, 0.42], [-0.27, 1.72 + 0.12 * pump, 0.12], k), 0.33, [0.7, -0.4, -0.6]);
      reachL(p, lerp3t([0.11, 0.8, 0.42], [0.27, 1.72 + 0.12 * (1 - pump), 0.12], k), 0.33, [0.7, -0.4, -0.6]);
      p.fists = true;
      p.headX = -0.3 * k;
      p.headY = 0.1 * Math.sin(time * 4.1);
      p.chest = 0.8 * k;
      return p;
    }
  }
  return null;
};


/** Schwarze Sonnenbrille (Regierungs-Dummy): zwei dunkle, leicht glänzende Gläser + Steg, vorn am Kopf (Ursprung = Kopfmitte) */
const SunGlasses = () => (
  <group position={[0, 0.02, 0]}>
    {[-1, 1].map((s) => (
      <group key={s}>
        <mesh position={[s * 0.05, 0, 0.118]} scale={[1.25, 0.8, 0.35]}>
          <sphereGeometry args={[0.036, 12, 8]} />
          <meshStandardMaterial color="#0b0c0e" roughness={0.12} metalness={0.6} />
        </mesh>
        <mesh position={[s * 0.113, 0.005, 0.06]} rotation={[0, s * 0.2, 0]}>
          <boxGeometry args={[0.007, 0.008, 0.12]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </group>
    ))}
    <mesh position={[0, 0.008, 0.128]}>
      <boxGeometry args={[0.035, 0.008, 0.008]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  </group>
);

// ---------- Spezial Tauben ----------
/**
 * Tauben-Video (alle Figuren mit Dummy-Körper):
 *  - callwait:  genervt telefonieren in der Warteschleife – Handy rechts am Ohr, linke Hand in der Hüfte, Fuß tippt, Kopf rollt, Seufzer alle 2,6 s
 *  - callnod:   telefonieren + deutlich nicken (Regierungs-Dummy), Kopf nickt alle 0,9 s
 *  - seattalk:  sitzend am Tisch verhandeln: Hände gestikulieren abwechselnd über dem Tisch, Kopf nickt/schüttelt
 *  - seatstamp: sitzend Stempel kräftig auf den Tisch drücken (Treffer 0,58 s, Tisch 0,42 m vor ihm auf 0,8 m), danach Hand wieder hoch
 *  - seatshake: sitzend die rechte Hand über den Tisch reichen + schütteln (Hand 0,55 m vor ihm auf 0,98 m)
 */
const pigeonPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'callwait': {
      const p = gardenPose('call', time, 0)!;
      const k = easeInOut(clamp(time / 0.5));
      reachL(p, lerp3t([0.22, 0.92, 0.08], [0.25, 1.0, -0.03], k), 0.33, [0.8, -0.2, -0.8]);
      const c = time % 2.6;
      const sigh = Math.sin(Math.PI * clamp((c - 1.6) / 0.9));
      p.headX = 0.05 + 0.18 * sigh * k;
      p.headY = 0.12 + 0.12 * Math.sin(time * 1.1) * k;
      p.torsoX = -0.04 + 0.06 * sigh + breathe;
      p.chest = 0.6 * Math.max(0, sigh);
      const tap = Math.max(0, Math.sin(time * 9)) * k;
      p.legR = L3(-0.18 * tap, -0.05, 0.05 + 0.2 * tap);
      return p;
    }
    case 'callnod': {
      const p = gardenPose('call', time, 0)!;
      const nod = Math.max(0, Math.sin((time * TAU) / 0.9));
      p.headX = 0.08 + 0.22 * nod;
      p.torsoX = 0.03 + 0.03 * nod + breathe;
      return p;
    }
    case 'seattalk': {
      const p = chairSit(time);
      const a = Math.sin(time * 3.1);
      const b = Math.sin(time * 2.3 + 1.2);
      p.torsoX = 0.12 + 0.05 * Math.sin(time * 1.4) + breathe;
      p.headX = 0.1 + 0.06 * Math.sin(time * 2.6);
      p.headY = 0.18 * Math.sin(time * 1.7);
      reachR(p, [-0.16 + 0.05 * a, 0.92 + 0.1 * Math.max(0, a), 0.4], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.16 + 0.05 * b, 0.9 + 0.12 * Math.max(0, b), 0.4], 0.33, [0.6, -1, -0.3]);
      return p;
    }
    case 'seatstamp': {
      const p = chairSit(time);
      const up = easeInOut(clamp(time / 0.45));
      const down = clamp((time - 0.45) / 0.13);
      const lift = easeInOut(clamp((time - 0.9) / 0.4));
      p.torsoX = 0.15 + 0.2 * down * (1 - lift) + breathe;
      p.headX = 0.3;
      const rest: P3 = [-0.14, 0.86, 0.36];
      const high: P3 = [-0.1, 1.3, 0.36];
      const hit: P3 = [-0.04, 0.83, 0.42];
      const R = time < 0.45 ? lerp3t(rest, high, up) : lerp3t(lerp3t(high, hit, down * down), [-0.1, 1.05, 0.38], lift);
      reachR(p, R, 0.36, [0.6, -1, -0.3]);
      reachL(p, [0.16, 0.8, 0.4], 0.33, [0.6, -1, -0.3]);
      p.item = 'stamp';
      p.fists = true;
      return p;
    }
    case 'seatshake': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.45));
      const shake = Math.sin(time * 10) * 0.045 * clamp((time - 0.45) / 0.2);
      p.torsoX = 0.1 + 0.25 * k + breathe;
      p.headX = 0.12 + 0.05 * Math.sin(time * 3.5) * k;
      reachR(p, lerp3t([-0.14, 0.86, 0.36], [-0.04, 0.98 + shake, 0.55], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.16, 0.8, 0.4], 0.33, [0.6, -1, -0.3]);
      return p;
    }
  }
  return null;
};

/**
 * Spezial „Schwarzes Loch in der Küche“ (alle Figuren mit Dummy-Körper):
 *  - notebreath: hält den Notizblock (Objekt "notizblock" mit hand 1) rechts vor der Brust, links locker, atmet tief durch (Zyklus 1,6 s)
 *  - bhleap:     Kopfsprung: Hocke 0–0,35 s, Arme schwingen hoch, ab 0,5 s gestreckt (Körper ca. 80° nach vorn gekippt), Weg + Höhe über y
 *  - floatrelax: schwebt entspannt auf dem Rücken (Kopf Richtung −z des eigenen Systems), Hände hinter dem Kopf, Beine übereinander, wippt
 *  - heavelift:  greift den Abwasch-Berg 0,45–0,55 m vor sich auf 0,95 m (bis 0,5 s), stemmt ihn über den Kopf (0,5–1,2 s), balanciert wackelnd
 *  - heavethrow: von über dem Kopf ausholen (0–0,3 s), Abwurf nach vorn oben (0,45 s), Arme bleiben kurz vorn, ab 1,0 s locker
 *  - thumbsup:   rechter Daumen hoch vor der Brust, linke Hand in der Hüfte, nickt zufrieden
 */
const blackHolePose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'notebreath': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      const br = 0.5 - 0.5 * Math.cos((2 * Math.PI * time) / 1.6);
      p.chest = 0.9 * br * k;
      p.torsoX = -0.06 * br + breathe;
      p.headX = -0.22 * br * k + 0.12 * (1 - br) * k;
      p.hipY = 0.98 + 0.01 * br;
      reachR(p, lerp3t(rest, [-0.1, 1.16 + 0.03 * br, 0.32], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.26, 0.98 + 0.05 * br, 0.04], k), 0.33, [0.8, -0.2, -0.8]);
      return p;
    }
    case 'bhleap': {
      const p = base();
      const c = easeInOut(clamp(time / 0.35));
      const go = easeInOut(clamp((time - 0.35) / 0.25));
      const crouch = c * (1 - go);
      p.hipY = 0.98 - 0.26 * crouch;
      p.legL = L3(-0.6 * crouch, 0.05, 1.1 * crouch);
      p.legR = L3(-0.6 * crouch, -0.05, 1.1 * crouch);
      p.torsoX = 0.45 * crouch;
      p.pitch = 1.38 * go;
      p.headX = -0.2 * crouch - 0.35 * go;
      const back: P3 = [-0.25, 0.85, -0.3];
      const up: P3 = [-0.1, 2.12, 0.18];
      reachR(p, lerp3t(lerp3t(rest, back, c), up, go), 0.33, [0.6, 0.2, -0.6]);
      reachL(p, lerp3t(lerp3t(restL, [0.25, 0.85, -0.3], c), [0.1, 2.12, 0.18], go), 0.33, [0.6, 0.2, -0.6]);
      return p;
    }
    case 'floatrelax': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const bob = Math.sin(time * 2.4);
      p.pitch = -1.25 * k;
      p.headX = 0.35 * k + 0.05 * bob;
      p.headY = 0.25 * Math.sin(time * 0.8) * k;
      p.legL = L3(0.25 * k, 0.1 * k, 0.5 * k);
      p.legR = L3(0.05 * k, -0.18 * k, 0.15 * k);
      reachR(p, lerp3t(rest, [-0.16, 1.86, -0.12], k), 0.33, [0.2, 1, -0.6]);
      reachL(p, lerp3t(restL, [0.16, 1.86, -0.12], k), 0.33, [0.2, 1, -0.6]);
      return p;
    }
    case 'heavelift': {
      const p = base();
      const g = easeInOut(clamp(time / 0.5));
      const up = easeInOut(clamp((time - 0.5) / 0.7));
      const dip = Math.sin(Math.PI * clamp((time - 0.4) / 0.5));
      const sway = Math.sin(Math.max(0, time - 1.2) * 4.2) * clamp((time - 1.2) / 0.3);
      p.hipY = 0.98 - 0.12 * dip;
      p.legL = L3(-0.3 * dip, 0.08, 0.6 * dip);
      p.legR = L3(-0.3 * dip, -0.08, 0.6 * dip);
      p.torsoX = 0.3 * g * (1 - up) - 0.12 * up + breathe;
      p.torsoZ = 0.07 * sway;
      p.headX = 0.35 * g * (1 - up) - 0.4 * up;
      const low = (sd: number): P3 => [sd * 0.27, 0.95, 0.47];
      const high = (sd: number): P3 => [sd * 0.27 + 0.03 * sway, 2.06, 0.1];
      reachR(p, lerp3t(lerp3t(rest, low(-1), g), high(-1), up), 0.33, [0.6, 0.2, -0.6]);
      reachL(p, lerp3t(lerp3t(restL, low(1), g), high(1), up), 0.33, [0.6, 0.2, -0.6]);
      return p;
    }
    case 'heavethrow': {
      const p = base();
      const back = easeInOut(clamp(time / 0.3));
      const thr = easeInOut(clamp((time - 0.3) / 0.18));
      const relax = easeInOut(clamp((time - 1.0) / 0.5));
      const H = (sd: number): P3 => [sd * 0.27, 2.06, 0.1];
      const B = (sd: number): P3 => [sd * 0.27, 1.98, -0.12];
      const F = (sd: number): P3 => [sd * 0.24, 1.6, 0.58];
      const hand = (sd: number, r: P3) => lerp3t(lerp3t(lerp3t(H(sd), B(sd), back), F(sd), thr), r, relax);
      p.torsoX = -0.18 * back * (1 - thr) + 0.32 * thr * (1 - relax) + breathe;
      p.headX = -0.35 * (1 - thr) - 0.2 * thr;
      p.legL = L3(-0.25 * thr * (1 - relax), 0.06, 0.25 * thr * (1 - relax));
      p.legR = L3(0.25 * thr * (1 - relax), -0.06, 0.1);
      reachR(p, hand(-1, rest), 0.33, [0.6, 0.2, -0.6]);
      reachL(p, hand(1, restL), 0.33, [0.6, 0.2, -0.6]);
      return p;
    }
    case 'thumbsup': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      p.torsoX = -0.04 + breathe;
      p.headX = 0.06 * Math.sin(Math.max(0, time - 0.4) * 5) * k;
      reachR(p, lerp3t(rest, [-0.16, 1.3, 0.32], k), 0.33, [0.4, -0.6, -0.8]);
      reachL(p, lerp3t(restL, [0.26, 0.98, 0.04], k), 0.33, [0.8, -0.2, -0.8]);
      p.fists = k > 0.5;
      return p;
    }
  }
  return null;
};

/**
 * Spezial „Von einer Taube angekackt“ (alle Figuren mit Dummy-Körper):
 *  - splatshock: zuckt zusammen (0–0,25 s, Schultern hoch), dreht den Kopf zur LINKEN Schulter und schaut ungläubig auf den Klecks,
 *                rechte Hand zeigt mit spitzem Finger darauf (ab 0,5 s), linker Arm leicht abgespreizt
 *  - wingpose:   breitet die Arme seitlich aus (0–0,5 s), Brust raus, schaut stolz über die Schulter (Flügel über Wert wings)
 *  - flyhover:   fliegt/schwebt (Höhe über y der Zeitpunkte): Körper nach vorn geneigt, Beine locker nach hinten, Arme seitlich
 *                ausgebreitet, wippt; Kopf schaut nach vorn unten (Ziel suchen)
 *  - padwrite:   hält mit links einen Schreibblock vor der Brust (0,33 m vor ihm, 1,12 m hoch) und schreibt mit rechts (Kuli),
 *                Zeilen der Rechnung erscheinen 0,3–2,5 s (Block „RECHNUNG – REINIGUNG“, both 'notepad')
 *  - pullplug:   beugt sich vor und packt mit beiden Händen den Riesen-Stecker 0,52 m vor ihm auf 1,0 m Höhe (bis 0,55 s), reißt ihn
 *                0,7–1,05 s kräftig 0,4 m zu sich heran (lehnt sich zurück, Knie leicht gebeugt), hält ihn danach vor sich und schaut
 *                ab 1,3 s nach oben zur Oberleitung
 */
const kleckerPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'splatshock': {
      const p = base();
      const jolt = Math.sin(Math.PI * clamp(time / 0.3));
      const k = easeInOut(clamp((time - 0.15) / 0.45));
      p.hipY = 0.98 - 0.03 * jolt;
      p.torsoX = -0.05 * jolt + 0.06 * k + breathe;
      p.torsoY = 0.12 * k;
      p.headY = 0.75 * k;
      p.headX = 0.42 * k - 0.1 * jolt;
      p.chest = 0.4 * jolt;
      const pt = easeInOut(clamp((time - 0.5) / 0.4));
      reachR(p, lerp3t(rest, [0.05, 1.32, 0.3], pt), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.42, 0.9, 0.05], k), 0.33, [0.8, -0.2, -0.8]);
      return p;
    }
    case 'wingpose': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.armL = L3(-0.15 * k, 0.1 + 1.15 * k, -0.15 - 0.2 * k);
      p.armR = L3(-0.15 * k, -0.1 - 1.15 * k, -0.15 - 0.2 * k);
      p.torsoX = -0.08 * k + breathe;
      p.chest = 0.8 * k;
      p.headX = -0.15 * k;
      p.headY = 0.35 * Math.sin(time * 1.2) * k;
      return p;
    }
    case 'flyhover': {
      const p = base();
      const bob = Math.sin(time * 6);
      p.pitch = 0.42;
      p.hipY = 0.98 + 0.02 * bob;
      p.legL = L3(0.45 + 0.08 * Math.sin(time * 3), 0.06, 0.55);
      p.legR = L3(0.35 + 0.08 * Math.sin(time * 3 + 1.2), -0.06, 0.7);
      p.armL = L3(-0.25, 1.2 + 0.12 * bob, -0.25);
      p.armR = L3(-0.25, -1.2 - 0.12 * bob, -0.25);
      p.torsoX = 0.05;
      p.headX = 0.05 + 0.05 * Math.sin(time * 1.7);
      p.headY = 0.15 * Math.sin(time * 0.9);
      return p;
    }
    case 'padwrite': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      p.torsoX = 0.12 * k + breathe;
      p.headX = 0.45 * k;
      const pad: P3 = [0.07, 1.1, 0.34];
      reachL(p, lerp3t(restL, pad, k), 0.33, [0.6, -1, -0.3]);
      const s = Math.max(0, time - 0.3);
      const line = Math.min(3, Math.floor(s / 0.55));
      const u = (s % 0.55) / 0.55;
      const pen: P3 = [0.12 - 0.12 * u, 1.13 + 0.008 * Math.abs(Math.sin(s * 22)) + 0.04 - line * 0.025, 0.36 - 0.02 * line];
      reachR(p, lerp3t(rest, pen, k), 0.34, [0.6, -1, -0.3]);
      p.both = 'notepad';
      p.item = 'pen';
      p.fill = clamp(s / 2.2);
      return p;
    }
    case 'pullplug': {
      const p = base();
      const grab = easeInOut(clamp(time / 0.55));
      const yank = easeInOut(clamp((time - 0.7) / 0.35));
      const look = easeInOut(clamp((time - 1.3) / 0.5));
      const z = 0.52 - 0.4 * yank;
      const sag = 0.04 * clamp((time - 1.05) / 0.3);
      p.torsoX = 0.32 * grab * (1 - yank) - 0.22 * yank + 0.12 * yank * look + breathe;
      p.hipY = 0.98 - 0.06 * yank * (1 - 0.5 * look);
      p.legL = L3(-0.3 * yank, 0.06, 0.45 * yank);
      p.legR = L3(0.18 * yank, -0.06, 0.3 * yank);
      p.headX = 0.3 * grab * (1 - yank) - 0.65 * look;
      p.headY = 0.12 * look;
      reachR(p, lerp3t(rest, [-0.075, 1.02 - sag, z], grab), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.075, 1.04 - sag, z], grab), 0.33, [0.6, -1, -0.3]);
      p.fists = true;
      return p;
    }
  }
  return null;
};

/**
 * Spezial Goldfisch (alle Figuren mit Dummy-Körper):
 *  - scatter:   geht (Weg über Zeitpunkte), hält die Dose Fischfutter mit rechts vor sich und schüttelt (Flocken rieseln automatisch)
 *  - gloveon:   zieht sich die Boxhandschuhe an (Hände vor dem Bauch, rechts zieht links 0,5–1,0 s, links zieht rechts 1,0–1,4 s; Dummy-Wert
 *               gloves dazu bei 0,6–1,4 s von 0 auf 1), klopft die Handschuhe bei 1,7 s vor der Brust zusammen, dann Deckung
 *  - boxbounce: Boxhaltung und tänzelt locker von einem Fuß auf den anderen (Zyklus 0,7 s), kleine Finten
 *  - seatfloor: sitzt (z. B. im Bagger), weit vorgebeugt, drückt verzweifelt beide Hebel nach vorn, wippt, atmet schnell
 */
const fishPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'scatter': {
      const p = dummyPose('walk', time, speed || 1);
      const shake = Math.sin(time * 15);
      reachR(p, [-0.16, 1.08 + 0.035 * shake, 0.4], 0.33, [0.6, -1, -0.3]);
      p.headX = 0.25;
      p.headY = -0.1;
      p.item = 'foodcan';
      p.mist = 1;
      return p;
    }
    case 'gloveon': {
      const p = base();
      p.torsoX = 0.08 + breathe;
      p.headX = 0.35 * (1 - easeInOut(clamp((time - 1.5) / 0.3)));
      const pullL = Math.sin(Math.PI * clamp((time - 0.5) / 0.5));
      const pullR = Math.sin(Math.PI * clamp((time - 1.0) / 0.4));
      const clap = Math.sin(Math.PI * clamp((time - 1.55) / 0.3));
      const toGuard = easeInOut(clamp((time - 1.9) / 0.35));
      const k = easeInOut(clamp(time / 0.45));
      const restR: P3 = [-0.2, 0.95, 0.12];
      const restL: P3 = [0.2, 0.95, 0.12];
      let R: P3 = lerp3t(restR, [-0.06 - 0.06 * pullL, 1.0 + 0.04 * pullL, 0.36], k);
      let L: P3 = lerp3t(restL, [0.07 + 0.06 * pullR, 1.0 + 0.04 * pullR, 0.36], k);
      if (time > 1.5) {
        R = lerp3t([-0.08 + 0.05 * clap, 1.22, 0.4], [-0.1, 1.42, 0.28], toGuard);
        L = lerp3t([0.08 - 0.05 * clap, 1.22, 0.4], [0.12, 1.5, 0.36], toGuard);
      } else if (time > 1.4) {
        const q = easeInOut(clamp((time - 1.4) / 0.15));
        R = lerp3t(R, [-0.08, 1.22, 0.4], q);
        L = lerp3t(L, [0.08, 1.22, 0.4], q);
      }
      reachR(p, R, 0.3, [0.6, -1, 0.1]);
      reachL(p, L, 0.3, [0.6, -1, 0.1]);
      p.fists = time > 1.4;
      if (toGuard > 0) {
        p.legL = L3(-0.28 * toGuard, 0.08, 0.3 * toGuard);
        p.legR = L3(0.2 * toGuard, -0.08, 0.28 * toGuard);
        p.hipY = 0.98 - 0.05 * toGuard;
      }
      return p;
    }
    case 'boxbounce': {
      const p = base();
      const ph = (time * Math.PI * 2) / 0.7;
      const side = Math.sin(ph);
      const hop = Math.abs(Math.sin(ph));
      p.hipY = 0.92 + 0.045 * hop;
      p.torsoX = 0.12 + breathe;
      p.torsoZ = 0.08 * side;
      p.torsoY = 0.12 + 0.1 * Math.sin(ph * 0.5);
      p.headX = 0.12;
      p.legL = L3(-0.28 + 0.12 * side, 0.1 + 0.05 * side, 0.3 + 0.25 * Math.max(0, side));
      p.legR = L3(0.2 + 0.12 * side, -0.1 + 0.05 * side, 0.28 + 0.25 * Math.max(0, -side));
      const feint = Math.max(0, Math.sin(time * 2.3)) ** 6;
      reachL(p, [0.12, 1.5, 0.36 + 0.22 * feint], 0.28, [0.6, -1, 0.1]);
      reachR(p, [-0.1, 1.42 + 0.03 * side, 0.28], 0.28, [0.6, -1, 0.1]);
      p.fists = true;
      return p;
    }
    case 'seatfloor': {
      const p = chairSit(time);
      const pump = Math.sin(time * 9);
      const rock = Math.sin(time * 4.5);
      p.torsoX = 0.42 + 0.06 * rock + breathe;
      p.headX = -0.2 + 0.08 * Math.sin(time * 6);
      p.headY = 0.1 * Math.sin(time * 1.9);
      reachL(p, [0.16, 0.92, 0.5 + 0.06 * pump], 0.33, [0.6, -1, -0.3]);
      reachR(p, [-0.16, 0.92, 0.5 - 0.06 * pump], 0.33, [0.6, -1, -0.3]);
      p.fists = true;
      p.chest = 0.5 + 0.4 * Math.max(0, Math.sin(time * 7));
      p.legL = {...p.legL, bend: p.legL.bend - 0.25};
      p.legR = {...p.legR, bend: p.legR.bend - 0.25 + 0.08 * pump};
      return p;
    }
  }
  return null;
};

/**
 * Spezial „Tür drücken statt ziehen“ (alle Figuren mit Dummy-Körper):
 *  - pulldoor:     zieht verzweifelt mit beiden Händen an einer senkrechten Griffstange 0,45 m vor ihm (Hände 0,94 / 1,1 m hoch),
 *                  sitzt in den Knien nach hinten, ruckt alle 0,5 s, zittert vor Anstrengung (Tür gibt nicht nach)
 *  - plantcracker: hält den Knallfrosch rechts vor sich (bis 0,3 s), drückt ihn 0,5 m vor sich auf 1,12 m an die Tür (0,35–0,85 s),
 *                  lässt los (ab 0,9 s) und tritt einen halben Schritt zurück; Gegenstand dazu mit `hand` 1 → 0 bei ca. 0,85 s
 *  - coverears:    geht in 0,4 s in die Hocke (Hüfte 0,58 m), hält sich mit beiden Händen die Ohren zu, Kopf eingezogen, zittert leicht
 *  - drillrail:    steht, schaut nach oben, rechts der Akkuschrauber über dem Kopf (Hand 0,22 m vor ihm auf 1,95 m, wandert alle 1,2 s
 *                  von Schraube zu Schraube, Bit dreht), links hält die Schiene (0,25 m vor ihm auf 2,0 m)
 *  - slidepush:    steht locker, rechte Hand 0,42 m vor ihm auf 1,0 m (schiebt die Schiebetür), links in der Hosentasche, schlurft
 *                  seitlich mit (Weg über Zeitpunkte), schaut entspannt zur Seite
 *  - bow:          Butler-Verbeugung: rechte Hand auf die Brust, linke hinter den Rücken (0–0,3 s), verbeugt sich 0,3–0,9 s tief,
 *                  bleibt unten bis 1,5 s, richtet sich bis 2,1 s wieder auf
 *  - butlerstand:  kerzengerade, Kinn leicht hoch, linke Hand hinter dem Rücken, rechter Unterarm quer vor dem Bauch
 *  - carpetpush:   beugt sich tief vor (0–0,5 s), gibt mit beiden Händen der Teppichrolle 0,45 m vor ihm am Boden einen Schubs (0,55–0,8 s),
 *                  richtet sich auf (1,0–1,5 s) und zeigt mit rechts einladend nach vorn
 */
/** Punkt im Oberkörper-System (Schulterhöhe 0,44) → Dummy-System (Boden), für Haltungen mit vorgebeugtem Oberkörper */
const fromTorso = (p: DummyPose, v: P3): P3 => {
  const w = new THREE.Vector3(...v).applyEuler(new THREE.Euler(p.torsoX, p.torsoY, p.torsoZ)).add(new THREE.Vector3(0, p.hipY + 0.06, 0)).applyEuler(new THREE.Euler(p.pitch, 0, 0));
  return [w.x, w.y, w.z];
};
const doorPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'pulldoor': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      const yank = Math.max(0, Math.sin((time * 2 * Math.PI) / 0.5)) ** 3;
      const sh = Math.sin(time * 38) * 0.018;
      p.hipY = 0.98 - (0.14 + 0.03 * yank) * k;
      p.torsoX = (-0.26 - 0.12 * yank) * k + sh;
      p.pitch = -0.1 * k;
      p.torsoZ = sh * 0.6;
      p.legL = L3(-0.55 * k, 0.08, 0.3 * k);
      p.legR = L3(0.3 * k, -0.08, 0.6 * k);
      p.headX = (0.18 - 0.3 * yank) * k + sh;
      p.chest = (0.4 + 0.5 * yank) * k;
      reachR(p, lerp3t(rest, [-0.015, 1.1, 0.45], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.015, 0.94, 0.45], k), 0.33, [0.6, -1, -0.3]);
      p.fists = k > 0.6;
      return p;
    }
    case 'plantcracker': {
      const p = base();
      const hold = easeInOut(clamp(time / 0.3));
      const go = easeInOut(clamp((time - 0.35) / 0.2));
      const press = Math.sin(Math.PI * clamp((time - 0.55) / 0.3));
      const back = easeInOut(clamp((time - 0.9) / 0.4));
      const held: P3 = [-0.14, 1.05, 0.3];
      const door: P3 = [-0.1, 1.12, 0.47 + 0.02 * press];
      reachR(p, lerp3t(lerp3t(lerp3t(rest, held, hold), door, go), rest, back), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.12, 1.1, 0.45], go * (1 - back) * 0.9), 0.33, [0.7, -1, -0.3]);
      p.torsoX = 0.16 * go * (1 - back) + 0.05 * press + breathe;
      p.headX = 0.2 * go * (1 - back);
      p.legL = L3(-0.18 * go * (1 - back), 0.06, 0.12 * go * (1 - back));
      return p;
    }
    case 'coverears': {
      const p = base();
      const c = easeInOut(clamp(time / 0.4));
      const tr = Math.sin(time * 31) * 0.012 * c;
      p.hipY = 0.98 - 0.4 * c;
      p.legL = L3(-1.0 * c, 0.14, 1.8 * c);
      p.legR = L3(-0.95 * c, -0.14, 1.75 * c);
      p.torsoX = 0.38 * c + tr;
      p.headX = 0.2 * c;
      p.headY = 0.25 * c * (0.5 + 0.5 * Math.sin(time * 1.3));
      const ear = (sd: number) => fromTorso(p, [sd * 0.135, 0.74, 0.0]);
      reachR(p, lerp3t(rest, ear(-1), c), 0.31, [0.9, -0.6, -0.1]);
      reachL(p, lerp3t(restL, ear(1), c), 0.31, [0.9, -0.6, -0.1]);
      p.chest = 0.3 * c;
      return p;
    }
    case 'drillrail': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const cyc = (time % 1.2) / 1.2;
      const step = Math.floor(time / 1.2) % 2;
      const sweep = step ? 0.12 - 0.24 * easeInOut(clamp(cyc / 0.25)) : -0.12 + 0.24 * easeInOut(clamp(cyc / 0.25));
      const buzz = cyc > 0.3 ? Math.sin(time * 70) * 0.006 : 0;
      p.headX = -0.55 * k;
      p.headY = -0.15 * sweep;
      p.torsoX = -0.06 * k + breathe;
      reachR(p, lerp3t(rest, [-0.05 + sweep, 1.95 + buzz, 0.22], k), 0.3, [0.8, -0.6, -0.4]);
      reachL(p, lerp3t(restL, [0.25, 2.0, 0.25], k), 0.33, [0.8, -0.6, -0.4]);
      p.tool = 'drill';
      p.confetti = cyc > 0.3 ? time * 40 : 0;
      return p;
    }
    case 'slidepush': {
      const p = base();
      const k = easeInOut(clamp(time / 0.3));
      const st = Math.sin(time * 7);
      p.legL = L3(0.12 * st * k, 0.06 + 0.05 * Math.max(0, st), 0.15 * Math.max(0, st));
      p.legR = L3(-0.12 * st * k, -0.06 - 0.05 * Math.max(0, -st), 0.15 * Math.max(0, -st));
      p.hipY = 0.98 - 0.01 * Math.abs(st);
      p.torsoX = 0.04 + breathe;
      p.torsoY = 0.12 * k;
      p.headY = -0.55 * k;
      p.headX = -0.05;
      reachR(p, lerp3t(rest, [-0.05, 1.0, 0.42], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.21, 0.86, 0.03], k), 0.33, [0.8, -0.4, -0.8]);
      return p;
    }
    case 'bow':
    case 'butlerstand': {
      const p = base();
      const k = easeInOut(clamp(time / 0.3));
      const bw = motion === 'bow' ? easeInOut(clamp((time - 0.3) / 0.6)) * (1 - easeInOut(clamp((time - 1.5) / 0.6))) : 0;
      p.torsoX = 0.95 * bw - 0.03 * (1 - bw) + breathe * 0.5;
      p.hipY = 0.98 - 0.02 * bw;
      p.headX = 0.25 * bw - 0.1 * (1 - bw);
      p.legL = L3(0.12 * bw, 0.04, 0.05 * bw);
      p.legR = L3(0.12 * bw, -0.04, 0.05 * bw);
      p.pitch = -0.06 * bw;
      const chest = fromTorso(p, motion === 'bow' ? [-0.02, 0.36, 0.2] : [-0.0, 0.16, 0.24]);
      const back = fromTorso(p, [0.13, 0.08, -0.22]);
      reachR(p, lerp3t(rest, chest, k), 0.33, [0.7, -0.6, -0.5]);
      reachL(p, lerp3t(restL, back, k), 0.33, [0.8, -0.6, 0.6]);
      return p;
    }
    case 'carpetpush': {
      const p = base();
      const down = easeInOut(clamp(time / 0.5));
      const push = easeInOut(clamp((time - 0.55) / 0.25));
      const up = easeInOut(clamp((time - 1.0) / 0.5));
      const b = down * (1 - up);
      p.torsoX = 1.05 * b + breathe;
      p.hipY = 0.98 - 0.16 * b;
      p.legL = L3(-0.35 * b, 0.08, 0.6 * b);
      p.legR = L3(-0.2 * b, -0.08, 0.45 * b);
      p.headX = 0.1 * b - 0.05 * up;
      const roll = (sd: number): P3 => [sd * 0.17, 0.2, 0.45 + 0.15 * push];
      const invite: P3 = [-0.4, 1.0, 0.42];
      reachR(p, up > 0 ? lerp3t(roll(-1), invite, up) : lerp3t(rest, roll(-1), down), 0.33, [0.6, -0.4, -0.6]);
      reachL(p, up > 0 ? lerp3t(roll(1), fromTorso(p, [0.13, 0.08, -0.22]), up) : lerp3t(restL, roll(1), down), 0.33, [0.6, -0.4, -0.6]);
      return p;
    }
  }
  return null;
};

/**
 * Spezial „USB-Kabel“ (Dummy, sitzend am Schreibtisch = chairSit, Laptop-Anschluss 0,47 m vor ihm, 0,18 m rechts, 0,751 m hoch):
 *  - twistplug:   Stecker (rechte Hand) zum Anschluss schieben – passt nicht (Stoß bei 0,3·P, Kopf zuckt) – zurückziehen – umdrehen
 *                 (0,52–0,85·P), Takt P = USB_TWIST s. Genau 5 Fehlversuche, dann (ab 5·P) gleitet er beim sechsten Versuch hinein
 *                 (0,22 s) und bleibt drin. Linke Hand hält den Laptop. Griffpunkt (Knickschutz): zurück x −0.39, Stoß −0.334, drin −0.285.
 *  - physikshrug: sitzt, wirft beide Arme fassungslos hoch (0–0,35 s), Kopf in den Nacken, Arme sinken bis 1,4 s zu einem Achselzucken
 *  - ragefists:   sitzt, ballt beide Fäuste vor der Brust und zittert vor Wut (immer stärker), Schultern hochgezogen
 *  - liftplug:    zieht den Stecker aus dem Anschluss (0,3–0,55 s) und hebt ihn bis 1,2 s auf Augenhöhe (Griff 0,4 m vor ihm, 1,2 m hoch)
 *  - stareplug:   hält den Stecker auf Augenhöhe und beugt sich streng ganz nah heran (Kopf 0,12 m näher), Kopf leicht schief
 *  - tapplug:     hält den Stecker auf Augenhöhe, linker Zeigefinger (fingerL) tippt alle 0,9 s zweimal oben auf den Stecker, Kopf nickt mit
 *  - nodplug:     hält den Stecker auf Augenhöhe und nickt zufrieden (Takt 0,7 s)
 *  (stehend, Krocket-Schlag mit dem Gummihammer, Hammer als Figur "gummihammer" mit `hand` 1 + Neigung `tilt`):
 *  - malletready: steht, Hammer rechts locker (Hand 0,42 m vor ihm, 1,0 m hoch), klopft ihn alle 0,8 s drohend in die linke Hand
 *  - nofinger:    steht, Hammer rechts unten, wedelt mit dem linken Zeigefinger („nein“) und schüttelt den Kopf
 *  - croquet:     Hammer senkrecht (Kopf unten): Hand bei USB_CROQ (lokal) – ausholen 0–0,45 s, Schlag 0,45–0,55 s (Treffer 0,55 s),
 *                 durchziehen bis 0,75 s, zurück bis 1,2 s. Neigung des Hammers passend: scripts → croquet_tilt()
 *  - holdlaptop:  steht, hält den Laptop waagerecht vor der Brust (rechte Hand unter der Mitte 0,36 m vor ihm auf 1,1 m), zittert vor Wut
 *  - foldlaptop:  wie holdlaptop, stemmt sich, ruckt (Deckel wird falschrum nach hinten geklappt, Laptop-Wert `fold`)
 *  - throwlaptop: holt mit beiden Händen über den Kopf aus (0–0,45 s), wirft nach vorn oben (Abwurf USB_RELEASE s, Hand dort bei
 *                 USB_REL_HAND), schwingt bis 1,0 s nach, Arme sinken bis 1,6 s
 */
export const USB_TWIST = 0.95;
export const USB_PORT: P3 = [-0.18, 0.751, 0.47];
export const USB_CROQ: P3 = [0.147, 1.09, 0.45];
export const USB_RELEASE = 0.62;
export const USB_REL_HAND: P3 = [-0.1, 1.72, 0.42];
const usbPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const restL: P3 = [0.22, 0.92, 0.08];
  const rest: P3 = [-0.22, 0.92, 0.08];
  const EYE: P3 = [-0.03, 1.2, 0.4];
  switch (motion) {
    case 'twistplug': {
      const p = chairSit(time);
      const P = USB_TWIST;
      let x = -0.39;
      let jolt = 0;
      if (time < 5 * P) {
        const c = time % P;
        const a = easeInOut(clamp(c / (0.3 * P)));
        const r = easeInOut(clamp((c - 0.38 * P) / (0.14 * P)));
        x = -0.39 + (-0.334 + 0.39) * a * (1 - r);
        if (c > 0.3 * P && c < 0.42 * P) jolt = Math.sin(((c - 0.3 * P) / (0.12 * P)) * Math.PI);
        // Umdrehen: Unterarm dreht mit
        const fl = clamp((c - 0.52 * P) / (0.33 * P));
        p.foreZ = 0;
        x += 0.004 * Math.sin(fl * Math.PI);
      } else {
        const u = time - 5 * P;
        x = -0.39 + (-0.285 + 0.39) * easeInOut(clamp(u / 0.22));
      }
      p.torsoX = 0.3 + breathe - 0.04 * jolt;
      p.headX = 0.42 - 0.12 * jolt;
      p.headY = -0.18 + 0.05 * jolt;
      reachR(p, [x, USB_PORT[1], USB_PORT[2]], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.11, 0.775, 0.43], 0.33, [0.6, -1, -0.3]);
      p.fists = false;
      return p;
    }
    case 'physikshrug': {
      const p = chairSit(time);
      const up = easeInOut(clamp(time / 0.35));
      const down = easeInOut(clamp((time - 0.6) / 0.8));
      const hi = (s: number): P3 => [s * 0.36, 1.62, 0.12];
      const shrug = (s: number): P3 => [s * 0.36, 1.02, 0.28];
      reachR(p, lerp3t(lerp3t([-0.2, 0.85, 0.3], hi(-1), up), shrug(-1), down), 0.33, [0.8, -0.4, -0.4]);
      reachL(p, lerp3t(lerp3t([0.2, 0.85, 0.3], hi(1), up), shrug(1), down), 0.33, [0.8, -0.4, -0.4]);
      p.torsoX = -0.12 * up * (1 - down) - 0.04 + breathe;
      p.headX = -0.35 * up * (1 - down) + 0.05 * down;
      p.headY = 0.12 * Math.sin(time * 1.6) * down;
      p.chest = 0.5 * up * (1 - down);
      return p;
    }
    case 'ragefists': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.4));
      const amp = 0.012 + 0.03 * clamp(time / 2);
      const sh = Math.sin(time * 41) * amp;
      reachR(p, lerp3t([-0.2, 0.85, 0.3], [-0.13 + sh, 1.02 + sh, 0.3], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.2, 0.85, 0.3], [0.13 - sh, 1.02 + sh, 0.3], k), 0.33, [0.6, -1, -0.3]);
      p.fists = true;
      p.torsoX = 0.12 * k + sh;
      p.torsoZ = sh * 0.8;
      p.headX = 0.2 * k + sh;
      p.chest = 0.6 * k;
      return p;
    }
    case 'liftplug':
    case 'stareplug':
    case 'tapplug':
    case 'nodplug': {
      const p = chairSit(time);
      const t2 = motion === 'liftplug' ? time : 2 + time;
      const pull = easeInOut(clamp((t2 - 0.3) / 0.25));
      const lift = easeInOut(clamp((t2 - 0.6) / 0.6));
      const inn: P3 = [-0.285, USB_PORT[1], USB_PORT[2]];
      const out: P3 = [-0.4, USB_PORT[1] + 0.02, USB_PORT[2] - 0.02];
      let R = lerp3t(lerp3t(inn, out, pull), EYE, lift);
      const lean = motion === 'stareplug' ? easeInOut(clamp(time / 0.5)) : motion === 'tapplug' ? 0.6 : 0;
      p.torsoX = (motion === 'liftplug' ? 0.3 * (1 - lift) + 0.05 * lift : 0.05) + 0.22 * lean + breathe;
      p.headX = (motion === 'liftplug' ? 0.42 * (1 - lift) : 0) + 0.12 * lean;
      p.headY = motion === 'stareplug' ? 0.12 * Math.sin(time * 0.9) * lean : 0;
      p.torsoZ = motion === 'stareplug' ? 0.04 * lean : 0;
      if (motion === 'nodplug') {
        const n = Math.sin((time * 2 * Math.PI) / 0.7);
        p.headX = 0.12 * Math.max(0, n);
        p.torsoX = 0.04 + 0.03 * Math.max(0, n) + breathe;
        R = [EYE[0], EYE[1] - 0.04, EYE[2] + 0.04];
      }
      reachR(p, R, 0.33, [0.7, -1, -0.4]);
      if (motion === 'tapplug') {
        const c = time % 0.9;
        const tap = Math.max(0, Math.sin((c / 0.22) * Math.PI)) * (c < 0.44 ? 1 : 0);
        const k = easeInOut(clamp(time / 0.3));
        reachL(p, lerp3t([0.2, 0.85, 0.3], [0.0, EYE[1] + 0.1 - 0.05 * tap, EYE[2] - 0.07], k), 0.36, [0.7, -1, -0.4]);
        p.fingerL = k > 0.4;
        p.headX += 0.08 * tap;
      } else {
        reachL(p, lerp3t([0.12, 0.775, 0.43], [0.18, 0.78, 0.3], lift), 0.33, [0.6, -1, -0.3]);
      }
      return p;
    }
    case 'malletready': {
      const p = base();
      const c = (time % 0.8) / 0.8;
      const beat = Math.max(0, Math.sin(c * Math.PI * 2));
      const k = easeInOut(clamp(time / 0.3));
      reachR(p, lerp3t(rest, [-0.06, 1.12 + 0.12 * beat, 0.36], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.12, 0.98, 0.36], k), 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.05 + breathe;
      p.headX = 0.15;
      p.headY = -0.05;
      return p;
    }
    case 'nofinger': {
      const p = base();
      const k = easeInOut(clamp(time / 0.3));
      const w = Math.sin(time * 11);
      reachR(p, lerp3t(rest, [-0.2, 0.95, 0.22], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.12 + 0.05 * w, 1.42, 0.3], k), 0.36, [0.6, -1, -0.3]);
      p.fingerL = k > 0.4;
      p.headY = 0.3 * Math.sin(time * 7) * k;
      p.torsoX = 0.03 + breathe;
      return p;
    }
    case 'croquet': {
      const p = base();
      const wind = easeInOut(clamp(time / 0.45));
      const hit = clamp((time - 0.45) / 0.1);
      const fol = easeInOut(clamp((time - 0.55) / 0.2));
      const ret = easeInOut(clamp((time - 0.75) / 0.45));
      // Hand: beim Ausholen 0,1 m nach rechts hinten (lokal −x = zur Laptop-Rückseite hin ist +x … Schlag Richtung +x)
      const back: P3 = [USB_CROQ[0] - 0.1, USB_CROQ[1] + 0.06, USB_CROQ[2]];
      const thru: P3 = [USB_CROQ[0] + 0.05, USB_CROQ[1] + 0.02, USB_CROQ[2]];
      let R = lerp3t(USB_CROQ, back, wind);
      if (time >= 0.45) R = lerp3t(back, USB_CROQ, hit);
      if (time >= 0.55) R = lerp3t(lerp3t(USB_CROQ, thru, fol), USB_CROQ, ret);
      reachR(p, R, 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.24, 0.98, 0.25], 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.22 + 0.06 * (time >= 0.55 && time < 0.75 ? 1 : 0) + breathe;
      p.torsoY = -0.25 * wind * (1 - hit) + 0.1 * fol * (1 - ret);
      p.headX = 0.4;
      p.legL = L3(-0.2, 0.1, 0.25);
      p.legR = L3(0.15, -0.1, 0.2);
      p.hipY = 0.95;
      return p;
    }
    case 'holdlaptop':
    case 'foldlaptop': {
      const p = base();
      const amp = motion === 'foldlaptop' ? 0.012 + 0.012 * Math.max(0, Math.sin(time * 5)) : 0.008;
      const sh = Math.sin(time * 39) * amp;
      const strain = motion === 'foldlaptop' ? easeInOut(clamp(time / 0.4)) : 0;
      reachR(p, [-0.02 + sh, 1.1 + sh, 0.36], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.2 - sh, 1.12 + sh, 0.3 - 0.04 * strain], 0.33, [0.6, -1, -0.3]);
      p.torsoX = -0.08 * strain + 0.04 + sh;
      p.headX = 0.25;
      p.legL = L3(-0.15 * strain, 0.1, 0.15 * strain);
      p.legR = L3(0.12 * strain, -0.1, 0.1);
      p.chest = 0.5 * strain;
      return p;
    }
    case 'throwlaptop': {
      const p = base();
      const wind = easeInOut(clamp(time / 0.45));
      const thr = easeInOut(clamp((time - 0.45) / (USB_RELEASE - 0.45)));
      const fol = easeInOut(clamp((time - USB_RELEASE) / 0.38));
      const down = easeInOut(clamp((time - 1.0) / 0.6));
      const hold: P3 = [-0.02, 1.1, 0.36];
      const over: P3 = [-0.06, 1.95, -0.08];
      const end: P3 = [-0.12, 1.35, 0.55];
      let R = lerp3t(hold, over, wind);
      if (time >= 0.45) R = lerp3t(over, USB_REL_HAND, thr);
      if (time >= USB_RELEASE) R = lerp3t(lerp3t(USB_REL_HAND, end, fol), rest, down);
      const L: P3 = [R[0] + 0.22, R[1] + 0.02, R[2] - 0.04];
      reachR(p, R, 0.33, [0.6, -0.6, -0.5]);
      reachL(p, L, 0.33, [0.6, -0.6, -0.5]);
      p.torsoX = -0.25 * wind * (1 - thr) + 0.3 * thr * (1 - down) + breathe;
      p.headX = -0.2 * wind * (1 - thr) - 0.1 * fol;
      p.legL = L3(-0.3 * thr * (1 - down), 0.1, 0.2);
      p.legR = L3(0.25 * wind, -0.1, 0.2);
      return p;
    }
  }
  return null;
};


/**
 * Spezial „Cookies akzeptiert“ (sitzend am Schreibtisch = chairSit; Handy liegt flach 0,55 m vor ihm, 0,12 m rechts → COOKIE_PHONE,
 * Schüssel-Platz COOKIE_BOWL 0,3 m links):
 *  - tapphone:   rechte Hand mit Zeigefinger zum Handy (bis 0,3 s), tippt bei 0,4 s gedankenlos drauf, Hand bleibt locker darüber, Kopf schaut hin
 *  - leanback:   lehnt sich zurück, beide Hände hinter dem Kopf, wippt entspannt mit dem Kopf („ohne zu lesen“)
 *  - wildtap:    beide Zeigefinger tippen abwechselnd wild auf das Handy (Takt 0,16 s), Kopf ruckelt
 *  - reachafter: dreht Oberkörper + Kopf nach links vorn (zur Tür), streckt den rechten Arm hinterher (bis 0,5 s), Arm sinkt ab 1,6 s langsam
 *  - setbowl:    trägt die Schüssel mit beiden Händen (Mitte COOKIE_BOWL_CARRY) und stellt sie bei COOKIE_BOWL ab (0,15–0,95 s, loslassen 1,0 s),
 *                Hände zurück in den Schoß (bis 1,5 s). Schüssel-Weg im Choreo-Skript mit gleicher Kurve (ease 0,15–0,95 s)
 *  - waitchin:   Ellbogen auf dem Tisch, Kinn in beiden Händen, wartet gelangweilt (Kopf kippt langsam hin und her, seufzt)
 * (stehend, für Agenten + Dummy):
 *  - tugpull:    Tauziehen: lehnt sich weit zurück (ganzer Körper), Hände vorn am Seil (0,42 / 0,56 m vor ihm auf ca. 0,98 m), ruckt alle 0,55 s
 *  - magnify:    gebeugt, rechte Hand hält die Lupe vor das Gesicht (0,38 m vor ihm, 1,25 m hoch) und schwenkt suchend hin und her
 *  - snatch:     hüpft (alle 0,6 s) und greift mit beiden Armen nach oben (fliegende Kekse)
 */
export const COOKIE_PHONE: P3 = [-0.12, 0.757, 0.55];
export const COOKIE_BOWL: P3 = [0.3, 0.74, 0.56];
export const COOKIE_BOWL_CARRY: P3 = [0.1, 0.9, 0.34];
export const COOKIE_BOWL_T: [number, number, number] = [0.15, 0.95, 1.0];
const cookiePose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const lap: P3 = [-0.16, 0.66, 0.32];
  const lapL: P3 = [0.16, 0.66, 0.32];
  const above = (d: number): P3 => [COOKIE_PHONE[0] + 0.02, COOKIE_PHONE[1] + 0.07 + d, COOKIE_PHONE[2] - 0.11];
  switch (motion) {
    case 'tapphone': {
      const p = chairSit(time);
      const go = easeInOut(clamp(time / 0.3));
      const tap = Math.max(0, Math.sin(clamp((time - 0.3) / 0.22) * Math.PI));
      const R = lerp3t(lap, above(0.06 - 0.06 * tap), go);
      reachR(p, R, 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.2, 0.78, 0.36], 0.33, [0.6, -1, -0.3]);
      p.item = go > 0.3 ? 'finger' : '';
      p.torsoX = 0.18 * go + breathe;
      p.headX = 0.38 * go;
      p.headY = 0.05 * Math.sin(time * 1.3);
      return p;
    }
    case 'leanback': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.5));
      const bob = Math.sin(time * 5.5) * 0.06 * k;
      reachR(p, lerp3t(lap, [-0.13, 1.42, -0.12], k), 0.33, [0.9, 0.3, -0.6]);
      reachL(p, lerp3t(lapL, [0.13, 1.42, -0.12], k), 0.33, [0.9, 0.3, -0.6]);
      p.torsoX = -0.1 - 0.22 * k + breathe;
      p.headX = -0.2 * k + bob;
      p.headY = 0.15 * Math.sin(time * 1.1) * k;
      p.chest = 0.3 * k;
      p.legL = L3(-1.45, 0.12, 1.2);
      p.legR = L3(-1.7, -0.05, 1.7);
      return p;
    }
    case 'wildtap': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.2));
      const c = time / 0.16;
      const a = Math.max(0, Math.sin(c * Math.PI));
      const b = Math.max(0, Math.sin((c + 1) * Math.PI));
      const jx = Math.sin(time * 13) * 0.04;
      reachR(p, lerp3t(lap, [COOKIE_PHONE[0] + jx, COOKIE_PHONE[1] + 0.06 + 0.07 * (1 - a), COOKIE_PHONE[2] - 0.1], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(lapL, [COOKIE_PHONE[0] + 0.15 - jx, COOKIE_PHONE[1] + 0.06 + 0.07 * (1 - b), COOKIE_PHONE[2] - 0.14], k), 0.33, [0.6, -1, -0.3]);
      p.item = 'finger';
      p.fingerL = true;
      p.torsoX = 0.26 * k + 0.03 * Math.sin(time * 19);
      p.headX = 0.32 * k + 0.05 * Math.sin(time * 23);
      p.headY = 0.1 * Math.sin(time * 7);
      return p;
    }
    case 'reachafter': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.5));
      const sink = easeInOut(clamp((time - 1.6) / 1.2));
      p.torsoY = 0.55 * k;
      p.headY = 0.45 * k;
      p.headX = 0.05;
      p.torsoX = 0.12 * k + breathe;
      const far: P3 = [0.3, 1.12, 0.6];
      const low: P3 = [0.22, 0.85, 0.45];
      reachR(p, lerp3t(lerp3t(lap, far, k), low, sink * 0.6), 0.36, [0.6, -1, -0.3]);
      reachL(p, [0.22, 0.78, 0.36], 0.33, [0.6, -1, -0.3]);
      p.item = 'finger';
      p.mouthO = 0.8 * k;
      return p;
    }
    case 'setbowl': {
      const p = chairSit(time);
      const [t0, t1, tr] = COOKIE_BOWL_T;
      const mv = easeInOut(clamp((time - t0) / (t1 - t0)));
      const back = easeInOut(clamp((time - tr) / 0.5));
      const C = lerp3t(COOKIE_BOWL_CARRY, [COOKIE_BOWL[0], COOKIE_BOWL[1] + 0.05, COOKIE_BOWL[2]], mv);
      reachR(p, lerp3t([C[0] - 0.13, C[1], C[2] - 0.02], lap, back), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([C[0] + 0.13, C[1], C[2] - 0.02], lapL, back), 0.33, [0.6, -1, -0.3]);
      p.torsoX = 0.12 + 0.12 * mv * (1 - back) + breathe;
      p.torsoY = 0.12 * mv * (1 - back);
      p.headX = 0.3;
      p.headY = 0.2 * (1 - back);
      return p;
    }
    case 'waitchin': {
      const p = chairSit(time);
      const k = easeInOut(clamp(time / 0.5));
      const sway = Math.sin(time * 0.9);
      p.torsoX = -0.1 + 0.42 * k + breathe;
      reachR(p, lerp3t(lap, [-0.07, 1.06, 0.36], k), 0.3, [0.4, -1, 0.2]);
      reachL(p, lerp3t(lapL, [0.07, 1.06, 0.36], k), 0.3, [0.4, -1, 0.2]);
      p.fists = true;
      p.headX = -0.25 * k;
      p.headY = 0.12 * sway * k;
      p.torsoZ = 0.05 * sway * k;
      p.chest = 0.3 * Math.max(0, Math.sin(time * 0.7)) * k;
      return p;
    }
    case 'tugpull': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      const jerk = Math.sin((time * 2 * Math.PI) / 0.55);
      p.pitch = (-0.26 + 0.07 * jerk) * k;
      p.hipY = 0.9;
      p.torsoX = -0.08 * k;
      reachR(p, [-0.03, 1.0, 0.44], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.05, 1.0, 0.58], 0.33, [0.6, -1, -0.3]);
      p.fists = true;
      p.legL = L3(-0.5, 0.08, 0.35);
      p.legR = L3(0.18, -0.08, 0.15);
      p.headX = 0.15 + 0.05 * jerk;
      p.chest = 0.6;
      return p;
    }
    case 'magnify': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const sc = Math.sin(time * 2.4);
      p.torsoX = 0.38 * k + breathe;
      p.torsoY = 0.12 * sc * k;
      p.hipY = 0.94;
      p.legL = L3(-0.18, 0.1, 0.3);
      p.legR = L3(0.12, -0.1, 0.25);
      reachR(p, lerp3t([-0.22, 0.92, 0.08], [-0.06 + 0.1 * sc, 1.2, 0.42], k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t([0.22, 0.92, 0.08], [0.16, 0.95, -0.12], k), 0.33, [0.6, 1, -0.3]);
      p.headX = 0.15 * k;
      p.headY = 0.15 * sc * k;
      return p;
    }
    case 'snatch': {
      const p = base();
      const c = (time % 0.6) / 0.6;
      const hop = Math.max(0, Math.sin(c * Math.PI));
      p.hipY = 0.98 + 0.16 * hop;
      p.legL = L3(-0.35 * hop, 0.08, 0.9 * hop);
      p.legR = L3(-0.2 * hop, -0.08, 0.7 * hop);
      const sw = Math.sin(time * 9);
      reachR(p, [-0.18 + 0.06 * sw, 1.85 + 0.08 * sw, 0.25], 0.33, [0.6, -1, -0.3]);
      reachL(p, [0.18 - 0.06 * sw, 1.85 - 0.08 * sw, 0.25], 0.33, [0.6, -1, -0.3]);
      p.headX = -0.35;
      p.headY = 0.2 * Math.sin(time * 3);
      p.chest = 0.5;
      return p;
    }
  }
  return null;
};

/**
 * Spezial „Müll-Flüssigkeit“ (stehend; Müllsack = Objekt "muellsack" mit hand 1 / drop MUELL_DROP an der rechten Hand):
 *  - bagwalk:     gehen, rechte Hand hält den Sack etwas vom Körper weg (BAG_HOLD)
 *  - bagstand:    stehen, Sack seitlich vom Körper weg
 *  - bagick:      Ekel: Sack + schleimige Hand weit nach rechts weghalten (zittert/schüttelt), Oberkörper + Kopf nach links weg,
 *                 linke Hand vor dem Mund, leicht in die Knie
 *  - bagaim:      Sack mit rechts vor sich auf Brusthöhe (BAG_AIM), Blick nach rechts zum Ziel
 *  - bagkick:     Sack hochwerfen (Hand oben bei 0,35 s = Abwurf BAGKICK_REL), dann schnelle Drehung + Roundhouse-Kick mit rechts zur
 *                 rechten Seite: Fuß ganz gestreckt bei BAGKICK_HIT ca. 1,0 m rechts neben ihm auf 0,93 m Höhe (BAGKICK_FOOT), Deckung
 *  - handinspect: schleimige rechte Hand vor die Augen, prüfender Blick, schnuppern (0,9–1,5 s), anerkennend nicken, links Kinn reiben
 *  - shotfill:    links hält den Becher (SHOT_CUP), rechte Hand tropft darüber, Blick in den Becher
 *  - shotdrink:   Becher links zum Mund (0–0,35 s), Kopf in den Nacken, auf ex (0,35–0,9 s, pose.cup + pose.fill), Becher runter, rechte Faust
 *  - flexpose:    Doppelbizeps, Fäuste über den Schultern, pumpt alle 0,8 s
 *  - bagtoss:     mit dem Sack rechts nach hinten ausholen (0–0,35 s), von unten nach vorn oben werfen (Abwurf BAGTOSS_REL), nachschwingen
 *  - swear:       Schwurhand: rechte Hand flach erhoben neben dem Kopf, linke Hand aufs Herz, Kinn hoch
 */
export const MUELL_DROP = 0.6;
export const BAG_HOLD: P3 = [-0.36, 0.8, 0.06];
export const BAG_AIM: P3 = [-0.16, 1.22, 0.42];
export const BAGKICK_REL = 0.35;
export const BAGKICK_RATE = 1.8;
export const BAGKICK_HIT = BAGKICK_REL + 1.8 / BAGKICK_RATE;
export const BAGKICK_FOOT: P3 = [-1.0, 0.93, 0.01];
export const BAGTOSS_REL = 0.52;
export const SHOT_CUP: P3 = [0.06, 1.1, 0.38];
/** shotfill: Becher füllt sich von 0,4 bis 1,8 s */
export const SHOTFILL_T = [0.4, 1.8];
const muellPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const rest: P3 = [-0.22, 0.92, 0.08];
  const restL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'bagwalk': {
      const p = dummyPose('walk', time, speed);
      reachR(p, [BAG_HOLD[0], BAG_HOLD[1] + 0.02 * Math.sin(time * 9), BAG_HOLD[2]], 0.33, [0.6, -1, -0.2]);
      p.torsoZ = -0.04;
      return p;
    }
    case 'bagstand': {
      const p = base();
      p.torsoX = 0.02 + breathe;
      p.torsoZ = -0.04;
      reachR(p, BAG_HOLD, 0.33, [0.6, -1, -0.2]);
      return p;
    }
    case 'bagick': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      const sh = Math.sin(time * 15) * 0.035 * k;
      p.hipY = 0.98 - 0.05 * k;
      p.legL = L3(-0.12 * k, 0.16 * k, 0.25 * k);
      p.legR = L3(0.1 * k, -0.2 * k, 0.15 * k);
      p.torsoZ = -0.04 - 0.2 * k;
      p.torsoX = -0.06 * k + breathe;
      p.headY = 0.55 * k + 0.05 * Math.sin(time * 5);
      p.headX = -0.1 * k;
      reachR(p, lerp3t(BAG_HOLD, [-0.66 + sh, 1.02 + sh, 0.22], k), 0.33, [0.6, -1, -0.2]);
      reachL(p, lerp3t(restL, [0.05, 1.62, 0.2], k), 0.3, [0.7, -1, -0.2]);
      p.mouthO = 0.35 * k;
      return p;
    }
    case 'bagaim': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.legL = L3(-0.08 * k, 0.12 * k, 0.12 * k);
      p.legR = L3(0.05 * k, -0.14 * k, 0.08 * k);
      p.torsoX = 0.03 + breathe;
      p.headY = -0.75 * k;
      p.headX = 0.05;
      reachR(p, lerp3t(BAG_HOLD, BAG_AIM, k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.2, 1.1, 0.22], k), 0.33, [0.7, -1, -0.2]);
      p.fists = k > 0.5;
      return p;
    }
    case 'bagkick': {
      // Wurf (0–BAGKICK_REL), dann Roundhouse-Kick aus dem Spüle-Video im Zeitraffer (Rate BAGKICK_RATE, ab Normalzeit 0,4 s)
      const up: P3 = [-0.18, 1.62, 0.42];
      const toss = (() => {
        const p = base();
        const k = easeInOut(clamp(time / BAGKICK_REL));
        p.hipY = 0.98 - 0.08 * Math.sin(Math.PI * k);
        p.legL = L3(-0.1, 0.1, 0.25 * Math.sin(Math.PI * k));
        p.legR = L3(0.05, -0.1, 0.25 * Math.sin(Math.PI * k));
        p.headX = -0.25 * k;
        p.headY = -0.2 * k;
        reachR(p, lerp3t(BAG_AIM, up, k), 0.33, [0.6, -1, -0.3]);
        reachL(p, [0.2, 1.1, 0.22], 0.33, [0.7, -1, -0.2]);
        return p;
      })();
      if (time <= BAGKICK_REL) return toss;
      const T = 0.4 + (time - BAGKICK_REL) * BAGKICK_RATE;
      const rh = spuelePose('roundhouse', T * 1.5)!;
      rh.headX = -0.05;
      return mix(toss, rh, easeInOut(clamp((time - BAGKICK_REL) / 0.18)));
    }
    case 'handinspect': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const sn = Math.sin(clamp((time - 0.9) / 0.6) * Math.PI);
      const nod = time > 1.6 ? Math.sin((time - 1.6) * 9) * 0.12 * clamp((time - 1.6) / 0.3) * (1 - clamp((time - 2.6) / 0.4)) : 0;
      p.torsoX = 0.05 + 0.08 * sn + breathe;
      p.headX = 0.1 * k + 0.15 * sn + nod;
      p.headY = -0.12 * k * (1 - sn);
      reachR(p, lerp3t(BAG_HOLD, lerp3t([-0.1, 1.58, 0.36], [-0.05, 1.7, 0.24], sn), k), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.04, 1.66, 0.17], k), 0.3, [0.7, -1, -0.2]);
      p.fists = false;
      return p;
    }
    case 'shotfill': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      const wig = Math.sin(time * 7) * 0.012;
      p.torsoX = 0.16 * k + breathe;
      p.headX = 0.45 * k;
      reachL(p, lerp3t(restL, SHOT_CUP, k), 0.33, [0.7, -1, -0.2]);
      reachR(p, lerp3t(rest, [SHOT_CUP[0] - 0.04 + wig, SHOT_CUP[1] + 0.2, SHOT_CUP[2] + 0.01], k), 0.33, [0.6, -1, -0.3]);
      p.itemL = 'shot';
      p.fill = 0.04 + 0.96 * easeInOut(clamp((time - SHOTFILL_T[0]) / (SHOTFILL_T[1] - SHOTFILL_T[0])));
      return p;
    }
    case 'shotdrink': {
      const p = base();
      const up = easeInOut(clamp(time / 0.35));
      const ex = easeInOut(clamp((time - 0.35) / 0.55));
      const dn = easeInOut(clamp((time - 1.0) / 0.4));
      const mouth: P3 = [0.04, 1.74, 0.2];
      const low: P3 = [0.3, 1.0, 0.26];
      reachL(p, dn > 0 ? lerp3t(mouth, low, dn) : lerp3t(SHOT_CUP, mouth, up), 0.3, [0.8, -1, -0.1]);
      p.headX = -0.65 * ex * (1 - dn) + 0.05 * dn;
      p.torsoX = -0.14 * ex * (1 - dn) + breathe;
      p.cup = ex * (1 - dn);
      p.fill = 1 - easeInOut(clamp((time - 0.4) / 0.45));
      const pump = easeInOut(clamp((time - 1.05) / 0.3));
      reachR(p, lerp3t(rest, [-0.32, 1.42, 0.22 + 0.04 * Math.sin(time * 10) * pump], pump), 0.33, [0.8, -1, -0.2]);
      p.fists = pump > 0.5;
      p.itemL = 'shot';
      p.chest = 0.5 * dn;
      return p;
    }
    case 'flexpose': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      const pump = 0.5 - 0.5 * Math.cos((time * 2 * Math.PI) / 0.8);
      p.hipY = 0.96;
      p.legL = L3(-0.05, 0.2, 0.12);
      p.legR = L3(-0.05, -0.2, 0.12);
      p.chest = (0.9 + 0.3 * pump) * k;
      p.torsoX = -0.05 * k;
      p.headX = -0.12 * k;
      p.headY = 0.12 * Math.sin(time * 1.6) * k;
      reachL(p, lerp3t(restL, [0.6, 1.8 - 0.05 * pump, 0.06], k), 0.33, [1, -0.35, -0.1]);
      reachR(p, lerp3t(rest, [-0.6, 1.8 - 0.05 * pump, 0.06], k), 0.33, [1, -0.35, -0.1]);
      p.fists = true;
      return p;
    }
    case 'bagtoss': {
      const p = base();
      const back = easeInOut(clamp(time / 0.35));
      const fw = easeInOut(clamp((time - 0.35) / (BAGTOSS_REL - 0.3)));
      const bk: P3 = [-0.3, 0.72, -0.34];
      const fr: P3 = [-0.16, 1.46, 0.56];
      reachR(p, fw > 0 ? lerp3t(bk, fr, fw) : lerp3t(BAG_HOLD, bk, back), 0.33, [0.6, -1, -0.3]);
      reachL(p, lerp3t(restL, [0.3, 1.0, 0.25], back), 0.33, [0.7, -1, -0.2]);
      p.torsoY = -0.3 * back * (1 - fw) + 0.15 * fw;
      p.torsoX = 0.08 * back + 0.12 * fw + breathe;
      p.hipY = 0.98 - 0.06 * back * (1 - fw);
      p.legL = L3(-0.25 * fw, 0.08, 0.2 * back);
      p.legR = L3(0.15 * fw, -0.08, 0.2 * back);
      p.headX = 0.05 - 0.1 * fw;
      return p;
    }
    case 'swear': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.torsoX = -0.05 * k + breathe;
      p.headX = -0.2 * k;
      p.chest = 0.6 * k;
      reachR(p, lerp3t(rest, [-0.4, 1.86, 0.12], k), 0.3, [1, -0.4, -0.3]);
      reachL(p, lerp3t(restL, [-0.04, 1.36, 0.19], k), 0.3, [0.8, -1, 0.1]);
      return p;
    }
  }
  return null;
};


// ---------- Spezial Handy im Gesicht ----------
/**
 * Bewegungen für das Spezial „Handy im Gesicht“ (wiederverwendbar). Bett-Haltungen wie beim Wecker (Hüfte 0,56 m über dem Ursprung,
 * Beine nach vorn +z, Kopf zum Kissen −z). Liegend: Oberkörper-Neigung PHONE_LIE.lean, Kopf PHONE_LIE.hx → Gesicht schaut nach oben.
 *  - bedphone:     liegt im Bett, hält das Handy mit beiden Händen über dem Gesicht (Handy-Mitte = phoneFacePoint(PHONE_LIE.hold))
 *  - bedphoneslip: 0–0,3 s Finger rutschen ab (Hände zittern), ab 0,3 s Hände schnellen auseinander (das Handy fällt – Weg im Skript,
 *                  Aufprall auf der Nase bei PHONE_LIE.hit s), Kopf zuckt, Arme fliegen hoch und sinken ab 0,9 s benommen seitlich aufs Bett
 *  - phoneglare:   steht, hält das Handy rechts vor dem Gesicht (PHONE_GLARE) und funkelt es böse an, linke Faust zittert (mit Wert `angry`)
 *  - thorthrow:    steht, Hand hoch (0–0,3 s), wirbelt das Handy über dem Kopf wie einen Hammer (2 Runden bis 1,9 s, Kreis THOR.c / THOR.r),
 *                  holt hinten aus und wirft nach vorn: Abwurf bei THOR.rel s an Punkt THOR.relP, dann schwingt der Arm durch
 *  - catchwait:    steht leicht vorgebeugt, rechter Arm nach vorn oben, Hand offen (als würde gleich etwas zurückfliegen), linke Hand in der Hüfte,
 *                  Kopf neigt sich erwartungsvoll hin und her
 *  - flopfall:     liegt waagerecht in der Luft, Bauch nach unten (Ganzkörper-Kippung 90°), Arme + Beine gespreizt wie beim Bauchplatscher
 *                  (Höhe über y der Zeitpunkte; Ursprung = Füße → Körper liegt nach +z)
 *  - flopflat:     liegt platt auf dem Bauch, Arme seitlich ausgebreitet, strampelt leicht mit den Beinen, kleiner Nachfeder-Hüpfer am Anfang
 *  - bedheavy:     sitzt im Bett und hält das (schwere) Handy mit beiden Händen tief vor dem Bauch, Arme zittern, Oberkörper gebeugt
 *  - bedswipe:     sitzt im Bett, linke Hand hält das Handy (PHONE_SIT), rechter Zeigefinger wischt hektisch über den Bildschirm
 *  - bedrelax:     halb liegend zurückgelehnt, beide Hände hinter dem Kopf, zufrieden
 */
export const PHONE_LIE = {lean: -1.3, hx: 0.2, hold: 0.36, rest: 0.135, slip: 0.3, hit: 0.52};
/** Punkt über dem Gesicht des liegenden Dummys (Abstand d von der Kopfmitte entlang der Blickrichtung) – im Dummy-System */
export const phoneFacePoint = (d: number, lean = PHONE_LIE.lean, hx = PHONE_LIE.hx): P3 => {
  const cy = BED_HIP + 0.06 + 0.74 * Math.cos(lean);
  const cz = 0.74 * Math.sin(lean);
  const a = lean + hx;
  return [0, cy - Math.sin(a) * d, cz + Math.cos(a) * d];
};
export const PHONE_GLARE: P3 = [-0.1, 1.32, 0.36];
export const THOR = {c: [-0.12, 1.9, 0.02] as P3, r: 0.24, t0: 0.3, t1: 1.9, rel: 2.15, relP: [-0.16, 1.72, 0.56] as P3};
export const PHONE_SIT: P3 = [0.05, 0.92, 0.36];
const thorHand = (time: number): P3 => {
  const {c, r, t0, t1, rel, relP} = THOR;
  const circ = (a: number): P3 => [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r];
  const start = circ(-Math.PI / 2);
  if (time < t0) return lerp3t([-0.24, 1.0, 0.15], start, easeInOut(time / t0));
  if (time < t1) {
    const u = (time - t0) / (t1 - t0);
    return circ(-Math.PI / 2 + u * Math.PI * 4 * (0.85 + 0.15 * u));
  }
  // Ausholen nach hinten oben, dann nach vorn zum Abwurfpunkt
  const top: P3 = [c[0] - 0.02, c[1] + 0.12, c[2] - 0.12];
  const end = circ(-Math.PI / 2 + Math.PI * 4);
  if (time < rel) {
    const u = (time - t1) / (rel - t1);
    return u < 0.4 ? lerp3t(end, top, easeInOut(u / 0.4)) : lerp3t(top, relP, (u - 0.4) / 0.6);
  }
  return lerp3t(relP, [-0.24, 1.02, 0.42], easeInOut(clamp((time - rel) / 0.45)));
};
export const thorHandPoint = thorHand;
const handyPose = (motion: Motion, time: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const restR: P3 = [-0.22, 0.92, 0.08];
  const restLL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'bedphone': {
      const p = bedBody(PHONE_LIE.lean, time);
      p.headX = PHONE_LIE.hx;
      const c = phoneFacePoint(PHONE_LIE.hold - 0.01);
      reachR(p, [c[0] - 0.06, c[1], c[2]], 0.33, [0.9, -0.2, -0.6]);
      reachL(p, [c[0] + 0.06, c[1], c[2]], 0.33, [0.9, -0.2, -0.6]);
      p.chest = 0.15 + 0.15 * Math.sin(time * 1.7);
      return p;
    }
    case 'bedphoneslip': {
      const {slip, hit} = PHONE_LIE;
      const jolt = time > hit ? Math.sin(clamp((time - hit) / 0.35) * Math.PI) : 0;
      const p = bedBody(PHONE_LIE.lean - 0.05 * jolt, time);
      p.headX = PHONE_LIE.hx - 0.12 * jolt;
      const c = phoneFacePoint(PHONE_LIE.hold - 0.01);
      if (time < slip) {
        const j = Math.sin(time * 47) * 0.012 * (time / slip);
        reachR(p, [c[0] - 0.06 - j, c[1] + j, c[2]], 0.33, [0.9, -0.2, -0.6]);
        reachL(p, [c[0] + 0.06 + j, c[1] - j, c[2]], 0.33, [0.9, -0.2, -0.6]);
      } else {
        // Hände schnellen auseinander + hoch, sinken dann benommen seitlich aufs Bett
        const q = {...p};
        const k = easeInOut(clamp((time - slip) / 0.2));
        reachR(q, lerp3t([c[0] - 0.06, c[1], c[2]], [c[0] - 0.42, c[1] + 0.12, c[2] - 0.05], k), 0.33, [0.9, -0.2, -0.6]);
        reachL(q, lerp3t([c[0] + 0.06, c[1], c[2]], [c[0] + 0.42, c[1] + 0.12, c[2] - 0.05], k), 0.33, [0.9, -0.2, -0.6]);
        const flop = easeInOut(clamp((time - 0.9) / 0.6));
        const down = bedBody(PHONE_LIE.lean, time);
        down.armL = L3(-0.3, 1.25, -0.25 + 0.05 * Math.sin(time * 3));
        down.armR = L3(-0.3, -1.25, -0.25);
        p.armR = mixLimb(q.armR, down.armR, flop);
        p.armL = mixLimb(q.armL, down.armL, flop);
        p.foreZ = q.foreZ * (1 - flop);
        p.foreZL = q.foreZL * (1 - flop);
        p.fists = false;
        // Beine zucken kurz beim Aufprall
        p.legL = L3(-1.57 + 0.25 * jolt, 0.06, 0.02 + 0.3 * jolt);
      }
      return p;
    }
    case 'phoneglare': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      const sh = Math.sin(time * 38) * 0.006;
      reachR(p, lerp3t(restR, [PHONE_GLARE[0] + sh, PHONE_GLARE[1], PHONE_GLARE[2]], k), 0.36, [0.6, -1, -0.4]);
      reachL(p, lerp3t(restLL, [0.26, 0.98 + sh * 2, 0.18], k), 0.33);
      p.fists = true;
      p.torsoX = -0.04 * k + breathe;
      p.headX = 0.12 * k;
      p.legL = L3(-0.08, 0.08, 0.05);
      p.legR = L3(0.08, -0.08, 0.05);
      return p;
    }
    case 'thorthrow': {
      const p = base();
      const {t1, rel} = THOR;
      const thr = easeInOut(clamp((time - t1 - 0.08) / (rel - t1 - 0.08)));
      const fol = easeInOut(clamp((time - rel) / 0.45));
      const wind = time < t1 ? easeInOut(clamp(time / 0.3)) : 1 - thr;
      p.torsoX = -0.12 * wind + 0.38 * thr - 0.12 * fol;
      p.torsoY = -0.12 * wind * Math.sin(time * 7.8) * (time < t1 ? 1 : 0) + 0.25 * thr - 0.08 * fol;
      p.legL = L3(-0.3 * Math.max(wind, thr), 0.1, 0.12);
      p.legR = L3(0.25 * Math.max(wind, thr), -0.1, 0.18);
      p.hipY = 0.98 - 0.04 * thr;
      reachR(p, thorHand(time), 0.33, [0.3, 0.4, -1]);
      reachL(p, lerp3t(restLL, [0.36, 1.18, 0.12], Math.max(wind, thr) * (1 - fol)), 0.33);
      p.headX = -0.28 * wind + 0.05 * thr - 0.12 * fol;
      p.fists = true;
      return p;
    }
    case 'catchwait': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      const tilt = Math.sin(time * 1.6);
      reachR(p, lerp3t(restR, [-0.14, 1.52 + 0.01 * Math.sin(time * 4), 0.56], k), 0.33, [0.4, -1, -0.3]);
      reachL(p, lerp3t(restLL, [0.24, 1.0, -0.02], k), 0.33, [0.8, -0.2, -0.8]);
      p.fists = false;
      p.torsoX = 0.1 * k + breathe;
      p.headX = -0.2 * k;
      p.headY = 0.22 * tilt * k;
      p.torsoZ = 0.04 * tilt * k;
      p.foreZ += 0.08 * Math.sin(time * 9) * k;
      return p;
    }
    case 'flopfall':
    case 'flopflat': {
      const p = base();
      const flat = motion === 'flopflat';
      p.pitch = 1.5 + (flat ? 0.07 : 0);
      p.hipY = 0.98;
      const kick = flat ? Math.sin(time * 6) * 0.18 * (1 - 0.6 * clamp(time / 2)) : Math.sin(time * 9) * 0.08;
      p.legL = L3(0.15 + kick, 0.22, 0.35 + kick);
      p.legR = L3(0.15 - kick, -0.22, 0.35 - kick);
      if (flat) {
        p.armL = L3(-1.6, 1.35, -0.2 + 0.08 * Math.sin(time * 5));
        p.armR = L3(-1.6, -1.35, -0.2 - 0.08 * Math.sin(time * 5));
        p.headX = -0.3 + 0.05 * Math.sin(time * 2);
      } else {
        const fl = Math.sin(time * 11) * 0.15;
        p.armL = L3(-2.3 + fl, 0.9, -0.3);
        p.armR = L3(-2.3 - fl, -0.9, -0.3);
        p.headX = -0.55;
      }
      p.fists = false;
      return p;
    }
    case 'bedheavy': {
      const p = bedBody(0.18, time);
      const tr = Math.sin(time * 33) * 0.008 + Math.sin(time * 21) * 0.005;
      reachR(p, [-0.07, 0.8 + tr, 0.4], 0.33, [0.6, -1, -0.4]);
      reachL(p, [0.07, 0.8 - tr, 0.4], 0.33, [0.6, -1, -0.4]);
      p.headX = 0.45;
      p.torsoX += tr * 0.5;
      p.chest = 0.3 + 0.2 * Math.sin(time * 4);
      return p;
    }
    case 'bedswipe': {
      const p = bedBody(0.04, time);
      reachL(p, [PHONE_SIT[0] + 0.03, PHONE_SIT[1] - 0.02, PHONE_SIT[2]], 0.33, [0.6, -1, -0.4]);
      const ph = time * 13;
      const sw = Math.sin(ph);
      reachR(p, [PHONE_SIT[0] - 0.045 * sw, PHONE_SIT[1] + 0.035 + 0.012 * Math.abs(Math.cos(ph)), PHONE_SIT[2] - 0.03 + 0.02 * Math.cos(ph * 0.5)], 0.36, [0.6, -1, -0.4]);
      p.headX = 0.42 + 0.03 * Math.sin(time * 5);
      p.headY = 0.06 * sw;
      p.torsoY = 0.03 * sw;
      p.fists = false;
      return p;
    }
    case 'bedrelax': {
      const lean = -0.72;
      const k = easeInOut(clamp(time / 0.7));
      const p = bedBody(0.04 + (lean - 0.04) * k, time);
      const q = {...p};
      behindHead(q, lean, -1);
      behindHead(q, lean, 1);
      const b0 = bedBody(0.04, time);
      handsLap(b0, 0.04);
      p.armR = mixLimb(b0.armR, q.armR, k);
      p.armL = mixLimb(b0.armL, q.armL, k);
      p.foreZ = q.foreZ * k;
      p.foreZL = q.foreZL * k;
      p.headX = 0.1 + 0.05 * Math.sin(time * 1.2);
      p.headY = 0.12 * Math.sin(time * 0.7) * k;
      p.legR = L3(-1.45, -0.04, 0.35 * k);
      return p;
    }
  }
  return null;
};

/**
 * Spezial „Legostein“ (comichaft, harmlos; Details in legoPose):
 *  - brickjump:     katapultiert sich vor Schmerz in die Luft (Höhe über y der Zeitpunkte): rechtes Bein angezogen, Arme wild nach oben, Mund offen
 *  - ropewrap:      steht, beugt sich vor, wickelt mit beiden Händen ein dickes rotes Seil um den rechten Oberschenkel (Seil über Wert `redrope`)
 *  - scissorshow:   hält die Riesen-Schere mit beiden Händen senkrecht vor sich (Griffe bei LEGO.sciShow), Schere am Drehpunkt LEGO.sciShowPivot
 *  - scissorsaim:   leicht in der Hocke, Schere mit beiden Händen schräg nach vorn unten (weit vor dem Körper), Griffe bei LEGO.sciAim
 *  - scissorsproud: Schere locker auf der rechten Schulter (Griff LEGO.sciProud), linker Daumen hoch, nickt zufrieden
 *  - tubcarry:      geht und trägt die Spielzeug-Kiste an den Seitengriffen vor dem Bauch (Griffe bei LEGO.tub, ± LEGO.tubHX)
 *  - tubpour:       hebt die Kiste (0–0,7 s) und kippt sie nach vorn aus (0,7–1,4 s) – Kiste: tubPour(t) liefert Höhe/Abstand/Neigung
 *  - fakir:         steht ganz entspannt, Handflächen vor der Brust aneinander, wiegt sich leicht, Kopf leicht erhoben
 *  - zipride:       hängt an der Seilrutsche: Hände oben an der Griffstange (LEGO.zipHands), zieht ab 0,15 s die Beine an (Knie hoch)
 */
export const LEGO = {
  sciShow: [0.075, 1.2, 0.42] as P3,
  sciShowPivot: [0, 1.36, 0.478] as P3,
  sciAim: [0.075, 0.95, 0.42] as P3,
  sciProud: [-0.3, 1.28, 0.16] as P3,
  tub: [0, 0.95, 0.45] as P3,
  tubHX: 0.4,
  zipHands: [0.17, 1.95, 0.03] as P3,
};
/** Kiste beim Auskippen: Mitte der Griff-Achse (y, z im Dummy-System) + Neigung in Grad */
export const tubPour = (t: number) => {
  const k1 = easeInOut(clamp(t / 0.7));
  const k2 = easeInOut(clamp((t - 0.7) / 0.7));
  return {y: LEGO.tub[1] + 0.32 * k1, z: LEGO.tub[2] + 0.1 * k1, tilt: 110 * k2};
};
const legoPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  const restR: P3 = [-0.22, 0.92, 0.08];
  const restLL: P3 = [0.22, 0.92, 0.08];
  switch (motion) {
    case 'brickjump': {
      const p = base();
      const k = easeInOut(clamp(time / 0.18));
      const fl = Math.sin(time * 19);
      p.legR = L3(-1.25 * k, -0.12, 2.0 * k);
      p.legL = L3(0.12 * k + 0.08 * Math.sin(time * 13), 0.1 * k, 0.25 * k);
      p.armL = L3(-0.6 * k + 0.35 * fl * k, 2.3 * k, -0.35);
      p.armR = L3(-0.6 * k - 0.35 * fl * k, -2.3 * k, -0.35);
      p.torsoX = -0.18 * k + 0.04 * Math.sin(time * 23);
      p.torsoZ = 0.06 * Math.sin(time * 17) * k;
      p.headX = -0.45 * k;
      p.mouthO = k;
      return p;
    }
    case 'ropewrap': {
      const p = base();
      const k = easeInOut(clamp(time / 0.4));
      p.legR = L3(-0.22 * k, -0.06, 0.18 * k);
      p.legL = L3(0.08 * k, 0.05, 0.08 * k);
      p.hipY = 0.98 - 0.03 * k;
      p.torsoX = 0.55 * k;
      p.headX = 0.45 * k;
      const ph = time * 6.5;
      const b = (Math.PI / 2) * (0.5 + 0.5 * Math.sin(ph));
      const g = (Math.PI / 2) * (0.5 + 0.5 * Math.sin(ph + Math.PI));
      const R: P3 = [-0.105 - 0.19 * Math.cos(b), 0.68, 0.06 + 0.19 * Math.sin(b)];
      const Lh: P3 = [-0.105 + 0.19 * Math.cos(g), 0.64, 0.06 + 0.19 * Math.sin(g)];
      reachR(p, lerp3t(restR, R, k), 0.33, [0.6, 0.2, 1]);
      reachL(p, lerp3t(restLL, Lh, k), 0.33, [0.6, 0.2, 1]);
      p.fists = true;
      return p;
    }
    case 'scissorshow': {
      const p = base();
      const k = easeInOut(clamp(time / 0.35));
      const [x, y, z] = LEGO.sciShow;
      reachR(p, lerp3t(restR, [-x, y, z], k), 0.33, [0.6, -1, -0.4]);
      reachL(p, lerp3t(restLL, [x, y, z], k), 0.33, [0.6, -1, -0.4]);
      p.fists = true;
      p.torsoX = -0.05 * k + breathe;
      p.headX = -0.12 * k;
      p.legL = L3(-0.05, 0.1, 0.05);
      p.legR = L3(0.08, -0.1, 0.05);
      return p;
    }
    case 'scissorsaim': {
      const p = base();
      const k = easeInOut(clamp(time / 0.5));
      p.hipY = 0.98 - 0.08 * k;
      p.legR = L3(-0.42 * k, -0.08, 0.5 * k);
      p.legL = L3(0.2 * k, 0.08, 0.35 * k);
      p.torsoX = 0.3 * k + Math.sin(time * 3) * 0.015;
      p.headX = 0.35 * k;
      const [x, y, z] = LEGO.sciAim;
      reachR(p, lerp3t(restR, [-x, y, z], k), 0.33, [0.6, -1, -0.4]);
      reachL(p, lerp3t(restLL, [x, y, z], k), 0.33, [0.6, -1, -0.4]);
      p.fists = true;
      return p;
    }
    case 'scissorsproud': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      reachR(p, lerp3t(restR, LEGO.sciProud, k), 0.33, [-0.4, -1, -0.4]);
      reachL(p, lerp3t(restLL, [0.2, 1.3, 0.3], k), 0.33, [0.8, -0.2, -0.8]);
      p.fists = true;
      p.torsoX = -0.06 * k + breathe;
      p.headX = -0.06 + 0.07 * Math.sin(Math.max(0, time - 0.5) * 5) * k;
      p.headY = 0.15 * k;
      p.legL = L3(-0.06, 0.1, 0.05);
      p.legR = L3(0.06, -0.1, 0.05);
      return p;
    }
    case 'tubcarry':
    case 'tubpour': {
      const w = dummyPose(motion === 'tubcarry' ? 'walk' : 'stand', time, speed * 0.8);
      const p = base();
      p.legL = w.legL;
      p.legR = w.legR;
      p.hipY = w.hipY - 0.02;
      const c = motion === 'tubpour' ? tubPour(time) : {y: LEGO.tub[1], z: LEGO.tub[2], tilt: 0};
      reachR(p, [-LEGO.tubHX, c.y, c.z], 0.33, [-1, -0.6, -0.2]);
      reachL(p, [LEGO.tubHX, c.y, c.z], 0.33, [1, -0.6, -0.2]);
      p.torsoX = -0.08 + (motion === 'tubpour' ? -0.06 * easeInOut(clamp(time / 0.7)) : 0);
      p.headX = 0.15;
      p.fists = true;
      return p;
    }
    case 'fakir': {
      const p = base();
      const k = easeInOut(clamp(time / 0.6));
      const sw = Math.sin(time * 1.4);
      reachR(p, lerp3t(restR, [-0.035, 1.25, 0.24], k), 0.33, [-1, -0.4, -0.3]);
      reachL(p, lerp3t(restLL, [0.035, 1.25, 0.24], k), 0.33, [1, -0.4, -0.3]);
      p.fists = false;
      p.torsoZ = 0.03 * sw * k;
      p.torsoX = -0.03 + breathe;
      p.headX = -0.18 * k;
      p.headY = 0.08 * sw * k;
      p.legL = L3(-0.03, 0.12, 0.04);
      p.legR = L3(0.03, -0.12, 0.04);
      return p;
    }
    case 'zipride': {
      const p = base();
      const k = easeInOut(clamp((time - 0.15) / 0.45));
      const [x, y, z] = LEGO.zipHands;
      reachR(p, [-x, y, z], 0.33, [-1, 0.2, -0.3]);
      reachL(p, [x, y, z], 0.33, [1, 0.2, -0.3]);
      p.fists = true;
      const kick = Math.sin(time * 5) * 0.08 * k;
      p.legL = L3(-1.65 * k + kick, 0.12, 1.75 * k);
      p.legR = L3(-1.65 * k - kick, -0.12, 1.75 * k);
      p.torsoX = -0.05 * k;
      p.headX = -0.1 + 0.1 * k;
      p.mouthO = 0.0;
      return p;
    }
  }
  return null;
};

/**
 * Spezial „Nachbar brennt“ (comichaft, harmlos; Details in brandPose):
 *  - pushup:     Liegestütze im Zeitraffer (ein Zyklus 0,42 s). Füße am Ursprung, Körper liegt schräg nach vorn (+z), Hände am Boden
 *                bei BRAND.pushHands (z ≈ 1,36 m vor den Füßen) – also die Figur auf die Fußposition setzen.
 *  - hoseroll:   geht gebückt und schiebt mit beiden Händen eine Schlauchrolle vor sich her (Rollen-Mitte BRAND.hoseAhead vor den Füßen).
 *  - marshwalk / marshstand: geht / steht mit der Marshmallow-Tüte in der linken Hand.
 *  - handout:    Tüte links, rechte Hand reicht einen Marshmallow-Stock schräg nach vorn oben, kleiner Diener.
 *  - roast:      hält entspannt einen extralangen Marshmallow-Stock (rechts) nach vorn ins Warme (Neigung BRAND.roastPitch), linke Hand
 *                in der Hüfte, dreht den Stock leicht – Röstgrad über Wert "toast".
 */
export const BRAND = {pushHands: 1.36, hoseAhead: 0.72, roastPitch: 0.2, stickLen: 3.1, roastHand: [-0.2, 1.14, 0.44] as P3};
const brandPose = (motion: Motion, time: number, speed: number): DummyPose | null => {
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'pushup': {
      const p = base();
      const cyc = 0.42;
      const dn = 0.5 - 0.5 * Math.cos(((time % cyc) / cyc) * Math.PI * 2);
      p.pitch = 1.13 + 0.19 * dn;
      p.hipY = 0.98;
      p.legL = L3(0, 0.06, 0);
      p.legR = L3(0, -0.06, 0);
      reachR(p, [-0.27, 0.05, BRAND.pushHands], 0.33, [0.9, -0.4, 0.2]);
      reachL(p, [0.27, 0.05, BRAND.pushHands], 0.33, [0.9, -0.4, 0.2]);
      p.headX = -0.45;
      p.fists = false;
      return p;
    }
    case 'hoseroll': {
      const w = dummyPose('walk', time, speed);
      const p = base();
      p.legL = w.legL;
      p.legR = w.legR;
      p.hipY = w.hipY - 0.04;
      p.torsoX = 0.95;
      p.headX = -0.55;
      const r = 0.3;
      const bob = Math.sin(time * 7) * 0.015;
      reachR(p, [-0.11, 2 * r + bob, BRAND.hoseAhead - 0.2], 0.33, [-0.6, -0.4, -0.6]);
      reachL(p, [0.11, 2 * r - bob, BRAND.hoseAhead - 0.2], 0.33, [-0.6, -0.4, -0.6]);
      p.fists = false;
      return p;
    }
    case 'marshwalk':
    case 'marshstand': {
      const w = dummyPose(motion === 'marshwalk' ? 'walk' : 'stand', time, speed);
      const p = {...w};
      reachL(p, [0.3, 0.86, 0.12], 0.33);
      p.itemL = 'marshbag';
      p.fists = true;
      return p;
    }
    case 'handout': {
      const p = base();
      const k = easeInOut(clamp(time / 0.3));
      reachL(p, [0.3, 0.86, 0.12], 0.33);
      p.itemL = 'marshbag';
      reachR(p, [-0.16, 1.18 + 0.08 * k, 0.32 + 0.24 * k], 0.33, [0.4, -1, -0.5]);
      p.item = 'marshstick';
      p.stickPitch = 1.05;
      p.torsoX = 0.12 * k + breathe;
      p.headX = 0.18 * k;
      p.fists = true;
      p.legL = L3(-0.05, 0.08, 0.05);
      p.legR = L3(0.08, -0.08, 0.05);
      return p;
    }
    case 'roast': {
      const p = base();
      const k = easeInOut(clamp(time / 0.45));
      const [x, y, z] = BRAND.roastHand;
      reachR(p, lerp3t([-0.22, 0.92, 0.08], [x, y + Math.sin(time * 1.3) * 0.015, z], k), 0.33, [0.4, -1, -0.5]);
      reachL(p, lerp3t([0.22, 0.92, 0.08], [0.3, 0.98, -0.05], k), 0.33, [1, -0.2, -0.6]);
      p.item = 'marshstick';
      p.stickPitch = BRAND.roastPitch + Math.sin(time * 1.7) * 0.02;
      p.foreZ += Math.sin(time * 2.4) * 0.15;
      p.fists = true;
      p.torsoX = -0.04 + breathe;
      p.torsoY = 0.05 * Math.sin(time * 0.9);
      p.headX = -0.04;
      p.headY = 0.12 * Math.sin(time * 0.7);
      p.legL = L3(-0.04, 0.1, 0.04);
      p.legR = L3(0.05, -0.1, 0.04);
      return p;
    }
  }
  return null;
};

export const dummyPose = (motion: Motion, time: number, speed: number): DummyPose => {
  const g = brandPose(motion, time, speed) ?? legoPose(motion, time, speed) ?? handyPose(motion, time) ?? muellPose(motion, time, speed) ?? cookiePose(motion, time) ?? usbPose(motion, time) ?? doorPose(motion, time) ?? blackHolePose(motion, time) ?? kleckerPose(motion, time) ?? fishPose(motion, time, speed) ?? pigeonPose(motion, time) ?? gamePose(motion, time) ?? waschPose(motion, time, speed) ?? chefPose(motion, time) ?? hausPose(motion, time) ?? spuelePose(motion, time) ?? gardenPose(motion, time, speed) ?? moatPose(motion, time, speed) ?? firstAidPose(motion, time, speed) ?? firePose(motion, time, speed) ?? stromPose(motion, time) ?? zahnPose(motion, time) ?? tabPose(motion, time) ?? panicPose(motion, time) ?? magnetPose(motion, time) ?? stationPose(motion, time, speed) ?? pistolPose(motion, time) ?? geldPose(motion, time, speed) ?? platformPose(motion, time, speed) ?? spritzePose(motion, time, speed) ?? weckerPose(motion, time) ?? nachbarPose(motion, time, speed) ?? wgPose(motion, time, speed) ?? paketPose(motion, time, speed) ?? bahnPose(motion, time, speed) ?? truckPose(motion, time, speed);
  if (g) return g;
  const p = base();
  const breathe = Math.sin(time * 2.2) * 0.012;
  switch (motion) {
    case 'stand':
    case 'alert':
    case 'sniff': {
      p.torsoX = 0.02 + breathe;
      p.headX = breathe * 2;
      break;
    }
    case 'walk': {
      const ph = time * TAU * Math.max(0.8, speed * 0.62);
      const s = Math.sin(ph);
      p.legL.sx = -0.42 * s;
      p.legR.sx = 0.42 * s;
      p.legL.bend = 0.5 * Math.max(0, Math.sin(ph + 1.2));
      p.legR.bend = 0.5 * Math.max(0, Math.sin(ph + 1.2 + Math.PI));
      p.armL.sx = 0.35 * s;
      p.armR.sx = -0.35 * s;
      p.armL.bend = p.armR.bend = -0.3;
      p.hipY = 0.98 - 0.03 * Math.abs(Math.cos(ph));
      p.torsoX = 0.05;
      p.torsoY = 0.06 * s;
      break;
    }
    case 'run': {
      const ph = time * TAU * Math.max(1.2, Math.min(1.7, speed * 0.42));
      const s = Math.sin(ph);
      p.legL.sx = -0.95 * s;
      p.legR.sx = 0.95 * s;
      p.legL.bend = 0.3 + 1.2 * Math.max(0, Math.sin(ph + 1.0));
      p.legR.bend = 0.3 + 1.2 * Math.max(0, Math.sin(ph + 1.0 + Math.PI));
      p.armL.sx = 0.85 * s;
      p.armR.sx = -0.85 * s;
      p.armL.bend = p.armR.bend = -1.45;
      p.armL.sz = 0.15;
      p.armR.sz = -0.15;
      p.hipY = 0.93 + 0.07 * Math.abs(Math.sin(ph));
      p.torsoX = 0.3;
      p.torsoY = 0.12 * s;
      p.headX = -0.15;
      break;
    }
    case 'climb': {
      const ph = time * TAU * 0.7;
      const s = Math.sin(ph);
      p.armL.sx = -2.7 + 0.45 * s;
      p.armR.sx = -2.7 - 0.45 * s;
      p.armL.sz = 0.25;
      p.armR.sz = -0.25;
      p.armL.bend = -0.5 - 0.4 * Math.max(0, s);
      p.armR.bend = -0.5 - 0.4 * Math.max(0, -s);
      p.legL.sx = -0.75 - 0.45 * s;
      p.legR.sx = -0.75 + 0.45 * s;
      p.legL.bend = 1.1 + 0.4 * s;
      p.legR.bend = 1.1 - 0.4 * s;
      p.legL.sz = 0.25;
      p.legR.sz = -0.25;
      p.torsoX = 0.12;
      p.headX = -0.45;
      break;
    }
    case 'backstep':
    case 'sidestep': {
      const ph = time * TAU * 0.55;
      const s = Math.sin(ph);
      const side = motion === 'sidestep';
      p.legL.sx = side ? 0.08 * s : 0.25 * s;
      p.legR.sx = side ? -0.08 * s : -0.25 * s;
      p.legL.sz = side ? 0.03 + 0.2 * Math.max(0, s) : 0.03;
      p.legR.sz = side ? -0.03 - 0.2 * Math.max(0, -s) : -0.03;
      p.legL.bend = 0.25 * Math.max(0, s);
      p.legR.bend = 0.25 * Math.max(0, -s);
      p.hipY = 0.97 - 0.02 * Math.abs(s);
      // Hände beschwichtigend vor dem Körper
      p.armL.sx = p.armR.sx = -0.75;
      p.armL.sz = 0.25;
      p.armR.sz = -0.25;
      p.armL.bend = p.armR.bend = -0.85;
      p.torsoX = -0.03;
      break;
    }
    case 'calm': {
      const k = easeInOut(clamp(time / 0.6));
      p.armL.sx = p.armR.sx = -0.8 * k;
      p.armL.sz = 0.1 + 0.18 * k;
      p.armR.sz = -0.1 - 0.18 * k;
      p.armL.bend = p.armR.bend = -0.15 - 0.75 * k;
      p.armL.sx += Math.sin(time * 3) * 0.05 * k;
      p.armR.sx -= Math.sin(time * 3) * 0.05 * k;
      p.torsoX = -0.03 + breathe;
      p.headX = Math.sin(time * 2.4) * 0.05;
      break;
    }
    case 'stumble': {
      const k = easeInOut(clamp(time / 0.7));
      const ph = time * TAU * 1.6;
      p.pitch = 0.55 * k;
      p.hipY = 0.95 - 0.35 * k;
      p.torsoX = 0.25 + 0.2 * k;
      p.legL.sx = -0.9 * k;
      p.legL.bend = 1.5 * k;
      p.legR.sx = 0.7 * k;
      p.legR.bend = 0.6 * k;
      p.armL.sx = -1.4 * k + Math.sin(ph) * 0.4 * (1 - k * 0.6);
      p.armR.sx = -1.2 * k - Math.sin(ph) * 0.4 * (1 - k * 0.6);
      p.armL.sz = 0.5 * k;
      p.armR.sz = -0.5 * k;
      p.armL.bend = p.armR.bend = -0.3;
      p.headX = -0.4 * k;
      break;
    }
    case 'flinch': {
      // gebissen: kurz hochzucken, rechtes Bein hochreißen, dann Blick zur Wade
      const jolt = time < 0.12 ? easeInOut(time / 0.12) : 1 - easeInOut(clamp((time - 0.12) / 0.45));
      const look = easeInOut(clamp((time - 0.35) / 0.6));
      const shake = Math.sin(time * 38) * 0.04 * Math.max(0, 1 - time / 0.6);
      p.hipY = 0.98 + 0.05 * jolt;
      p.torsoX = -0.18 * jolt + 0.42 * look + shake;
      p.torsoY = -0.45 * look;
      p.headX = -0.3 * jolt + 0.55 * look;
      p.headY = -0.35 * look;
      p.legR = {sx: -0.75 * jolt + 0.35 * look, sz: -0.05 - 0.1 * look, bend: 1.4 * jolt + 0.9 * look};
      p.legL = {sx: 0.1 * jolt - 0.12 * look, sz: 0.06, bend: 0.15 * jolt + 0.2 * look};
      p.armL = {sx: -0.6 * jolt - 0.3 * look, sz: 0.1 + 0.8 * jolt + 0.15 * look, bend: -0.6 * jolt - 0.4 * look};
      p.armR = {sx: -0.6 * jolt + 0.35 * look, sz: -0.1 - 0.8 * jolt - 0.15 * look, bend: -0.6 * jolt - 0.3 * look};
      break;
    }
    case 'hurt':
      // steht, schaut besorgt zur Wade (Haltung nach dem Zusammenzucken, ohne Zucken)
      return dummyPose('flinch', 3 + time, speed);
    case 'sitdown': {
      // stehen → Hocke → sitzen (ca. 1,2 s), danach ruhig sitzen
      if (time < 0.55) return mix(p, squat(), easeInOut(time / 0.55));
      if (time < 1.2) return mix(squat(), restSit(time), easeInOut((time - 0.55) / 0.65));
      return restSit(time);
    }
    case 'sit':
      return restSit(time);
    case 'phone': {
      // ruhig sitzen, Handy mit rechts am Ohr
      const q = restSit(time);
      const k = easeInOut(clamp(time / 0.6));
      const target: Limb = {sx: -2.0, sz: 0.3, bend: -2.3};
      q.armR = {
        sx: lerpN(q.armR.sx, target.sx, k),
        sz: lerpN(q.armR.sz, target.sz, k),
        bend: lerpN(q.armR.bend, target.bend, k),
      };
      q.headY = 0.12 * k;
      q.headX = 0.08 * k + Math.sin(time * 1.7) * 0.02;
      q.torsoZ = -0.04 * k;
      q.phone = k > 0.15;
      return q;
    }
    case 'suck': {
      // sitzt, zieht das rechte Bein heran und beugt sich zur Wade
      const q = seated(time);
      const k = easeInOut(clamp(time / 0.8));
      const bob = Math.sin(time * 5) * 0.06 * clamp((time - 0.8) / 0.3);
      const target = seated(time);
      target.legR = {sx: -2.25, sz: -0.4, bend: 2.3};
      target.torsoX = 1.0 + bob;
      target.torsoY = -0.3;
      target.torsoZ = -0.15;
      target.headX = 0.75 + bob * 0.8;
      target.headY = -0.25;
      target.armR = {sx: -0.9, sz: -0.25, bend: -0.9};
      target.armL = {sx: -1.15, sz: -0.45, bend: -0.7};
      return mix(q, target, k);
    }
    case 'tourniquet': {
      // sitzt, wickelt ein Band um den rechten Oberschenkel und zieht es fest
      const q = seated(time);
      const k = easeInOut(clamp(time / 0.6));
      const wrap = clamp((time - 0.6) / 2.2); // Wickeln
      const pull = easeInOut(clamp((time - 2.9) / 0.4)); // Festziehen
      const ph = time * TAU * 1.3;
      const circ = wrap > 0 && wrap < 1 ? 1 : 0;
      const target = seated(time);
      target.torsoX = 0.62;
      target.torsoY = -0.22;
      target.headX = 0.45;
      target.headY = -0.15;
      target.armR = {sx: -1.0 + 0.25 * Math.sin(ph) * circ, sz: -0.05 - 0.15 * pull, bend: -0.6 - 0.35 * Math.cos(ph) * circ};
      target.armL = {
        sx: -1.0 - 0.25 * Math.sin(ph) * circ,
        sz: -0.28 + 0.4 * pull,
        bend: -0.6 + 0.35 * Math.cos(ph) * circ - 0.3 * pull,
      };
      target.band = wrap;
      const out = mix(q, target, k);
      out.band = wrap;
      return out;
    }
    case 'buckled': {
      // angeschnallt sitzen, Hände am Lenkrad (kleine Lenkbewegung)
      const q = carSeat(time);
      const steer = Math.sin(time * 0.8) * 0.04;
      q.armL.sx += steer;
      q.armR.sx -= steer;
      q.headY = Math.sin(time * 0.6) * 0.1;
      return q;
    }
    case 'wait': {
      // angeschnallt, ganz ruhig sitzen und warten
      const q = lapArms(carSeat(time));
      q.headX = 0.22;
      q.headY = Math.sin(time * 0.45) * 0.12;
      return q;
    }
    case 'unbuckle': {
      // rechte Hand zum Gurtschloss (rechte Hüfte), drücken, Gurt rollt sich auf, Hand zurück
      const start = carSeat(time);
      const reach = carSeat(time);
      reach.armR = {sx: -0.3, sz: 0.16, bend: -1.05 + Math.sin(clamp((time - 0.45) / 0.2) * Math.PI) * 0.12};
      reach.torsoY = -0.18;
      reach.torsoX = -0.05;
      reach.headX = 0.5;
      reach.headY = -0.35;
      const end = lapArms(carSeat(time));
      end.belt = 0;
      let q: DummyPose;
      if (time < 0.45) q = mix(start, reach, easeInOut(time / 0.45));
      else if (time < 1.1) q = reach;
      else q = mix(reach, end, easeInOut(clamp((time - 1.1) / 0.5)));
      q.belt = 1 - easeInOut(clamp((time - 0.6) / 0.5));
      return q;
    }
    case 'button': {
      // linke Hand zum Fensterheber an der Tür, Knopf gedrückt halten, Blick zum Fenster
      const q = lapArms(carSeat(time));
      q.belt = 0;
      const k = easeInOut(clamp(time / 0.5));
      const press = Math.sin(time * 9) * 0.04 * clamp((time - 0.5) / 0.2);
      const target: Limb = {sx: -0.45, sz: -0.02, bend: -1.15 + press};
      q.armL = {sx: lerpN(q.armL.sx, target.sx, k), sz: lerpN(q.armL.sz, target.sz, k), bend: lerpN(q.armL.bend, target.bend, k)};
      q.torsoY = 0.18 * k;
      q.torsoZ = -0.05 * k;
      q.headY = 0.65 * k;
      q.headX = 0.1;
      return q;
    }
    case 'pushdoor': {
      // angeschnallt, stemmt sich mit aller Kraft gegen die Fahrertür (links, +x)
      const q = carSeat(time);
      const k = easeInOut(clamp(time / 0.5));
      const push = 0.5 + 0.5 * Math.sin(time * 3.4);
      const shake = Math.sin(time * 31) * 0.025 * k;
      const target = carSeat(time);
      target.torsoZ = -0.1 - 0.04 * push + shake;
      target.torsoY = 0.42;
      target.torsoX = -0.05;
      target.headY = 0.5;
      target.headX = 0.2 + shake;
      // Hände oben an der Tür (Fensterkante), damit man das Drücken durchs Fenster sieht
      target.armL = {sx: -0.95, sz: -0.04, bend: -1.15 + 0.15 * push};
      target.armR = {sx: -1.5, sz: 0.5 + 0.05 * push, bend: -0.45 + 0.15 * push};
      target.legL = {sx: -1.6, sz: 0.2, bend: 0.5};
      return mix(q, target, k);
    }
    case 'climbout': {
      // durchs Fenster klettern: auf den Sitz knien, Oberkörper flach hinaus, Arme greifen nach vorn,
      // Beine strecken sich nach hinten. Ca. 2,2 s, Weg über die Zeitpunkte (attach "car").
      const u = clamp(time / 2.6);
      const q = base();
      const ph = time * TAU * 0.9;
      const s = Math.sin(ph);
      const kneel = easeInOut(clamp(u / 0.3));
      const out = easeInOut(clamp((u - 0.3) / 0.7));
      q.hipY = lerpN(0.56, 0.62, kneel) + 0.3 * out;
      q.torsoX = lerpN(0.4, 1.05, kneel) + 0.4 * out;
      q.headX = -0.6;
      q.armL = {sx: -2.7 + 0.3 * s, sz: 0.12, bend: -0.3 - 0.3 * Math.max(0, s)};
      q.armR = {sx: -2.7 - 0.3 * s, sz: -0.12, bend: -0.3 - 0.3 * Math.max(0, -s)};
      const legSx = lerpN(lerpN(-1.7, 0.2, kneel), 1.15, out);
      const legBend = lerpN(lerpN(0.7, 1.7, kneel), 0.35, out);
      q.legL = {sx: legSx + 0.15 * s * out, sz: 0.08, bend: legBend};
      q.legR = {sx: legSx - 0.15 * s * out, sz: -0.08, bend: legBend};
      return q;
    }
    case 'swim': {
      // Brustschwimmen an der Oberfläche: Körper liegt flach, Kopf über Wasser
      const q = base();
      const ph = (time / 1.3) % 1;
      const pull = Math.sin(ph * Math.PI * 2);
      const open = Math.max(0, Math.sin(ph * Math.PI * 2));
      q.pitch = 1.38;
      q.hipY = 0.98;
      q.torsoX = -0.28;
      q.headX = -0.85;
      q.armL = {sx: -2.75 + 0.75 * open, sz: 0.25 + 0.9 * open, bend: -0.2 - 0.9 * Math.max(0, -pull)};
      q.armR = {sx: -2.75 + 0.75 * open, sz: -0.25 - 0.9 * open, bend: -0.2 - 0.9 * Math.max(0, -pull)};
      const kick = Math.max(0, Math.sin(ph * Math.PI * 2 + 2.2));
      q.legL = {sx: -0.35 * kick, sz: 0.08 + 0.35 * kick, bend: 1.5 * kick};
      q.legR = {sx: -0.35 * kick, sz: -0.08 - 0.35 * kick, bend: 1.5 * kick};
      return q;
    }
    case 'wade': {
      // barfuß durchs flache Wasser waten: langsame, hohe Schritte, Arme leicht zur Seite (Gleichgewicht)
      const ph = time * TAU * Math.max(0.6, speed * 0.75);
      const s = Math.sin(ph);
      p.legL.sx = -0.38 * s - 0.08;
      p.legR.sx = 0.38 * s - 0.08;
      p.legL.bend = 0.85 * Math.max(0, Math.sin(ph + 1.3));
      p.legR.bend = 0.85 * Math.max(0, Math.sin(ph + 1.3 + Math.PI));
      p.armL = {sx: 0.25 * s, sz: 0.38, bend: -0.35};
      p.armR = {sx: -0.25 * s, sz: -0.38, bend: -0.35};
      p.hipY = 0.97 - 0.03 * Math.abs(Math.cos(ph));
      p.torsoX = 0.1;
      p.torsoY = 0.05 * s;
      p.headX = 0.15;
      break;
    }
    case 'stepflinch': {
      // Schritt nach vorn (rechter Fuß setzt bei ca. 0,35 s auf), dann Zusammenzucken: Fuß hochreißen
      const u = clamp(time / 0.35);
      const step = {...p};
      step.legR = {sx: -0.36 * easeInOut(u), sz: -0.03, bend: 0.55 * Math.sin(Math.PI * u)};
      step.legL = {sx: 0.18 * easeInOut(u), sz: 0.03, bend: 0.1 * u};
      step.armL = {sx: -0.15 * u, sz: 0.3, bend: -0.3};
      step.armR = {sx: 0.15 * u, sz: -0.3, bend: -0.3};
      step.torsoX = 0.1;
      step.headX = 0.2;
      if (time < 0.38) return step;
      const tt = time - 0.38;
      const jolt = tt < 0.1 ? easeInOut(tt / 0.1) : 1 - 0.35 * easeInOut(clamp((tt - 0.1) / 0.5));
      const look = easeInOut(clamp((tt - 0.25) / 0.6));
      const shake = Math.sin(tt * 40) * 0.05 * Math.max(0, 1 - tt / 0.7);
      const q = base();
      q.hipY = 0.98 + 0.04 * jolt;
      q.legR = {sx: -0.55 * jolt + 0.35 * look, sz: -0.12, bend: 1.9 * jolt};
      q.legL = {sx: 0.05, sz: 0.06, bend: 0.12};
      q.torsoX = -0.2 * jolt * (1 - look) + 0.38 * look + shake;
      q.torsoY = -0.3 * look;
      q.headX = -0.3 * jolt * (1 - look) + 0.65 * look;
      q.headY = -0.3 * look;
      q.armL = {sx: -0.5 * jolt, sz: 0.25 + 1.0 * jolt - 0.3 * look, bend: -0.5};
      q.armR = {sx: -0.5 * jolt + 0.2 * look, sz: -0.25 - 1.0 * jolt + 0.3 * look, bend: -0.5};
      return mix(step, q, easeInOut(clamp(tt / 0.06)));
    }
    case 'hop': {
      // auf dem linken Bein hüpfen, rechter Fuß angezogen, Arme balancieren
      const ph = time * TAU * 1.9;
      const up = Math.max(0, Math.sin(ph));
      p.hipY = 0.93 + 0.12 * up;
      p.legL = {sx: -0.15 + 0.1 * up, sz: 0.03, bend: 0.35 * (1 - up)};
      p.legR = {sx: -0.35, sz: -0.1, bend: 1.75};
      p.armL = {sx: -0.3 + 0.2 * Math.sin(ph), sz: 0.75, bend: -0.4};
      p.armR = {sx: -0.3 - 0.2 * Math.sin(ph), sz: -0.75, bend: -0.4};
      p.torsoX = 0.18;
      p.torsoZ = 0.04 * Math.sin(ph * 0.5);
      p.headX = 0.25;
      break;
    }
    case 'holdfoot': {
      // sitzt, hält den Fuß und schaukelt vor Schmerz leicht vor und zurück
      const q = footHold(time);
      const rock = Math.sin(time * 3.2) * 0.07;
      q.torsoX += rock;
      q.headX += rock * 0.6;
      return q;
    }
    case 'ice': {
      // sitzt, drückt einen Eisbeutel auf den Fuß
      const q = footHold(time);
      const k = easeInOut(clamp(time / 0.6));
      q.armL = {sx: lerpN(-1.15, -1.0, k), sz: lerpN(-0.3, -0.42, k), bend: lerpN(-0.45, -0.75, k)};
      q.armR = {sx: -1.0, sz: 0.0, bend: -0.6};
      q.ice = true;
      q.torsoX += Math.sin(time * 2.6) * 0.04;
      return q;
    }
    case 'tweeze': {
      // sitzt, beugt sich zum Fuß, zupft mit der Pinzette (rechte Hand) vorsichtig Stachelreste heraus
      const q = footHold(time);
      const pull = Math.max(0, Math.sin(time * TAU * 0.9));
      q.torsoX = 0.62;
      q.headX = 0.55;
      q.armR = {sx: -1.0 + 0.18 * pull, sz: 0.12, bend: -0.75 + 0.35 * pull};
      q.armL = {sx: -1.1, sz: -0.38, bend: -0.5};
      q.tweezers = true;
      return q;
    }
    case 'testtemp': {
      // sitzt vor der Schüssel; rechter (gestochener) Fuß bleibt draußen,
      // linker Fuß tippt vorsichtig ins Wasser, zuckt kurz zurück, dann hinein
      const q = basinSit(time);
      q.legR = BESIDE_BASIN(-1);
      const hover: Limb = {sx: -2.05, sz: -0.14, bend: 1.75};
      const dip: Limb = {sx: -2.3, sz: -0.1, bend: 2.35};
      const mixL = (a: Limb, b: Limb, k: number): Limb => ({sx: lerpN(a.sx, b.sx, k), sz: lerpN(a.sz, b.sz, k), bend: lerpN(a.bend, b.bend, k)});
      let leg: Limb;
      if (time < 0.6) leg = mixL({sx: -1.5, sz: 0.1, bend: 0.05}, hover, easeInOut(time / 0.6));
      else if (time < 1.0) leg = mixL(hover, dip, easeInOut((time - 0.6) / 0.4));
      else if (time < 1.25) leg = mixL(dip, hover, easeInOut((time - 1.0) / 0.25));
      else leg = mixL(hover, dip, easeInOut(clamp((time - 1.6) / 0.6)));
      q.legL = leg;
      q.torsoX = 0.3;
      q.headX = 0.5;
      return q;
    }
    case 'footbath': {
      // sitzt, rechter Fuß im heißen Wasser; Schmerz lässt nach, Haltung entspannt sich
      const q = basinSit(time);
      const k = easeInOut(clamp(time / 0.8));
      const hover: Limb = {sx: -2.05, sz: -0.04, bend: 1.75};
      const inn = IN_BASIN(-1);
      q.legR = {sx: lerpN(hover.sx, inn.sx, k), sz: lerpN(hover.sz, inn.sz, k), bend: lerpN(hover.bend, inn.bend, k)};
      q.legL = BESIDE_BASIN(1);
      q.torsoX = lerpN(0.25, 0.0, clamp((time - 1) / 2)) + Math.sin(time * 1.8) * 0.012;
      q.headX = lerpN(0.45, 0.2, clamp((time - 1) / 2));
      return q;
    }
    case 'struggle': {
      // aufrecht im tiefen Wasser, paddelt mühsam, Kopf kaum über Wasser
      const ph = time * TAU * 0.9;
      const s = Math.sin(ph);
      p.hipY = 0.98 + 0.05 * Math.sin(ph + 0.6);
      p.armL = {sx: -1.2 + 0.35 * s, sz: 1.1 + 0.25 * Math.cos(ph), bend: -0.5 - 0.3 * Math.max(0, s)};
      p.armR = {sx: -1.2 - 0.35 * s, sz: -1.1 - 0.25 * Math.cos(ph), bend: -0.5 - 0.3 * Math.max(0, -s)};
      p.legL = {sx: -0.85 + 0.25 * s, sz: 0.15, bend: 1.5 + 0.3 * s};
      p.legR = {sx: -0.85 - 0.25 * s, sz: -0.15, bend: 1.5 - 0.3 * s};
      p.torsoX = 0.12;
      p.headX = -0.42 + 0.06 * s;
      break;
    }
    case 'wave': {
      const k = easeInOut(clamp(time / 0.5));
      p.armR.sz = -0.1 - 2.5 * k;
      p.armR.bend = -0.2;
      p.foreZ = (-0.4 + Math.sin(time * 9) * 0.45) * k;
      p.torsoZ = 0.04 * k;
      p.torsoX = breathe;
      break;
    }
  }
  return p;
};

/** Wie dummyPose, aber mit weichem Übergang von der vorigen Bewegung (nur Strand-Bewegungen, 0,45 s) */
export const dummyPoseBlended = (
  motion: Motion,
  time: number,
  speed: number,
  prev?: {motion: Motion; time: number},
): DummyPose => {
  const cur = dummyPose(motion, time, speed);
  const BLEND = 0.45;
  if (!prev || time >= BLEND) return cur;
  return mix(dummyPose(prev.motion, prev.time + time, 0), cur, easeInOut(time / BLEND));
};

// ---------- Bauteile ----------
/**
 * Uniform für Figuren mit Dummy-Körper (Bahnmitarbeiterin, Bundespolizist …): Farben für Jacke, Säume, Kragen, Hose,
 * Mütze (Schirmmütze) + Mützenband, optional Halstuch und Zopf. Ohne Logos und ohne echte Abzeichen.
 */
export type Uniform = {jacket: string; dark: string; collar: string; pants: string; cap: string; band: string; scarf?: string; hair?: string; trim?: string; /** Krawatte (Farbe) */ tie?: string; /** ohne Schirmmütze (z. B. Anzug) */ nocap?: boolean; noCap?: boolean; /** Bademantel: Jacke wird zum Mantel bis übers Knie, Gürtel in Kragenfarbe, keine Hose */ robe?: boolean; /** Hausschuhe (Farbe) statt Schuhen */ slippers?: string; /** Rennhelm (Farbe), z. B. Monstertruck-Fahrer */ helmet?: string; /** Feuerwehrhelm (Farbe), z. B. Feuerwehr-Ausbilder */ firehelmet?: string; /** schwarze Sonnenbrille (z. B. Regierungs-Dummy im Tauben-Video) */ shades?: boolean; /** Fliege (Farbe), z. B. Butler */ bowtie?: string; /** Handschuhe (Farbe) mit Stulpe, z. B. weiße Butler-Handschuhe */ gloveColor?: string; /** Frack-Schöße hinten (Butler) */ tails?: boolean};
const useMats = (color = YELLOW, coat = false, uni?: Uniform, pantsColor?: string) =>
  useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({color, roughness: 0.45, metalness: 0.05, flatShading: true}),
      joint: new THREE.MeshStandardMaterial({color: JOINT, roughness: 0.6, flatShading: true}),
      black: new THREE.MeshBasicMaterial({color: BLACK, side: THREE.DoubleSide}),
      yellow: new THREE.MeshBasicMaterial({color: '#ffd21a', side: THREE.DoubleSide}),
      bite: new THREE.MeshBasicMaterial({color: '#5a1a14', side: THREE.DoubleSide}),
      band: new THREE.MeshStandardMaterial({color: '#e9eef2', roughness: 0.8, flatShading: true}),
      belt: new THREE.MeshStandardMaterial({color: '#30353b', roughness: 0.85, flatShading: true}),
      sting: new THREE.MeshBasicMaterial({color: '#d0261c', side: THREE.DoubleSide}),
      ice: new THREE.MeshStandardMaterial({color: '#bfe9ff', roughness: 0.15, metalness: 0.05, transparent: true, opacity: 0.85, flatShading: true}),
      iceCube: new THREE.MeshStandardMaterial({color: '#f2fbff', roughness: 0.1, emissive: '#9fdcff', emissiveIntensity: 0.25, flatShading: true}),
      steel: new THREE.MeshStandardMaterial({color: '#d9dde2', roughness: 0.25, metalness: 0.8, flatShading: true}),
      painRed: new THREE.MeshBasicMaterial({color: '#ff2416', depthTest: false, transparent: true}),
      painCore: new THREE.MeshBasicMaterial({color: '#ffd23a', depthTest: false, transparent: true}),
      painGlow: new THREE.MeshBasicMaterial({color: '#ff2a1a', transparent: true, opacity: 0.4, depthWrite: false}),
      // ---- Kleidung (Winterjacke + lange Hose) ----
      jacket: new THREE.MeshStandardMaterial({color: uni ? uni.jacket : coat ? '#f4f6f8' : JACKET, roughness: 0.75, flatShading: true}),
      jacketDark: new THREE.MeshStandardMaterial({color: uni ? uni.dark : coat ? '#dfe5ea' : '#7e2219', roughness: 0.8, flatShading: true}),
      fur: new THREE.MeshStandardMaterial({color: uni ? uni.collar : coat ? '#f4f6f8' : '#e9e1d2', roughness: 1, flatShading: true}),
      pants: new THREE.MeshStandardMaterial({color: pantsColor ?? (uni ? uni.pants : PANTS), roughness: 0.95, flatShading: true}),
      reflect: new THREE.MeshStandardMaterial({color: uni ? (uni.trim ?? uni.jacket) : coat ? '#f4f6f8' : '#dfe6ea', roughness: 0.3, metalness: 0.2, flatShading: true}),
      cap: new THREE.MeshStandardMaterial({color: uni?.cap ?? '#222', roughness: 0.6, flatShading: true}),
      capBand: new THREE.MeshStandardMaterial({color: uni?.band ?? '#222', roughness: 0.5, flatShading: true}),
      visor: new THREE.MeshStandardMaterial({color: '#15171a', roughness: 0.3, flatShading: true}),
      scarf: new THREE.MeshStandardMaterial({color: uni?.scarf ?? '#c8102e', roughness: 0.8, flatShading: true, side: THREE.DoubleSide}),
      hair: new THREE.MeshStandardMaterial({color: uni?.hair ?? '#4a2f1f', roughness: 0.9, flatShading: true}),
      paintShoe: new THREE.MeshStandardMaterial({color: '#0e9a2a', roughness: 0.25, metalness: 0.1, flatShading: true}),
      paintDrip: new THREE.MeshStandardMaterial({color: '#2fe04a', roughness: 0.25, flatShading: true}),
    }),
    [color, coat, uni, pantsColor],
  );

type Mats = ReturnType<typeof useMats>;

/** Typische Crashtest-Markierung: Kreis in vier Viertel, schwarz/gelb im Wechsel */
const Marker = ({m, r, ...props}: {m: Mats; r: number} & ThreeElements['group']) => (
  <group {...props}>
    {[0, 1, 2, 3].map((i) => (
      <mesh key={i} material={i % 2 === 0 ? m.black : m.yellow}>
        <circleGeometry args={[r, 6, (i * Math.PI) / 2, Math.PI / 2]} />
      </mesh>
    ))}
    <mesh material={m.black} position={[0, 0, -0.001]}>
      <ringGeometry args={[r, r * 1.12, 20]} />
    </mesh>
  </group>
);

const Seg = ({
  m,
  len,
  r,
  r2,
}: {
  m: Mats;
  len: number;
  r: number;
  r2?: number;
}) => (
  <mesh material={m.body} position={[0, -len / 2, 0]} castShadow>
    <cylinderGeometry args={[r, r2 ?? r * 0.85, len, 8]} />
  </mesh>
);

const Joint = ({m, r}: {m: Mats; r: number}) => (
  <mesh material={m.joint} castShadow>
    <icosahedronGeometry args={[r, 1]} />
  </mesh>
);

const Arm = ({
  m,
  limb,
  side,
  foreZ = 0,
  phone = false,
  tweezers = false,
  ice = false,
  spade = false,
  smartphone = false,
  sleeve = 0,
  wound,
  glove = false,
  fist = false,
  rubber,
  muscle = 0,
}: {
  m: Mats;
  /** Cartoon-Muskeln 0 … 1 (Bizeps, Schulter, Unterarm wachsen) */
  muscle?: number;
  /** Gummihandschuh (Farbe) mit Stulpe statt nackter Hand */
  rubber?: string;
  /** geballte Faust (runder, Knöchel-Kante) */
  fist?: boolean;
  /** roter Boxhandschuh statt Hand */
  glove?: boolean;
  limb: Limb;
  side: 1 | -1;
  foreZ?: number;
  phone?: boolean;
  tweezers?: boolean;
  ice?: boolean;
  spade?: boolean;
  smartphone?: boolean;
  /** Jackenärmel: 1 = an, 0 = aus (dazwischen rutscht er Richtung Hand) */
  sleeve?: number;
  /** linker Unterarm: Bissstelle, Rötung, Pflaster, Kompresse */
  wound?: ArmWound;
}) => (
  <group position={[0.27 * side, 0.44, 0]} rotation={[limb.sx, 0, limb.sz]}>
    <Joint m={m} r={0.09} />
    <Seg m={m} len={0.3} r={0.08} />
    {muscle > 0.01 && (
      <>
        <mesh material={m.body} position={[0.01 * side, -0.02, 0]} scale={1 + 0.75 * muscle} castShadow>
          <icosahedronGeometry args={[0.1, 1]} />
        </mesh>
        <mesh material={m.body} position={[0, -0.15, 0.045 + 0.04 * muscle]} scale={[1 + 0.5 * muscle, 1 + 0.35 * muscle, 1 + 0.9 * muscle]} castShadow>
          <icosahedronGeometry args={[0.085, 1]} />
        </mesh>
      </>
    )}
    {sleeve > 0.5 && (
      <group position={[0, -(1 - sleeve) * 0.3, 0]}>
        <mesh material={m.jacket} position={[0, -0.13, 0]} castShadow>
          <cylinderGeometry args={[0.112, 0.1, 0.34, 8]} />
        </mesh>
      </group>
    )}
    <group position={[0, -0.31, 0]} rotation={[limb.bend, 0, foreZ]}>
      <Joint m={m} r={0.07} />
      <Seg m={m} len={0.27} r={0.07} r2={0.058} />
      {muscle > 0.01 && (
        <mesh material={m.body} position={[0, -0.09, 0]} scale={[1 + 0.45 * muscle, 1 + 0.2 * muscle, 1 + 0.45 * muscle]} castShadow>
          <icosahedronGeometry args={[0.075, 1]} />
        </mesh>
      )}
      {wound && <ForearmWound w={wound} />}
      {sleeve > 0.03 && (
        <group position={[0, -Math.min(1, 1 - sleeve) * 0.2, 0]}>
          <mesh material={m.jacket} position={[0, -0.12, 0]} castShadow>
            <cylinderGeometry args={[0.096, 0.088, 0.25, 8]} />
          </mesh>
          <mesh material={m.jacketDark} position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.04, 8]} />
          </mesh>
        </group>
      )}
      {glove ? (
        <group position={[0, -0.25, 0]}>
          <BoxingGlove s={0.95} />
        </group>
      ) : fist ? (
        <group position={[0, -0.31, 0]}>
          <mesh material={m.body} scale={[0.95, 0.9, 0.85]} castShadow>
            <icosahedronGeometry args={[0.075, 1]} />
          </mesh>
          <mesh material={m.joint} position={[0, -0.03, 0.045]} rotation={[0.5, 0, 0]}>
            <boxGeometry args={[0.11, 0.022, 0.03]} />
          </mesh>
        </group>
      ) : rubber ? (
        <group>
          <mesh position={[0, -0.235, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.062, 0.09, 8]} />
            <meshStandardMaterial color={rubber} roughness={0.25} flatShading />
          </mesh>
          <mesh position={[0, -0.32, 0.0]} scale={[0.85, 1.15, 0.65]} castShadow>
            <icosahedronGeometry args={[0.08, 0]} />
            <meshStandardMaterial color={rubber} roughness={0.25} flatShading />
          </mesh>
        </group>
      ) : (
        <mesh material={m.body} position={[0, -0.32, 0.0]} scale={[0.8, 1.1, 0.6]} castShadow>
          <icosahedronGeometry args={[0.08, 0]} />
        </mesh>
      )}
      {phone && (
        <group position={[0.045 * side, -0.33, 0.03]} rotation={[0.2, 0, 0]}>
          <mesh material={m.joint} castShadow>
            <boxGeometry args={[0.025, 0.16, 0.08]} />
          </mesh>
          <mesh position={[0.0135 * side, 0, 0]}>
            <boxGeometry args={[0.002, 0.13, 0.065]} />
            <meshBasicMaterial color="#7fd0ff" />
          </mesh>
        </group>
      )}
      {smartphone && (
        <group position={[0.04 * side, -0.33, 0.035]} rotation={[0.2, (side * Math.PI) / 2, 0]}>
          <Smartphone />
        </group>
      )}
      {tweezers && (
        <group position={[0, -0.38, 0.03]} rotation={[0.5, 0, 0]}>
          {[1, -1].map((k) => (
            <mesh key={k} material={m.steel} position={[k * 0.008, -0.05, 0]} rotation={[0, 0, k * 0.09]}>
              <boxGeometry args={[0.006, 0.12, 0.012]} />
            </mesh>
          ))}
        </group>
      )}
      {ice && (
        <group position={[0, -0.39, 0.02]}>
          <mesh material={m.ice} castShadow>
            <boxGeometry args={[0.15, 0.06, 0.11]} />
          </mesh>
          {[
            [-0.035, 0.0, -0.02],
            [0.03, 0.005, 0.025],
            [0.0, 0.01, 0.0],
          ].map((q, i) => (
            <mesh key={i} material={m.iceCube} position={q as [number, number, number]} rotation={[i, i * 0.7, 0]}>
              <boxGeometry args={[0.035, 0.035, 0.035]} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  </group>
);

/** Schmerz-Symbol: roter, gezackter Stern am Fuß, pulsiert. Bei pain > 1 leuchtet auch das Bein rot (Schmerz breitet sich aus). */
const PAIN_DIRS = (() => {
  const g = new THREE.IcosahedronGeometry(1, 0);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const seen: THREE.Vector3[] = [];
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i).normalize();
    if (!seen.some((o) => o.distanceTo(v) < 0.01)) seen.push(v);
  }
  return seen;
})();
const PainBurst = ({m, pain, time}: {m: Mats; pain: number; time: number}) => {
  const vis = clamp(pain * 3);
  const size = (0.07 + 0.05 * Math.min(pain, 2)) * vis * (1 + 0.14 * Math.sin(time * 9));
  const spin = time * 0.6;
  return (
    <group scale={size} rotation={[spin * 0.5, spin, 0]} renderOrder={20}>
      <mesh material={m.painCore} renderOrder={21}>
        <icosahedronGeometry args={[0.55, 0]} />
      </mesh>
      {PAIN_DIRS.map((d, i) => {
        const len = i % 2 ? 1.25 : 1.75;
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
        return (
          <mesh key={i} material={m.painRed} position={d.clone().multiplyScalar(0.35 + len / 2)} quaternion={q} renderOrder={20}>
            <coneGeometry args={[0.28, len, 4]} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Rotes Leuchten am Bein, wenn sich der Schmerz ausbreitet (pain 1 → 2) */
const PainGlow = ({m, amount, len, r, time, phase}: {m: Mats; amount: number; len: number; r: number; time: number; phase: number}) => {
  if (amount <= 0.01) return null;
  const pulse = 0.75 + 0.25 * Math.sin(time * 6 + phase);
  return (
    <mesh material={m.painGlow} position={[0, -len / 2, 0]} scale={[1, amount, 1]} renderOrder={19}>
      <cylinderGeometry args={[r * 1.35 * pulse + r * 0.1, r * 1.35 * pulse, len, 8]} />
    </mesh>
  );
};

/** Zwei kleine Bisspunkte an der Wade (außen hinten) – kein Blut, keine Wunde */
const BiteMarks = ({m, side}: {m: Mats; side: 1 | -1}) => {
  const ang = Math.atan2(0.75 * side, -0.66); // Richtung außen-hinten
  const r = 0.082;
  return (
    <group position={[Math.sin(ang) * r, -0.15, Math.cos(ang) * r]} rotation={[0, ang, 0]}>
      {[-1, 1].map((k) => (
        <mesh key={k} material={m.bite} position={[k * 0.022, 0, 0]}>
          <circleGeometry args={[0.011, 8]} />
        </mesh>
      ))}
    </group>
  );
};

/** Band um den Oberschenkel (wächst beim Wickeln von 0 auf 1) */
const Band = ({m, amount}: {m: Mats; amount: number}) => {
  const turns = [0, 1, 2].filter((i) => amount > i / 3);
  return (
    <group position={[0, -0.13, 0]}>
      {turns.map((i) => {
        const part = clamp(amount * 3 - i);
        return (
          <mesh key={i} material={m.band} position={[0, -i * 0.035, 0]} rotation={[Math.PI / 2, 0, i * 1.3]}>
            <torusGeometry args={[0.112 - i * 0.002, 0.018, 5, 14, Math.PI * 2 * Math.max(0.05, part)]} />
          </mesh>
        );
      })}
      {amount >= 1 && (
        <mesh material={m.band} position={[0.06, -0.06, 0.1]} rotation={[0.3, 0, 0.5]}>
          <boxGeometry args={[0.04, 0.13, 0.012]} />
        </mesh>
      )}
    </group>
  );
};

/** Dickes rotes Seil um den Oberschenkel (Spezial Legostein): 3 Windungen wachsen nacheinander, ab 1 große Schleife vorn – comichaft */
const RedRope = ({amount}: {amount: number}) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#e0261f', roughness: 0.75, flatShading: true}), []);
  const turns = [0, 1, 2].filter((i) => amount > i / 3.4);
  const bow = clamp((amount - 0.88) / 0.12);
  return (
    <group position={[0, -0.12, 0]}>
      {turns.map((i) => {
        const part = clamp(amount * 3.4 - i);
        return (
          <mesh key={i} material={mat} position={[0, -i * 0.05, 0]} rotation={[Math.PI / 2, 0, i * 1.1]}>
            <torusGeometry args={[0.13 - i * 0.004, 0.03, 6, 16, Math.PI * 2 * Math.max(0.05, part)]} />
          </mesh>
        );
      })}
      {bow > 0.01 && (
        <group position={[0, -0.05, 0.15]} scale={bow}>
          {[-1, 1].map((k) => (
            <mesh key={k} material={mat} position={[k * 0.075, 0.0, 0.01]} rotation={[0, 0, k * 0.35]} scale={[1, 0.65, 1]}>
              <torusGeometry args={[0.06, 0.022, 6, 12]} />
            </mesh>
          ))}
          <mesh material={mat}>
            <icosahedronGeometry args={[0.035, 0]} />
          </mesh>
          {[-1, 1].map((k) => (
            <mesh key={`e${k}`} material={mat} position={[k * 0.04, -0.09, 0.0]} rotation={[0, 0, k * 0.3]}>
              <cylinderGeometry args={[0.02, 0.02, 0.15, 6]} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/** Sicherheitsgurt: Schultergurt (linke Schulter → rechte Hüfte), rollt sich zur Schulter hin auf */
const ShoulderBelt = ({m, amount}: {m: Mats; amount: number}) => {
  if (amount <= 0.01) return null;
  const len = 0.62;
  return (
    <group position={[0.2, 0.56, 0.1]} rotation={[0.28, 0, -0.62]}>
      <mesh material={m.belt} position={[0, (-len * amount) / 2, 0.02]}>
        <boxGeometry args={[0.075, len * amount, 0.025]} />
      </mesh>
    </group>
  );
};

const Leg = ({
  m,
  limb,
  side,
  bite = false,
  band = 0,
  sting = false,
  pain = 0,
  barefoot = false,
  time = 0,
  pants = 0,
  paint = 0,
  slipper,
  redrope = 0,
}: {
  /** dickes rotes Seil um den Oberschenkel 0 … 1 */
  redrope?: number;
  /** Hausschuhe (Farbe, flauschig) statt Schuhen */
  slipper?: string;
  /** Schuhe mit grüner Farbe 0 … 1 */
  paint?: number;
  m: Mats;
  limb: Limb;
  side: 1 | -1;
  bite?: boolean;
  band?: number;
  sting?: boolean;
  pain?: number;
  barefoot?: boolean;
  time?: number;
  /** lange Hose: 1 = an, 0 = aus (dazwischen rutscht sie nach unten) */
  pants?: number;
}) => (
  <group position={[0.105 * side, -0.06, 0]} rotation={[limb.sx, 0, limb.sz]}>
    <Joint m={m} r={0.1} />
    <Seg m={m} len={0.43} r={0.11} r2={0.088} />
    {pants > 0.5 && (
      <mesh material={m.pants} position={[0, -0.22 - (1 - pants) * 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.108, 0.46, 8]} />
      </mesh>
    )}
    <PainGlow m={m} amount={clamp((pain - 1.45) * 2)} len={0.43} r={0.11} time={time} phase={1.2} />
    <Marker m={m} r={0.055} position={[0.108 * side, -0.2, 0]} rotation={[0, (Math.PI / 2) * side, 0]} />
    {band > 0 && <Band m={m} amount={band} />}
    {redrope > 0.01 && <RedRope amount={redrope} />}
    <group position={[0, -0.44, 0]} rotation={[limb.bend, 0, 0]}>
      <Joint m={m} r={0.08} />
      <Seg m={m} len={0.42} r={0.085} r2={0.065} />
      {pants > 0.03 && (
        <mesh material={m.pants} position={[0, -0.2 - Math.min(1, 1 - pants) * 0.12, 0]} castShadow>
          <cylinderGeometry args={[0.104, 0.092, 0.42, 8]} />
        </mesh>
      )}
      {bite && <BiteMarks m={m} side={side} />}
      <PainGlow m={m} amount={clamp((pain - 1) * 2.2)} len={0.42} r={0.085} time={time} phase={0} />
      {barefoot ? (
        <group position={[0, -0.46, 0.06]}>
          <mesh material={m.body} scale={[0.065, 0.042, 0.135]} castShadow>
            <icosahedronGeometry args={[1, 1]} />
          </mesh>
          {sting && (
            <mesh material={m.sting} position={[0.012 * side, 0.043, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.013, 10]} />
            </mesh>
          )}
        </group>
      ) : slipper ? (
        <group position={[0, -0.47, 0.06]}>
          <mesh scale={[0.085, 0.05, 0.16]} castShadow>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={slipper} roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 0.03, 0.06]} scale={[0.07, 0.03, 0.06]}>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color="#ffffff" roughness={1} flatShading />
          </mesh>
        </group>
      ) : (
        <>
          <mesh material={paint > 0.5 ? m.paintShoe : m.joint} position={[0, -0.46, 0.06]} castShadow>
            <boxGeometry args={[0.13, 0.08, 0.27]} />
          </mesh>
          {paint > 0.5 &&
            (
              [
                [0.03, -0.36, 0.07, 0.035],
                [-0.04, -0.27, 0.075, 0.028],
                [0.05, -0.18, 0.06, 0.022],
                [-0.02, -0.42, 0.13, 0.04],
              ] as [number, number, number, number][]
            ).map(([x, y, z, r], i) => (
              <mesh key={i} material={m.paintDrip} position={[x * side, y, z]} scale={[r, r * 0.8, r * 0.5]}>
                <icosahedronGeometry args={[1, 0]} />
              </mesh>
            ))}
        </>
      )}
      {pain > 0.01 && (
        <group position={[0, -0.47, 0.07]}>
          <PainBurst m={m} pain={pain} time={time} />
        </group>
      )}
    </group>
  </group>
);

/** Spaten in der rechten Hand: Griff an der Hand (Vorwärtskinematik), Neigung unabhängig vom Unterarm */
const HeldSpade = ({pose}: {pose: DummyPose}) => {
  const L = pose.armR;
  const hand = new THREE.Vector3(0, -0.32, 0)
    .applyEuler(new THREE.Euler(L.bend, 0, pose.foreZ))
    .add(new THREE.Vector3(0, -0.31, 0))
    .applyEuler(new THREE.Euler(L.sx, 0, L.sz))
    .add(new THREE.Vector3(-0.27, 0.44, 0));
  return (
    <group position={[hand.x + 0.02, hand.y + 0.02, hand.z]} rotation={[pose.spadeTilt - pose.torsoX, -pose.torsoY, -pose.torsoZ]}>
      <Spade />
    </group>
  );
};

/** Atemwolken vor dem Mund: je Atemzug eine kleine Wolke, die wächst, nach vorn/oben treibt und verblasst */
const BreathPuffs = ({phase, rate, life = 1.7}: {phase: number; rate: number; life?: number}) => {
  const mats = useMemo(
    () =>
      [0, 1, 2, 3].map(
        () => new THREE.MeshStandardMaterial({color: '#f4f9ff', emissive: '#c9dcf0', emissiveIntensity: 0.35, transparent: true, depthWrite: false, roughness: 1, flatShading: true}),
      ),
    [],
  );
  if (rate <= 0.01 && phase <= 0) return null;
  const LIFE = life;
  const r = Math.max(life > 1.7 ? 0.1 : 0.15, rate);
  const out = [];
  for (let j = 0; j < 4; j++) {
    const n = Math.floor(phase) - j;
    if (n < 0) continue;
    const age = (phase - n) / r;
    if (age > LIFE) continue;
    const k = age / LIFE;
    mats[j].opacity = 0.62 * Math.pow(1 - k, 1.3) * Math.min(1, age * 8);
    const sc = 0.035 + 0.13 * Math.pow(k, 0.6);
    out.push(
      <group key={j} position={[0, -0.05 + 0.12 * k, 0.15 + 0.42 * Math.pow(k, 0.8)]} scale={sc}>
        <mesh material={mats[j]}>
          <icosahedronGeometry args={[1, 1]} />
        </mesh>
        <mesh material={mats[j]} position={[0.7, 0.35, 0.3]} scale={0.7}>
          <icosahedronGeometry args={[1, 1]} />
        </mesh>
        <mesh material={mats[j]} position={[-0.6, 0.2, 0.5]} scale={0.6}>
          <icosahedronGeometry args={[1, 1]} />
        </mesh>
      </group>,
    );
  }
  return <>{out}</>;
};

/** Schirmmütze (Uniform) + optional Zopf hinten. Im Kopf-System (Kopfmitte = 0) */
const UniformCap = ({m, hair}: {m: Mats; hair: boolean}) => (
  <group position={[0, 0.1, 0]} rotation={[-0.08, 0, 0]}>
    <mesh material={m.cap} position={[0, 0.045, 0]} castShadow>
      <cylinderGeometry args={[0.15, 0.125, 0.07, 12]} />
    </mesh>
    <mesh material={m.capBand} position={[0, 0.005, 0]}>
      <cylinderGeometry args={[0.127, 0.124, 0.035, 12]} />
    </mesh>
    <mesh material={m.visor} position={[0, -0.01, 0.12]} rotation={[0.25, 0, 0]} scale={[1, 0.25, 0.75]}>
      <cylinderGeometry args={[0.1, 0.1, 0.05, 12, 1, false, -Math.PI / 2, Math.PI]} />
    </mesh>
    {hair && (
      <mesh material={m.hair} position={[0, -0.16, -0.13]} rotation={[0.5, 0, 0]} scale={[0.7, 1.4, 0.7]} castShadow>
        <icosahedronGeometry args={[0.06, 0]} />
      </mesh>
    )}
  </group>
);

/** Winterjacke am Oberkörper (Rumpf, Kragen, Reißverschluss). amount < 0.5: hängt nur noch am rechten Arm */
const JacketBody = ({m, amount, chest, wind = 0, windDir = 0, time = 0}: {m: Mats; amount: number; chest: number; wind?: number; windDir?: number; time?: number}) => {
  if (amount <= 0.03) return null;
  const hang = clamp((0.5 - amount) * 2);
  return (
    <group position={[-0.08 * hang, -0.04 * hang, 0]} rotation={[0, 0.3 * hang, -0.35 * hang]}>
      {wind > 0.005 && hang < 0.5 && <JacketFlaps m={m} wind={wind} windDir={windDir} time={time} />}
      <mesh material={m.jacket} position={[0, 0.32 + 0.02 * chest, 0]} scale={[1.42 * (1 + 0.05 * chest), 1.38, 0.95 * (1 + 0.1 * chest)]} castShadow>
        <icosahedronGeometry args={[0.18, 1]} />
      </mesh>
      <mesh material={m.jacket} position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.165, 0.175, 0.22, 8]} />
      </mesh>
      <mesh material={m.jacketDark} position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.178, 0.178, 0.05, 8]} />
      </mesh>
      {/* Reißverschluss + Reflexstreifen */}
      <mesh material={m.jacketDark} position={[0, 0.27, 0.178]} rotation={[-0.15, 0, 0]}>
        <boxGeometry args={[0.025, 0.42, 0.012]} />
      </mesh>
      <mesh material={m.reflect} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.212, 0.205, 0.035, 10]} />
      </mesh>
      {/* Kragen mit hellem Fellrand */}
      {hang < 0.5 && (
        <mesh material={m.fur} position={[0, 0.54, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.085, 0.035, 6, 12]} />
        </mesh>
      )}
    </group>
  );
};

/**
 * Flatternder Jackensaum im Wind (z. B. Sog eines durchfahrenden Zuges): 8 Saum-Lappen rund um die Hüfte heben sich
 * in Windrichtung (windDir = Richtung im Dummy-System, Bogenmaß um y, 0 = nach vorn +z), flattern schnell. wind 0 … 1.
 */
const JacketFlaps = ({m, wind, windDir, time}: {m: Mats; wind: number; windDir: number; time: number}) => {
  const wx = Math.sin(windDir);
  const wz = Math.cos(windDir);
  return (
    <group position={[0, 0.17, 0]}>
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const along = Math.sin(a) * wx + Math.cos(a) * wz;
        const flut = 0.55 + 0.45 * Math.sin(time * (16 + i * 1.3) + i * 1.7);
        const lift = wind * (0.15 + 0.85 * Math.max(0, along)) * flut * 1.05;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <group position={[0, 0, 0.183]} rotation={[lift, 0, Math.sin(time * 21 + i) * 0.12 * wind]}>
              <mesh material={m.jacket} position={[0, -0.12, 0]} castShadow>
                <boxGeometry args={[0.15, 0.24, 0.014]} />
              </mesh>
              <mesh material={m.jacketDark} position={[0, -0.235, 0.002]}>
                <boxGeometry args={[0.15, 0.025, 0.016]} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
};

// ---------- Erste Hilfe: Bissstelle, Rötung, Pflaster, Kompresse (linker Unterarm, Oberseite) ----------
/** Werte für den linken Unterarm: bite/plaster/dressing 0 … 1, red 0 … 2 */
export type ArmWound = {bite: number; red: number; plaster: number; dressing: number; time: number};

/** Teil-Zylinder auf der Oberseite (+z) des Unterarms, Mitte 0,15 m unter dem Ellbogen */
const ArmShell = ({r, h, arc, mat, y = -0.15, z = 0}: {r: number; h: number; arc: number; mat: THREE.Material; y?: number; z?: number}) => (
  <mesh material={mat} position={[0, y, z]} renderOrder={5}>
    <cylinderGeometry args={[r * 1.02, r * 0.98, h, 16, 1, true, -arc / 2, arc]} />
  </mesh>
);

const ForearmWound = ({w}: {w: ArmWound}) => {
  const mats = useMemo(
    () => ({
      dot: new THREE.MeshBasicMaterial({color: '#c8211a', side: THREE.DoubleSide}),
      red: new THREE.MeshBasicMaterial({color: '#f0140c', transparent: true, depthWrite: false, side: THREE.DoubleSide}),
      glow: new THREE.MeshBasicMaterial({color: '#ff3a24', transparent: true, depthWrite: false}),
      plaster: new THREE.MeshStandardMaterial({color: '#e2b78f', roughness: 0.8, side: THREE.DoubleSide}),
      pad: new THREE.MeshStandardMaterial({color: '#f6f1ea', roughness: 0.9, side: THREE.DoubleSide}),
      padRed: new THREE.MeshBasicMaterial({color: '#e0261a', transparent: true, depthWrite: false, side: THREE.DoubleSide}),
      gauze: new THREE.MeshStandardMaterial({color: '#f4f6f8', roughness: 1, flatShading: true, side: THREE.DoubleSide}),
    }),
    [],
  );
  const R = 0.064;
  const pulse = 0.82 + 0.18 * Math.sin(w.time * 5);
  mats.red.opacity = clamp(w.red * 1.5) * 0.78 * pulse;
  mats.glow.opacity = clamp(w.red - 1) * 0.35 * pulse;
  mats.padRed.opacity = clamp(w.red * 0.8) * 0.65 * pulse;
  const redH = 0.035 + 0.075 * Math.min(2, w.red);
  const redArc = 0.9 + 0.9 * Math.min(2, w.red);
  return (
    <group>
      {w.bite > 0.5 && w.dressing < 0.5 && (
        <group position={[0, -0.15, R + 0.0015]}>
          <mesh material={mats.dot}>
            <circleGeometry args={[0.013, 10]} />
          </mesh>
          <mesh material={mats.dot} position={[0.018, 0.004, 0]}>
            <circleGeometry args={[0.006, 8]} />
          </mesh>
        </group>
      )}
      {w.red > 0.01 && w.dressing < 0.5 && <ArmShell r={R + 0.003} h={redH} arc={redArc} mat={mats.red} />}
      {w.red > 1.01 && (
        <mesh material={mats.glow} position={[0, -0.14, 0]} scale={[1, clamp(w.red - 1) * 0.9 + 0.1, 1]} renderOrder={6}>
          <cylinderGeometry args={[R * 1.45, R * 1.4, 0.26, 12]} />
        </mesh>
      )}
      {w.plaster > 0.01 && (
        <group scale={[1, Math.max(0.05, w.plaster), 1]} position={[0, -0.15 * (1 - Math.max(0.05, w.plaster)), 0]}>
          <ArmShell r={R + 0.006} h={0.082} arc={1.7} mat={mats.plaster} />
          <ArmShell r={R + 0.008} h={0.036} arc={0.95} mat={mats.pad} />
          {w.red > 0.01 && <ArmShell r={R + 0.0095} h={0.036} arc={0.95} mat={mats.padRed} />}
        </group>
      )}
      {w.dressing > 0.01 && (
        <group>
          <ArmShell r={R + 0.007} h={0.09} arc={1.9} mat={mats.pad} />
          {w.dressing > 0.4 && (
            <mesh material={mats.gauze} position={[0, -0.15, 0]} scale={[1, clamp((w.dressing - 0.4) / 0.6), 1]}>
              <cylinderGeometry args={[R + 0.014, R + 0.012, 0.13, 10, 3, true]} />
            </mesh>
          )}
        </group>
      )}
    </group>
  );
};

/** Vorwärtsrechnung: Punkt am Arm (im Oberkörper-System). along = Abstand vom Ellbogen, up = Abstand über der Oberseite */
const armPoint = (limb: Limb, side: 1 | -1, foreZ: number, along: number, up = 0) =>
  new THREE.Vector3(0, -along, up)
    .applyEuler(new THREE.Euler(limb.bend, 0, foreZ))
    .add(new THREE.Vector3(0, -0.31, 0))
    .applyEuler(new THREE.Euler(limb.sx, 0, limb.sz))
    .add(new THREE.Vector3(0.27 * side, 0.44, 0));

/** Ausgestreckter linker Zeigefinger (pose.fingerL) in Verlängerung des linken Unterarms */
const FingerLItem = ({pose}: {pose: DummyPose}) => {
  if (!pose.fingerL) return null;
  const tip = armPoint(pose.armL, 1, pose.foreZL, 0.37);
  const far = armPoint(pose.armL, 1, pose.foreZL, 0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), far.clone().sub(tip).normalize());
  return (
    <group position={tip} quaternion={q}>
      <mesh position={[0, 0.035, 0]}>
        <capsuleGeometry args={[0.014, 0.05, 3, 6]} />
        <meshStandardMaterial color={YELLOW} roughness={0.45} flatShading />
      </mesh>
    </group>
  );
};

/** Werkzeug als Verlängerung des rechten Unterarms (Hammer, Konfetti-Kanone) + Konfetti (im Oberkörper-System) */
const ToolItem = ({pose}: {pose: DummyPose}) => {
  if (!pose.tool) return null;
  const level = new THREE.Quaternion()
    .setFromEuler(new THREE.Euler(pose.torsoX, pose.torsoY, pose.torsoZ))
    .invert()
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-pose.pitch, 0, 0)));
  const tip = armPoint(pose.armR, -1, pose.foreZ, 0.3 + 0.33);
  return (
    <>
      <group position={[-0.27, 0.44, 0]} rotation={[pose.armR.sx, 0, pose.armR.sz]}>
        <group position={[0, -0.31, 0]} rotation={[pose.armR.bend, 0, pose.foreZ]}>
          <group position={[0, -0.3, 0]}>
            {pose.tool === 'hammer' && <Hammer />}
            {pose.tool === 'cannon' && <ConfettiCannon />}
            {pose.tool === 'drill' && <Drill spin={pose.confetti ?? 0} />}
          </group>
        </group>
      </group>
      {pose.tool === 'cannon' && (pose.confetti ?? 0) > 0 && (
        <group position={tip} quaternion={level}>
          <ConfettiBurst time={pose.confetti ?? 0} />
        </group>
      )}
    </>
  );
};

const WG_ITEMS: DummyPose['item'][] = ['emptycup', 'spoon', 'marker', 'stamp', 'folder', 'cupnote', 'coin', 'letterread'];
/** WG-Küche: Gegenstände in der Hand (Becher, Löffel, Stift, Stempel, Ordner, Münze, Brief) – bleiben in der Welt aufrecht */
const WgHandItem = ({item, label, right, left, level}: {item: DummyPose['item']; label?: string; right: THREE.Vector3; left: THREE.Vector3; level: THREE.Quaternion}) => {
  switch (item) {
    case 'emptycup':
      // leerer Becher links, Öffnung schräg zum Gesicht (er schaut hinein)
      return (
        <group position={left} quaternion={level}>
          <group position={[0.0, -0.05, 0.02]} rotation={[-0.35, 0, 0]} scale={1.5}>
            <group rotation={[0, 0.35, 0]}>
              <YogurtCup lid={1} fill={0} />
            </group>
          </group>
        </group>
      );
    case 'spoon':
      return (
        <>
          <group position={left} quaternion={level}>
            <group position={[-0.02, -0.06, 0.03]} scale={1.3}>
              <YogurtCup lid={1} fill={0.55} />
            </group>
          </group>
          <group position={right} quaternion={level}>
            <group position={[0, -0.03, 0.02]} rotation={[0.35, 0, 0.2]} scale={1.2}>
              <Spoon />
            </group>
          </group>
        </>
      );
    case 'cupnote':
      return (
        <group position={right} quaternion={level}>
          <group position={[0.0, -0.08, 0.03]} rotation={[0, -1.92, 0]} scale={1.6}>
            <YogurtCup lid={0} fill={1} note="Probe fürs Gesundheitsamt" />
          </group>
        </group>
      );
    case 'marker':
      return (
        <group position={right} quaternion={level}>
          <group position={[0, -0.02, 0.02]} rotation={[0.5, 0, 0.3]} scale={1.3}>
            <FatMarker />
          </group>
        </group>
      );
    case 'stamp':
      return (
        <group position={right} quaternion={level}>
          <group position={[0, -0.16, 0.02]} scale={1.3}>
            <RubberStamp />
          </group>
        </group>
      );
    case 'folder':
      return (
        <group position={right} quaternion={level}>
          <group position={[0.0, -0.17, 0.03]} rotation={[0, Math.PI, 0]}>
            <Binder text={'Joghurt\n2026'} color="#ff7aa8" />
          </group>
        </group>
      );
    case 'coin':
      return (
        <group position={right} quaternion={level}>
          <group position={[0, -0.02, 0.025]} rotation={[Math.PI / 2, 0, 0]} scale={1.4}>
            <Coin />
          </group>
        </group>
      );
    case 'letterread': {
      const mid = right.clone().add(left).multiplyScalar(0.5);
      return (
        <group position={mid} quaternion={level}>
          <group position={[0, 0.07, 0.04]} rotation={[-0.15, 0, 0]} scale={1.25}>
            <Envelope text={label ?? 'Rechnung'} />
          </group>
        </group>
      );
    }
  }
  return null;
};

/** Gegenstand in der rechten Hand (Pflaster, Spray, Kompresse, Impfpass) */
const FOOD_SEQ: FoodKind[] = ['noodle', 'paprika', 'blob'];
/** Spezial Müll: grüner Cartoon-Schleim an der rechten Hand, Tropfen fallen alle 0,55 s (im Oberkörper-System, Tropfen fallen „nach unten“) */
const SLIME_GREEN = '#86d93a';
const HandSlime = ({pose, amount, time}: {pose: DummyPose; amount: number; time: number}) => {
  const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
  const down = new THREE.Vector3(0, -1, 0)
    .applyEuler(new THREE.Euler(-pose.pitch, 0, 0))
    .applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(pose.torsoX, pose.torsoY, pose.torsoZ)).invert());
  const a = clamp(amount);
  return (
    <group position={tip}>
      <mesh scale={[0.85 * a + 0.05, 1.15 * a + 0.05, 0.75 * a + 0.05]}>
        <icosahedronGeometry args={[0.085, 1]} />
        <meshStandardMaterial color={SLIME_GREEN} roughness={0.15} metalness={0.05} transparent opacity={0.82} flatShading />
      </mesh>
      {[[0.04, 0.03, 0.05], [-0.05, -0.02, 0.04], [0.0, 0.05, -0.05]].map((q, i) => (
        <mesh key={i} position={q as [number, number, number]} scale={a}>
          <icosahedronGeometry args={[0.035, 0]} />
          <meshStandardMaterial color={i === 1 ? '#d9e83a' : SLIME_GREEN} roughness={0.15} flatShading />
        </mesh>
      ))}
      {a > 0.3 &&
        [0, 1, 2].map((i) => {
          const ph = (time / 0.55 + i / 3) % 1;
          const d = down.clone().multiplyScalar(0.08 + ph * ph * 0.9);
          return (
            <mesh key={`d${i}`} position={[d.x + (i - 1) * 0.02, d.y, d.z]} scale={[0.7, 1.25, 0.7].map((v) => v * (1 - ph * 0.3)) as [number, number, number]}>
              <sphereGeometry args={[0.022, 6, 5]} />
              <meshStandardMaterial color={i === 2 ? '#d9e83a' : SLIME_GREEN} roughness={0.15} />
            </mesh>
          );
        })}
    </group>
  );
};
/** Spezial Müll: Shot-Becher in der linken Hand (bleibt aufrecht, kippt mit pose.cup zum Trinken, Füllstand pose.fill) */
const LeftShot = ({pose, time}: {pose: DummyPose; time: number}) => {
  const tip = armPoint(pose.armL, 1, pose.foreZL, 0.33);
  const level = new THREE.Quaternion()
    .setFromEuler(new THREE.Euler(pose.torsoX, pose.torsoY, pose.torsoZ))
    .invert()
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-pose.pitch, 0, 0)));
  return (
    <group position={tip} quaternion={level}>
      <group position={[0.02, -0.06, 0.05]} rotation={[-pose.cup * 1.9, 0, 0]}>
        <ShotCup fill={pose.fill ?? 1} time={time} />
      </group>
    </group>
  );
};

/** Marshmallow-Tüte in der linken Hand (bleibt aufrecht) */
const LeftBag = ({pose}: {pose: DummyPose}) => {
  const tip = armPoint(pose.armL, 1, pose.foreZL, 0.36);
  const level = new THREE.Quaternion()
    .setFromEuler(new THREE.Euler(pose.torsoX, pose.torsoY, pose.torsoZ))
    .invert()
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-pose.pitch, 0, 0)));
  return (
    <group position={tip} quaternion={level}>
      <MarshBag />
    </group>
  );
};

const HandItem = ({pose, time, zap = 0, zapTime = 0, tooth, toast = 0}: {pose: DummyPose; time: number; zap?: number; zapTime?: number; tooth?: ToothLook; toast?: number}) => {
  const hand = armPoint(pose.armR, -1, pose.foreZ, 0.33);
  if (!pose.item) return null;
  // Gegenstand bleibt in der Welt aufrecht (Oberkörper-Neigung ausgleichen)
  const level = new THREE.Quaternion()
    .setFromEuler(new THREE.Euler(pose.torsoX, pose.torsoY, pose.torsoZ))
    .invert()
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-pose.pitch, 0, 0)));
  if (pose.item === 'foodbit') {
    // Essensrest mit spitzen Fingern (Art über Dummy-Wert "mark": 0 Nudel, 1 Paprika, 2 grüner Klumpen)
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.38);
    const kind = FOOD_SEQ[Math.max(0, Math.min(2, Math.round(tooth?.mark ?? 0)))];
    return (
      <group position={tip} quaternion={level}>
        <FoodBit kind={kind} time={time} s={1.9} />
      </group>
    );
  }
  if (pose.item === 'gunk') {
    // glitschige bunte Reste kleben an den Fingern
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.37);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.01, -0.01, 0.02]}>
          <FoodBit kind="noodle" s={0.8} />
        </group>
        <group position={[-0.03, 0.0, 0.0]}>
          <FoodBit kind="blob" time={time} s={0.45} />
        </group>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0.02 - 0.02 * i, -0.04 - 0.035 * ((time * 0.9 + i * 0.33) % 1), 0.01]} scale={0.8 - 0.2 * i}>
            <sphereGeometry args={[0.01, 5, 4]} />
            <meshStandardMaterial color="#9fd85a" roughness={0.2} flatShading />
          </mesh>
        ))}
      </group>
    );
  }
  if (pose.item === 'washup') {
    // Teller in der linken Hand (leicht gekippt), Schwamm in der rechten
    const palm = armPoint(pose.armL, 1, pose.foreZL, 0.36);
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    return (
      <>
        <group position={palm} quaternion={level}>
          <group position={[-0.07, 0.0, 0.03]} rotation={[0.55, 0, 0.35]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.11, 0.08, 0.015, 16]} />
              <meshStandardMaterial color="#f8f6f0" roughness={0.25} flatShading />
            </mesh>
            <mesh position={[0, 0.009, 0]}>
              <torusGeometry args={[0.105, 0.006, 4, 18]} />
              <meshStandardMaterial color="#bcd7ee" roughness={0.3} flatShading />
            </mesh>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} position={[-0.04 + 0.03 * i, 0.016, 0.02 * Math.sin(i * 2)]} scale={0.8 + 0.3 * Math.sin(time * 3 + i)}>
                <icosahedronGeometry args={[0.018, 0]} />
                <meshStandardMaterial color="#ffffff" roughness={0.9} flatShading />
              </mesh>
            ))}
          </group>
        </group>
        <group position={tip} quaternion={level}>
          <mesh position={[0, -0.02, 0.02]} castShadow>
            <boxGeometry args={[0.09, 0.04, 0.06]} />
            <meshStandardMaterial color="#f5d23a" roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0, -0.045, 0.02]}>
            <boxGeometry args={[0.09, 0.012, 0.06]} />
            <meshStandardMaterial color="#3fa34d" roughness={0.9} flatShading />
          </mesh>
        </group>
      </>
    );
  }
  if (pose.item === 'tooth') {
    // Zahn mit spitzen Fingern an der Krone: Krone oben in der Hand, Wurzel zeigt nach unten
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0, -0.075, 0.02]} rotation={[0.25, 0.4, 0]} scale={1.7}>
          <Tooth gray={tooth?.gray} mark={tooth?.mark} time={time} />
        </group>
      </group>
    );
  }
  if (pose.item === 'tissue') {
    // Taschentuch liegt auf der linken Hand (Handfläche oben), Zahn liegt darauf
    const palm = armPoint(pose.armL, 1, pose.foreZL, 0.36);
    const w = tooth?.wrap ?? 0;
    return (
      <group position={palm} quaternion={level}>
        <group position={[0, 0.02, 0]} rotation={[0, 0.3, 0]} scale={1.6}>
          <Tissue wrap={w} />
          {w < 0.85 && (
            <group position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0.4]} scale={1.05}>
              <Tooth gray={tooth?.gray} mark={tooth?.mark} time={time} />
            </group>
          )}
        </group>
      </group>
    );
  }
  if (pose.item === 'wad') {
    // Geldbündel (stilisiert) zwischen den Fingern
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0, -0.02, 0.02]} rotation={[0.3, 0.4, 0.2]} scale={1.15}>
          <MoneyBundle />
        </group>
      </group>
    );
  }
  if (pose.item === 'pen') {
    // Kugelschreiber: Spitze nach unten vorn
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0, -0.02, 0.02]} rotation={[0.5, 0, 0]}>
          <group rotation={[0, 0, -Math.PI / 2]}>
            <Pen />
          </group>
        </group>
      </group>
    );
  }
  if (pose.item === 'syringe') {
    // Spritze mit spitzen Fingern am Kolben, Nadel zeigt vom Körper weg nach vorn unten
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.37);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0, -0.025, 0.02]} rotation={[0.55, -0.35, 0]} scale={SYRINGE_SCALE}>
          <Syringe />
        </group>
      </group>
    );
  }
  if (pose.item === 'recap') {
    // rechte Hand: Spritze, Nadel zeigt auf den Zielpunkt (Kappenöffnung bzw. abgerutscht zu den Fingern); linke Hand: Kappe
    const R = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    const Lh = armPoint(pose.armL, 1, pose.foreZL, 0.36);
    const aim = pose.aim ? torsoLocal(pose, new THREE.Vector3(...pose.aim)) : Lh.clone();
    const d = aim.clone().sub(R).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
    // Spritze so setzen, dass die Nadelspitze genau am Zielpunkt liegt
    const body = pose.aim ? aim.clone().sub(d.clone().multiplyScalar(SYRINGE_TIP * SYRINGE_SCALE)) : R;
    const mouth = torsoLocal(pose, new THREE.Vector3(RECAP_L[0] - 0.065, RECAP_L[1], RECAP_L[2]));
    const dc = mouth.clone().sub(Lh).normalize();
    const qc = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dc);
    return (
      <>
        <group position={body} quaternion={q} scale={SYRINGE_SCALE}>
          <Syringe />
        </group>
        <group position={Lh.clone().add(dc.clone().multiplyScalar(0.02))} quaternion={qc} scale={SYRINGE_SCALE}>
          <NeedleCap />
        </group>
      </>
    );
  }
  if (pose.item === 'saw' || pose.item === 'letter' || pose.item === 'parcelR' || pose.item === 'stir') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    return (
      <group position={tip} quaternion={level}>
        {pose.item === 'saw' && (
          <group position={[0, 0, 0.02]}>
            <Saw />
          </group>
        )}
        {pose.item === 'letter' && (
          <group position={[0, 0.07, 0.04]} rotation={[-0.1, 0, 0.06]} scale={1.35}>
            <Envelope text={pose.label ?? 'Rechnung'} />
          </group>
        )}
        {pose.item === 'parcelR' && (
          <group position={[0, -0.21, 0.03]}>
            <Parcel w={0.3} h={0.2} d={0.26} shade={2} />
          </group>
        )}
        {pose.item === 'stir' && (
          <group position={[0, -0.02, 0.02]} rotation={[0.35, 0, 0]}>
            <mesh position={[0, -0.12, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.26, 6]} />
              <meshStandardMaterial color="#c79a62" roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.25, 0]} scale={[1, 1.4, 0.5]}>
              <sphereGeometry args={[0.025, 8, 6]} />
              <meshStandardMaterial color="#c79a62" roughness={0.7} />
            </mesh>
          </group>
        )}
      </group>
    );
  }
  if (WG_ITEMS.includes(pose.item)) {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    const tipL = armPoint(pose.armL, 1, pose.foreZL, 0.36);
    return <WgHandItem item={pose.item} label={pose.label} right={tip} left={tipL} level={level} />;
  }
  if (pose.item === 'photo') {
    // Handy hochkant vor dem Gesicht, Bildschirm zum Dummy, Kamera nach vorn; Blitz bei "snap"
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.36);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.035, 0.05, 0.03]} rotation={[0, Math.PI, 0]} scale={1.15}>
          <Smartphone />
        </group>
        <group position={[0.06, 0.11, 0.05]}>
          <Glint amount={pose.snap ?? 0} size={0.35} />
        </group>
      </group>
    );
  }
  if (pose.item === 'tab') {
    // angebissener Tab mit Bissstelle zur Kamera (comichaft vergrößert)
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.37);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.005, -0.04, 0.045]} rotation={[1.25, Math.PI + 0.35, 0]} scale={3}>
          <DishTab bitten />
        </group>
      </group>
    );
  }
  if (pose.item === 'wine') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.0, -0.06, 0.04]} rotation={[-pose.cup * 0.95, 0, 0]} scale={1.5}>
          <WineGlass fill={0.6 - 0.3 * pose.cup} />
        </group>
      </group>
    );
  }
  if (pose.item === 'foodcan') {
    // Dose Fischfutter in der rechten Hand, Öffnung nach vorn gekippt, Flocken rieseln
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.0, -0.06, 0.03]} rotation={[0.9, 0, 0]} scale={1.3}>
          <FoodCan sprinkle={pose.mist} time={time} />
        </group>
      </group>
    );
  }
  if (pose.item === 'marshstick') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0, 0, -0.06]} rotation={[-(pose.stickPitch ?? 0.2), 0, 0]}>
          <MarshStick toast={toast} />
        </group>
      </group>
    );
  }
  if (pose.item === 'mug') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.0, -0.05, 0.05]} rotation={[-pose.cup * 0.95, Math.PI / 2, 0]} scale={1.5}>
          <CoffeeMug smoke={1 - pose.cup} time={time} />
        </group>
      </group>
    );
  }
  if (pose.item === 'milk') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.01, -0.06, 0.04]} rotation={[-pose.cup * 0.95, 0, 0]} scale={1.35}>
          <group position={[0, -0.02, 0]}>
            <MilkGlass fill={pose.fill} />
          </group>
        </group>
      </group>
    );
  }
  if (pose.item === 'water') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.33);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.01, -0.06, 0.04]} rotation={[-pose.cup * 0.95, 0, 0]} scale={1.35}>
          <group position={[0, -0.02, 0]}>
            <ColdWaterGlass fill={pose.fill} />
          </group>
        </group>
      </group>
    );
  }
  if (pose.item === 'coolpack') {
    // Coolpack liegt flach auf der Handfläche und wird in den Nacken gedrückt
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.37);
    return (
      <group position={tip} quaternion={level}>
        <group position={[-0.03, 0.0, 0.0]} rotation={[Math.PI / 2 - 0.2, 0, 0.5]} scale={1.9}>
          <CoolPack />
        </group>
      </group>
    );
  }
  if (pose.item === 'paper') {
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.35);
    return (
      <group position={tip} quaternion={level}>
        <group position={[0.04, -0.035, 0.03]} rotation={[-0.35, 0, 0]}>
          <PaperSheet w={0.17} h={0.15} />
        </group>
      </group>
    );
  }
  if (pose.item === 'tabpack') {
    return (
      <group position={hand} quaternion={level}>
        <group position={[0, -0.05, 0.04]} scale={0.85}>
          <TabPack open={0} />
        </group>
      </group>
    );
  }
  if (pose.item === 'finger') {
    // ausgestreckter Zeigefinger in Verlängerung des Unterarms
    const tip = armPoint(pose.armR, -1, pose.foreZ, 0.37);
    const far = armPoint(pose.armR, -1, pose.foreZ, 0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), far.clone().sub(tip).normalize());
    return (
      <group position={tip} quaternion={q}>
        <mesh position={[0, 0.035, 0]}>
          <capsuleGeometry args={[0.014, 0.05, 3, 6]} />
          <meshStandardMaterial color={YELLOW} roughness={0.45} flatShading />
        </mesh>
      </group>
    );
  }
  if (pose.item === 'box') {
    return (
      <group position={hand} quaternion={level}>
        <group position={[0, -0.06, 0.03]}>
          <RescueBox lid={0} />
        </group>
      </group>
    );
  }
  if (pose.item === 'towel') {
    // Handtuch hängt in Verlängerung des Unterarms aus der Hand (wie eine Peitsche), Blitze laufen daran entlang
    const fwd = armPoint(pose.armR, -1, pose.foreZ, 0.45);
    const dir = fwd.clone().sub(hand).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
    return (
      <group position={hand} quaternion={q}>
        <group position={[0, 0.02, 0]}>
          <WetTowel time={time} bend={0.12} />
        </group>
        <ZapAura anchors={[new THREE.Vector3(0, 0, 0), ...towelPoints(0.12)].reverse()} amount={zap} time={zapTime} seed={77} count={6} len={0.16} light={false} />
      </group>
    );
  }
  if (pose.item === 'spraycan') {
    // Sprühdose mit grüner Farbe: Sprühkopf zeigt nach vorn unten auf den Rasen (Richtung in der Welt, Oberkörper ausgeglichen)
    const dir = new THREE.Vector3(0, -1, 0.55).normalize().applyQuaternion(level);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    return (
      <group position={hand} quaternion={q}>
        <group position={[0, 0.02, -0.03]}>
          <SprayCan />
        </group>
        <group position={[0, 0.02, 0.03]}>
          <SprayMist amount={pose.mist * 1.6} length={0.6} time={time} color={PAINT_GREEN} spread={0.18} grain={3} />
        </group>
      </group>
    );
  }
  if (pose.item === 'spray') {
    // Sprühflasche zeigt zur Bissstelle am linken Unterarm
    const target = armPoint(pose.armL, 1, 0, 0.15, 0.07);
    const dir = target.clone().sub(hand).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    const dist = target.distanceTo(hand);
    return (
      <group position={hand} quaternion={q}>
        <group position={[0, 0.02, -0.02]}>
          <SprayBottle />
        </group>
        <SprayMist amount={pose.mist} length={Math.max(0.05, dist - 0.05)} time={time} />
      </group>
    );
  }
  const fwd = armPoint(pose.armR, -1, pose.foreZ, 0.45);
  const dir = fwd.clone().sub(hand).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  return (
    <group position={hand} quaternion={q}>
      {pose.item === 'plaster' && (
        <group position={[0, -0.03, 0.03]}>
          <PlasterStrip />
        </group>
      )}
      {pose.item === 'compress' && (
        <group position={[0, -0.035, 0.03]}>
          <CompressPad />
        </group>
      )}
      {pose.item === 'pass' && (
        <group position={[0, -0.07, 0.04]} scale={1.5}>
          <VaccinationPass />
        </group>
      )}
    </group>
  );
};

/**
 * Stilisierte Zahnreihe vorn am Kopf (wie ein breites Grinsen): dunkler Mund, 6 obere Zähne.
 * gap = der zweite Zahn links von der Mitte (aus Sicht des Dummys rechts) fehlt – Lücke dunkel. Kein Blut.
 */
export const TeethRow = ({gap = false}: {gap?: boolean}) => {
  const mats = useMemo(
    () => ({
      mouth: new THREE.MeshStandardMaterial({color: '#2b1414', roughness: 0.8, flatShading: true}),
      tooth: new THREE.MeshStandardMaterial({color: '#fdfdf8', roughness: 0.25, flatShading: true}),
    }),
    [],
  );
  const N = 6;
  return (
    <group position={[0, -0.04, 0]}>
      {/* Mund (flaches, gebogenes Band) */}
      <mesh material={mats.mouth} position={[0, -0.002, 0.094]} scale={[1, 0.55, 0.32]} rotation={[0.05, 0, 0]}>
        <sphereGeometry args={[0.08, 14, 8, 0, Math.PI * 2, Math.PI * 0.33, Math.PI * 0.34]} />
      </mesh>
      {Array.from({length: N}, (_, i) => {
        if (gap && i === 2) return null;
        const a = ((i - (N - 1) / 2) / (N - 1)) * 1.25;
        const r = 0.118;
        const w = i === 2 || i === 3 ? 0.024 : 0.02;
        return (
          <mesh key={i} material={mats.tooth} position={[Math.sin(a) * r, 0.004, Math.cos(a) * r + 0.006]} rotation={[0, a, 0]} castShadow>
            <boxGeometry args={[w, 0.03, 0.012]} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Aussehen des Zahns in der Hand (Werte des Dummys) */
export type ToothLook = {gray: number; mark: number; wrap: number};

/** Gegenstand in beiden Händen (Eimer, Geschenk): zwischen den Händen */
const BothHandsItem = ({pose, time}: {pose: DummyPose; time: number}) => {
  if (!pose.both) return null;
  const l = armPoint(pose.armL, 1, 0, 0.33);
  const r = armPoint(pose.armR, -1, pose.foreZ, 0.33);
  const mid = l.clone().add(r).multiplyScalar(0.5);
  if (pose.both === 'broom') {
    // Stiel läuft durch beide Hände (links vorn), Bürste am vorderen Ende
    const dir = l.clone().sub(r).normalize();
    const far = l.clone().addScaledVector(dir, 0.95);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().negate());
    return (
      <group position={far} quaternion={q}>
        <group position={[0, -0.06, 0]}>
          <Broom />
        </group>
      </group>
    );
  }
  // Gegenstand bleibt in der Welt waagrecht (Oberkörper-Neigung ausgleichen)
  const rot: [number, number, number] = [-pose.torsoX - pose.pitch, -pose.torsoY, -pose.torsoZ];
  if (pose.both === 'brick') {
    return (
      <group position={mid} rotation={rot}>
        <group position={[0, -0.27, 0]}>
          <BrickPiece color={BRICK_COLS[(pose.brickColor ?? 0) % BRICK_COLS.length]} />
        </group>
      </group>
    );
  }
  if (pose.both === 'notepad') {
    // Schreibblock in der linken Hand, liegt schräg (Schrift zum Dummy, oben = weiter weg), bleibt in der Welt ruhig
    return (
      <group position={l} rotation={rot}>
        <group position={[-0.04, 0.03, 0.02]} rotation={[1.13, Math.PI, 0]}>
          <InvoicePad progress={pose.fill ?? 1} />
        </group>
      </group>
    );
  }
  if (pose.both === 'mat') {
    // Fußmatte senkrecht vor der Brust, Schrift nach vorn (+z)
    return (
      <group position={mid} rotation={rot}>
        <group position={[0, -0.02, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <DoormatMesh />
        </group>
      </group>
    );
  }
  if (pose.both === 'parcel' || pose.both === 'stack' || pose.both === 'stackL' || pose.both === 'stackL2' || pose.both === 'parcelL') {
    const onLeft = pose.both !== 'parcel' && pose.both !== 'stack';
    const at = onLeft ? l.clone().add(new THREE.Vector3(-0.1, 0, 0)) : mid;
    const n = pose.both === 'stack' || pose.both === 'stackL' ? 3 : pose.both === 'stackL2' ? 2 : 1;
    const boxes: [number, number, number][] = [
      [0.42, 0.26, 0.34],
      [0.34, 0.2, 0.3],
      [0.26, 0.15, 0.22],
    ];
    const one = pose.both === 'parcel' || pose.both === 'parcelL';
    let y = onLeft ? -0.05 : -0.14;
    return (
      <group position={at} rotation={rot}>
        {(one ? [[0.34, 0.24, 0.28] as [number, number, number]] : boxes.slice(0, n)).map(([w, h, d], i) => {
          const el = (
            <group key={i} position={[0, y, 0.04]} rotation={[0, i * 0.15 - 0.1, 0]}>
              <Parcel w={w} h={h} d={d} shade={i + (one ? 3 : 0)} />
            </group>
          );
          y += h;
          return el;
        })}
      </group>
    );
  }
  return (
    <group position={mid} rotation={rot}>
      {pose.both === 'bucket' ? (
        <group position={[0, -0.24, 0.06]}>
          <Bucket time={time} slosh={1} />
        </group>
      ) : (
        <group position={[0, -0.14, 0.04]}>
          <Gift color={Math.floor(time / 1.8) % 6} w={0.3} h={0.22} d={0.26} />
        </group>
      )}
    </group>
  );
};

/** Kinder-Dummy: Kappe (Farbe) oder Zöpfe (Haarfarbe) */
export type Kid = {cap?: string; hair?: string};
const KidHead = ({kid}: {kid: Kid}) => {
  const m = useMemo(
    () => ({
      cap: new THREE.MeshStandardMaterial({color: kid.cap ?? '#e53935', roughness: 0.6, flatShading: true}),
      hair: new THREE.MeshStandardMaterial({color: kid.hair ?? '#7a4a24', roughness: 0.85, flatShading: true}),
      tie: new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.6, flatShading: true}),
    }),
    [kid.cap, kid.hair],
  );
  return (
    <group>
      {kid.cap && (
        <group position={[0, 0.035, 0]} rotation={[-0.12, 0, 0]}>
          <mesh material={m.cap} castShadow>
            <sphereGeometry args={[0.128, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
          <mesh material={m.cap} position={[0, 0.005, 0.13]} rotation={[0.12, 0, 0]} scale={[1, 1, 0.8]}>
            <cylinderGeometry args={[0.1, 0.1, 0.012, 12, 1, false, -Math.PI / 2, Math.PI]} />
          </mesh>
        </group>
      )}
      {kid.hair && (
        <group>
          <mesh material={m.hair} position={[0, 0.03, -0.01]} castShadow>
            <sphereGeometry args={[0.132, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2.1]} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.13, 0.02, -0.04]} rotation={[0.2, 0, s * -0.5]}>
              <mesh material={m.tie} position={[0, 0, 0]}>
                <sphereGeometry args={[0.022, 6, 4]} />
              </mesh>
              <mesh material={m.hair} position={[s * 0.015, -0.06, 0]} scale={[0.8, 1.5, 0.8]} castShadow>
                <icosahedronGeometry args={[0.04, 0]} />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
};

/** Augenbrauen vorn am Kopf (Figur sonst ohne Gesicht): raise 0 = gerade … 1 = rechte Braue weit hochgezogen */
/** Strohhut (Gartenhut) mit grünem Band – sitzt auf dem Kopf */
const StrawHat = () => {
  const mats = useMemo(
    () => ({straw: new THREE.MeshStandardMaterial({color: '#e8c977', roughness: 0.9, flatShading: true}), band: new THREE.MeshStandardMaterial({color: '#3c8f4a', roughness: 0.7, flatShading: true})}),
    [],
  );
  return (
    <group position={[0, 0.1, -0.005]} rotation={[-0.06, 0, 0]}>
      <mesh material={mats.straw} castShadow>
        <cylinderGeometry args={[0.27, 0.29, 0.02, 14]} />
      </mesh>
      <mesh material={mats.straw} position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.125, 0.12, 12]} />
      </mesh>
      <mesh material={mats.band} position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.128, 0.128, 0.035, 12]} />
      </mesh>
    </group>
  );
};

/** strenge/wütende Brauen (Wert "angry" 0 … 1): beide innen tief, außen hoch */
const AngryBrows = ({m, k}: {m: Mats; k: number}) => (
  <group>
    {[-1, 1].map((sd) => (
      <mesh key={sd} material={m.joint} position={[sd * 0.056, 0.04 - 0.008 * k, 0.114]} rotation={[-0.2, sd * 0.45, sd * 0.5 * k]}>
        <boxGeometry args={[0.055, 0.022, 0.022]} />
      </mesh>
    ))}
  </group>
);

const Brows = ({m, raise}: {m: Mats; raise: number}) => (
  <group>
    <mesh material={m.joint} position={[0.058, 0.035, 0.113]} rotation={[-0.2, 0.45, -0.08 * raise]}>
      <boxGeometry args={[0.048, 0.02, 0.02]} />
    </mesh>
    <mesh material={m.joint} position={[-0.058, 0.035 + 0.055 * raise, 0.113 - 0.01 * raise]} rotation={[-0.2 - 0.3 * raise, -0.45, -0.55 * raise]}>
      <boxGeometry args={[0.048, 0.02, 0.02]} />
    </mesh>
  </group>
);

/** Schutzanzug (weiß, ohne Logo/Aufdruck): Uniform-Farben, Handschuh-Farbe, Kapuze + Maske + Schutzbrille */
const HAZMAT_UNIFORM: Uniform = {jacket: '#f3f5f6', dark: '#cdd5db', collar: '#f3f5f6', pants: '#f3f5f6', cap: '#f3f5f6', band: '#f3f5f6', trim: '#e4e9ec', noCap: true, slippers: '#4aa3e0'};
const HAZMAT_GLOVE = '#4aa3e0';
const HazmatHood = () => {
  const m = useMemo(
    () => ({
      suit: new THREE.MeshStandardMaterial({color: '#f3f5f6', roughness: 0.8, flatShading: true}),
      seam: new THREE.MeshStandardMaterial({color: '#cdd5db', roughness: 0.8, flatShading: true}),
      mask: new THREE.MeshStandardMaterial({color: '#4b5157', roughness: 0.5, flatShading: true}),
      filter: new THREE.MeshStandardMaterial({color: '#e0a92a', roughness: 0.5, flatShading: true}),
      strap: new THREE.MeshStandardMaterial({color: '#2b2f35', roughness: 0.6, flatShading: true}),
      lens: new THREE.MeshStandardMaterial({color: '#9fd8f5', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.75, flatShading: true}),
      frame: new THREE.MeshStandardMaterial({color: '#e7eef3', roughness: 0.4, flatShading: true}),
    }),
    [],
  );
  return (
    <group>
      {/* Kapuze (offen vorn) */}
      <mesh material={m.suit} scale={[1.05, 1.18, 1.06]} rotation={[-0.25, 0, 0]} castShadow>
        <sphereGeometry args={[0.145, 12, 9, Math.PI * 0.18, Math.PI * 1.64]} />
      </mesh>
      <mesh material={m.seam} position={[0, -0.015, 0.06]} rotation={[0.15, 0, 0]}>
        <torusGeometry args={[0.118, 0.012, 5, 14]} />
      </mesh>
      {/* Schutzbrille */}
      <group position={[0, 0.03, 0.1]}>
        <mesh material={m.frame}>
          <boxGeometry args={[0.2, 0.065, 0.04]} />
        </mesh>
        <mesh material={m.lens} position={[0, 0.0, 0.022]}>
          <boxGeometry args={[0.18, 0.05, 0.01]} />
        </mesh>
        <mesh material={m.strap} position={[0, 0, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.13, 0.008, 4, 16]} />
        </mesh>
      </group>
      {/* Atemschutzmaske mit zwei Filtern */}
      <group position={[0, -0.05, 0.105]}>
        <mesh material={m.mask} scale={[1.1, 0.85, 0.7]} castShadow>
          <icosahedronGeometry args={[0.055, 1]} />
        </mesh>
        {[1, -1].map((sd) => (
          <mesh key={sd} material={m.filter} position={[0.055 * sd, -0.01, 0.015]} rotation={[Math.PI / 2, 0, sd * 0.5]}>
            <cylinderGeometry args={[0.03, 0.03, 0.03, 10]} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const Dummy = ({
  pose,
  bite = false,
  sting = false,
  pain = 0,
  barefoot = false,
  color,
  jacket = 0,
  pants = 0,
  breath = 0,
  breathPhase = 0,
  armbite = 0,
  redness = 0,
  plaster = 0,
  dressing = 0,
  coat = false,
  uniform,
  zap = 0,
  zapTime = 0,
  gloves = 0,
  teeth = 0,
  gap = 0,
  tooth,
  foam = 0,
  lunge = 0,
  blut = 0,
  fxTime = 0,
  heave = 0,
  brow = 0,
  angry = 0,
  stash = 0,
  wind = 0,
  windDir = 0,
  kid,
  partyhat = 0,
  gardenhat = 0,
  hat = false,
  paint = 0,
  glasses = 0,
  splat = 0,
  klecks = 0,
  wings = 0,
  lokcap = 0,
  jogger = 0,
  hazmat = 0,
  goggles = 0,
  slime = 0,
  muscle = 0,
  redrope = 0,
  firehelm = 0,
  toast = 0,
}: {
  /** roter Feuerwehrhelm 0 … 1 (bei < 1 schwebt er noch über dem Kopf; Spezial Nachbar brennt) */
  firehelm?: number;
  /** Marshmallow am Stock: 0 weiß … 1 goldbraun geröstet */
  toast?: number;
  /** dickes rotes Seil um den rechten Oberschenkel 0 … 1 (wird gewickelt; Spezial Legostein, comichaft) */
  redrope?: number;
  /** grüner Cartoon-Schleim an der rechten Hand + Tropfen 0 … 1 (Spezial Müll) */
  slime?: number;
  /** Cartoon-Muskeln 0 … 1: Bizeps, Schultern, Unterarme, Brust wachsen (Spezial Müll, Protein-Shot) */
  muscle?: number;
  /** Forscher-Schutzbrille 0 … 1 (rutscht von der Stirn auf die Augen) */
  goggles?: number;
  /** weißer Ganzkörper-Schutzanzug mit Kapuze, Atemschutzmaske, Schutzbrille, Gummihandschuhen + Überschuhen (0/1) */
  hazmat?: number;
  /** Lokführermütze 0 … 1 (bei < 1 schwebt sie noch über dem Kopf = wird aufgesetzt) */
  lokcap?: number;
  /** graue Jogginghose 0/1 (statt nackter Beine; ersetzt die lange Hose) */
  jogger?: number;
  /** Strohhut (Gartenhut) */
  hat?: boolean;
  /** grüne Farbe auf den Schuhen (0 … 1, ab 0,5 neon-grün) */
  paint?: number;
  /** Partyhütchen 0 … 1 (bei < 1 schwebt es noch über dem Kopf = wird aufgesetzt) */
  partyhat?: number;
  /** Gartenhut 0/1 */
  gardenhat?: number;
  /** Lesebrille 0 … 1 (rutscht auf die Nase) */
  glasses?: number;
  /** Joghurt-Kleckse am Kopf 0 … 1 */
  splat?: number;
  /** weißer Cartoon-Fleck (Tauben-Klecks) auf der linken Schulter 0 … 1 */
  klecks?: number;
  /** weiße Cartoon-Flügel am Rücken: 0 … 1 wachsen + öffnen, bis 2 = kräftig schlagen */
  wings?: number;
  /** Kinder-Dummy: größerer Kopf + Kappe oder Zöpfe in bunten Farben (Figur wird außen auf ca. 0,6 verkleinert) */
  kid?: Kid;
  /** Wind/Sog an der Jacke: 0 … 1 (Saum flattert), windDir = Richtung im Dummy-System (Bogenmaß, 0 = nach vorn) */
  wind?: number;
  windDir?: number;
  /** Augenbrauen (für Figuren ohne Gesicht): ab 0,01 sichtbar, bis 1 = rechte Braue hochgezogen ("Hm?") */
  brow?: number;
  /** strenger/wütender Blick: Brauen schräg nach innen unten 0 … 1 (Spezial USB) */
  angry?: number;
  /** Geldbündel, die vorn aus der Jacke schauen (0 … 3, braucht jacket) */
  stash?: number;
  /** Brustkorb hebt sich mit jedem Atemzug (Phase breathPhase), 0 … 1 */
  heave?: number;
  /** Schaumblasen am Mund 0 … 2 */
  foam?: number;
  /** Röntgen-Hinweis Lunge + Pfeil 0 … 1 */
  lunge?: number;
  /** Röntgen-Hinweis Magen → Blut 0 … 1 */
  blut?: number;
  /** Zeit für Schaum/Hinweise (friert beim Einfrieren mit ein) */
  fxTime?: number;
  pose: DummyPose;
  /** rote Boxhandschuhe 0/1 */
  gloves?: number;
  /** Zahnreihe zeigen 0/1 */
  teeth?: number;
  /** Zahnlücke 0/1 */
  gap?: number;
  /** Zahn in der Hand: grau, Markierung, Taschentuch */
  tooth?: ToothLook;
  /** unter Strom: Blitze um Hände, Arme, Kopf (0 … 1) – Zittern kommt über zapPose */
  zap?: number;
  /** Zeit für die Blitze (Bewegungszeit → friert beim Einfrieren mit ein) */
  zapTime?: number;
  bite?: boolean;
  sting?: boolean;
  pain?: number;
  barefoot?: boolean;
  /** andere Körperfarbe (z. B. Nachbar) – sonst Gelb */
  color?: string;
  /** Winterjacke 0 … 1 */
  jacket?: number;
  /** lange Hose 0 … 1 */
  pants?: number;
  /** Atemtempo (Atemzüge pro Sekunde) – 0 = keine Atemwolken */
  breath?: number;
  /** Atemzüge seit Abschnittsbeginn */
  breathPhase?: number;
  /** Bissstelle am linken Unterarm (kleiner roter Punkt) 0/1 */
  armbite?: number;
  /** Rötung um die Bissstelle: 0 = keine … 1 = rot … 2 = groß, ganzer Unterarm schimmert rot */
  redness?: number;
  /** Pflaster auf der Bissstelle 0 … 1 */
  plaster?: number;
  /** sterile Kompresse + Mullbinde auf der Bissstelle 0 … 1 */
  dressing?: number;
  /** weißer Arztkittel statt Winterjacke (Arzt-Figur) + Stethoskop */
  coat?: boolean;
  /** Uniform (Bahnmitarbeiterin, Bundespolizist): Jacke + Hose + Schirmmütze in festen Farben */
  uniform?: Uniform;
}) => {
  if (hazmat > 0.5) uniform = HAZMAT_UNIFORM;
  const m = useMats(color, coat, uniform, jogger > 0.5 ? '#8d939b' : undefined);
  const rubber = hazmat > 0.5 ? HAZMAT_GLOVE : uniform?.gloveColor;
  if (jogger > 0.5) pants = 1;
  if (uniform) {
    jacket = 1;
    pants = uniform.robe ? 0 : 1;
  }
  const time = useCurrentFrame() / 30;
  const wound: ArmWound | undefined =
    armbite > 0 || redness > 0 || plaster > 0 || dressing > 0 ? {bite: armbite, red: redness, plaster, dressing, time} : undefined;
  if (coat) jacket = 1;
  if (heave > 0.001) pose = {...pose, chest: pose.chest + 1.5 * heave * (0.5 - 0.5 * Math.cos(2 * Math.PI * breathPhase))};
  return (
    <group rotation={[0, pose.yaw ?? 0, 0]}>
    <group rotation={[pose.pitch, 0, 0]}>
      <group position={[0, pose.hipY, 0]}>
        {/* Becken */}
        <mesh material={m.body} scale={[1.25, 0.75, 0.85]} castShadow>
          <icosahedronGeometry args={[0.15, 1]} />
        </mesh>
        <Marker m={m} r={0.05} position={[0.19, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
        <Marker m={m} r={0.05} position={[-0.19, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
        {pose.belt > 0.6 && (
          <mesh material={m.belt} position={[0, 0.02, 0.145]}>
            <boxGeometry args={[0.4, 0.075, 0.025]} />
          </mesh>
        )}
        {pants > 0.5 && (
          <mesh material={m.pants} position={[0, -0.01, 0]} scale={[1.36, 0.82, 0.95]} castShadow>
            <icosahedronGeometry args={[0.15, 1]} />
          </mesh>
        )}
        <Leg m={m} limb={pose.legL} side={1} barefoot={barefoot} pants={pants} paint={paint} slipper={uniform?.slippers} />
        <Leg m={m} limb={pose.legR} side={-1} bite={bite} band={pose.band} sting={sting} pain={pain} barefoot={barefoot} time={time} pants={pants} paint={paint} slipper={uniform?.slippers} redrope={redrope} />
        {uniform?.robe && (
          <group>
            {/* Bademantel: Rock vom Becken bis übers Knie (sitzt locker), überlappende Vorderkante */}
            <mesh material={m.jacket} position={[0, -0.2, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.25, 0.46, 10, 1, true]} />
            </mesh>
            <mesh material={m.jacketDark} position={[0, -0.43, 0]}>
              <cylinderGeometry args={[0.252, 0.252, 0.03, 10, 1, true]} />
            </mesh>
            <mesh material={m.fur} position={[0.05, -0.2, 0.215]} rotation={[-0.1, 0, 0.05]}>
              <boxGeometry args={[0.05, 0.44, 0.012]} />
            </mesh>
          </group>
        )}
        {/* Oberkörper */}
        <group position={[0, 0.06, 0]} rotation={[pose.torsoX, pose.torsoY, pose.torsoZ]}>
          <mesh material={m.joint} position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.16, 8]} />
          </mesh>
          <mesh
            material={m.body}
            position={[0, 0.33 + 0.02 * pose.chest, 0]}
            scale={[1.3 * (1 + 0.05 * pose.chest), 1.25, 0.8 * (1 + 0.1 * pose.chest)]}
            castShadow
          >
            <icosahedronGeometry args={[0.18, 1]} />
          </mesh>
          <JacketBody m={m} amount={jacket} chest={pose.chest} wind={wind} windDir={windDir} time={fxTime} />
          {uniform?.robe && (
            <group>
              {/* Gürtel mit Schleife + Schalkragen */}
              <mesh material={m.fur} position={[0, 0.12, 0]}>
                <cylinderGeometry args={[0.19, 0.19, 0.05, 10]} />
              </mesh>
              <mesh material={m.fur} position={[0.08, 0.06, 0.18]} rotation={[0.1, 0, 0.2]}>
                <boxGeometry args={[0.035, 0.16, 0.02]} />
              </mesh>
              <mesh material={m.fur} position={[0.0, 0.42, 0.13]} rotation={[-0.35, 0, 0]}>
                <torusGeometry args={[0.11, 0.035, 5, 10, Math.PI]} />
              </mesh>
            </group>
          )}
          {jacket > 0.5 &&
            stash > 0.05 &&
            [0, 1, 2].slice(0, Math.ceil(stash)).map((i) => (
              <group key={`st${i}`} position={[0.06 - i * 0.06, 0.4, 0.15]} rotation={[-0.25, 0, Math.PI / 2 + (i - 1) * 0.3]} scale={1.3}>
                <MoneyBundle />
              </group>
            ))}
          {pose.bellyOn && (
            <mesh material={m.body} position={[0, 0.16, 0.05 + 0.02 * (pose.belly ?? 0)]} scale={[1.05, 0.78, 0.72 + 0.38 * (pose.belly ?? 0)]} castShadow>
              <icosahedronGeometry args={[0.14, 1]} />
            </mesh>
          )}
          <Marker m={m} r={0.06} position={[0, 0.36, 0.147]} />
          <ShoulderBelt m={m} amount={pose.belt} />
          <Arm m={m} limb={pose.armL} side={1} foreZ={pose.foreZL} ice={pose.ice} smartphone={pose.phoneL} sleeve={clamp((jacket - 0.5) * 2)} wound={wound} glove={gloves > 0.5} fist={pose.fists} rubber={rubber} muscle={muscle} />
          {pose.watchL && (
            <group position={[0.27, 0.44, 0]} rotation={[pose.armL.sx, 0, pose.armL.sz]}>
              <group position={[0, -0.31, 0]} rotation={[pose.armL.bend, 0, pose.foreZL]}>
                <group position={[0, -0.24, 0]} rotation={[0, -Math.PI / 2, 0]}>
                  <WristWatch />
                </group>
              </group>
            </group>
          )}
          <ToolItem pose={pose} />
          <FingerLItem pose={pose} />
          <HandItem pose={pose} time={time} zap={zap} zapTime={zapTime} tooth={tooth} toast={toast} />
          {zap > 0.01 && (
            <ZapAura
              anchors={[
                armPoint(pose.armR, -1, pose.foreZ, 0.33),
                armPoint(pose.armL, 1, 0, 0.33),
                armPoint(pose.armR, -1, pose.foreZ, 0),
                armPoint(pose.armL, 1, 0, 0),
                new THREE.Vector3(0, 0.78, 0),
                new THREE.Vector3(0, 0.36, 0.13),
                new THREE.Vector3(0.2, 0.3, 0),
                new THREE.Vector3(-0.2, 0.3, 0),
              ]}
              amount={zap}
              time={zapTime}
              seed={color ? color.length * 13 + color.charCodeAt(1) : 5}
              count={9}
            />
          )}
          <BothHandsItem pose={pose} time={time} />
          {coat && (
            <mesh material={m.joint} position={[0, 0.5, 0.05]} rotation={[1.1, 0, 0]}>
              <torusGeometry args={[0.12, 0.012, 5, 16, Math.PI * 1.15]} />
            </mesh>
          )}
          {coat && (
            <mesh material={m.steel} position={[0.07, 0.3, 0.2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.015, 10]} />
            </mesh>
          )}
          <Arm
            m={m}
            limb={pose.armR}
            side={-1}
            foreZ={pose.foreZ}
            phone={pose.phone}
            tweezers={pose.tweezers}
            smartphone={pose.smartphone}
            sleeve={clamp(jacket * 2)}
            glove={gloves > 0.5}
            fist={pose.fists}
            rubber={rubber}
            muscle={muscle}
          />
          {pose.spade && <HeldSpade pose={pose} />}
          {slime > 0.01 && <HandSlime pose={pose} amount={slime} time={time} />}
          {pose.itemL === 'shot' && <LeftShot pose={pose} time={time} />}
          {pose.itemL === 'marshbag' && <LeftBag pose={pose} />}
          {muscle > 0.01 &&
            [-1, 1].map((k) => (
              <mesh key={`pec${k}`} material={m.body} position={[k * 0.1, 0.4, 0.11 + 0.03 * muscle]} scale={[1 + 0.6 * muscle, 0.75 + 0.3 * muscle, 0.5 + 0.6 * muscle]} castShadow>
                <icosahedronGeometry args={[0.1, 1]} />
              </mesh>
            ))}
          {/* Hals + Kopf (ohne Gesicht) */}
          <mesh material={m.joint} position={[0, 0.58, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.055, 0.1, 6]} />
          </mesh>
          <group position={[0, kid ? 0.77 : 0.74, 0]} rotation={[pose.headX, pose.headY, 0]} scale={kid ? 1.32 : 1}>
            {kid && <KidHead kid={kid} />}
            <mesh material={m.body} scale={[0.9, 1.1, 0.95]} castShadow>
              <icosahedronGeometry args={[0.13, 1]} />
            </mesh>
            <Marker m={m} r={0.05} position={[0.118, 0.01, 0]} rotation={[0, Math.PI / 2, 0]} />
            <Marker m={m} r={0.05} position={[-0.118, 0.01, 0]} rotation={[0, -Math.PI / 2, 0]} />
            {pose.puffPhase !== undefined ? <BreathPuffs phase={pose.puffPhase} rate={1 / 6} life={3.2} /> : <BreathPuffs phase={breathPhase} rate={breath} />}
            {teeth > 0.5 && <TeethRow gap={gap > 0.5} />}
            {(pose.mouthO ?? 0) > 0.02 && (
              <mesh position={[0, -0.05, 0.12]} scale={[1.15, 0.7 + 1.0 * clamp(pose.mouthO ?? 0), 0.5]}>
                <sphereGeometry args={[0.05, 10, 8]} />
                <meshStandardMaterial color="#241512" roughness={0.8} />
              </mesh>
            )}
            {uniform && !uniform.nocap && !uniform.noCap && !uniform.helmet && !uniform.firehelmet && <UniformCap m={m} hair={!!uniform.hair} />}
            {uniform?.helmet && <RaceHelmet color={uniform.helmet} />}
            {uniform?.firehelmet && <FireHelmet color={uniform.firehelmet} />}
            {firehelm > 0.01 && (
              <group position={[0, (1 - clamp(firehelm)) * 0.35, 0]}>
                <FireHelmet />
              </group>
            )}
            {hazmat > 0.5 && <HazmatHood />}
            {partyhat > 0.01 && (
              <group position={[0.02, 0.12 + (1 - clamp(partyhat)) * 0.3, 0.01]} rotation={[-0.12, 0, -0.18]}>
                <PartyHat />
              </group>
            )}
            {hat && <StrawHat />}
            {lokcap > 0.01 && (
              <group position={[0, (1 - clamp(lokcap)) * 0.3, 0]}>
                <LocoCap />
              </group>
            )}
            {gardenhat > 0.5 && (
              <group position={[0, 0.1, 0]} rotation={[-0.1, 0, 0]}>
                <GardenHat />
              </group>
            )}
            {brow > 0.01 && angry < 0.01 && <Brows m={m} raise={clamp((brow - 0.1) / 0.9)} />}
            {angry > 0.01 && <AngryBrows m={m} k={clamp(angry)} />}
            <Foam amount={foam} time={fxTime} />
            <ReadingGlasses amount={glasses} />
            <ResearchGoggles amount={goggles} />
            {uniform?.shades && <SunGlasses />}
            <HeadSplat amount={splat} />
          </group>
          <BodyHint lunge={lunge} blut={blut} time={fxTime} />
          <ShoulderSplat amount={klecks} />
          <AngelWings amount={wings} time={time} />
          {uniform?.tie && (
            <group position={[0, 0.47, 0.205]} rotation={[-0.25, 0, 0]}>
              <mesh material={m.fur} position={[0, 0.03, -0.01]} rotation={[0, 0, Math.PI]}>
                <circleGeometry args={[0.07, 3]} />
              </mesh>
              <mesh position={[0, 0.0, 0.004]}>
                <boxGeometry args={[0.035, 0.03, 0.015]} />
                <meshStandardMaterial color={uniform.tie} flatShading />
              </mesh>
              <mesh position={[0, -0.11, 0.008]} rotation={[0.08, 0, 0]} scale={[1, 1, 0.3]}>
                <coneGeometry args={[0.035, 0.2, 4, 1]} />
                <meshStandardMaterial color={uniform.tie} flatShading />
              </mesh>
            </group>
          )}
          {uniform?.bowtie && (
            <group position={[0, 0.47, 0.205]} rotation={[-0.25, 0, 0]}>
              {/* weiße Hemdbrust (V) wie bei der Krawatte */}
              <mesh material={m.fur} position={[0, -0.005, -0.008]} rotation={[0, 0, Math.PI]} scale={[1.05, 1.25, 1]}>
                <circleGeometry args={[0.085, 3]} />
              </mesh>
            </group>
          )}
          {uniform?.bowtie && (
            <group position={[0, 0.515, 0.222]} rotation={[-0.3, 0, 0]}>
              {[-1, 1].map((k) => (
                <mesh key={k} position={[k * 0.045, 0, 0]} rotation={[0, 0, (k * Math.PI) / 2]} scale={[1, 1, 0.45]}>
                  <coneGeometry args={[0.034, 0.08, 4, 1]} />
                  <meshStandardMaterial color={uniform.bowtie} flatShading />
                </mesh>
              ))}
              <mesh position={[0, 0, 0.008]}>
                <boxGeometry args={[0.028, 0.03, 0.02]} />
                <meshStandardMaterial color={uniform.bowtie} flatShading />
              </mesh>
            </group>
          )}
          {uniform?.tails &&
            [-1, 1].map((k) => (
              <mesh key={`tail${k}`} material={m.jacket} position={[k * 0.07, -0.13, -0.15]} rotation={[0.16, 0, k * 0.05]} castShadow>
                <boxGeometry args={[0.13, 0.42, 0.03]} />
              </mesh>
            ))}
          {uniform?.scarf && (
            <mesh material={m.scarf} position={[0, 0.5, 0.15]} rotation={[0.35, 0, Math.PI]}>
              <circleGeometry args={[0.085, 3]} />
            </mesh>
          )}
        </group>
      </group>
    </group>
    </group>
  );
};
