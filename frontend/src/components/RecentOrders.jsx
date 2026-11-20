
import { useEffect, useState } from 'react';

function RecentOrders({ searchQuery = '' }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/orders/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }

        return response.json();
      })
      .then((data) => {
        const sortedOrders = [...data].sort(
          (a, b) =>
            new Date(b.order_date) - new Date(a.order_date)
        );

        setOrders(sortedOrders);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading recent orders...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  const query = searchQuery.trim().toLowerCase();

  const filteredOrders = query
    ? orders.filter((order) => {
        const searchableText = [
          order.id,
          order.customer_name,
          order.customer_email,
          order.status,
          order.total_amount,
          ...order.items.map((item) => item.product_name),
        ]
          .join(' ')
          .toLowerCase();

        return searchableText.includes(query);
      })
    : orders.slice(0, 5);

  return (
    <div className="orders-card">
      <div className="orders-header">
        <h3>{query ? 'Search Results' : 'Recent Orders'}</h3>
        <span>{filteredOrders.length} orders</span>
      </div>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>#VZ{String(order.id).padStart(4, '0')}</td>

                  <td>{order.customer_name}</td>

                  <td className="product-cell">
                    {order.items.length > 0
                      ? order.items
                          .map((item) => item.product_name)
                          .join(', ')
                      : 'No items'}
                  </td>

                  <td>
                    {new Date(order.order_date).toLocaleDateString(
                      'en-GB',
                      {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      }
                    )}
                  </td>

                  <td>
                    Rs. {Number(order.total_amount).toLocaleString('en-IN')}
                  </td>

                  <td>
                    <span className={`status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No matching orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrders;
