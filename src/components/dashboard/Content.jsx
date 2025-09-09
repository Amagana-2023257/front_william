import React from "react";
import { Routes, Route } from "react-router-dom";
import { UsersPage } from "../../pages/users/UsersPage";
import { InventoryPage } from "../../pages/inventory/InventoryPage";

export const Content = () => {
  return (
    <main className="content-container flex-grow-1 p-4">
      <Routes>
        <Route path="" element={<div>Bienvenido al panel. Selecciona una sección del menú.</div>} />
        <Route path="users/*" element={<UsersPage />} />
        <Route path="inventory/*" element={<InventoryPage />} />
        <Route path="*" element={<div>Ruta no encontrada</div>} />
      </Routes>
    </main>
  );
};

export default Content;
