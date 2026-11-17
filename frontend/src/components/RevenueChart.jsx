
import { useEffect, useState } from 'react';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function RevenueChart() {
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/orders/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch revenue data');
        }

        return response.json();
      })
      .then((orders) => {
        const currentYear = new Date().getFullYear();

        const monthlyRevenue = Array(12).fill(0);

        orders.forEach((order) => {
          if (order.status.toLowerCase() === 'paid') {
            const orderDate = new Date(order.order_date);

            if (orderDate.getFullYear() === currentYear) {
              const month = orderDate.getMonth();

              monthlyRevenue[month] += Number(order.total_amount);
            }
          }
        });

        const months = [
          'Jan', 'Feb', 'Mar', 'Apr',
          'May', 'Jun', 'Jul', 'Aug',
          'Sep', 'Oct', 'Nov', 'Dec'
        ];

        const chartData = months.map((month, index) => ({
          month,
          revenue: monthlyRevenue[index]
        }));

        setRevenueData(chartData);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="chart-card">Loading revenue data...</div>;
  }

  if (error) {
    return <div className="chart-card">Error: {error}</div>;
  }

  return (
    <div className="chart-card">
      <h3>Revenue Overview</h3>
      <p>Monthly revenue performance (Paid orders only)</p>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip
            formatter={(value) => [
              `Rs. ${Number(value).toLocaleString('en-IN')}`,
              'Revenue'
            ]}
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#405189"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;
