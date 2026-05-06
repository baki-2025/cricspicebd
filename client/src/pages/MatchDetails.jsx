import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getMatchDetails, getCommentary } from '../services/api';

function MatchDetails() {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [commentary, setCommentary] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🧾 Fetch scorecard
  const fetchDetails = async () => {
    try {
      const res = await getMatchDetails(id);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 💬 Fetch commentary
  const fetchCommentary = async () => {
    try {
      const res = await getCommentary(id);
      setCommentary(res.data.commentaryList || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDetails();
    fetchCommentary();
  }, [id]);

  // 🔄 Auto refresh every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDetails();
      fetchCommentary();
    }, 5000);

    return () => clearInterval(interval);
  }, [id]);

  if (loading) return <p className="p-4">Loading match...</p>;

  return (
    <div className="bg-gray-100 min-h-screen p-4">

      <h1 className="text-xl font-bold mb-4">🏏 Match Details</h1>

      {/* 🧾 SCORECARD */}
      {data?.scoreCard?.map((inning, i) => (
        <div key={i} className="bg-white p-4 rounded-xl shadow mb-4">

          <h2 className="font-bold mb-2">
            {inning.batTeamDetails?.batTeamName}
          </h2>

          {/* Header */}
          <div className="flex justify-between text-xs text-gray-500 border-b pb-1">
            <span>Batter</span>
            <span>R</span>
            <span>B</span>
            <span>4s</span>
            <span>6s</span>
            <span>SR</span>
          </div>

          {/* Players */}
          {Object.values(inning.batTeamDetails?.batsmenData || {}).map(player => (
            <div key={player.batId} className="flex justify-between text-sm py-1 border-b">
              <span>{player.batName}</span>
              <span>{player.runs}</span>
              <span>{player.balls}</span>
              <span>{player.fours}</span>
              <span>{player.sixes}</span>
              <span>
                {player.balls > 0
                  ? ((player.runs / player.balls) * 100).toFixed(1)
                  : 0}
              </span>
            </div>
          ))}
        </div>
      ))}

      {/* 💬 COMMENTARY */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-bold mb-2">💬 Commentary</h2>

        {commentary.length === 0 ? (
          <p>No commentary available</p>
        ) : (
          commentary.slice(0, 15).map((c, i) => (
            <p key={i} className="text-sm border-b py-1">
              {c.commText}
            </p>
          ))
        )}
      </div>

    </div>
  );
}

export default MatchDetails;