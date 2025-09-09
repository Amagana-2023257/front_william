import React, { useEffect } from "react";
import { useGetUsersStats } from "../../shared/hooks/useGetUsersStats";

export const UsersStatsPanel = () => {
  const { getUsersStats, isLoading, data } = useGetUsersStats();

  useEffect(() => { getUsersStats(); }, []); // eslint-disable-line

  const s = data?.stats || {};
  const porDepartamento = s.porDepartamento || [];
  const porRol = s.porRol || [];

  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_10px_24px_rgba(25,40,84,.10)]">
      <h5 className="text-base font-semibold text-[#0f172a] mb-4">Estadísticas</h5>

      {isLoading && <div className="text-sm text-gray-500">Cargando...</div>}

      {!isLoading && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-gray-200 p-4">
              <div className="text-sm text-gray-500">Total</div>
              <div className="text-2xl font-bold text-[#0f172a]">{s.total ?? 0}</div>
            </div>
            <div className="rounded-2xl border border-gray-200 p-4">
              <div className="text-sm text-gray-500">Activos</div>
              <div className="text-2xl font-bold text-[#0f172a]">{s.activos ?? 0}</div>
            </div>
            <div className="rounded-2xl border border-gray-200 p-4">
              <div className="text-sm text-gray-500">Inactivos</div>
              <div className="text-2xl font-bold text-[#0f172a]">{s.inactivos ?? 0}</div>
            </div>
          </div>

          <hr className="my-5 border-gray-200" />

          <h6 className="text-sm font-semibold text-[#0f172a] mb-2">Por departamento</h6>
          <ul className="mb-4 flex flex-wrap gap-2">
            {porDepartamento.map(d => (
              <li key={d.departamento} className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm">
                <span className="font-medium">{d.departamento}</span>
                <span className="text-gray-600">{d.count}</span>
              </li>
            ))}
            {!porDepartamento.length && <li className="text-sm text-gray-500">Sin datos</li>}
          </ul>

          <h6 className="text-sm font-semibold text-[#0f172a] mb-2">Por rol</h6>
          <ul className="flex flex-wrap gap-2">
            {porRol.map(r => (
              <li key={r.rol} className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm">
                <span className="font-medium">{r.rol}</span>
                <span className="text-gray-600">{r.count}</span>
              </li>
            ))}
            {!porRol.length && <li className="text-sm text-gray-500">Sin datos</li>}
          </ul>
        </>
      )}
    </div>
  );
};

export default UsersStatsPanel;
