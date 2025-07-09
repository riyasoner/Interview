import React, { useEffect, useState } from "react";
import { FaEllipsisV, FaFileCsv, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endpoints";

const Categories = () => {
  const navigate = useNavigate();
  const { get } = useApi();

  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchCategories = async (page = 1) => {
    try {
      const response = await get(`${endpoints.getAllCategories}?page=${page}`);
      setCategories(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories(pagination.currentPage);
  }, [pagination.currentPage]);

  const handleExport = () => {
    alert("Export CSV clicked");
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg mt-10">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 satosi_bold">Categories Management</h2>
        <p className="text-sm text-gray-500 satosi_regular">Manage your product categories</p>
      </div>

      {/* Top Buttons */}
      <div className="flex justify-end gap-3 mb-5 satosi_regular">
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-gray-100 text-sm px-4 py-2 rounded-[10px] hover:bg-gray-200 transition"
        >
          <FaFileCsv className="text-gray-600" />
          Export CSV
        </button>

        <button
          onClick={() => navigate("/admin/add_category")}
          className="flex items-center gap-2 text-sm px-4 py-2 rounded-[10px] transition button"
        >
          <FaPlus />
          Add Category
        </button>

        <button className="flex items-center gap-2 bg-gray-100 text-sm px-4 py-2 rounded-[10px] hover:bg-gray-200 transition">
          <FaPlus />
          Add Subcategory
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Name</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Slug</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Created</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length > 0 ? (
              categories.map((cat) => (
                <tr key={cat.id} className="border-t hover:bg-gray-50 transition duration-200">
                  <td className="px-4 py-3">
                    {cat.parentId ? (
                      <span className="text-gray-400 ml-4">↳ {cat.name}</span>
                    ) : (
                      <span>{cat.name}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">{cat.slug}</td>
                  <td className="px-4 py-3 capitalize text-green-600 font-semibold">
                    {cat.isActive ? "Active" : "Inactive"}
                  </td>
                  <td className="px-4 py-3">{new Date(cat.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <button className="p-1 rounded hover:bg-gray-200">
                      <FaEllipsisV className="text-gray-500 cursor-pointer" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-6">
        <p className="text-sm text-gray-600">
          Page {pagination.currentPage} of {pagination.totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: pagination.totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`px-3 py-1 border rounded ${
                pagination.currentPage === i + 1 ? "bg-blue-600 text-white" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            disabled={pagination.currentPage === pagination.totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Categories;
