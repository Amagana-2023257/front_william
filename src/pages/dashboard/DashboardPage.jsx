// src/pages/dashboard/DashboardPage.jsx
import React from "react";
import { Navbar } from "../../components/nav/NavBar";
import { Sidebar } from "../../components/nav/Sidebar";
import { Content } from "../../components/dashboard/Content";

export const DashboardPage = () => {
  return (
    <div className="min-h-dvh w-full bg-gray-50 text-grg-texto">
      <div className="flex min-h-dvh">
        {/* Sidebar: visible en md+ */}
        <aside className="hidden md:block">
          <Sidebar />
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Navbar unificada (detecta isLogged) */}
          <Navbar />
          {/* Contenido del panel */}
          <div className="p-4 md:p-6">
            <Content />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
