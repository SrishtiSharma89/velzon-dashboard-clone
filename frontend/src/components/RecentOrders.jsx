
const orders = [
  {
    id: '#VZ1001',
    customer: 'Alex Smith',
    product: 'Wireless Headphones',
    date: '03 Nov 2026',
    amount: 'Rs. 4,500',
    status: 'Paid',
  },
  {
    id: '#VZ1002',
    customer: 'Maria Garcia',
    product: 'Smart Watch',
    date: '02 Nov 2026',
    amount: 'Rs. 8,000',
    status: 'Pending',
  },
  {
    id: '#VZ1003',
    customer: 'John Wilson',
    product: 'Laptop Stand',
    date: '01 Nov 2026',
    amount: 'Rs. 2,200',
    status: 'Paid',
  },
  {
    id: '#VZ1004',
    customer: 'Sophia Brown',
    product: 'Bluetooth Speaker',
    date: '31 Oct 2026',
    amount: 'Rs. 3,500',
    status: 'Cancelled',
  },
  {
    id: '#VZ1005',
    customer: 'David Miller',
    product: 'Keyboard',
    date: '30 Oct 2026',
    amount: 'Rs. 1,800',
    status: 'Paid',
  },
];

function RecentOrders() {
  return (
    <div className="orders-card">

      <div className="orders-header">
        <h3>Recent Orders</h3>
        <button>View All</button>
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
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>{order.date}</td>
                <td>{order.amount}</td>
                <td>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default RecentOrders;
