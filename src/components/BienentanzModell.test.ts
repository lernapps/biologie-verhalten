import { expect, test } from "vite-plus/test";
import { compassIndex, foodAzimuth, gap, norm, place, signed, waggle } from "./BienentanzModell.ts";

test("the angles are brought into their ranges", () => {
  expect(norm(-45)).toBe(315);
  expect(norm(405)).toBe(45);
  expect(signed(315)).toBe(-45);
  expect(signed(180)).toBe(180);
  expect(gap(350, 10)).toBe(20);
});

test("the food lies the angle of the dance from the sun, to the right for a positive angle", () => {
  expect(foodAzimuth(90, 45)).toBe(135);
  expect(foodAzimuth(90, -45)).toBe(45);
  expect(foodAzimuth(0, 0)).toBe(0);
  expect(foodAzimuth(270, 135)).toBe(45);
});

test("a place on the map: north is up, east is right", () => {
  const north = place(0, 2, 100, 100, 10);
  expect(north.x).toBeCloseTo(100);
  expect(north.y).toBeCloseTo(80);
  const east = place(90, 1, 100, 100, 10);
  expect(east.x).toBeCloseTo(110);
  expect(east.y).toBeCloseTo(100);
});

test("the nearest compass direction and the waggle run", () => {
  expect(compassIndex(0)).toBe(0);
  expect(compassIndex(100)).toBe(2);
  expect(compassIndex(350)).toBe(0);
  const points = waggle(0, 60, 100, 100).split(" ");
  expect(points.length).toBeGreaterThan(5);
  expect(points[0]).toBe("96.5,100.0");
});
