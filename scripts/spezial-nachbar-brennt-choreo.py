# Hilfsskript: erzeugt scenarios/spezial-nachbar-brennt.json (Texte Buchstabe für Buchstabe vom Inhaber) und richtet die Bewegungen
# nach den Wort-Zeitstempeln der Stimme aus. Aufruf: python3 scripts/spezial-nachbar-brennt-choreo.py
# Format: SPEZIAL (keine richtige Antwort). Schema wie spezial-mitbewohner-joghurt (Vorlage) / spezial-muell-fluessigkeit (gleiche Straße).
# Darstellung (Vorgabe Inhaber): comichaft + harmlos, niemand wird verletzt. Bunte Cartoon-Flammen, dicke Comic-Rauchwolken, alle Nachbarn
# stehen sicher draußen auf dem Gehweg, die Häuser sind leer. Keine realistischen Brandfolgen: abgebrannt = Comic-Ruine (Kohlehaufen,
# einsamer Kamin, die Haustür steht allein im Rahmen). Wie die anderen Häuser in C zu brennen anfangen, wird NICHT gezeigt.
# Keine Logos (Feuerwehr-Ausbilder, Gerätehaus, Preisschild, Tüte ohne Marken/Wappen).
# Bühnen: "siedlung" (src/stage/Settlement.tsx SIEDLUNG: Häuser = Objekte haus/haus1 … bei (x, −12.5), face 180, Vorderseite z −9,
#         weißer Zaun z −5.45, Gehweg hinten z −3 … −5, Straße z −3 … 3, Gehweg vorn z 3 … 5) und "uebungsplatz" (src/stage/FireDrill.tsx UEBUNG).
#  Situation: Totale – das Nachbarhaus (haus1, x 12) brennt lichterloh, der Dummy + Nachbarn stehen auf dem Gehweg → Flammen/Rauch nah →
#             Dummy schaut gelangweilt auf die Uhr („wie immer“) → „Was machst du?“ Fragezeichen.
#  A: (Karte) kratzt sich am Kopf vor dem Feuer. (Szene) Übungsplatz im Zeitraffer: Laufen (Tag 1) → Liegestütze (Tag 90) → Schlauch
#     ausrollen (Tag 365), Ausbilder schaut zu → zurück auf der Straße: rennt mit Helm an → vom Haus ist nur noch die Comic-Ruine übrig.
#  B: (Karte) kommt mit der Marshmallow-Tüte aus seinem Haus. (Szene) verteilt im Eiltempo Stöcke an die Nachbarn → alle halten extralange
#     Stöcke über den Zaun ins Warme, Schild „NACHBARSCHAFTS-GRILLEN“ ploppt auf → Marshmallow wird goldbraun.
#  C: (Karte) tippt aufs Handy. (Szene) telefoniert lässig („Hm?“) → Preisschild „MENGENRABATT“ ploppt auf, zeigt auf die Straße →
#     Totale: auch die anderen Nachbarhäuser haben kleine Cartoon-Flammen, Nachbarn staunen vorn auf dem Gehweg, Dummy Daumen hoch.
# Spezial-Regeln: 61–66 s, Abstimmung nur „Also, was machst du?“, Outro + „Neue Video-Ideen? Ab in die Kommentare!“ (Regel 5).
import json, os, math, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fitcam_fast import fit
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ID = 'spezial-nachbar-brennt'
S = dict(
situation="Das Haus deines Nachbarn brennt mal wieder. Qualmt und lodert wie immer. Was machst du?",
o1c="Feuerwehrmann-Ausbildung", o1s="A: Du machst erst mal eine Ausbildung zum Feuerwehrmann und kommst dann helfen.",
o2c="Nachbar-Gutscheine", o2s="B: Du verteilst Marshmallows an die Straße und nennst es spontanes Nachbarschafts-Grillen.",
o3c="Mengenrabatt", o3s="C: Du rufst die Feuerwehr an und fragst nach Mengenrabatt, weil du die Nachbarhäuser auch angezündet hast.",
e1="Erst mal in Ruhe die Feuerwehrausbildung durchziehen. Wenn du dann endlich ankommst, ist schon alles vorbei.",
e2="Marshmallows an die Straße verteilt. Fertig ist das spontane Nachbarschafts-Grillen.",
e3="Bei der Feuerwehr angerufen und direkt nach Mengenrabatt gefragt. Wenn schon, dann richtig.",
vote="Also, was machst du?",
# Outro des Inhabers Buchstabe für Buchstabe + (Spezial-Regel 5, Wunsch Inhaber) angehängt: „Neue Video-Ideen? Ab in die Kommentare!“
outro="Schreib A, B oder C in die Kommentare, markier jemanden, dem das auch immer passiert, und folg gerne für mehr. Neue Video-Ideen? Ab in die Kommentare!",
)
EXTRA = {1: float(os.environ.get('EXA', 0.0)), 2: float(os.environ.get('EXB', 0.0)), 3: float(os.environ.get('EXC', 0.0))}
TAIL = float(os.environ.get('TAIL', 0.3))
SCENE_LEAD = float(os.environ.get('SCENE_LEAD', 0.6))
OUTRO_MIN = float(os.environ.get('OUTRO_MIN', 0.0))
VOTE_LEN = float(os.environ.get('VOTE_LEN', 5.6))
NO_VOTE = os.environ.get('NO_VOTE', '0') == '1'

LEAD = {'situation': 0.3, 'option1': 0.15, 'option2': 0.15, 'option3': 0.15, 'explain1': SCENE_LEAD, 'explain2': SCENE_LEAD, 'explain3': SCENE_LEAD, 'countdown': 0.1, 'outro': 0.3}
MINLEN = {'situation': 5, 'explain1': 6, 'explain2': 6, 'explain3': 7, 'countdown': 5, 'outro': 3}   # wie MIN_LEN in src/data/timeline.ts
TEXT = {'situation': S['situation'], 'option1': S['o1s'], 'option2': S['o2s'], 'option3': S['o3s'],
        'explain1': S['e1'], 'explain2': S['e2'], 'explain3': S['e3'], 'countdown': S['vote'], 'outro': S['outro']}
vd = f'{ROOT}/public/voice/{ID}'
dur = json.load(open(f'{vd}/durations.json')) if os.path.exists(f'{vd}/durations.json') else {}
ali = json.load(open(f'{vd}/alignment.json')) if os.path.exists(f'{vd}/alignment.json') else {}

def cliplen(c):
    a = dur.get(c, 0.84 + 0.0594 * len(TEXT[c]))
    return round(max(LEAD[c] + a + TAIL, MINLEN.get(c, 0)) * 30) / 30
def answer_parts(n):
    card = cliplen(f'option{n}')
    scene = cliplen(f'explain{n}') + round(EXTRA[n] * 30) / 30
    return card, scene, card + scene
def seclen(sec):
    if sec.startswith('answer'):
        return answer_parts(int(sec[-1]))[2]
    if sec == 'countdown':
        return max(cliplen('countdown'), round(VOTE_LEN * 30) / 30)
    if sec == 'outro':
        return max(cliplen('outro'), OUTRO_MIN or 4)
    return cliplen(sec)
def st_of(c, phrase, last=False, nth=0):
    txt = TEXT[c]
    if last:
        i = txt.rindex(phrase)
    else:
        i = -1
        for _ in range(nth + 1):
            i = txt.index(phrase, i + 1)
    if c in ali:
        return ali[c]['character_start_times_seconds'][i]
    return (0.84 + 0.0594 * len(txt)) * i / len(txt)
def cue(sec, clip, phrase, last=False, nth=0):
    off = 0.0
    if sec.startswith('answer') and clip.startswith('explain'):
        off = answer_parts(int(sec[-1]))[0]
    return round((off + LEAD[clip] + st_of(clip, phrase, last, nth)) / seclen(sec), 4)
r3 = lambda x: round(x, 4)
HIDE = -30.0
def K(t, x, z, motion, face=None, **kw):
    d = {'t': r3(max(0, min(1, t))), 'x': round(x, 3), 'z': round(z, 3), 'motion': motion}
    if face is not None: d['face'] = round(face, 2)
    if 'y' not in kw and 'attach' not in kw: kw['y'] = 0.0
    d.update({k: (round(v, 3) if isinstance(v, float) else v) for k, v in kw.items()}); return d
def te(t):
    return (0.5 - 0.5 * math.cos(math.pi * t)) * 0.35 + t * 0.65
def inv_te(y):
    lo, hi = 0.0, 1.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if te(mid) < y: lo = mid
        else: hi = mid
    return lo
def cam(t, pos, look, fov=None):
    d = {'t': round(te(max(0, min(1, t))), 4), 'pos': [round(v, 3) for v in pos], 'look': look if isinstance(look, str) else [round(v, 3) for v in look]}
    if fov: d['fov'] = fov
    return d
ANS = (100, 980, 480, 1215)
SIT = (100, 980, 280, 1215)
_fits = {}
def F(points, az, el, box=ANS, push=0.06, fov=38):
    key = json.dumps([points, az, el, box, fov])
    if key not in _fits:
        r = fit(points, az, el, fov, box) or fit(points, az, el, fov, box, dmax=250)
        assert r, f'keine Kamera gefunden: {points} {az} {el}'
        _fits[key] = r
    c, l, _ = _fits[key]
    return (c, l, fov if fov != 38 else None, push)
def shot(t0, t1, f, push=None):
    c, l, fv, p = f
    p = p if push is None else push
    c2 = [c[i] + (l[i] - c[i]) * p for i in range(3)]
    return [cam(t0, c, l, fv), cam(r3(t1), c2, l, fv)]
def face_to(a, b):
    return round(math.degrees(math.atan2(b[0] - a[0], -(b[1] - a[1]))) % 360, 1)
def rot(face, lx, lz):
    """lokale Koordinaten (x: + = links der Figur, z vorn) einer Figur mit Blickrichtung face → Welt-Versatz (dx, dz)"""
    th = math.radians(180 - face)
    return lx * math.cos(th) + lz * math.sin(th), -lx * math.sin(th) + lz * math.cos(th)
def W(pos, face, local):
    dx, dz = rot(face, local[0], local[2])
    return [pos[0] + dx, local[1], pos[1] + dz]

class Cast:
    """Sichtbarkeit je Einstellung: Figur nur in [t0, t1] zeigen, sonst y −30 (wie spezial-cookies)"""
    def __init__(self): self.parts = {}
    def add(self, name, t0, t1, keys): self.parts.setdefault(name, []).append((r3(t0), r3(t1), keys))
    def build(self):
        out = {}
        for name, parts in self.parts.items():
            parts.sort(key=lambda p: p[0]); ks = []
            for pi, (t0, t1, keys) in enumerate(parts):
                keys = sorted(keys, key=lambda k: k['t'])
                if len(keys) == 1:
                    k2 = dict(keys[0]); k2['t'] = t1; k2.pop('cut', None); keys = keys + [k2]
                first = dict(keys[0]); last = dict(keys[-1])
                joinP = pi > 0 and parts[pi - 1][1] >= t0 - 0.004
                joinN = pi + 1 < len(parts) and parts[pi + 1][0] <= t1 + 0.004
                if joinP:
                    keys[0] = dict(keys[0]); keys[0]['cut'] = True
                if joinN:
                    keys[-1] = dict(keys[-1]); keys[-1]['t'] = r3(t1 - 0.0015)
                    t1 = r3(t1 - 0.0015)
                if t0 > 0 and not joinP:
                    h = dict(first); h['t'] = r3(max(0, t0 - 0.002)); h['y'] = HIDE; h.pop('attach', None); h.pop('cut', None); h['hand'] = 0
                    ks.append(h)
                for k in keys:
                    k = dict(k); k['t'] = r3(min(max(k['t'], t0), t1)); ks.append(k)
                if keys[-1]['t'] < t1 - 1e-4:
                    k = dict(keys[-1]); k['t'] = r3(t1); k.pop('cut', None); ks.append(k)
                if t1 < 1 and not joinN:
                    h = dict(last); h['t'] = r3(min(1, t1 + 0.002)); h['y'] = HIDE; h.pop('attach', None); h.pop('cut', None); h['hand'] = 0
                    ks.append(h)
            if parts[0][0] > 0:
                h = dict(ks[0]); h['t'] = 0.0; h['y'] = HIDE; h['hand'] = 0
                ks.insert(0, h)
            ks.sort(key=lambda k: k['t'])
            out[name] = ks
        return out

# =====================================================================================================
# feste Plätze (Straße: SIEDLUNG; Übungsplatz: UEBUNG; Maße der Bewegungen: BRAND in src/actors/Dummy.tsx)
# =====================================================================================================
STAGE = 'siedlung'
STAGE_DRILL = 'uebungsplatz'
HZ = -12.5; FRONT = -9.0; FENCE = -5.45
NB = (12.0, HZ)                        # brennendes Nachbarhaus (haus1)
HOUSES = {'haus': (0.0, 0), 'haus1': (12.0, 2), 'haus2': (24.0, 1), 'haus3': (-12.0, 3), 'haus4': (-24.0, 4)}
FIRES_C = {'hausfeuer2': (24.0, -0.45), 'hausfeuer3': (-12.0, -0.5), 'hausfeuer4': (-24.0, -0.55)}  # kleine Flammen in C (size)
D0 = (6.4, -4.1); F0 = face_to(D0, (NB[0], FRONT))
NBRS = {'anwohner1': (10.3, -3.85, 345.0), 'anwohner2': (13.4, -3.6, 0.0), 'anwohner3': (15.6, -4.0, 15.0)}
PUSH_HANDS = 1.36; HOSE_AHEAD = 0.72; HOSE_R = 0.3; STICK = 3.1; ROAST_PITCH = 0.2; ROAST_HAND = (-0.2, 1.14, 0.44)
UE_RUNZ = 1.6; UE_PUSH = (0.0, 3.2); UE_HOSEZ = 5.0
def body(x, z, h=1.95, w=0.42):
    return [[x - w, 0, z - 0.3], [x + w, h, z + 0.3]]
def house_pts(x, top=7.8):
    return [[x - 3.6, 0, FRONT], [x + 3.6, top, FRONT], [x - 3.6, 0, HZ - 3.5]]
def add_houses(c, t0, t1, ruin=False, fire=1.0, smoke=1.0, others=False, nb_fire=None):
    """Straße: alle Häuser (+ Feuer). ruin = Nachbarhaus abgebrannt. others = auch die anderen Häuser brennen (C)."""
    for name, (x, look) in HOUSES.items():
        if ruin and name == 'haus1':
            continue
        c.add(name, t0, t1, [K(t0, x, HZ, 'park', 180, mark=float(look))])
    if ruin:
        c.add('ruine', t0, t1, [K(t0, NB[0], HZ, 'park', 180, smoke=1.0)])
    else:
        keys = nb_fire or [K(t0, NB[0], HZ, 'park', 180, fire=fire, smoke=smoke, size=0.0)]
        c.add('hausfeuer', t0, t1, keys)
    if others:
        for name, (x, sz) in FIRES_C.items():
            c.add(name, t0, t1, [K(t0, x, HZ, 'park', 180, fire=0.8, smoke=0.55, size=sz)])
def add_neighbors(c, t0, t1, motion='stand', where=None, **kw):
    for name, (x, z, f) in (where or NBRS).items():
        c.add(name, t0, t1, [K(t0, x, z, motion, f, **kw)])

# =====================================================================================================
# Situation: Totale Brand → Flammen nah → Dummy schaut gelangweilt auf die Uhr → Fragezeichen
# =====================================================================================================
L0 = 'situation'
TS = seclen(L0); ss = lambda s: s / TS
c_qu = cue(L0, 'situation', 'Qualmt'); c_wie = cue(L0, 'situation', 'wie immer'); c_was = cue(L0, 'situation', 'Was machst')
cs_ = Cast()
add_houses(cs_, 0, 1)
add_neighbors(cs_, 0, 1, 'stand')
cs_.add('dummy', 0, 1, [K(0, *D0, 'stand', F0, question=0.0), K(r3(c_wie - 0.002), *D0, 'stand', F0), K(c_wie, *D0, 'watchtap', F0),
                        K(r3(c_was + ss(0.05)), *D0, 'watchtap', F0, question=0.0), K(r3(c_was + ss(0.2)), *D0, 'stand', 200, question=0.0),
                        K(r3(c_was + ss(0.55)), *D0, 'stand', 200, question=1.0), K(1, *D0, 'stand', 200, question=1.0)])
situation = {
 'camera': [
   # Totale über die Straße: brennendes Nachbarhaus, Dummy + Nachbarn auf dem Gehweg
   *shot(0, c_qu - 0.003, ([5.0, 3.4, 15.5], [9.6, 3.4, -9.0], 50, None), push=0.06),
   # Qualmt und lodert: Flammen + Rauch am Dach nah
   *shot(c_qu, c_wie - 0.003, ([8.2, 3.2, -0.6], [12.0, 6.2, -9.0], 56, None), push=0.07),
   # wie immer: Dummy schaut gelangweilt auf die Uhr, das Feuer dahinter
   *shot(c_wie, c_was - 0.003, F([*body(*D0), [NB[0] - 2.5, 3.8, FRONT]], -28, 4, SIT), push=0.05),
   # Was machst du? Dummy dreht sich zur Kamera, Fragezeichen
   *shot(c_was, 1, F([[D0[0] - 0.7, 0, D0[1] - 0.3], [D0[0] + 0.7, 2.5, D0[1] + 0.3]], 12, 4, SIT), push=0.06),
 ],
 'actors': cs_.build(), 'stage': STAGE,
 'sfx': [{'t': 0.02, 'id': 'brand-prasseln', 'volume': 0.75}, {'t': r3(c_qu), 'id': 'feuer-auflodern', 'volume': 0.6},
         {'t': r3(c_wie + ss(0.3)), 'id': 'tick', 'volume': 0.5}, {'t': r3(c_was + ss(0.55)), 'id': 'plopp', 'volume': 0.5}],
}

# =====================================================================================================
# Antwort A: Karte = kratzt sich am Kopf. Szene = Übungsplatz im Zeitraffer (Laufen, Liegestütze, Schlauch) → Straße: Ruine
# =====================================================================================================
A = 'answer1'
cardA, sceneA, TA = answer_parts(1)
sA = r3(cardA / TA); sa = lambda s: s / TA
c_erst = cue(A, 'explain1', 'Erst'); c_feu = cue(A, 'explain1', 'Feuerwehrausbildung'); c_durch = cue(A, 'explain1', 'durchziehen')
c_wenn = cue(A, 'explain1', 'Wenn du'); c_ist = cue(A, 'explain1', 'ist schon')
cA = Cast()
add_houses(cA, 0, sA)
add_neighbors(cA, 0, sA, 'stand')
cA.add('dummy', 0, sA, [K(0, *D0, 'stand', F0), K(r3(sa(0.3)), *D0, 'sheepish', F0), K(sA, *D0, 'sheepish', F0)])
# --- Übungsplatz (ab sA) ---
t_d0 = sA; t_d1 = c_feu; t_d2 = c_durch; t_d3 = c_wenn
# 1) Laufen auf der Bahn (Zeitraffer, schnell)
RUN0 = (-9.0, UE_RUNZ); RUN1 = (5.5, UE_RUNZ)
cA.add('dummy', t_d0, t_d1, [K(t_d0, *RUN0, 'run', 90, firehelm=1.0), K(t_d1, *RUN1, 'run', 90, firehelm=1.0)])
# 2) Liegestütze (Füße bei UE_PUSH, Körper nach +x)
cA.add('dummy', t_d1, t_d2, [K(t_d1, *UE_PUSH, 'pushup', 90, firehelm=1.0), K(t_d2, *UE_PUSH, 'pushup', 90, firehelm=1.0)])
# 3) Schlauch ausrollen (nach +x)
HX0 = -5.0; HX1 = 3.4
cA.add('dummy', t_d2, t_d3, [K(t_d2, HX0, UE_HOSEZ, 'hoseroll', 90, firehelm=1.0), K(t_d3, HX1, UE_HOSEZ, 'hoseroll', 90, firehelm=1.0)])
hose = []
N = 8
for i in range(N + 1):
    u = i / N; x = HX0 + (HX1 - HX0) * u
    hose.append(K(r3(t_d2 + (t_d3 - t_d2) * u), x + HOSE_AHEAD, UE_HOSEZ, 'park', 90, fill=round(x - HX0 + 0.05, 3), turn=round(math.degrees((x - HX0) / HOSE_R), 1)))
cA.add('schlauch', t_d2, t_d3, hose)
# Ausbilder: tippt auf die Uhr beim Laufen, Arme verschränkt bei den Liegestützen, Daumen hoch beim Schlauch
AUS_RUN = (1.2, 3.6); AUS_PUSH = (2.5, 1.5); AUS_HOSE = (5.6, 3.2)
cA.add('ausbilder', t_d0, t_d1, [K(t_d0, *AUS_RUN, 'watchtap', 200)])
cA.add('ausbilder', t_d1, t_d2, [K(t_d1, *AUS_PUSH, 'armscross', face_to(AUS_PUSH, (1.2, UE_PUSH[1])))])
cA.add('ausbilder', t_d2, t_d3, [K(t_d2, *AUS_HOSE, 'stand', face_to(AUS_HOSE, (0, UE_HOSEZ))), K(r3(t_d2 + (t_d3 - t_d2) * 0.45), *AUS_HOSE, 'thumbsup', face_to(AUS_HOSE, (0, UE_HOSEZ)))])
# --- zurück auf der Straße (ab c_wenn): rennt mit Helm an → Ruine ---
ARR0 = (-1.5, -3.9); ARR1 = (7.6, -4.0)
t_arr = r3(min(c_ist - sa(0.15), c_wenn + sa(1.5)))
add_houses(cA, t_d3, 1, ruin=True)
cA.add('dummy', t_d3, 1, [K(t_d3, *ARR0, 'run', 90, firehelm=1.0), K(r3(t_arr - 0.002), *ARR1, 'run', 90, firehelm=1.0),
                          K(t_arr, *ARR1, 'stand', face_to(ARR1, (NB[0], FRONT)), firehelm=1.0),
                          K(r3(c_ist + sa(0.45)), *ARR1, 'sheepish', face_to(ARR1, (NB[0], FRONT)), firehelm=1.0), K(1, *ARR1, 'sheepish', face_to(ARR1, (NB[0], FRONT)), firehelm=1.0)])
# Nachbarn stehen vor der Ruine, zucken mit den Schultern / staunen
add_neighbors(cA, t_d3, 1, 'stand')
stA = [{'t': 0, 'stage': STAGE}, {'t': round(inv_te(te(sA)), 4), 'stage': STAGE_DRILL}, {'t': round(inv_te(te(c_wenn)), 4), 'stage': STAGE}]
camA = [
  # Karte: Dummy kratzt sich am Kopf, Feuer dahinter
  *shot(0, sA - 0.003, F([*body(*D0), [NB[0] - 2.5, 3.8, FRONT]], -22, 4, ANS), push=0.04),
  # Tag 1: Laufen (seitlich, Pylonen + Turm dahinter)
  *shot(sA, c_feu - 0.003, F([[RUN0[0] + 3.5, 0, UE_RUNZ - 0.5], [RUN1[0], 1.9, UE_RUNZ + 0.5], *body(*AUS_RUN)], 4, 6, ANS), push=0.03),
  # Tag 90: Liegestütze (Ausbilder schaut)
  *shot(c_feu, c_durch - 0.003, F([[UE_PUSH[0] - 0.3, 0, UE_PUSH[1] - 0.4], [UE_PUSH[0] + 1.9, 1.0, UE_PUSH[1] + 0.4], *body(*AUS_PUSH)], 18, 8, ANS), push=0.05),
  # Tag 365: Schlauch ausrollen
  *shot(c_durch, c_wenn - 0.003, F([[HX0 - 0.3, 0, UE_HOSEZ - 0.4], [HX1 + 1.1, 1.5, UE_HOSEZ + 0.4], *body(*AUS_HOSE)], 8, 10, ANS), push=0.04),
  # zurück auf der Straße: rennt mit Helm an (eng, das Haus des Dummys dahinter)
  *shot(c_wenn, c_ist - 0.003, ([3.4, 1.4, 4.6], [3.4, 1.2, -4.0], 48, None), push=0.04),
  # alles vorbei: Ruine raucht, Dummy verlegen, Nachbarn davor
  *shot(c_ist, 1, F([*body(*ARR1), [NB[0] - 3.8, 0, FRONT], [NB[0] + 3.8, 6.8, FRONT], [NB[0], 0, HZ - 3.5]], -14, 6, ANS, fov=46), push=0.04),
]
expA = {
 'camera': camA, 'actors': cA.build(), 'stage': stA,
 'counter': [{'t': r3(sA + sa(0.15)), 'text': 'TAG\n1'}, {'t': r3(c_feu + sa(0.05)), 'text': 'TAG\n90'}, {'t': r3(c_durch + sa(0.05)), 'text': 'TAG\n365'}, {'t': r3(c_wenn), 'text': ''}],
 'sfx': [{'t': r3(sa(0.4)), 'id': 'brand-prasseln', 'volume': 0.45}, {'t': r3(sA + sa(0.05)), 'id': 'trillerpfeife', 'volume': 0.7},
         {'t': r3(sA + sa(0.1)), 'id': 'zeitraffer', 'volume': 0.5}, {'t': r3(sA + sa(0.2)), 'id': 'schritte-rennen', 'volume': 0.6},
         {'t': r3(c_feu + sa(0.05)), 'id': 'zeitraffer', 'volume': 0.45}, {'t': r3(c_durch + sa(0.05)), 'id': 'schlauch-rollen', 'volume': 0.8},
         {'t': r3(c_durch + sa(0.6)), 'id': 'trillerpfeife', 'volume': 0.5}, {'t': r3(c_wenn + sa(0.05)), 'id': 'schritte-rennen', 'volume': 0.7},
         {'t': r3(c_ist), 'id': 'leere-wind', 'volume': 0.7}, {'t': r3(c_ist + sa(0.5)), 'id': 'puff', 'volume': 0.4}],
}

# =====================================================================================================
# Antwort B: Karte = kommt mit der Tüte aus seinem Haus. Szene = verteilt Stöcke → alle rösten über den Zaun → Schild → goldbraun
# =====================================================================================================
B = 'answer2'
cardB, sceneB, TB = answer_parts(2)
sB = r3(cardB / TB); sb = lambda s: s / TB
c_mar = cue(B, 'explain2', 'Marshmallows'); c_fer = cue(B, 'explain2', 'Fertig'); c_nach = cue(B, 'explain2', 'Nachbarschafts')
cB = Cast()
add_houses(cB, 0, 1)
WALK0 = (0.0, -7.6); WALK1 = (1.0, -4.3); WALK2 = (4.2, -4.2)
t_w1 = r3(sb(1.1))
cB.add('dummy', 0, sB, [K(0, *WALK0, 'marshwalk', 180), K(t_w1, *WALK1, 'marshwalk', 150), K(r3(sB * 0.8), *WALK2, 'marshwalk', 90), K(r3(sB * 0.8 + 0.002), *WALK2, 'marshstand', 90), K(sB, *WALK2, 'marshstand', 90)])
add_neighbors(cB, 0, sB, 'stand')
# Röst-Reihe am Zaun (Blick zum Haus = face 0): vor den unteren Fenstern (x 9.7 / 14.3) + dazwischen
ROW = {'dummy': (9.7, -4.75), 'anwohner1': (11.2, -4.75), 'anwohner2': (12.8, -4.75), 'anwohner3': (14.3, -4.75)}
# Verteilen (Zeitraffer, von rechts nach links), Dummy steht hinter den Nachbarn (Straßenseite) und reicht über die Schulter
order = ['anwohner3', 'anwohner2', 'anwohner1']
t0b = r3(sB + sb(0.05)); span = (c_fer - sb(0.12) - t0b)
step = span / 3.6
keysD = []
for i, n in enumerate(order):
    x, z = ROW[n]
    ta = r3(t0b + i * step); tb = r3(ta + step * 0.62)
    keysD += [K(ta, x + 0.35, z + 1.25, 'handout', 0), K(tb, x + 0.35, z + 1.25, 'handout', 0), K(r3(tb + 0.002), x + 0.35, z + 1.25, 'marshwalk', 270)]
    cB.add(n, sB, 1, [K(sB, x, z, 'stand', 0), K(r3(tb - 0.002), x, z, 'stand', 0), K(tb, x, z, 'roast', 0, toast=0.0),
                      K(r3(c_nach), x, z, 'roast', 0, toast=0.15), K(1, x, z, 'roast', 0, toast=0.85)])
t_own = r3(t0b + 3 * step)
keysD[0]['cut'] = True
keysD += [K(r3(t_own - 0.002), ROW['dummy'][0] + 0.3, ROW['dummy'][1] + 0.6, 'walk', 240), K(t_own, *ROW['dummy'], 'roast', 0, toast=0.0), K(r3(c_nach), *ROW['dummy'], 'roast', 0, toast=0.2), K(1, *ROW['dummy'], 'roast', 0, toast=1.0)]
cB.add('dummy', sB, 1, keysD)
SIGN = (7.2, -3.25)
t_sign = r3(c_nach - sb(0.05))
cB.add('grillschild', t_sign, 1, [K(t_sign, *SIGN, 'show', 200)])
TIP = W(ROW['dummy'], 0, [-0.2, 1.14 + STICK * math.sin(ROAST_PITCH), 0.44 + STICK * math.cos(ROAST_PITCH)])
def check_b():
    """Stöcke reichen über den Zaun, Marshmallow bleibt vor der Fassade (nicht im Haus), alle Stöcke verteilt bevor „Fertig“."""
    assert TIP[2] > FRONT + 0.5, ('B: Marshmallow steckt in der Fassade', TIP)
    assert TIP[2] < FENCE - 1.5, ('B: Stock reicht nicht über den Zaun', TIP)
    assert t_own < c_fer + 0.01, ('B: Verteilen zu spät', t_own, c_fer)
    return [round(v, 2) for v in TIP]
camB = [
  # Karte: kommt mit der Tüte aus seinem Haus, Feuer rechts dahinter
  *shot(0, sB - 0.003, F([*body(*WALK1), *body(*WALK2), [WALK0[0], 0, WALK0[1]], [NB[0] - 3.5, 5.5, FRONT]], -8, 6, ANS), push=0.04),
  # Verteilen: von der Straße, schräg – die Reihe am Zaun
  *shot(sB, c_fer - 0.003, F([[ROW['anwohner1'][0] - 0.5, 0, -5.0], [ROW['anwohner3'][0] + 0.8, 2.6, -3.2], [ROW['anwohner2'][0], 3.6, -6.5]], 18, 10, ANS), push=0.04),
  # Fertig ist das spontane …: Totale – alle halten die Stöcke rüber, Schild
  *shot(c_fer, c_nach - 0.003, ([6.0, 2.4, 9.5], [10.6, 2.2, -6.5], 52, None), push=0.04),
  # Nachbarschafts-Grillen: über die Schulter auf die goldbraunen Marshmallows vor den Flammen
  *shot(c_nach, 1, ([12.6, 2.1, -1.4], [10.2, 1.7, -8.2], 52, None), push=0.06),
]
expB = {
 'camera': camB, 'actors': cB.build(), 'stage': STAGE,
 'sfx': [{'t': 0.02, 'id': 'brand-prasseln', 'volume': 0.45}, {'t': r3(sb(0.3)), 'id': 'geschenk-rascheln', 'volume': 0.5},
         {'t': r3(t0b), 'id': 'zeitraffer', 'volume': 0.45},
         *[{'t': r3(t0b + i * step + sb(0.1)), 'id': 'plopp', 'volume': 0.45} for i in range(3)],
         {'t': r3(t_sign + sb(0.05)), 'id': 'plopp', 'volume': 0.7}, {'t': r3(t_sign + sb(0.2)), 'id': 'staunen', 'volume': 0.45},
         {'t': r3(c_nach + sb(0.6)), 'id': 'feuer-auflodern', 'volume': 0.35}],
}

# =====================================================================================================
# Antwort C: Karte = tippt aufs Handy. Szene = telefoniert „Hm?“ → MENGENRABATT, zeigt auf die Straße → Totale, alle Häuser mit Flämmchen
# =====================================================================================================
C = 'answer3'
cardC, sceneC, TC = answer_parts(3)
sC = r3(cardC / TC); sc = lambda s: s / TC
c_bei = cue(C, 'explain3', 'Bei der'); c_dir = cue(C, 'explain3', 'direkt'); c_men = cue(C, 'explain3', 'Mengenrabatt'); c_wennC = cue(C, 'explain3', 'Wenn schon')
cC = Cast()
add_houses(cC, 0, c_wennC)
add_houses(cC, c_wennC, 1, others=True)
add_neighbors(cC, 0, c_wennC, 'stand')
FRONT_NB = {'anwohner1': (7.2, 4.2, 0.0), 'anwohner2': (9.0, 4.0, 350.0), 'anwohner3': (16.0, 4.3, 15.0)}
add_neighbors(cC, c_wennC, 1, 'gape', where=FRONT_NB)
DC = (6.2, -3.6); FC = 200
cC.add('dummy', 0, sC, [K(0, *DC, 'markphone', FC), K(sC, *DC, 'markphone', FC)])
cC.add('smartphone', 0, sC, [K(0, 0, 0, 'park', 0, y=0.0, hand=1.0, drop=-0.1)])
cC.add('dummy', sC, 1, [K(sC, *DC, 'chefhm', FC, brow=0.0, cut=True), K(r3(c_bei + sc(0.4)), *DC, 'chefhm', FC, brow=1.0),
                        K(r3(c_men + sc(0.25)), *DC, 'chefhm', FC, brow=1.0), K(r3(c_men + sc(0.27)), *DC, 'callpoint', 160, brow=0.0),
                        K(r3(c_wennC - 0.002), *DC, 'callpoint', 160), K(c_wennC, *DC, 'thumbsup', 190), K(1, *DC, 'thumbsup', 190)])
TAG = W(DC, FC, [0.75, 2.55, 0.15])
t_tag = r3(c_men - sc(0.05))
cC.add('preisschild', t_tag, c_wennC, [K(t_tag, TAG[0], TAG[2], 'show', FC, y=TAG[1], text='MENGENRABATT')])
camC = [
  # Karte: tippt aufs Handy, Feuer dahinter
  *shot(0, sC - 0.003, F([*body(*DC), [NB[0] - 2.5, 3.5, FRONT]], -16, 4, ANS), push=0.04),
  # Bei der Feuerwehr angerufen: halbnah, Handy am Ohr, „Hm?“
  *shot(sC, c_dir - 0.003, F([[DC[0] - 0.55, 0.7, DC[1] - 0.3], [DC[0] + 0.55, 2.15, DC[1] + 0.3]], 20, 4, ANS), push=0.05),
  # direkt nach Mengenrabatt: Preisschild ploppt auf
  *shot(c_dir, c_wennC - 0.003, F([[DC[0] - 0.6, 0.0, DC[1] - 0.3], [DC[0] + 0.6, 2.1, DC[1] + 0.3], [TAG[0] - 0.8, TAG[1] - 1.1, TAG[2]], [TAG[0] + 0.8, TAG[1] + 0.05, TAG[2]]], 8, 4, ANS), push=0.05),
  # Wenn schon, dann richtig: Totale – alle Nachbarhäuser mit Flämmchen, Nachbarn staunen vorn, Dummy Daumen hoch
  *shot(c_wennC, 1, F([*body(*DC), [-15.6, 0, FRONT], [27.6, 7.6, FRONT], [16.0, 0, 4.3]], 64, 9, ANS, fov=56), push=0.03),
]
expC = {
 'camera': camC, 'actors': cC.build(), 'stage': STAGE,
 'sfx': [{'t': r3(sc(0.3)), 'id': 'handy-waehlen', 'volume': 0.6}, {'t': r3(sC + sc(0.1)), 'id': 'warteschleife', 'volume': 0.35},
         {'t': r3(t_tag + sc(0.05)), 'id': 'kasse-kling', 'volume': 0.8}, {'t': r3(c_wennC), 'id': 'brand-prasseln', 'volume': 0.7},
         {'t': r3(c_wennC + sc(0.1)), 'id': 'staunen', 'volume': 0.5}, {'t': r3(c_wennC + sc(0.4)), 'id': 'gold-fanfare', 'volume': 0.35}],
}
def check_cams(name, camkeys, drill=None):
    """Straße: Kamera nicht im Haus/in der Hecke/unter dem Boden. Übungsplatz: nicht im Turm/Gerätehaus."""
    for k in camkeys:
        x, y, z = k['pos']
        assert y > 0.3, (name, 'Kamera unter dem Boden', k)
        if drill and drill[0] <= k['t'] < drill[1]:
            assert z > -6.5, (name, 'Kamera im Turm/Gerätehaus', k)
            continue
        for hx, _ in HOUSES.values():
            assert not (abs(x - hx) < 3.7 and HZ - 3.7 < z < FRONT + 0.2 and y < 8.5), (name, 'Kamera im Haus', k)
        assert not (any(abs(x - hx) < 0.75 for hx in (-18, -6, 6, 18)) and -23.6 < z < -6.0), (name, 'Kamera in der Hecke', k)
check_cams('Situation', situation['camera']); check_cams('A', camA, (te(sA), te(c_wenn))); check_cams('B', camB); check_cams('C', camC)
def check_c():
    """kein Ankokeln zu sehen: die anderen Häuser brennen erst ab dem Schnitt zur Totale; Preisschild vor der Totale wieder weg."""
    for n in FIRES_C:
        ks = expC['actors'][n]
        vis = [k for k in ks if k['y'] > -1]
        assert min(k['t'] for k in vis) >= c_wennC - 0.003, ('C: Flammen zu früh', n)
    return round((c_wennC - t_tag) * TC, 2)

# =====================================================================================================
# Abstimmung + Outro: Dummy + Nachbarn auf dem Gehweg, das Nachbarhaus brennt dahinter
# =====================================================================================================
DV = (6.6, -3.7)
def endcast(wave=False):
    c = Cast()
    add_houses(c, 0, 1, fire=0.85, smoke=0.9)
    add_neighbors(c, 0, 1, 'stand', where={'anwohner1': (9.0, -4.0, 200.0), 'anwohner2': (10.3, -4.3, 190.0), 'anwohner3': (4.9, -4.3, 160.0)})
    c.add('dummy', 0, 1, [K(0, *DV, 'stand', 185, question=0.0 if wave else 1.0)] + ([K(0.12, *DV, 'wave', 185), K(1, *DV, 'wave', 185)] if wave else []))
    return c.build()
V_PTS = [*body(*DV, 2.0, 0.45), [4.5, 0, -4.3], [10.6, 1.9, -4.3]]
vote = {'camera': shot(0, 1, F(V_PTS, 12, 3, (620, 1010, 1080, 1700)), push=0.04), 'actors': endcast(), 'stage': STAGE}
outro = {'camera': shot(0, 1, F(V_PTS, 8, 3, (330, 980, 1010, 1640)), push=0.05), 'actors': endcast(True), 'stage': STAGE}
check_cams('Abstimmung', vote['camera']); check_cams('Outro', outro['camera'])
if OUTRO_MIN > 0:
    outro['fade'] = [round(1 - 1.6 / OUTRO_MIN, 3), 0.99, 0.85]

DESC = ("Das Haus deines Nachbarn brennt mal wieder – was machst du? 🔥 Marshmallows oder Mengenrabatt? Schreib A, B oder C in die Kommentare!\n\n"
        "Nur zum Spaß. Alles bleibt rein comichaft und harmlos. 😄\n\n"
        "#waswürdestdutun #nachbarn #feuerwehr #marshmallows #comedy #quiz #dummy #spezial\n\n"
        "Hinweis: Das gesamte Video ist KI-generiert.")
scen = {
 'id': ID, 'format': 'spezial', 'category': 'spezial', 'stage': STAGE, 'padAfter': TAIL, 'sceneLead': SCENE_LEAD, 'voteLen': VOTE_LEN,
 'situation': {'speech': S['situation']},
 'options': [
  {'card': S['o1c'], 'speech': S['o1s'], 'dummyAction': 'Karte: Der Dummy steht vor dem comichaft brennenden Nachbarhaus und kratzt sich am Kopf. Szene: Zeitraffer auf dem Feuerwehr-Übungsplatz mit rotem Helm – Laufen (Tag 1), Liegestütze (Tag 90), Schlauch ausrollen (Tag 365), ein Ausbilder schaut zu und zeigt am Ende Daumen hoch. Dann rennt der Dummy fertig ausgebildet zurück in seine Straße – vom Nachbarhaus ist nur noch eine Comic-Ruine übrig (Kohlehaufen, einsamer Kamin, die Haustür steht allein im Rahmen). Er kratzt sich verlegen am Kopf. Niemand ist verletzt, alle Nachbarn stehen sicher auf dem Gehweg.', 'explanation': S['e1'], 'sceneExtra': EXTRA[1], 'choreography': expA},
  {'card': S['o2c'], 'speech': S['o2s'], 'dummyAction': 'Karte: Der Dummy kommt mit einer Tüte Marshmallows auf Stöcken aus seinem Haus. Szene: Im Eiltempo reicht er den Nachbarn extralange Marshmallow-Stöcke, alle halten sie entspannt über den Gartenzaun Richtung Cartoon-Feuer, das Schild „NACHBARSCHAFTS-GRILLEN“ ploppt auf, sein Marshmallow wird goldbraun. Rein comichaft, alle stehen mit Abstand auf dem Gehweg.', 'explanation': S['e2'], 'sceneExtra': EXTRA[2], 'choreography': expB},
  {'card': S['o3c'], 'speech': S['o3s'], 'dummyAction': 'Karte: Der Dummy tippt auf seinem Handy. Szene: Er telefoniert lässig mit der Feuerwehr („Hm?“), ein Preisschild „MENGENRABATT“ ploppt neben ihm auf, er zeigt auf die Straße. Totale: auch die anderen Nachbarhäuser haben kleine bunte Cartoon-Flammen (wie es dazu kam, wird nicht gezeigt), die Nachbarn staunen vorn auf dem Gehweg, der Dummy zeigt Daumen hoch. Alle Häuser leer, niemand verletzt.', 'explanation': S['e3'], 'sceneExtra': EXTRA[3], 'choreography': expC},
 ],
 'countdown': {'speech': S['vote'], 'screen': 'Stimm ab!'},
 'outro': {'speech': S['outro'], 'screen': 'Kommentieren & folgen!', 'extra': 'Neue Video-Ideen? Ab in die Kommentare!', 'extraCue': 'Neue Video-Ideen'},
 'publishing': {'description': DESC, 'pinnedComment': 'Ich bin Team _. Und du? 👇'},
 'shots': {'situation': situation, 'countdown': vote, 'outro': outro},
}
if OUTRO_MIN > 0: scen['outroMin'] = OUTRO_MIN
if NO_VOTE: scen['noVote'] = True
for _sh in [situation, vote, outro, expA, expB, expC]:
    _sh['sharpCuts'] = True
    for keys in _sh['actors'].values():
        keys.sort(key=lambda k: k['t'])
json.dump(scen, open(f'{ROOT}/scenarios/{ID}.json', 'w'), ensure_ascii=False, indent=2)
total = seclen('situation') + answer_parts(1)[2] + answer_parts(2)[2] + answer_parts(3)[2] + (0 if NO_VOTE else seclen('countdown')) + seclen('outro')
print('Länge', round(total, 2), 's', 'audio' if dur else 'geschätzt',
      {'situation': seclen('situation'), 'A': answer_parts(1)[:2], 'B': answer_parts(2)[:2], 'C': answer_parts(3)[:2], 'vote': seclen('countdown'), 'outro': seclen('outro')})
print('B (Marshmallow-Spitze):', check_b(), '| C (s Preisschild sichtbar):', check_c())
if total < 61: print('ACHTUNG: unter 61 s')
if total > 66: print('ACHTUNG: über 66 s')
_st = {'A': seclen('situation'), 'B': seclen('situation') + TA, 'C': seclen('situation') + TA + TB}
f = lambda sec, t: round((_st[sec] + t * {'A': TA, 'B': TB, 'C': TC}[sec]) * 30)
print('Schlüsselbilder: Sit-Totale', round(ss(0.15) * TS * 30), '| Sit-Flammen', round((c_qu + c_wie) / 2 * TS * 30), '| Sit-Uhr', round((c_wie + c_was) / 2 * TS * 30), '| Sit-Frage', round(0.95 * TS * 30),
      '| A-Karte', f('A', sA * 0.8), '| A-Laufen', f('A', (sA + c_feu) / 2), '| A-Liegest', f('A', (c_feu + c_durch) / 2), '| A-Schlauch', f('A', c_durch + (c_wenn - c_durch) * 0.7),
      '| A-Ankunft', f('A', (c_wenn + c_ist) / 2), '| A-Ruine', f('A', 0.95),
      '| B-Karte', f('B', sB * 0.6), '| B-Verteilen', f('B', t0b + step * 1.3), '| B-Totale', f('B', (c_fer + c_nach) / 2), '| B-goldbraun', f('B', 0.95),
      '| C-Karte', f('C', sC * 0.6), '| C-Telefon', f('C', (sC + c_dir) / 2), '| C-Rabatt', f('C', (t_tag + c_wennC) / 2), '| C-Totale', f('C', 0.95))
