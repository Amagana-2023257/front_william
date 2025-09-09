import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useGetUser } from "../../shared/hooks/useGetUser";

export const UserDetailCard = () => {
  const { userId } = useParams();
  const { getUser, isLoading, data } = useGetUser();

  useEffect(() => {
    if (userId) getUser(userId);
  }, [userId]); // eslint-disable-line

  const u = data?.user;
  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_10px_24px_rgba(25,40,84,.10)]">
      <div className="flex items-center mb-3">
        <h5 className="m-0 text-base font-semibold text-[#0f172a]">Usuario</h5>
        <div className="ml-auto">
          {userId && (
            <Link
              className="grg-btn bg-white shadow-[0_6px_14px_rgba(25,40,84,.10)] hover:shadow-[0_10px_24px_rgba(25,40,84,.12)]"
              to={`../edit/${userId}`}
            >
              Editar
            </Link>
          )}
        </div>
      </div>

      {isLoading && <div className="text-sm text-gray-500">Cargando...</div>}

      {!isLoading && u && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-sm">
          <div className="md:col-span-4"><strong>Nombre:</strong> {u.nombre}</div>
          <div className="md:col-span-4"><strong>Email:</strong> {u.email}</div>
          <div className="md:col-span-4"><strong>Departamento:</strong> {u.departamento}</div>
          <div className="md:col-span-4"><strong>Cargo:</strong> {u.cargo || "—"}</div>
          <div className="md:col-span-4"><strong>Roles:</strong> {(u.roles || []).join(", ")}</div>
          <div className="md:col-span-4">
            <strong>Estado:</strong>{" "}
            {u.isActive ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-0.5 text-xs font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Activo
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 text-gray-800 px-2 py-0.5 text-xs font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-gray-500" /> Inactivo
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetailCard;
