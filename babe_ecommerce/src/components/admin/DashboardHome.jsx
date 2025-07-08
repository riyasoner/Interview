import React from 'react';
import { FaDollarSign, FaUsers, FaShoppingCart, FaBoxOpen } from 'react-icons/fa';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const metrics = [
  {
    title: 'Total Revenue',
    value: '$425.22',
    icon: <FaDollarSign className="text-green-500 text-2xl" />,
    change: '+100.0%',
    description: 'Platform-wide revenue',
  },
  {
    title: 'Total Users',
    value: '3',
    icon: <FaUsers className="text-green-500 text-2xl" />,
    change: '+100.0%',
    description: 'Sellers and customers',
  },
  {
    title: 'Total Orders',
    value: '1',
    icon: <FaShoppingCart className="text-green-500 text-2xl" />,
    change: '+100.0%',
    description: 'Orders across platform',
  },
  {
    title: 'Total Products',
    value: '1',
    icon: <FaBoxOpen className="text-green-500 text-2xl" />,
    change: '+100.0%',
    description: 'Active products',
  },
];

const revenueData = [
  { month: 'Jan', revenue: 100 },
  { month: 'Feb', revenue: 250 },
  { month: 'Mar', revenue: 320 },
  { month: 'Apr', revenue: 400 },
  { month: 'May', revenue: 425 },
];

const topSellers = [
  {
    name: 'My clothes shop',
    seller: 'Riya Soner',
    sales: 1,
    amount: '$425.22',
  },
];

const latestActivities = [
  {
    name: 'Riya Soner',
    type: 'seller',
    action: 'Added a new product',
    product: 'Product: sd',
    time: '2025-07-08',
  },
];

function DashboardHome() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold satosi_bold">Admin Dashboard</h2>
        <span className="text-gray-500 satosi_light">
          Platform overview and key metrics
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-4 border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{metric.title}</p>
                <h3 className="text-xl font-bold">{metric.value}</h3>
                <div className="text-green-500 text-sm mt-1">
                  <span>{metric.change}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">{metric.description}</p>
              </div>
              <div className="bg-green-100 p-2 rounded-full">
                {metric.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
        <h3 className="text-lg font-bold mb-4">Revenue Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              strokeWidth={2}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Latest Activities & Top Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Activities */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Latest Activities</h3>
          <ul className="space-y-4">
            {latestActivities.map((activity, idx) => (
              <li key={idx} className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{activity.name} <span className="text-xs text-purple-600">({activity.type})</span></p>
                  <p className="text-gray-600 text-sm">{activity.action}</p>
                  <p className="text-gray-400 text-xs">{activity.product}</p>
                </div>
                <span className="text-gray-400 text-sm">{activity.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top Sellers */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Top Sellers</h3>
          <ul className="space-y-4">
            {topSellers.map((seller, idx) => (
              <li key={idx}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{seller.name}</p>
                    <p className="text-gray-500 text-sm">{seller.seller}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{seller.amount}</p>
                    <p className="text-green-600 text-sm">{seller.sales} sale{seller.sales > 1 ? 's' : ''}</p>
                  </div>
                </div>
                <div className="bg-green-100 h-2 rounded mt-2">
                  <div className="bg-green-500 h-2 rounded" style={{ width: `${Math.min(100, seller.sales * 100)}%` }}></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
