import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";

export const Login = () => {
  const navigate = useNavigate();

  // useForm hook
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // submit handler
  const submithandler = async (data) => {
    try{
    const res = await axios.post("https://node5.onrender.com/user/login",data)
    console.log("response...",res)
    console.log("response data",res.data)
    if(res.status==200){
      toast.success("Login successful!")
      navigate("/user")
    }
  }
    catch (err){
      console.log("Login error",err)
      toast.error("Login failed. Please check your credentials.")
      
    }

    // Example navigation after login
    // navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT SIDE IMAGE */}
        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
            alt="PG Finder"
            className="h-full w-full object-cover"
          />
        </div>

        {/* RIGHT SIDE LOGIN */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            PG Finder Login
          </h1>
          <p className="text-slate-500 mb-6">
            Find your perfect PG easily
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit(submithandler)} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required",
                  },
                })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember */}
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" {...register("remember")} />
                Remember me
              </label>

              <a href="#" className="text-blue-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            {/* Button */}
            <button
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              type="submit"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center mt-6 text-slate-600">
            Don't have an account?{" "}
            <span className="text-blue-600 hover:underline cursor-pointer">
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};