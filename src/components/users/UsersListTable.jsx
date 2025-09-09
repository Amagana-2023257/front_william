import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllUsers } from "../../shared/hooks/useGetAllUsers";

export const UsersListTable = () => {
  // page/limit solo son del FRONT
  const [params, setParams] = useState({ page: 1, limit: 20, q: "" });
  const { getAllUsers, isLoading, data } = useGetAllUsers();
  const all = data?.users || [];

  // cargar todo cuando cambia el filtro de búsqueda
  useEffect(() => {
    (async () => {
      await getAllUsers({ q: params.q });
    })();
    // al cambiar q, volvemos a la página 1
  }, [params.q]); // eslint-disable-line

  // páginas calculadas en cliente
  const pages = Math.max(1, Math.ceil(all.length / params.limit));
  const start = (params.page - 1) * params.limit;
  const users = useMemo(() => all.slice(start, start + params.limit), [all, start, params.limit]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const q = (form.get("q") || "").toString();
    setParams(p => ({ ...p, q, page: 1 }));
  };

  return (
    <div className="w-full">
      <div className="flex items-center mb-3">
        <h5 className="m-0 text-base font-semibold text-[#0f172a]">Usuarios</h5>
        <form className="ml-auto flex gap-2" onSubmit={onSubmit}>
          <input
            name="q"
            className="w-[220px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
            placeholder="Buscar..."
            defaultValue={params.q}
          />
          <button className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300">Buscar</button>
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-[0_10px_24px_rgba(25,40,84,.08)]">
        <table className="min-w-[760px] w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-gray-700">Nombre</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Email</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Departamento</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Roles</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Estado</th>
              <th className="px-4 py-3 w-px text-right font-semibold text-gray-700"></th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-gray-500">Cargando...</td></tr>
            )}

            {!isLoading && users.map(u => (
              <tr key={u.id} className="border-t border-gray-100 hover:bg-gray-50/60">
                <td className="px-4 py-3">{u.nombre}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">{u.departamento}</td>
                <td className="px-4 py-3">{Array.isArray(u.roles) ? u.roles.join(", ") : ""}</td>
                <td className="px-4 py-3">
                  {u.isActive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-0.5 text-xs font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Activo
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 text-gray-800 px-2 py-0.5 text-xs font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-500" /> Inactivo
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <Link to={`../detail/${u.id}`} className="grg-link mr-2">Detalle</Link>
                  <Link to={`../edit/${u.id}`} className="grg-link">Editar</Link>
                </td>
              </tr>
            ))}

            {!isLoading && users.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-gray-500">Sin resultados</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="text-gray-600">Página {params.page} de {pages}</div>
        <div className="flex gap-2">
          <button
            className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
            disabled={params.page <= 1}
            onClick={() => setParams(p => ({ ...p, page: p.page - 1 }))}
          >
            Anterior
          </button>
          <button
            className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
            disabled={params.page >= pages}
            onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default UsersListTable;
