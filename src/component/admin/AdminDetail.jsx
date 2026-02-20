import React from "react";

export const AdminDetail = () => {
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-6">

      {/* HEADER */}
      <div className="flex items-center gap-4 border-b pb-5">
        <img
          src="https://i.pravatar.cc/120?img=12"
          alt="admin"
          className="w-24 h-24 rounded-full object-cover"
        />

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Admin Panel
          </h2>
          <p className="text-slate-500">PG Finder Administrator</p>
        </div>
      </div>

      {/* ADMIN DETAILS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

        <div>
          <p className="text-sm text-slate-500">Admin Name</p>
          <p className="font-medium text-slate-700">Mihir Patel</p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Email</p>
          <p className="font-medium text-slate-700">
            admin@pgfinder.com
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Role</p>
          <p className="font-medium text-slate-700">
            Super Admin
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Access Level</p>
          <p className="font-medium text-green-600">
            Full Access
          </p>
        </div>

      </div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">

        <div className="bg-slate-100 p-4 rounded-xl">
          <p className="text-slate-500 text-sm">Total Users</p>
          <h3 className="text-xl font-bold text-slate-800">245</h3>
        </div>

        <div className="bg-slate-100 p-4 rounded-xl">
          <p className="text-slate-500 text-sm">Total PG Listings</p>
          <h3 className="text-xl font-bold text-slate-800">78</h3>
        </div>

        <div className="bg-slate-100 p-4 rounded-xl">
          <p className="text-slate-500 text-sm">Active Bookings</p>
          <h3 className="text-xl font-bold text-slate-800">32</h3>
        </div>

      </div>

      {/* BUTTON */}
      <div className="mt-6">
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Edit Admin Details
        </button>
      </div>

    </div>
  );
};