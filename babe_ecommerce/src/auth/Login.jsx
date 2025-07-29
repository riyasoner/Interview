import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../layout/Footer";
import Navbar from "../layout/Navbar";
import useApi from "../hooks/useApi";
import endpoints from "../api/endpoints";

const Login = () => {
  const {post}=useApi()
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await post(endpoints.login, {
      email: form.email,
      password: form.password,
    });

    const { access_token, refresh_token, userType, userId, message } = response;

    // Store tokens and user info
    localStorage.setItem("accessToken", access_token);
    localStorage.setItem("refreshToken", refresh_token);
    localStorage.setItem("userType", userType);
    localStorage.setItem("userId", userId);

    toast.success(message || "Login Successfully");

    // Navigate based on userType
    setTimeout(() => {
      if (userType === "admin") {
        navigate("/admin/dashboard");
      } else if (userType === "seller") {
        navigate("/seller/dashboard");
      } else {
        navigate("/");
      }
    }, 1500);
  } catch (error) {
    toast.error(error.message || "Invalid Credentials. Please Try Again");
  }
};



  return (

    <>
    <Navbar/>
    <div className="flex min-h-screen">
      {/* Left side image (50%) */}
      <div className="w-1/2 hidden md:block">
        <img
          src="https://media.istockphoto.com/id/1428709516/photo/shopping-online-woman-hand-online-shopping-on-laptop-computer-with-virtual-graphic-icon.jpg?s=612x612&w=0&k=20&c=ROAncmFL4lbSQdU4VOhyXu-43ngzfEqHE5ZZAw5FtYk="
          alt="E-commerce Visual"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side form (50%) */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md px-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">Welcome Back</h2>
          <p className="text-center text-sm text-gray-600 mb-6">
            Log in to explore our best deals!
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full button py-2 rounded-lg hover:bg-gray-900 transition"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-black font-medium hover:underline cursor-pointer"
            >
              Sign up
            </span>
            <p className=" font-medium hover:underline cursor-pointer mt-3">
            <Link to="/forgot_password" className="text-gray " style={{textDecoration:"none"}}>Forgot Password</Link>
            </p>
          </p>
        </div>
      </div>

      
    </div>
    <Footer/>
    </>
    
   
  );
};

export default Login;
