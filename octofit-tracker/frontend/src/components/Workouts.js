import React, { useState, useEffect } from 'react';

const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const codespaceUrl = process.env.REACT_APP_CODESPACE_NAME 
          ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
          : 'http://localhost:8000/api/workouts/';
        
        console.log('Fetching workouts from:', codespaceUrl);
        
        const response = await fetch(codespaceUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Workouts API Response:', data);
        
        // Handle both paginated (.results) and plain array responses
        const workoutsData = data.results ? data.results : data;
        setWorkouts(Array.isArray(workoutsData) ? workoutsData : []);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching workouts:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  if (loading) return <div className="container mt-5"><div className="alert alert-info" role="alert">Loading workouts...</div></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger" role="alert">Error: {error}</div></div>;

  return (
    <div className="container mt-5">
      <div className="row mb-4">
        <div className="col-md-12">
          <h1 className="display-5 mb-3">Workouts</h1>
          <div className="row">
            {workouts.map(workout => (
              <div key={workout.id} className="col-md-6 col-lg-4 mb-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title">{workout.name}</h5>
                    <p className="card-text text-muted">{workout.description}</p>
                    {workout.suggested_for_team && (
                      <div className="mt-2">
                        <p className="mb-2"><small className="text-muted">Suggested for:</small></p>
                        <span className="badge bg-info">{workout.suggested_for_team.name}</span>
                      </div>
                    )}
                  </div>
                  <div className="card-footer bg-light">
                    <button className="btn btn-sm btn-outline-success">View Workout</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workouts;
