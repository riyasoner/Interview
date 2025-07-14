import React, { useEffect, useState } from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endpoints";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const EditDiscount = () => {
    const { patch,get } = useApi();
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");
    const {id}=useParams();
    const [discount,setDiscouunt]=useState(null)
    useEffect(()=>{
        fetchDiscount()
    },[])
    const fetchDiscount=async()=>{
        try {
            const response=await get(`${endpoints.getCouponById}/${id}`)
            setDiscouunt(response.data || [])
            
        } catch (error) {
            console.log("Error in fetching Discount By id",error)
        }
    }


    const initialValues = {
        code: discount?.code,
        discountType: discount?.discountType,
        discountValue: discount?.discountValue,
        minOrderValue: discount?.minOrderValue,
        maxDiscount: discount?.maxDiscount,
        usageLimit: discount?.usageLimit,
        usagePerUser: discount?.usagePerUser,
        startDate: discount?.startDate,
        endDate: discount?.endDate,
        status: discount?.status,
    };

    const validationSchema = Yup.object().shape({
        code: Yup.string().required("Code is required"),
        discountType: Yup.string().oneOf(["percent", "fixed"]).required(),
        discountValue: Yup.number().required("Discount value is required"),
        minOrderValue: Yup.number().required("Min order value is required"),
        maxDiscount: Yup.number().required("Max discount is required"),
        usageLimit: Yup.number().required("Usage limit is required"),
        usagePerUser: Yup.number().required("Usage per user is required"),
        startDate: Yup.date().required("Start date is required"),
        endDate: Yup.date().required("End date is required"),
        status: Yup.string().oneOf(["active", "inactive"]).required(),
    });

    const handleSubmit = async (values, { resetForm }) => {
        try {
            const payload = {
                ...values,
                sellerId: parseInt(userId),
            };
            const response = await patch(`${endpoints.updateCoupon}/${id}`, payload);
            toast.success(response.message || "Discount Updated");
            resetForm();
            navigate(-1);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-10">
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 active:bg-gray-400 transition-colors"
                >
                    <FaArrowLeft size={14} />
                    Back
                </button>
            </div>
            <h2 className="text-2xl font-bold mb-6">Update Discount</h2>

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize={true}
            >
                <Form className="grid grid-cols-2 gap-4">
                    {[
                        { name: "code", label: "Coupon Code" },
                        { name: "discountValue", label: "Discount Value" },
                        { name: "minOrderValue", label: "Min Order Value" },
                        { name: "maxDiscount", label: "Max Discount" },
                        { name: "usageLimit", label: "Usage Limit" },
                        { name: "usagePerUser", label: "Usage Per User" },
                        { name: "startDate", label: "Start Date", type: "date" },
                        { name: "endDate", label: "End Date", type: "date" },
                    ].map(({ name, label, type }) => (
                        <div key={name}>
                            <label className="block mb-1">{label}</label>
                            <Field
                                name={name}
                                type={type || "text"}
                                className="w-full border px-3 py-2 rounded"
                            />
                            <ErrorMessage
                                name={name}
                                component="div"
                                className="text-red-500 text-sm"
                            />
                        </div>
                    ))}

                    {/* Discount Type */}
                    <div>
                        <label className="block mb-1">Discount Type</label>
                        <Field
                            as="select"
                            name="discountType"
                            className="w-full border px-3 py-2 rounded"
                        >
                            <option value="percent">Percent</option>
                            <option value="fixed">Fixed</option>
                        </Field>
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block mb-1">Status</label>
                        <Field
                            as="select"
                            name="status"
                            className="w-full border px-3 py-2 rounded"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </Field>
                    </div>

                    <div className="col-span-2">
                        <button
                            type="submit"
                            className="mt-4 button text-white px-6 py-2 rounded "
                        >
                            Update Discount
                        </button>
                    </div>
                </Form>
            </Formik>
        </div>
    );
};

export default EditDiscount;
