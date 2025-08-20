import { useState, useEffect } from "react";

export function useLichessPlayer(username) {
  const [data, setData] = useState(null),
    [loading, setLoading] = useState(false),
    [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    fetch(`https://lichess.org/api/user/${username}`)
      .then((res) => (res.ok ? res.json() : Promise.reject("User not found")))
      .then(setData)
      .catch((err) => setError(err.message || String(err)))
      .finally(() => setLoading(false));
  }, [username]);

  return { data, loading, error };
}

export function useLichessGames(username) {
  const [games, setGames] = useState([]),
    [loading, setLoading] = useState(false),
    [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    fetch(
      `https://lichess.org/api/games/user/${username}?max=50&pgnInJson=true`,
      {
        headers: { Accept: "application/x-ndjson" },
      }
    )
      .then((response) => response.text())
      .then((text) => {
        if (!text.trim()) {
          setGames([]);
          return;
        }
        const arr = text
          .trim()
          .split("\n")
          .map((line) => JSON.parse(line));

        setGames(arr);
      })
      .catch((err) => setError(err.message || String(err)))
      .finally(() => setLoading(false));
  }, [username]);
  console.log(games);

  return { games, loading, error };
}
