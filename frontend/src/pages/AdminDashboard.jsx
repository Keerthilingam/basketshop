import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { BarChart3, Users, ShoppingBag, DollarSign, Loader } from 'lucide-react';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchStats();
  }, [user, navigate]);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const token = user?.token;
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get(`${API_URL}/orders/admin/stats`, config);
      setStats(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch stats');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  if (isLoading || !stats) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    );
  }

  const StatCard = ({ icon: Icon, label, value, color = 'primary' }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className={`text-3xl font-bold text-${color}-600 mt-2`}>{value}</p>
        </div>
        <Icon size={40} className={`text-${color}-600 opacity-20`} />
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
      <p className="text-gray-600 mb-8">Welcome, {user.name}! Here's your business overview.</p>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('overview')}
          className={`py-2 px-4 font-medium border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-2 px-4 font-medium border-b-2 transition-colors ${
            activeTab === 'orders'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Orders
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`py-2 px-4 font-medium border-b-2 transition-colors ${
            activeTab === 'products'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Products
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={ShoppingBag}
              label="Total Orders"
              value={stats.totalOrders}
              color="primary"
            />
            <StatCard
              icon={DollarSign}
              label="Total Revenue"
              value={`₹${stats.totalRevenue?.toFixed(2)}`}
              color="green"
            />
            <StatCard
              icon={Users}
              label="Total Users"
              value={stats.totalUsers || 'N/A'}
              color="blue"
            />
            <StatCard
              icon={BarChart3}
              label="Pending Orders"
              value={stats.ordersByStatus?.pending || 0}
              color="yellow"
            />
          </div>

          {/* Recent Orders */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>

            {stats.recentOrders && stats.recentOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                      <th className="text-left py-3 px-4 font-semibold">Customer</th>
                      <th className="text-left py-3 px-4 font-semibold">Items</th>
                      <th className="text-left py-3 px-4 font-semibold">Amount</th>
                      <th className="text-left py-3 px-4 font-semibold">Status</th>
                      <th className="text-left py-3 px-4 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map((order) => (
                      <tr key={order._id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm font-semibold">
                          {order._id.substring(0, 8)}
                        </td>
                        <td className="py-3 px-4 text-sm">{order.user?.name}</td>
                        <td className="py-3 px-4 text-sm">{order.orderItems.length}</td>
                        <td className="py-3 px-4 text-sm font-semibold">
                          ₹{order.totalPrice.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded capitalize text-xs font-medium">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No recent orders</p>
            )}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Order Status Breakdown</h2>

          {stats.ordersByStatus ? (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {Object.entries(stats.ordersByStatus).map(([status, count]) => (
                <div
                  key={status}
                  className="text-center p-4 bg-gray-50 rounded-lg border"
                >
                  <p className="text-gray-600 text-sm font-medium capitalize mb-2">
                    {status}
                  </p>
                  <p className="text-3xl font-bold text-primary-600">{count}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No data available</p>
          )}
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Product Management</h2>
          <p className="text-gray-600">Product management features coming soon!</p>
          <div className="mt-6 space-y-2">
            <p className="text-sm">Features to be added:</p>
            <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
              <li>View all products</li>
              <li>Add new product</li>
              <li>Edit product details</li>
              <li>Manage inventory/stock</li>
              <li>Delete products</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;