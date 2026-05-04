import React, { useState, useEffect } from 'react';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const codespaceUrl = process.env.REACT_APP_CODESPACE_NAME 
          ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
          : 'http://localhost:8000/api/activities/';
        
        console.log('Fetching activities from:', codespaceUrl);
        
        const response = await fetch(codespaceUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Activities API Response:', data);
        
        // Handle both paginated (.results) and plain array responses
        const activitiesData = data.results ? data.results : data;
        setActivities(Array.isArray(activitiesData) ? activitiesData : []);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching activities:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  if (loading) return <div className="container mt-5"><div className="alert alert-info" role="alert">Loading activities...</div></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger" role="alert">Error: {error}</div></div>;

  return (
    <div className="container mt-5">
      <div className="row mb-4">
        <div className="col-md-12">
          <h1 className="display-5 mb-3">Activities</h1>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover table-striped mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th scope="col">User</th>
                      <th scope="col">Activity Type</th>
                      <th scope="col">Duration (mins)</th>
                      <th scope="col">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activities.map(activity => (
                      <tr key={activity.id}>
                        <td><strong>{activity.user ? activity.user.username : 'N/A'}</strong></td>
                        <td><span className="badge bg-success">{activity.activity_type}</span></td>
                        <td><span className="badge bg-warning text-dark">{activity.duration_minutes}</span></td>
                        <td>{new Date(activity.date).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer bg-light text-muted">
              <small>Total Activities: {activities.length}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;
