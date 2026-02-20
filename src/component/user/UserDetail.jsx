import React from "react";

export const UserDetail = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-6">

      {/* HEADER */}
      <div className="flex items-center gap-4 border-b pb-4">
        <img
          src="https://i.pravatar.cc/100"
          alt="user"
          className="w-20 h-20 rounded-full object-cover"
        />

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Mihir Patel
          </h2>
          <p className="text-slate-500">PG Finder User</p>
        </div>
      </div>

      {/* USER DETAILS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

        <div>
          <p className="text-sm text-slate-500">Email</p>
          <p className="font-medium text-slate-700">
            mihir@example.com
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Phone</p>
          <p className="font-medium text-slate-700">
            +91 9876543210
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">City</p>
          <p className="font-medium text-slate-700">
            Ahmedabad
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Joined</p>
          <p className="font-medium text-slate-700">
            January 2026
          </p>
        </div>

      </div>

      {/* BUTTON */}
      <div className="mt-6">
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Edit Profile
        </button>
      </div>

    </div>
  );
};