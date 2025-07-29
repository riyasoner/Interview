import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endpoints";

const Contact = () => {
  const [contact, setContact] = useState([]);
  const [pagination, setPagination] = useState({
    totalRecords: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 10,
  });

  const { get } = useApi();

  useEffect(() => {
    fetchContacts(pagination.currentPage);
  }, [pagination.currentPage]);

  const fetchContacts = async (page) => {
    try {
      const res = await get(
        `${endpoints.getAllContacts}?page=${page}&limit=${pagination.limit}`
      );

      setContact(res.data|| []); // Ensure correct key
      setPagination(res.pagination || pagination);
    } catch (err) {
      toast.error("Failed to fetch contact requests");
    }
  };

  const goToPage = (page) => {
    if (page > 0 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Contacts</h2>
        <p className="text-sm text-gray-500">Contact requests</p>
      </div>

      {/* Card Grid */}
      {contact.length === 0 ? (
        <div className="text-center py-6 text-gray-500">No Data Found</div>
      ) : (
        <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contact.map((item, index) => (
            <div
              key={item.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-gray-50"
            >
              <p className=" text-gray-500">{(pagination.currentPage - 1) * pagination.limit + index + 1}</p>
              <h5 className="text-lg font-semibold mt-1">
                {item.email || "N/A"}
              </h5>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => goToPage(pagination.currentPage - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
          disabled={pagination.currentPage === 1}
        >
          Prev
        </button>
        <span>
          Page {pagination.currentPage} of {pagination.totalPages}
        </span>
        <button
          onClick={() => goToPage(pagination.currentPage + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
          disabled={pagination.currentPage === pagination.totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Contact;
