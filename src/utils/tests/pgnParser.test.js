import { parsePgnMoves } from "../pgnParser";

test("parses moves from PGN", () => {
  const pgn = `[Event "Casual"]
[Site "Lichess"]
[White "alice"]
[Black "bob"]
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6`;
  const moves = parsePgnMoves(pgn);
  expect(moves[0]).toBe("e4");
  expect(moves[moves.length - 1]).toBe("Nf6");
});
