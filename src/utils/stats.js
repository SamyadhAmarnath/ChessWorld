export function getGameStats(games, username) {
  let wins = 0,
    losses = 0,
    draws = 0,
    whiteWins = 0,
    blackWins = 0,
    whiteTotal = 0,
    blackTotal = 0;
  const openingCount = {};

  games.forEach((g) => {
    // Defensive checks for players and white/black user names
    if (!g.players || !g.players.white || !g.players.black) return;

    // Defensive user names
    const whiteUser = g.players.white.user?.name?.toLowerCase();
    const blackUser = g.players.black.user?.name?.toLowerCase();
    if (!whiteUser || !blackUser) return; // skip games missing user name info

    const lowerUsername = username.toLowerCase();

    const userColor =
      whiteUser === lowerUsername
        ? "white"
        : blackUser === lowerUsername
        ? "black"
        : null;
    if (!userColor) return; // skip if username is not player in this game

    // Determine result safely
    const winner = g.winner || null;
    const result =
      winner === userColor
        ? "win"
        : winner === (userColor === "white" ? "black" : "white")
        ? "loss"
        : "draw";

    if (result === "win") {
      wins++;
      if (userColor === "white") whiteWins++;
      else blackWins++;
    }
    if (result === "loss") losses++;
    if (result === "draw") draws++;

    if (userColor === "white") whiteTotal++;
    else if (userColor === "black") blackTotal++;

    if (g.opening) {
      const key = `${g.opening.name} (${g.opening.eco})`;
      openingCount[key] = (openingCount[key] || 0) + 1;
    }
  });

  // Calculate most played opening
  let maxOpening = "",
    maxCount = 0;
  for (const [key, cnt] of Object.entries(openingCount)) {
    if (cnt > maxCount) {
      maxOpening = key;
      maxCount = cnt;
    }
  }

  return {
    wins,
    losses,
    draws,
    whiteWinPct: whiteTotal ? ((100 * whiteWins) / whiteTotal).toFixed(1) : 0,
    blackWinPct: blackTotal ? ((100 * blackWins) / blackTotal).toFixed(1) : 0,
    mostPlayedOpening: maxOpening || "N/A",
  };
}
