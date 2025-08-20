export function parsePgnMoves(pgn) {
  // Remove headers
  let moves = pgn.replace(/\[.*?\]\s*\n/g, "");
  moves = moves.replace(/\d+\./g, ""); // Remove move numbers
  moves = moves.replace(/\{.*?\}/g, ""); // Remove comments
  moves = moves.replace(/\(\s*.+?\s*\)/g, ""); // Remove variations
  moves = moves.replace(/\s+/g, " "); // Normalize whitespace
  moves = moves.trim();
  return moves.split(" ").filter((w) => w && !/\d+\./.test(w));
}
export function parseOpeningFromPgn(pgn) {
  const nameMatch = pgn.match(/\[Opening\s+"([^"]+)"\]/i);
  const ecoMatch = pgn.match(/\[ECO\s+"([^"]+)"\]/i);

  return {
    name: nameMatch ? nameMatch[1].trim() : null,
    eco: ecoMatch ? ecoMatch[1].trim() : null,
  };
}
