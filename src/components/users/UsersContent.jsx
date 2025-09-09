import React from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";

import { CreateUserForm } from "../../components/users/CreateUserForm";
import { UsersListTable } from "../../components/users/UsersListTable";
import { UsersStatsPanel } from "../../components/users/UsersStatsPanel";
import { ExportUsersCsvButton } from "../../components/users/ExportUsersCsvButton";
import { BulkSetActiveForm } from "../../components/users/BulkSetActiveForm";
import { UserDetailCard } from "../../components/users/UserDetailCard";
import { UpdateUserForm } from "../../components/users/UpdateUserForm";
import { ChangePasswordForm } from "../../components/users/ChangePasswordForm";
import { UpdateUserRolesForm } from "../../components/users/UpdateUserRolesForm";
import { MoveUserForm } from "../../components/users/MoveUserForm";
import { ActivateUserButton } from "../../components/users/ActivateUserButton";
import { DeactivateUserButton } from "../../components/users/DeactivateUserButton";
import { Logo } from "../../components/logo/Logo";

const Landing = () => (
  <div className="mb-6">
    <div className="flex items-center gap-3 mb-3">
      <Logo variant="horizontal" size={40} />
      <div>
        <h2 className="m-0 text-xl font-semibold text-[#0f172a]">Usuarios</h2>
        <p className="m-0 text-sm text-gray-500">Administra la información y el acceso de usuarios.</p>
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      <Link className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300" to="list">Ver listado</Link>
      <Link className="grg-btn grg-btn-primary" to="create">Crear</Link>
      <Link className="grg-btn bg-white shadow-[0_6px_14px_rgba(25,40,84,.10)] hover:shadow-[0_10px_24px_rgba(25,40,84,.12)]" to="bulk">Activación masiva</Link>
      <Link className="grg-btn bg-white shadow-[0_6px_14px_rgba(25,40,84,.10)] hover:shadow-[0_10px_24px_rgba(25,40,84,.12)]" to="stats">Estadísticas</Link>
    </div>
  </div>
);

const DetailLayout = () => {
  const { userId } = useParams();
  return (
    <div className="flex flex-col gap-3">
      <UserDetailCard />
      <div className="flex flex-wrap gap-2">
        <ActivateUserButton userId={userId} />
        <DeactivateUserButton userId={userId} />
        <Link className="grg-btn grg-btn-primary ml-auto" to="../list">Volver</Link>
      </div>
    </div>
  );
};

const EditLayout = () => (
  <div className="flex flex-col gap-4">
    <UpdateUserForm />
    <ChangePasswordForm />
    <UpdateUserRolesForm />
    <MoveUserForm />
  </div>
);

const ListWithExport = () => (
  <>
    <div className="mb-2 flex justify-end"><ExportUsersCsvButton /></div>
    <UsersListTable />
  </>
);

export const UsersContent = () => {
  return (
    <Routes>
      <Route path="" element={<Landing />} />
      <Route path="list" element={<ListWithExport />} />
      <Route path="create" element={<CreateUserForm />} />
      <Route path="detail/:userId" element={<DetailLayout />} />
      <Route path="edit/:userId" element={<EditLayout />} />
      <Route path="bulk" element={<BulkSetActiveForm />} />
      <Route path="stats" element={<UsersStatsPanel />} />
      <Route path="*" element={<div className="text-sm text-gray-500">Ruta de usuarios no encontrada</div>} />
    </Routes>
  );
};

export default UsersContent;
