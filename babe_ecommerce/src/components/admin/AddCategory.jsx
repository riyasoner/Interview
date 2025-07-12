// import { useEffect, useState,React } from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { toast } from "react-toastify";
// import useApi from "../../hooks/useApi";

// import "react-toastify/dist/ReactToastify.css";
// import { useNavigate } from "react-router-dom";
// import endpoints from "../../api/endpoints";

// const AddCategory = () => {
//   const { post } = useApi();
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const navigate=useNavigate()

 

 
//   const initialValues = {
//    name:"",
//    description:''
//   };

//   const validationSchema = Yup.object().shape({
//     name: Yup.string().required("Name  is required"),
//     description: Yup.string().required("Description is required"),
   
  
//   });

//   const handleSubmit = async (values, { resetForm }) => {
//     setLoading(true);
//     try {
//       const response = await post(endpoints.createCategory, values);

//       const successMessage = response.message || "Department added successfully!";
//       setMessage(successMessage);
//       toast.success(successMessage);
//       resetForm();

//       setTimeout(()=>{
//         navigate(-1)
//       },1500)
//     } catch (error) {
//       const errorMessage = error.message || "Failed to add Department";
//       setMessage(errorMessage);
//       toast.error(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className=" p-4">
//       <div className="bg-white p-4 rounded-3">
//         <h2 className="fw-bold mb-4">Add Department</h2>

       

//         <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
//           {({ values }) => (
//             <Form>
//               <div className="row">
//                 {[
                 
//                   { name: "name", label: "Name" },
//                   { name: "description", label: "Description" },
                 
//                 ].map(({ name, label, type = "text" }) => (
//                   <div className="col-md-6 mb-3" key={name}>
//                     <label>{label}</label>
//                     <Field type={type} name={name} className="form-control" />
//                     <ErrorMessage name={name} component="small" className="text-danger" />
//                   </div>
//                 ))}

                

//                 <div className="col-12 text-end">
//                   <button type="submit" className="btn btn-success" disabled={loading}>
//                     {loading ? "Submitting..." : "Add Department"}
//                   </button>
//                 </div>
//               </div>
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// };

// export default AddCategory;

import React, { useState } from 'react';
import useApi from '../../hooks/useApi';
import endpoints from '../../api/endpoints';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function AddCategory() {
  const [categoryName, setCategoryName] = useState('');
  const {post}=useApi()
  const navigate=useNavigate()

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (categoryName.trim() === '') {
      toast.success('Please enter a category name');
      return;
    }

    const payload={
        name:categoryName,
        createdBy:localStorage.getItem("userId")
    }
    try {
        const response=await post(endpoints.createCategory,payload)
        toast.success(response.message || "Category Added Successfully")
        setTimeout(()=>{
            navigate(-1)
            
        },1500)
        
    } catch (error) {
        toast.error(error.message)
        
    }
  
 
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Category</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="categoryName" className="block text-sm font-medium text-gray-700">
            Category Name
          </label>
          <input
            type="text"
            id="categoryName"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="mt-1 block w-full px-4 py-2 outline-none border  rounded-md shadow-sm"
            placeholder="Enter category name"
          />
        </div>

        <button
          type="submit"
          className="w-full button text-white py-2 px-4 rounded  transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddCategory;

