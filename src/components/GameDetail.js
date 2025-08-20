import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLichessGames } from "../hooks/useLichessApi";
import OpeningBlock from "./OpeningBlock";
import Skeleton from "./Skeleton";

const GameDetail = () => {
  const { gameId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const username = location.state?.username;

  const [game, setGame] = useState(location.state?.game || null);
  const { games, loading } = useLichessGames(username);

  useEffect(() => {
    if (!game && games?.length > 0) {
      const foundGame = games.find((g) => g.id === gameId);
      setGame(foundGame || null);
    }
  }, [games, gameId, game]);

  if (loading) return <Skeleton />;

  if (!game) return <div>Game not found or loading...</div>;

  if (!game.players || !game.players.white || !game.players.black) {
    return (
      <div className="hero min-h-screen flex flex-col gap-5 justify-center">
        <div>No Game Data Found</div>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  return (
    <div className="game-detail">
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>
        {username} vs{" "}
        {game.players.white.user?.name === username
          ? game.players.black.user?.name
          : game.players.white.user?.name}
      </h2>

      <div className="game-info">
        {" "}
        <OpeningBlock opening={game.opening} />
      </div>

      <div className="game-info">
        <strong>Opening deviation:</strong>{" "}
        {game.opening?.ply
          ? `Left book after ${game.opening.ply} moves.`
          : "N/A"}
      </div>

      <div className="game-info">
        <strong>Tactics:</strong> {game.tactics || "Not available (mocked)"}
      </div>

      <div className="pgn-block">{game.pgn}</div>
    </div>
  );
};

export default GameDetail;
