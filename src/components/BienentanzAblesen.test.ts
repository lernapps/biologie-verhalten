import { expect, test } from "vite-plus/test";
import {
  about,
  check,
  describe,
  direction,
  generate,
  mistakes,
  params,
  reason,
  separation,
  solution,
  wrong,
} from "./BienentanzAblesen.ts";

const props = {
  task: "Die Sonne steht im {Sonne}. Der Schwänzellauf zeigt {Winkel}° {Seite} von oben, er ist {Laenge}.",
  richtungen: ["Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"],
  seiten: ["links", "rechts"],
  laengen: ["kurz", "mittel", "lang"],
  wiese: "Wiese",
  mistakes: ["Spiegel", "Norden", "Abstand", "Gegenrichtung"],
};

test("every seed gives five meadows apart; the right one passes and the mistakes fail", () => {
  const letters = new Set<string>();
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(task.meadows.map((m) => m.letter)).toEqual(["A", "B", "C", "D", "E"]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    letters.add(solution(task));
    const given = mistakes(task);
    expect(given).toHaveLength(about.mistakes.length);
    expect(new Set([solution(task), ...given]).size).toBe(5);
    for (const answer of given) if (answer !== undefined) expect(check(task, answer)).toBe(false);
    for (let i = 0; i < task.meadows.length; i++)
      for (let j = i + 1; j < task.meadows.length; j++) {
        const a = task.meadows[i];
        const b = task.meadows[j];
        if (a && b && a.ring === b.ring) expect(separation(a, b)).toBeGreaterThanOrEqual(30);
      }
  }
  // the right meadow is not always the same letter
  expect(letters.size).toBeGreaterThan(2);
});

test("the same seed gives the same task", () => {
  expect(generate(7, props)).toEqual(generate(7, props));
});

test("each typical mistake gets its own message; the right answer and unknown letters get none", () => {
  const task = generate(3, props);
  const given = mistakes(task);
  given.forEach((answer, index) => {
    if (answer !== undefined) expect(reason(task, answer, props)).toBe(props.mistakes[index]);
  });
  expect(reason(task, solution(task), props)).toBeUndefined();
  expect(reason(task, "Z", props)).toBeUndefined();
});

test("describe and params name the sun, the angle, the side and the length", () => {
  const task = { ...generate(1, props), sun: 90, angle: -45, ring: 2 };
  expect(direction(task.sun, props)).toBe("Osten");
  expect(describe(task, props, "de").task).toContain("Die Sonne steht im Osten.");
  expect(describe(task, props, "de").task).toContain("45° links von oben, er ist mittel.");
  expect(params(task, props, "de")).toEqual({ Sonne: "Osten", Winkel: 45, Seite: "links", Laenge: "mittel" });
});
