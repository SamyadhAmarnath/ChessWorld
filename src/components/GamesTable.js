import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { parseOpeningFromPgn } from "../utils/pgnParser";

const cols = [
  { key: "date", label: "Date" },
  { key: "opponent", label: "Opponent" },
  { key: "opponentRating", label: "Opp. Rating" },
  { key: "color", label: "Color" },
  { key: "result", label: "Result" },
  { key: "timeControl", label: "Time Control" },
  { key: "opening", label: "Opening" },
];

function getOpponent(game, username) {
  // Defensive checks
  if (!game.players || !game.players.white || !game.players.black) {
    return { user: { name: "Unknown" }, rating: "?" };
  }
  const whiteUser = game.players.white.user?.name?.toLowerCase();
  const blackUser = game.players.black.user?.name?.toLowerCase();
  const lowerUsername = username?.toLowerCase();

  if (whiteUser === lowerUsername) return game.players.black;
  if (blackUser === lowerUsername) return game.players.white;

  // Fallback if username not found among players
  return { user: { name: "Unknown" }, rating: "?" };
}

function getColor(game, username) {
  if (!game.players || !game.players.white) return "unknown";
  const whiteUser = game.players.white.user?.name?.toLowerCase();
  return whiteUser === username?.toLowerCase() ? "white" : "black";
}

function getResult(game, username) {
  const col = getColor(game, username);
  if (!game.winner) return "draw";
  return game.winner === col ? "win" : "loss";
}

const GamesTable = ({ games, username }) => {
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [resultFilter, setResultFilter] = useState("");
  const [timeFilter, setTimeFilter] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  let filtered = games
    .filter((g) => !resultFilter || getResult(g, username) === resultFilter)
    .filter((g) => !timeFilter || (g.speed && g.speed === timeFilter))
    .filter((g) => {
      if (!search) return true;
      const q = search.toLowerCase();

      // Get opening from API or parse from PGN
      const opening = g.opening || parseOpeningFromPgn(g.pgn || "");
      return (
        (opening.name && opening.name.toLowerCase().includes(q)) ||
        (opening.eco && opening.eco.toLowerCase().includes(q))
      );
    });

  filtered = filtered.sort((a, b) => {
    if (sortBy === "date") {
      return sortDir === "asc"
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === "opponentRating") {
      const ra = getOpponent(a, username).rating;
      const rb = getOpponent(b, username).rating;
      return sortDir === "asc" ? ra - rb : rb - ra;
    }
    return 0;
  });

  return (
    <div>
      <div className="table-controls">
        <label>
          Result:{" "}
          <select
            value={resultFilter}
            onChange={(e) => setResultFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="win">Win</option>
            <option value="loss">Loss</option>
            <option value="draw">Draw</option>
          </select>
        </label>{" "}
        <label>
          Time Control:{" "}
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="bullet">Bullet</option>
            <option value="blitz">Blitz</option>
            <option value="rapid">Rapid</option>
            <option value="classical">Classical</option>
          </select>
        </label>{" "}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Opening"
          aria-label="Search Opening"
        />
      </div>
      <div className="table-container">
        <table className="games-table">
          <thead>
            <tr>
              {cols.map((col) => (
                <th
                  key={col.key}
                  onClick={() => {
                    setSortBy(col.key);
                    setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
                  }}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setSortBy(col.key);
                      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
                    }
                  }}
                  aria-sort={
                    sortBy === col.key
                      ? sortDir === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((game) => {
              const opp = getOpponent(game, username);
              const opening =
                game.opening || parseOpeningFromPgn(game.pgn || "");

              return (
                <tr
                  key={game.id}
                  tabIndex={0}
                  onClick={() =>
                    navigate(`/game/${game.id}`, { state: { game, username } })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      navigate(`/game/${game.id}`, {
                        state: { game, username },
                      });
                    }
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <td>{new Date(game.createdAt).toLocaleDateString()}</td>
                  <td>{opp.user?.name || "?"}</td>
                  <td>{opp.rating}</td>
                  <td>{getColor(game, username)}</td>
                  <td>{getResult(game, username)}</td>
                  <td>{game.speed}</td>
                  <td>{opening.eco}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GamesTable;
