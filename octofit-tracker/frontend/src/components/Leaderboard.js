import React, { useState, useEffect } from 'react';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const codespaceUrl = process.env.REACT_APP_CODESPACE_NAME 
          ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
          : 'http://localhost:8000/api/leaderboard/';
        
        console.log('Fetching leaderboard from:', codespaceUrl);
        
        const response = await fetch(codespaceUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Leaderboard API Response:', data);
        
        // Handle both paginated (.results) and plain array responses
        const leaderboardData = data.results ? data.results : data;
        const sortedData = Array.isArray(leaderboardData) ? leaderboardData : [];
        
        // Sort by points in descending order
        sortedData.sort((a, b) => (b.points || 0) - (a.points || 0));
        setLeaderboard(sortedData);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) return <div className="container mt-5"><div className="alert alert-info" role="alert">Loading leaderboard...</div></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger" role="alert">Error: {error}</div></div>;

  return (
    <div className="container mt-5">
      <div className="row mb-4">
        <div className="col-md-12">
          <h1 className="display-5 mb-3">🏆 Leaderboard</h1>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover table-striped mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th scope="col">Rank</th>
                      <th scope="col">Team</th>
                      <th scope="col">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((entry, index) => {
                      let medalEmoji = '';
                      if (index === 0) medalEmoji = '🥇';
                      else if (index === 1) medalEmoji = '🥈';
                      else if (index === 2) medalEmoji = '🥉';
                      
                      return (
                        <tr key={entry.id || index} className={index < 3 ? 'table-light' : ''}>
                          <td><strong>{medalEmoji} #{index + 1}</strong></td>
                          <td><span className="badge bg-primary">{entry.team ? entry.team.name : 'N/A'}</span></td>
                          <td>
                            <span className="badge bg-warning text-dark fs-6">{entry.points} pts</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer bg-light text-muted">
              <small>Total Teams: {leaderboard.length}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
