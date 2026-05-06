import { useEffect, useState } from 'react';
import { getLiveMatches } from '../services/api';
import { Link } from 'react-router-dom';

function Home() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const res = await getLiveMatches();
      setMatches(res.data.matches || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load matches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔴 Smart auto refresh (only if live match exists)
  useEffect(() => {
    const hasLive = matches.some(m =>
      m.status?.toLowerCase().includes("live")
    );

    if (!hasLive) return;

    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [matches]);

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <h1 className="text-xl font-bold mb-4">🏏 Live Matches</h1>

      {/* ⏳ Loading */}
      {loading && <p>Loading matches...</p>}

      {/* ⚠️ Error */}
      {error && <p className="text-red-500">{error}</p>}

      {/* ❌ No matches */}
      {!loading && matches.length === 0 && (
        <p>No live matches right now</p>
      )}

      {/* ✅ Matches */}
      {matches.map(match => {
        const isLive = match.status?.toLowerCase().includes("live");

        return (
          <Link to={`/match/${match.id}`} key={match.id}>
            <div className="bg-white p-4 rounded-xl shadow mb-3 hover:shadow-lg transition">

              <div className="flex justify-between items-center">
                <h3 className="font-semibold">
                  {match.team1} vs {match.team2}
                </h3>

                {isLive && (
                  <span className="text-red-600 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
                    LIVE
                  </span>
                )}
              </div>

              <p className="text-gray-700 mt-2">{match.score}</p>
              <p className="text-gray-500 text-sm">{match.status}</p>

              <p className="text-green-600 text-xs mt-2">
                Tap for details →
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default Home;