// The logic of BienentanzAblesen.vue: a waggle dance is shown (the angle of the waggle run to "up" on the comb and its
// length) with the position of the sun on a map, and the learner chooses the meadow where the food is. Pure functions,
// which the build tests over fixed seeds (the exercise contract). A task is the sun, the angle, the ring of the food and
// five meadows A to E: the right one and one for each typical mistake. An answer is the letter of a meadow.
import { compassIndex, foodAzimuth, gap, norm, spot } from "./BienentanzModell.ts";

/** The props the logic needs: the task text with {Sonne}, {Winkel}, {Seite} and {Laenge}, names and the messages. */
export interface Props {
  task: string;
  /** The eight directions, north first, clockwise. */
  richtungen: readonly string[];
  /** Left and right of "up" on the comb. */
  seiten: readonly string[];
  /** The three lengths of the waggle run: short, medium, long. */
  laengen: readonly string[];
  /** "Meadow" for the answer as text. */
  wiese: string;
  /** The app's message for each typical mistake, in the order of about.mistakes. */
  mistakes?: readonly string[];
}

export type Kind = "right" | "mirror" | "north" | "ring" | "opposite";

export interface Meadow {
  letter: string;
  azimuth: number;
  ring: number;
  kind: Kind;
}

export interface Task {
  /** The azimuth of the sun. */
  sun: number;
  /** The angle of the waggle run to "up", right positive. */
  angle: number;
  /** The ring of the food, 1 to 3: the length of the waggle run. */
  ring: number;
  /** The five meadows in the order of the letters A to E. */
  meadows: Meadow[];
}

/** The answer: the letter of a meadow. */
export type Answer = string;

const SUNS = [90, 135, 180, 225, 270];
const ANGLES = [-135, -90, -45, 45, 90, 135];
const RINGS = [1, 2, 3];
/** The kinds of the mistakes, in the order of about.mistakes. */
export const MISTAKES: Kind[] = ["mirror", "north", "ring", "opposite"];

function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function candidates(sun: number, angle: number, ring: number): Omit<Meadow, "letter">[] {
  return [
    { kind: "right", azimuth: foodAzimuth(sun, angle), ring },
    { kind: "mirror", azimuth: foodAzimuth(sun, -angle), ring },
    { kind: "north", azimuth: norm(angle), ring },
    { kind: "ring", azimuth: foodAzimuth(sun, angle), ring: (ring % 3) + 1 },
    { kind: "opposite", azimuth: foodAzimuth(sun, angle + 180), ring },
  ];
}

/** Whether five meadows lie far enough apart on the map to be told apart and tapped. */
function apart(list: Omit<Meadow, "letter">[]): boolean {
  const spots = list.map((m) => spot(m.azimuth, m.ring, 0, 0));
  for (let i = 0; i < spots.length; i++)
    for (let j = i + 1; j < spots.length; j++) {
      const a = spots[i];
      const b = spots[j];
      if (a && b && Math.hypot(a.x - b.x, a.y - b.y) < 26) return false;
    }
  return true;
}

/** Every sun, angle and ring whose five meadows lie apart. */
const COMBINATIONS = SUNS.flatMap((sun) =>
  ANGLES.flatMap((angle) => RINGS.map((ring) => ({ sun, angle, ring }))),
).filter(({ sun, angle, ring }) => apart(candidates(sun, angle, ring)));

/** The task of `seed`. */
export function generate(seed: number, _props?: Props): Task {
  const next = random(seed);
  const pick = COMBINATIONS[Math.floor(next() * COMBINATIONS.length)] ?? { sun: 90, angle: 45, ring: 2 };
  const list = candidates(pick.sun, pick.angle, pick.ring);
  // the letters in a mixed order, so that the right meadow is not always the same letter
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    const a = list[i];
    const b = list[j];
    if (a && b) [list[i], list[j]] = [b, a];
  }
  const meadows = list.map((m, i) => ({ ...m, letter: "ABCDE".charAt(i) }));
  return { ...pick, meadows };
}

const letterOf = (task: Task, kind: Kind): string => task.meadows.find((m) => m.kind === kind)?.letter ?? "";

/** Whether the answer is the meadow of the food. */
export function check(task: Task, answer: Answer): boolean {
  return answer === letterOf(task, "right");
}

/** The right answer. */
export function solution(task: Task): Answer {
  return letterOf(task, "right");
}

/** A wrong answer: the meadow on the other side. */
export function wrong(task: Task): Answer {
  return letterOf(task, "mirror");
}

/** The answer of each typical mistake of about.mistakes: mirrored, from north, wrong distance, the opposite way. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  return MISTAKES.map((kind) => letterOf(task, kind));
}

/** The direction name of an azimuth. */
export const direction = (azimuth: number, props: Props): string => props.richtungen[compassIndex(azimuth)] ?? "";

/** A text of the props with the numbers and names of the task filled in. */
export function fill(text: string, task: Task, props: Props): string {
  return text
    .replace(/\{Sonne\}/g, direction(task.sun, props))
    .replace(/\{Winkel\}/g, String(Math.abs(task.angle)))
    .replace(/\{Seite\}/g, props.seiten[task.angle < 0 ? 0 : 1] ?? "")
    .replace(/\{Laenge\}/g, props.laengen[task.ring - 1] ?? "");
}

/** The app's message for a wrong answer, from the props: that of its typical mistake, or none. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const index = mistakes(task).findIndex((mistaken) => mistaken === answer);
  return index < 0 ? undefined : props.mistakes?.[index];
}

/** The meadow of an answer as text: "Wiese C". */
export function show(answer: Answer, _task?: Task, props?: Props, _lang?: string): string {
  return `${props?.wiese ?? ""} ${answer}`.trim();
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const list = task.meadows
    .map((m) => `${props.wiese} ${m.letter}: ${direction(m.azimuth, props)}, ${props.laengen[m.ring - 1] ?? ""}`)
    .join("; ");
  const right = task.meadows.find((m) => m.kind === "right");
  return {
    task: `${fill(props.task, task, props)} ${list}.`,
    solution: right ? show(right.letter, task, props) : "",
  };
}

/** The task once, with {Sonne}, {Winkel}, {Seite} and {Laenge}. */
export function template(props: Props, _lang: string): string {
  return props.task;
}

/** What sets a task. */
export function params(task: Task, props: Props, _lang: string): Record<string, number | string> {
  return {
    Sonne: direction(task.sun, props),
    Winkel: Math.abs(task.angle),
    Seite: props.seiten[task.angle < 0 ? 0 : 1] ?? "",
    Laenge: props.laengen[task.ring - 1] ?? "",
  };
}

/** The distance of two meadows on the map, for the test. */
export const separation = (a: Meadow, b: Meadow): number =>
  a.ring === b.ring ? gap(a.azimuth, b.azimuth) : Number.POSITIVE_INFINITY;

/** What the exercise is, for a tutor. */
export const about = {
  task: "Eine Biene tanzt im Stock auf der senkrechten Wabe. Der Schwänzellauf zeigt einen Winkel zu „oben“ und hat eine Länge. Auf einer Karte steht die Sonne in einer Himmelsrichtung, in der Mitte der Stock. Das Kind wählt unter fünf Wiesen die, auf der die Futterstelle liegt, und drückt „Prüfen“.",
  answer: "Der Buchstabe einer Wiese.",
  correct:
    "Richtig, wenn die Wiese um den Winkel des Schwänzellaufs von der Sonne entfernt liegt, auf der Seite, auf der der Lauf liegt, und im Abstand, den die Länge zeigt.",
  mistakes: [
    "Die Wiese auf der anderen Seite der Sonne: rechts und links vertauscht.",
    "Der Winkel von Norden aus gemessen statt von der Sonne.",
    "Die richtige Richtung, aber im falschen Abstand: die Länge des Laufs falsch gedeutet.",
    "Die Wiese in der Gegenrichtung.",
  ],
};
