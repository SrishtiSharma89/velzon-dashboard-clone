
import {
  Wallet,
  ShoppingBag,
  Users,
  CreditCard,
  TrendingUp,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

import './Ecommerce.css';

const revenueData = [
  { month: 'Jan', revenue: 3200, profit: 2100 },
  { month: 'Feb', revenue: 4500, profit: 2800 },
  { month: 'Mar', revenue: 3800, profit: 2400 },
  { month: 'Apr', revenue: 5200, profit: 3500 },
  { month: 'May', revenue: 4800, profit: 3100 },
  { month: 'Jun', revenue: 6200, profit: 4200 },
  { month: 'Jul', revenue: 5500, profit: 3700 },
  { month: 'Aug', revenue: 7100, profit: 4900 },
];

const products = [
  { name: 'Wireless Headphones', category: 'Electronics', price: '$120', sold: 450, stock: 'In Stock' },
  { name: 'Smart Watch', category: 'Accessories', price: '$85', sold: 380, stock: 'In Stock' },
  { name: 'Running Shoes', category: 'Footwear', price: '$95', sold: 320, stock: 'Low Stock' },
  { name: 'Travel Backpack', category: 'Bags', price: '$65', sold: 280, stock: 'In Stock' },
];

const sellers = [
  { name: 'Alex Smith', company: 'Tech Store', sales: '$12,450' },
  { name: 'Sarah Wilson', company: 'Fashion Hub', sales: '$10,850' },
  { name: 'John Carter', company: 'Digital World', sales: '$8,920' },
  { name: 'Emma Brown', company: 'Modern Living', sales: '$7,650' },
];

const orders = [
  { id: '#VZ2451', customer: 'Olivia Miller', product: 'Wireless Headphones', amount: '$120', status: 'Paid' },
  { id: '#VZ2452', customer: 'James Wilson', product: 'Smart Watch', amount: '$85', status: 'Pending' },
  { id: '#VZ2453', customer: 'Sophia Davis', product: 'Running Shoes', amount: '$95', status: 'Paid' },
  { id: '#VZ2454', customer: 'William Brown', product: 'Travel Backpack', amount: '$65', status: 'Cancelled' },
];

const locations = [
  { country: 'United States', percentage: 78 },
  { country: 'India', percentage: 65 },
  { country: 'United Kingdom', percentage: 52 },
  { country: 'Germany', percentage: 38 },
  { country: 'Nepal', percentage: 25 },
];

function Ecommerce() {
  const stats = [
    {
      title: 'TOTAL EARNINGS',
      value: '$12,450',
      change: '12.5%',
      icon: Wallet,
      positive: true,
    },
    {
      title: 'ORDERS',
      value: '1,245',
      change: '8.2%',
      icon: ShoppingBag,
      positive: true,
    },
    {
      title: 'CUSTOMERS',
      value: '8,549',
      change: '4.6%',
      icon: Users,
      positive: true,
    },
    {
      title: 'MY BALANCE',
      value: '$8,250',
      change: '2.4%',
      icon: CreditCard,
      positive: false,
    },
  ];

  return (
    <div className="ecommerce-page">

      <div className="ecommerce-heading">
        <div>
          <h2>E-commerce</h2>
          <p>Welcome to your E-commerce Dashboard!</p>
        </div>

        <button className="ecommerce-date-button">
          <i className="ri-calendar-line" />
          This Year
        </button>
      </div>

      {/* Statistics */}
      <div className="ecommerce-stats">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="ecommerce-stat-card" key={item.title}>
              <div className="ecommerce-stat-top">
                <span>{item.title}</span>
                <div className="ecommerce-stat-icon">
                  <Icon size={20} />
                </div>
              </div>

              <h2>{item.value}</h2>

              <div className={item.positive ? 'ecommerce-positive' : 'ecommerce-negative'}>
                {item.positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                {item.change}
                <span> vs. previous month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue and Locations */}
      <div className="ecommerce-main-grid">

        <div className="ecommerce-card ecommerce-revenue-card">
          <div className="ecommerce-card-header">
            <div>
              <h3>Revenue</h3>
              <p>Revenue overview</p>
            </div>
            <button className="ecommerce-more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="revenue-summary">
            <div>
              <span>Total Revenue</span>
              <h2>$45,250</h2>
            </div>
            <div>
              <span>Total Profit</span>
              <h2>$28,450</h2>
            </div>
          </div>

          <div className="ecommerce-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} barGap={5}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#405189" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" fill="#299cdb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="ecommerce-chart-legend">
            <span><i className="legend-revenue" /> Revenue</span>
            <span><i className="legend-profit" /> Profit</span>
          </div>
        </div>

        <div className="ecommerce-card ecommerce-location-card">
          <div className="ecommerce-card-header">
            <div>
              <h3>Sales by Locations</h3>
              <p>Top performing countries</p>
            </div>
            <button className="ecommerce-more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="location-list">
            {locations.map((item) => (
              <div className="location-item" key={item.country}>
                <div className="location-info">
                  <span>{item.country}</span>
                  <strong>{item.percentage}%</strong>
                </div>
                <div className="location-progress">
                  <div style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Products and Sellers */}
      <div className="ecommerce-secondary-grid">

        <div className="ecommerce-card">
          <div className="ecommerce-card-header">
            <div>
              <h3>Best Selling Products</h3>
              <p>Top performing products</p>
            </div>
            <button className="ecommerce-more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="ecommerce-table-wrapper">
            <table className="ecommerce-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Sold</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.name}>
                    <td>
                      <strong>{product.name}</strong>
                      <small>{product.category}</small>
                    </td>
                    <td>{product.price}</td>
                    <td>{product.sold}</td>
                    <td>
                      <span className={`product-status ${product.stock === 'In Stock' ? 'in-stock' : 'low-stock'}`}>
                        {product.stock}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="ecommerce-card">
          <div className="ecommerce-card-header">
            <div>
              <h3>Top Sellers</h3>
              <p>Best performing sellers</p>
            </div>
            <button className="ecommerce-more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="seller-list">
            {sellers.map((seller, index) => (
              <div className="seller-item" key={seller.name}>
                <div className="seller-avatar">
                  {seller.name.split(' ').map((part) => part[0]).join('')}
                </div>
                <div className="seller-details">
                  <strong>{seller.name}</strong>
                  <span>{seller.company}</span>
                </div>
                <strong className="seller-sales">{seller.sales}</strong>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Visits and Orders */}
      <div className="ecommerce-secondary-grid">

        <div className="ecommerce-card">
          <div className="ecommerce-card-header">
            <div>
              <h3>Store Visits by Source</h3>
              <p>Traffic source overview</p>
            </div>
          </div>

          <div className="source-list">
            {[
              { name: 'Direct', visits: '4,250', percentage: 75 },
              { name: 'Social Media', visits: '3,180', percentage: 60 },
              { name: 'Search Engines', visits: '2,450', percentage: 45 },
              { name: 'Referral', visits: '1,280', percentage: 30 },
            ].map((source) => (
              <div className="source-item" key={source.name}>
                <div className="source-info">
                  <strong>{source.name}</strong>
                  <span>{source.visits} visits</span>
                </div>
                <div className="location-progress">
                  <div style={{ width: `${source.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ecommerce-card ecommerce-orders-card">
          <div className="ecommerce-card-header">
            <div>
              <h3>Recent Orders</h3>
              <p>Latest customer orders</p>
            </div>
            <button className="ecommerce-more-button">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="ecommerce-table-wrapper">
            <table className="ecommerce-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>
                      <strong>{order.customer}</strong>
                      <small>{order.product}</small>
                    </td>
                    <td>{order.amount}</td>
                    <td>
                      <span className={`order-status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Ecommerce;
