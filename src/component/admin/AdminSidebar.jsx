import React from "react";
import { Link, Outlet } from "react-router-dom";

export const AdminSidebar = () => {
  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white p-5 hidden md:block">

        <h1 className="text-2xl font-bold mb-8 text-blue-400">
          PG Admin
        </h1>

        <nav className="flex flex-col gap-4">

          <Link
            to="/admin/dashboard"
            className="hover:bg-slate-800 p-2 rounded-lg transition"
          >
            Dashboard
          </Link>

          <Link
            to="/admin/users"
            className="hover:bg-slate-800 p-2 rounded-lg transition"
          >
            Users
          </Link>

          <Link
            to="/admin/pglist"
            className="hover:bg-slate-800 p-2 rounded-lg transition"
          >
            PG List
          </Link>

          <Link
            to="/"
            className="hover:bg-slate-800 p-2 rounded-lg transition text-red-400"
          >
            Logout
          </Link>

        </nav>
      </aside>

      {/* CONTENT AREA */}
      <div className="flex-1">

        {/* TOP BAR */}
        <header className="bg-white shadow px-6 py-4">
          <h2 className="text-xl font-semibold text-slate-700">
            Admin Panel
          </h2>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};