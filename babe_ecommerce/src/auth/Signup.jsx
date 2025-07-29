import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { useFormik } from "formik";
import useApi from "../hooks/useApi";
import endpoints from "../api/endpoints";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

const Signup = () => {
  const { post } = useApi();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phoneNo: "",
      password: "",
      confirmPassword: "",
      userType: "user",
      profileImage: null,
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phoneNo: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone number is required"),
      userType: Yup.string().required("User type is required"),
      password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm Password is required"),
    }),
    onSubmit: async (values) => {
  try {
    // Double-check: confirmPassword must match password
    if (values.password !== values.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const formData = new FormData();

    for (let key in values) {
      if (key === "confirmPassword") continue; // Don't send this to backend

      if (key === "profileImage" && values[key]) {
        formData.append(key, values[key]);
      } else {
        formData.append(key, values[key]);
      }
    }

    const response = await post(endpoints.registration, formData);
    toast.success(response.message || "Registration Successful");

    setTimeout(() => {
      navigate("/");
    }, 1500);
  } catch (error) {
    toast.error(error.message || "Please Try Again");
  }
}

  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    formik.setFieldValue("profileImage", file);
  };

  return (
    <>
    <Navbar/>
    <div className="flex min-h-screen">
      <div className="w-1/2 hidden md:block">
        <img
          src="https://t4.ftcdn.net/jpg/07/64/55/75/360_F_764557526_HlwV6rYpIxrfhrmlpTzl74INFoMmJs9Z.jpg"
          alt="Signup Visual"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-xl px-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
            Create Your Account
          </h2>
          <p className="text-center text-sm text-gray-600 mb-6">
            Start your journey with us — shop smarter, faster, better!
          </p>

          <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                name="fullName"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.fullName}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="John Doe"
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="you@example.com"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                name="phoneNo"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.phoneNo}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="1234567890"
              />
              {formik.touched.phoneNo && formik.errors.phoneNo && (
                <p className="text-red-500 text-sm">{formik.errors.phoneNo}</p>
              )}
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700">User Type</label>
              <select
                name="userType"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.userType}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="">Select</option>
                <option value="user">User</option>
                <option value="seller">Become a Seller</option>
              </select>
              {formik.touched.userType && formik.errors.userType && (
                <p className="text-red-500 text-sm">{formik.errors.userType}</p>
              )}
            </div> */}

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="••••••••"
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm">{formik.errors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.confirmPassword}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="••••••••"
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <p className="text-red-500 text-sm">{formik.errors.confirmPassword}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Profile Image</label>
              <input
                type="file"
                name="profileImage"
                accept="image/*"
                onChange={handleFileChange}
                className="mt-1 w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <button
                type="submit"
                className="w-full button py-2 rounded-lg hover:bg-gray-900 transition"
              >
                Sign Up
              </button>
            </div>
          </form>

          <p className="text-center text-sm text-gray-600 mt-4">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-black font-medium hover:underline cursor-pointer"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Signup;
