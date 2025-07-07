import React from 'react';
import { FaTags, FaDollarSign, FaPercent, FaUserFriends } from 'react-icons/fa';

const discountStats = [
  {
    title: 'Active Discounts',
    value: 0,
    change: '+0.0%',
    icon: <FaTags className="text-green-500 text-2xl" />,
  },
  {
    title: 'Revenue Impact',
    value: '$0',
    change: '+0.0%',
    icon: <FaDollarSign className="text-green-500 text-2xl" />,
  },
  {
    title: 'Avg. Discount',
    value: '0.0%',
    change: '+0.0%',
    icon: <FaPercent className="text-green-500 text-2xl" />,
  },
  {
    title: 'Discount Usage',
    value: 0,
    change: '+0.0%',
    icon: <FaUserFriends className="text-green-500 text-2xl" />,
  },
];

function Discount() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between satosi_regular">
        <div>
          <h2 className="text-2xl font-bold satosi_bold satosi_bold">Discounts</h2>
          <span className="text-gray-500 text-sm satosi_regular">
            Manage your promotional discounts ( active discounts )
          </span>
        </div>
        <button className="bg-purple text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-all text-sm"
        style={{borderRadius:"10px"}}>
          Create New Discount
        </button>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {discountStats.map((stat, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 shadow-md rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <h3 className="text-lg font-bold">{stat.value}</h3>
              <p className="text-xs text-green-500">{stat.change}</p>
            </div>
            <div className="bg-green-100 p-2 rounded-full">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4">
        <h3 className="text-md font-bold mb-4">All Discounts</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-gray-600 text-left border-b">
              <tr>
                <th className="py-2 px-3">Discount</th>
                <th className="py-2 px-3">Code</th>
                <th className="py-2 px-3">Value</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3">Usage</th>
                <th className="py-2 px-3">Dates</th>
                <th className="py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-2 px-3 text-gray-500">No Discounts Found</td>
                <td colSpan={6}></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Discount;
