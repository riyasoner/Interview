import React, { useEffect, useState } from 'react';
import useApi from '../../hooks/useApi';
import endpoints from '../../api/endpoints';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function AddSubCategories() {
  const [categoryList, setCategoryList] = useState([]);
  const [selectedParentId, setSelectedParentId] = useState('');
  const [subCategoryName, setSubCategoryName] = useState('');
  const { post, get } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await get(endpoints.getAllCategories);
        setCategoryList(response.data || []);
      } catch (error) {
        toast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedParentId) {
      toast.error("Please select a parent category");
      return;
    }

    if (!subCategoryName.trim()) {
      toast.error("Please enter a subcategory name");
      return;
    }

    const payload = {
      name: subCategoryName.trim(),
      parentId: selectedParentId,
      createdBy: localStorage.getItem("userId"),
    };

    try {
      const response = await post(endpoints.createCategory, payload);
      toast.success(response.message || "Subcategory added successfully");
      setTimeout(() => navigate(-1), 1500);
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Subcategory</h2>
      <form onSubmit={handleSubmit}>
        {/* Select Parent Category */}
        <div className="mb-4">
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
            Select Parent Category
          </label>
          <select
            id="category"
            value={selectedParentId}
            onChange={(e) => setSelectedParentId(e.target.value)}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-black outline-none"
          >
            <option value="">-- Select Category --</option>
            {categoryList
              .filter((cat) => cat.parentId === null)
              .map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
          </select>
        </div>

        {/* Subcategory Name */}
        <div className="mb-4">
          <label htmlFor="subCategoryName" className="block text-sm font-medium text-gray-700">
            Subcategory Name
          </label>
          <input
            type="text"
            id="subCategoryName"
            value={subCategoryName}
            onChange={(e) => setSubCategoryName(e.target.value)}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-black outline-none"
            placeholder="Enter subcategory name"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full button text-white py-2 px-4 rounded hover:bg-gray-900 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddSubCategories;
