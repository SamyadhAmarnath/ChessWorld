import { getGameStats } from "../stats";

test("calculates win/loss/draw/most opening", () => {
  const username = "alice";
  const games = [
    {
      winner: "white",
      players: {
        white: { user: { name: "alice" } },
        black: { user: { name: "bob" } },
      },
      opening: { name: "Caro-Kann", eco: "B12" },
    },
    {
      winner: "draw",
      players: {
        white: { user: { name: "alice" } },
        black: { user: { name: "bob" } },
      },
      opening: { name: "Sicilian", eco: "B20" },
    },
  ];
  const stats = getGameStats(games, "alice");
  expect(stats.wins).toBe(1);
  expect(stats.draws).toBe(1);
  expect(stats.mostPlayedOpening).toContain("Caro-Kann");
});
