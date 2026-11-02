
import { useEffect, useState } from 'react';
import {
  Users,
  ShoppingBag,
  Wallet,
  TrendingUp
} from 'lucide-react';

function Dashboard() {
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
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  const cards = [
    {
        title: 'Total Users',
        value: stats.total_users,
        icon: Users,
        color: 'blue',
    },
    {
        title: 'Total Orders',
        value: stats.total_orders,
        icon: ShoppingBag,
        color: 'green',
    },
    {
        title: 'Total Revenue',
        value: `Rs. ${stats.total_revenue}`,
        icon: Wallet,
        color: 'orange',
    },
    {
        title: 'Growth',
        value: `${stats.growth}%`,
        icon: TrendingUp,
        color: 'purple',
    },
    ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <h1>Dashboard</h1>
        <p>Welcome to your dashboard!</p>
      </div>

      <div className="stats-container">
        {cards.map((card) => {
            const Icon = card.icon;

            return (
                <div className="stat-card" key={card.title}>
                <div>
                    <p>{card.title}</p>
                    <h2>{card.value}</h2>
                </div>

                <div className={`stat-icon ${card.color}`}>
                    <Icon size={24} />
                </div>
                </div>
            );
            })}
      </div>
    </div>
  );
}

export default Dashboard;
