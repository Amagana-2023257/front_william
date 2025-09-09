// src/modules/inventory/InventoryContent.jsx
import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import { CreateInventoryItemForm } from "./CreateInventoryItemForm";
import { ItemsListTable } from "./ItemsListTable";
import { ItemDetailCard } from "./ItemDetailCard";
import { UpdateItemForm } from "./UpdateItemForm";
import { SetItemActiveToggle } from "./SetItemActiveToggle";
import { DeleteItemButton } from "./DeleteItemButton";
import { ProtectedRoute } from "../../components/routes/ProtectedRoute";

// ===== UI helpers (flat) =====
const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors";
const btnPrimary = `${btn} bg-black text-white hover:bg-neutral-800`;
const btnGhost = `${btn} bg-neutral-100 text-neutral-900 hover:bg-neutral-200`;
const linkFlat = "text-black hover:underline text-sm";

const Landing = () => (
  <div className="mb-6">
    <div className="mb-3">
      <h2 className="m-0 text-xl font-semibold text-black">Inventario</h2>
      <p className="m-0 mt-1 text-sm text-neutral-600">Consulta y administra los productos del inventario.</p>
    </div>

    <div className="flex flex-wrap gap-2">
      <Link className={btnGhost} to="list">Ver inventario</Link>
      <Link className={btnPrimary} to="create">Crear producto</Link>
    </div>
  </div>
);

const DetailLayout = () => (
  <div className="flex flex-col gap-3">
    <ItemDetailCard />
    <div className="flex flex-wrap gap-2">
      <SetItemActiveToggle />
      <DeleteItemButton />
      <Link className={`${btnPrimary} ml-auto`} to="../list">
        Volver a la lista
      </Link>
    </div>
  </div>
);

export const InventoryContent = () => {
  return (
    <Routes>
      {/* Landing: requiere login */}
      <Route
        path=""
        element={
          <ProtectedRoute>
            <Landing />
          </ProtectedRoute>
        }
      />

      {/* Administración (ADMIN / INVENTARIO) */}
      <Route
        path="list"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "INVENTARIO"]}>
            <ItemsListTable />
          </ProtectedRoute>
        }
      />
      <Route
        path="create"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "INVENTARIO"]}>
            <CreateInventoryItemForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="detail/:itemId"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "INVENTARIO"]}>
            <DetailLayout />
          </ProtectedRoute>
        }
      />
      <Route
        path="edit/:itemId"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "INVENTARIO"]}>
            <UpdateItemForm />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<div className="text-sm text-neutral-600">Ruta de inventario no encontrada</div>} />
    </Routes>
  );
};

export default InventoryContent;
