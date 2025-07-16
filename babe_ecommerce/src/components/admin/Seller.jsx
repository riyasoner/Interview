import React, { useEffect, useState } from 'react';
import { FaSearch, FaStar, FaCheckCircle } from 'react-icons/fa';
import useApi from '../../hooks/useApi';
import endpoints from '../../api/endpoints';



function Seller() {

  const [sellers, setSellers] = useState([]);
  const [stats, setStats] = useState(null)
  const { get, post } = useApi()
  useEffect(() => {
    fetchSellers()
    fetchStats()
  }, [])
  const fetchSellers = async () => {
    try {
      const response = await get(endpoints.getAllSellers)
      setSellers(response.data || [])

    } catch (error) {
      console.log("Error in fetch Seller", error)
    }

  }
  const fetchStats = async () => {
    try {
      const response = await get(endpoints.getSellerSummary)
      setStats(response.data || {})


    } catch (error) {
      console.log("Error in fetch Seller Summary", error)

    }

  }



  const sellerStats = [
    {
      title: 'Total Sellers',
      value: stats?.totalSellers || 0,
      change: '+12.5%',
      icon: <FaCheckCircle />,
      bg: 'bg-green-100',
      text: 'text-green-600',
    },
    {
      title: 'Active Sellers',
      value: stats?.activeSellers || 0,
      change: '+8.7%',
      icon: <FaCheckCircle />,
      bg: 'bg-green-100',
      text: 'text-green-600',
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts || 0,
      change: '+0.21%',
      icon: <FaStar />,
      bg: 'bg-green-100',
      text: 'text-green-600',
    },
  ];
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm satosi_regular">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold satosi_bold">Sellers</h2>
          <p className="text-sm text-gray-500">Manage platform sellers (1 sellers)</p>
        </div>
        <button className="border px-4 py-2 rounded-md text-sm font-medium bg-white shadow-sm hover:bg-gray-50">
          Export
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {sellerStats.map((stat, index) => (
          <div key={index} className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <h4 className="text-sm text-gray-600 satosi_light">{stat.title}</h4>
              <p className="text-xl font-bold">{stat.value}</p>
              <span className={`text-xs ${stat.text}`}>{stat.change}</span>
            </div>
            <div className={`w-8 h-8 flex items-center justify-center rounded-full ${stat.bg}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      {/* <div className="mt-6 flex flex-wrap items-center gap-4 border rounded-lg p-4">
        <div className="flex items-center border rounded px-3 py-2 w-full sm:w-64">
          <FaSearch className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search sellers..."
            className="outline-none w-full text-sm"
          />
        </div>

        <select className="border px-3 py-2 rounded text-sm">
          <option>All Statuses</option>
        </select>
      </div> */}

      {/* Sellers Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border text-sm rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 font-medium">Seller</th>
              <th className="p-3 font-medium">Products</th>
              <th className="p-3 font-medium">Revenue</th>
              <th className="p-3 font-medium">Store</th>
              <th className="p-3 font-medium">Joined</th>
            </tr>
          </thead>
          <tbody>
            {sellers.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-3 text-center text-gray-500">
                  No sellers found.
                </td>
              </tr>
            ) : (
              sellers.map((seller) => (
                <tr key={seller.id} className="border-t">
                  <td className="p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold text-white">
                      {seller.fullName?.charAt(0).toUpperCase() || "U"}
                    </div>
                    {seller.fullName}'s Store
                  </td>
                  <td className="p-3">{seller.productCount || 0}</td>
                  <td className="p-3">₹{parseFloat(seller.totalRevenue || 0).toFixed(2)}</td>
                  <td className="p-3">{seller.fullName}'s Store</td>
                  <td className="p-3">6 days ago</td> {/* replace with dynamic if available */}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Seller;
