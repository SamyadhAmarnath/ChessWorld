import { useState } from "react";
import PlayerSearch from "./PlayerSearch";
import GamesTable from "./GamesTable";
import { useLichessPlayer, useLichessGames } from "../hooks/useLichessApi";
import { getGameStats } from "../utils/stats";
import Skeleton from "./Skeleton";

const Dashboard = () => {
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const {
    data: player,
    loading: playerLoading,
    error: playerError,
  } = useLichessPlayer(submitted);
  const {
    games,
    loading: gamesLoading,
    error: gamesError,
  } = useLichessGames(submitted);

  const stats =
    submitted && games.length > 0 ? getGameStats(games, submitted) : null;

  return (
    <div className="dashboard">
      <h1>Chess Insights</h1>
      <PlayerSearch
        onSearch={(name) => {
          setSubmitted(name);
          setUsername(name);
        }}
        value={username}
        onChange={setUsername}
      />

      {playerLoading && <Skeleton />}
      {playerError && <div>{playerError.toString()}</div>}
      {player && (
        <div className="player-summary">
          <h2 className="text-white">
            {player.username} ({player?.perfs?.classical?.rating ?? "N/A"}{" "}
            Classical)
          </h2>
        </div>
      )}

      {gamesLoading && <Skeleton />}
      {gamesError && <div>{gamesError.toString()}</div>}
      {stats && (
        <div className="insights flex flex-row justify-center items-center ">
          <div className="flex flex-row gap-5 justify-center">
            <span>Wins: {stats.wins}</span>
            <span>Losses: {stats.losses}</span>
            <span>Draws: {stats.draws} </span>
          </div>
          <div className="flex flex-row gap-5 justify-center">
            <span>White Win: {stats.whiteWinPct}%</span>
            <span>Black Win: {stats.blackWinPct}%</span>
          </div>
          <div>Most Played Opening : {stats.mostPlayedOpening}</div>
        </div>
      )}
      {games && games.length > 0 && (
        <GamesTable games={games} username={submitted} />
      )}
      {submitted && games && games.length === 0 && !gamesLoading && (
        <div>No games found.</div>
      )}
    </div>
  );
};
export default Dashboard;
