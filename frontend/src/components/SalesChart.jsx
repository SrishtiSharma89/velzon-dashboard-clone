
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const salesData = [
  { category: 'Electronics', sales: 450 },
  { category: 'Fashion', sales: 320 },
  { category: 'Furniture', sales: 250 },
  { category: 'Books', sales: 180 },
  { category: 'Others', sales: 120 },
];

function SalesChart() {
  return (
    <div className="chart-card">
      <h3>Sales by Category</h3>
      <p>Product sales across different categories</p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="category" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="sales"
            fill="#0ab39c"
            radius={[5, 5, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;
