import React, { useState } from "react";
import { FaUser, FaEdit, FaTrash, FaSearch, FaFilter } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";

const dummyUsers = [
  { id: 1, name: "Riya Soner", email: "admin@gmail.com", role: "admin" },
  { id: 2, name: "Riya Soner", email: "riyasoner1@gmail.com", role: "seller" },
  { id: 3, name: "Riya Soner", email: "riyauser@gmail.com", role: "user" },
];

function Users() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const filteredUsers = dummyUsers.filter((user) => {
    const matchSearch = user.name.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || user.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FaUser className="text-purple" />
            Users
          </h2>
          <p className="text-sm text-gray-500">Manage all users on the platform ({dummyUsers.length} users)</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="border px-4 py-2 rounded-md text-sm" style={{borderRadius:"10px"}}>Export</button>
          <button className=" bg-purple hover:bg-purple-700 text-white px-4 py-2 rounded-md flex items-center gap-2" style={{borderRadius:"10px"}}>
            <FiPlus  className="text-white"/> Add User
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center mb-6">
        <div className="relative">
          <FaSearch className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name"
            className="pl-10 pr-4 py-2 border rounded-lg w-full sm:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <FaFilter className="text-gray-500" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="border px-3 py-2 rounded-lg"
          >
            <option value="All">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="seller">Seller</option>
          </select>
        </div>
      </div>

      {/* User Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 font-semibold">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      user.role === "admin"
                        ? "bg-red-100 text-red-600"
                        : user.role === "seller"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 flex gap-3">
                  <button className="text-blue-600 hover:text-blue-800">
                    <FaEdit />
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td className="p-3 text-center text-gray-500" colSpan="5">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
