
import { useEffect, useState } from 'react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function SalesChart() {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/orders/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch sales data');
        }

        return response.json();
      })
      .then((orders) => {
        const productSales = {};

        orders.forEach((order) => {
          if (order.status.toLowerCase() === 'paid') {
            order.items.forEach((item) => {
              const productName = item.product_name;

              if (!productSales[productName]) {
                productSales[productName] = 0;
              }

              productSales[productName] += Number(item.quantity);
            });
          }
        });

        const chartData = Object.entries(productSales).map(
          ([product, sales]) => ({
            product,
            sales
          })
        );

        setSalesData(chartData);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="chart-card">Loading sales data...</div>;
  }

  if (error) {
    return <div className="chart-card">Error: {error}</div>;
  }

  return (
    <div className="chart-card">
      <h3>Sales by Product</h3>
      <p>Units sold across different products (Paid orders only)</p>

      {salesData.length === 0 ? (
        <p>No paid product sales available yet.</p>
      ) : (
        
      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={salesData}
          layout="vertical"
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            type="number"
            allowDecimals={false}
          />

          <YAxis
            type="category"
            dataKey="product"
            width={130}
            tick={{ fontSize: 11 }}
          />

          <Tooltip />

          <Bar
            dataKey="sales"
            fill="#0ab39c"
            radius={[0, 5, 5, 0]}
          />
        </BarChart>
      </ResponsiveContainer>

      )}
    </div>
  );
}

export default SalesChart;
