import React from "react";
import { Link, Outlet } from "react-router-dom";

export const UserNavbar = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* NAVBAR */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-600">
          PG Finder
        </h1>

        {/* Links */}
        <div className="flex gap-6 text-slate-700 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link to="/user/count" className="hover:text-blue-600 transition">
            Count
          </Link>

          <Link to="/login" className="hover:text-blue-600 transition">
            Login
          </Link>
          <Link to="/user/getapi" className="hover:text-blue-600 transition">
            Get Api
          </Link>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};