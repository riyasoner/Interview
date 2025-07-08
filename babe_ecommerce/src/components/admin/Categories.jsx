import React from "react";
import { FaEllipsisV } from "react-icons/fa";
import { FaFileCsv, FaPlus, FaSitemap } from "react-icons/fa";

const Categories = () => {
  const categories = [
    {
      name: "Shirts",
      slug: "shirts",
      status: "active",
      created: "7/1/2025",
    },
    {
      name: "↳ Formal Shirts",
      slug: "formal-shirts",
      status: "active",
      created: "7/1/2025",
    },
  ];

  // Button Click Handlers
  const handleAddCategory = () => {
    alert("Add Category clicked");
  };

  const handleAddSubcategory = () => {
    alert("Add Subcategory clicked");
  };

  const handleExport = () => {
    alert("Export CSV clicked");
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg mt-10">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 satosi_bold">Categories Management</h2>
        <p className="text-sm text-gray-500 satosi_regular">Manage your product categories</p>
      </div>

      {/* Top Action Buttons */}
      <div className="flex justify-end gap-3 mb-5 satosi_regular" >
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-gray-100 text-sm px-4 py-2 rounded-[10px] hover:bg-gray-200 transition" style={{borderRadius:"10px"}}
        >
          <FaFileCsv className="text-gray-600" style={{borderRadius:"50%"}} />
          Export CSV
        </button>

        <button
          onClick={handleAddCategory}
          className="flex items-center gap-2 text-white text-sm px-4 py-2 rounded-[10px] transition" style={{borderRadius:"10px",backgroundColor:"var(--purple)"}}
        >
          <FaPlus style={{borderRadius:"50%",border:"1px solid white",padding:"2px"}} />
          Add Category
        </button>

        <button
          onClick={handleAddSubcategory}
          className="flex items-center gap-2 bg-gray-100 text-sm px-4 py-2 rounded-[10px] hover:bg-gray-200 transition" style={{borderRadius:"10px"}}
        >
           <FaPlus style={{borderRadius:"50%",border:"1px solid black",padding:"2px"}} />
          Add Subcategory
        </button>
      </div>


      {/* Categories Table */}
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
            {categories.map((cat, index) => (
              <tr
                key={index}
                className="border-t hover:bg-gray-50 transition duration-200"
              >
                <td className="px-4 py-3">{cat.name}</td>
                <td className="px-4 py-3">{cat.slug}</td>
                <td className="px-4 py-3 capitalize text-green-600 font-semibold">
                  {cat.status}
                </td>
                <td className="px-4 py-3">{cat.created}</td>
                <td className="px-4 py-3">
                  <button className="p-1 rounded hover:bg-gray-200">
                    <FaEllipsisV className="text-gray-500 cursor-pointer" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Categories;
