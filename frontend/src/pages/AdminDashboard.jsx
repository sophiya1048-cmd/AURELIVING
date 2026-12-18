import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  const loadStats = () => api.get('/admin/stats').then((r) => setStats(r.data));
  useEffect(() => { loadStats(); }, []);

  const updateStatus = async (orderId, status) => {
    await api.put(`/admin/orders/${orderId}/status`, { status });
    loadStats();
  };

  if (!stats) return <div className="p-16 text-center font-serif text-2xl">Loading Admin Dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {[
          ['Total Sales', `₹${stats.totalSales.toLocaleString()}`],
          ['Total Orders', stats.totalOrders],
          ['Total Products', stats.totalProducts],
          ['Total Customers', stats.totalCustomers]
        ].map(([label, value]) => (
          <div key={label} className="bg-pure border border-sand p-6">
            <p className="text-xs uppercase tracking-widest text-walnut">{label}</p>
            <p className="text-3xl font-serif mt-2">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-pure border border-sand p-6 overflow-x-auto">
        <h2 className="text-2xl font-serif mb-4">Recent Orders</h2>
        <table className="w-full text-sm text-left">
          <thead className="border-b border-sand text-walnut uppercase text-xs">
            <tr>
              <th className="py-3">Customer</th>
              <th className="py-3">Total</th>
              <th className="py-3">Payment</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders.map((o) => (
              <tr key={o._id} className="border-b border-sand/40">
                <td className="py-3">{o.user?.name} ({o.user?.email})</td>
                <td className="py-3">₹{o.totalAmount.toLocaleString()}</td>
                <td className="py-3">{o.paymentMethod}</td>
                <td className="py-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    className="border border-sand px-2 py-1 bg-ivory"
                  >
                    {['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
