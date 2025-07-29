import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../layout/Footer";
import Navbar from "../layout/Navbar";
import useApi from "../hooks/useApi";
import endpoints from "../api/endpoints";

const ForgotPassword = () => {
  const {post}=useApi()
  const [email,setEmail]=useState("")
  const navigate = useNavigate();

  

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await post(endpoints.forgetPassword,{email:email});
    toast.success(response.message || " Password reset Link sent to email ")
  
    setTimeout(()=>{
        navigate("/");
    },1500)
  } catch (error) {
    toast.error(error.message || "server Error");
  }
};



  return (
    
    <>
    <Navbar/>
    <div className="flex min-h-screen">
      {/* Left side image (50%) */}
      <div className="w-1/2 hidden md:block">
        <img
          src="https://media.istockphoto.com/id/1471521270/photo/a-female-hand-and-a-shopping-cart-icon-concept-of-starting-a-sale-online-shopping-increasing.jpg?s=612x612&w=0&k=20&c=cxRKLCrn4mNrZlnsc7m5ANBB0pRfB3YaBsfHkuj8HAg="
          alt="E-commerce Visual"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side form (50%) */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md px-8">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">Forgot Password</h2>
          {/* <p className="text-center text-sm text-gray-600 mb-6">
            Log in to explore our best deals!
          </p> */}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                 onChange={(e)=>{
                    setEmail(e.target.value)
                 }}
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="you@example.com"
                required
              />
            </div>

            

            <button
              type="submit"
              className="w-full button py-2 rounded-lg hover:bg-gray-900 transition"
            >
              Forgot Password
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
            {/* <p className=" font-medium hover:underline cursor-pointer mt-3">
            <Link to="/forgot_password" className="text-gray " style={{textDecoration:"none"}}>Forgot Password</Link>
            </p> */}
          </p>
        </div>
      </div>

      
    </div>
    <Footer/>
    </>
   
  );
};

export default ForgotPassword;
