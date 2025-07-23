import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { MdDeleteOutline } from "react-icons/md";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endpoints";
import { confirmAlert } from "react-confirm-alert";

const Contact = () => {
    const [contact, setContact] = useState([]);
    const [pagination, setPagination] = useState({
        totalRecords: 0,
        currentPage: 1,
        totalPages: 1,
        limit: 10,
    });

    const { get, del, patch } = useApi();

    useEffect(() => {
        fetchPayout(pagination.currentPage);
    }, [pagination.currentPage]);

    const fetchPayout = async (page) => {
        try {
            const res = await get(`${endpoints.getAllContacts}?page=${page}&limit=${pagination.limit}`);
            setContact(res.data || []);
            setPagination(res.data?.pagination || pagination);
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
                <p className="text-sm text-gray-500"> contact requests</p>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-sm border">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 text-left">#</th>
                            <th className="px-4 py-3 text-left">Email</th>
                           
                        </tr>
                    </thead>
                    <tbody>
                        {contact.length === 0 ? (
                            <tr>
                                <td className="text-center py-3" colSpan={6}>
                                    No Data Found
                                </td>
                            </tr>
                        ) : (
                            contact.map((item, index) => (
                                <tr key={item.id} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-3">
                                        {(pagination.currentPage - 1) * pagination.limit + index + 1}
                                    </td>
                                    <td>{item?.email ||"N/A"}</td>
                                   
                                   
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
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
