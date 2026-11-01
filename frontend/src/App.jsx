
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/stats/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        return response.json();
      })
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="App">
      <h1>Velzon Dashboard</h1>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{stats.total_users}</p>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{stats.total_orders}</p>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p>Rs. {stats.total_revenue}</p>
        </div>

        <div className="stat-card">
          <h3>Growth</h3>
          <p>{stats.growth}%</p>
        </div>
      </div>
    </div>
  );
}

export default App;
