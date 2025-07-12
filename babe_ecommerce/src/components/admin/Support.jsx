import React from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';

const stats = [
  { title: 'Total Tickets', count: 0, change: '0.0%' },
  { title: 'Open Tickets', count: 0, change: '0.0%' },
  { title: 'In Progress', count: 0, change: '0.0%' },
  { title: 'Closed Tickets', count: 0, change: '0.0%' },
];

function Support() {
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm satosi_regular">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold satosi_bold">Support Tickets</h2>
        <p className="text-sm text-gray-500">
          Manage customer support tickets and inquiries (0 total tickets)
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="rounded-lg border p-4 shadow-sm bg-white flex justify-between items-center"
          >
            <div>
              <h4 className="text-sm text-gray-600 satosi_light">{item.title}</h4>
              <p className="text-xl font-bold">{item.count}</p>
              <span className="text-xs text-red-500">↓ {item.change}</span>
            </div>
            <div className="w-8 h-8 bg-red-100 rounded-full" />
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 rounded-lg border p-4 flex flex-wrap gap-4 items-center">
        <div className="flex items-center border rounded px-3 py-2 w-full sm:w-64">
          <FaSearch className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search tickets..."
            className="outline-none w-full text-sm"
          />
        </div>

        <select className="border rounded px-3 py-2 text-sm">
          <option>All Statuses</option>
        </select>
        <select className="border rounded px-3 py-2 text-sm">
          <option>All Priorities</option>
        </select>
        <select className="border rounded px-3 py-2 text-sm">
          <option>All Categories</option>
        </select>

        <button className="flex items-center gap-2 px-4 py-2 rounded bg-black text-white text-sm">
          <FaFilter />
          Apply Filters
        </button>
      </div>

      {/* Tickets Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm text-left border rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 font-medium">ID</th>
              <th className="p-3 font-medium">Subject</th>
              <th className="p-3 font-medium">User</th>
              <th className="p-3 font-medium">Category</th>
              <th className="p-3 font-medium">Priority</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Created</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* No data yet */}
            <tr className="text-center text-gray-500">
              <td colSpan="8" className="py-6">
                No tickets found
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Support;
