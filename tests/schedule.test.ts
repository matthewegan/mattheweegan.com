import { expect, test } from "bun:test";
import { matchSessions, sessions } from "../app/utils/schedule";

test("age and season narrow the sport page together, even to zero sessions", () => {
  const page = { sport: "Soccer" };
  expect(
    matchSessions({ ...page, age: 8, season: "Spring" }).map((s) => s.name),
  ).toEqual(["Ball Skills", "Small-Sided Games"]);
  expect(matchSessions({ ...page, age: 6, season: "Fall" })).toEqual([]);
  expect(matchSessions(page).map((s) => s.sport)).toEqual(
    Array(5).fill("Soccer"),
  );
});

test("a day filter and a trimmed, case-insensitive search combine before sorting", () => {
  const results = matchSessions({ query: " SKILLS ", day: "Sat", sort: "age" });
  expect(results.map((row) => row.name)).toEqual([
    "Stick Skills",
    "Goalkeeper Skills",
  ]);
  expect(
    matchSessions({ query: "hockey", sort: "name" }).map((row) => row.name),
  ).toEqual(["Learn to Skate", "Power Skating", "Stick Skills"]);
  expect(matchSessions({ query: "  " })).toHaveLength(sessions.length);
});
