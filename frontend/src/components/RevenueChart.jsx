
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 12000 },
  { month: 'Feb', revenue: 18000 },
  { month: 'Mar', revenue: 15000 },
  { month: 'Apr', revenue: 25000 },
  { month: 'May', revenue: 22000 },
  { month: 'Jun', revenue: 30000 },
  { month: 'Jul', revenue: 27000 },
  { month: 'Aug', revenue: 35000 },
  { month: 'Sep', revenue: 32000 },
  { month: 'Oct', revenue: 42000 },
  { month: 'Nov', revenue: 38000 },
  { month: 'Dec', revenue: 50000 },
];

function RevenueChart() {
  return (
    <div className="chart-card">
      <h3>Revenue Overview</h3>
      <p>Monthly revenue performance</p>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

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
