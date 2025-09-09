import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useGetUser } from "../../shared/hooks/useGetUser";
import { useUpdateUserRoles } from "../../shared/hooks/useUpdateUserRoles";

const ROLES = ["ADMIN","DIRECTOR","MATERIALES","INVENTARIO","ASISTENCIA","EVALUACION","LECTOR"];

export const UpdateUserRolesForm = () => {
  const { userId } = useParams();
  const { getUser, data } = useGetUser();
  const { updateUserRoles, isLoading } = useUpdateUserRoles();
  const [roles, setRoles] = useState([]);

  useEffect(() => { if (userId) getUser(userId); }, [userId]); // eslint-disable-line
  useEffect(() => {
    if (data?.user) setRoles(Array.isArray(data.user.roles) ? data.user.roles : []);
  }, [data]);

  const onChange = (e) => {
    const opts = Array.from(e.target.selectedOptions).map(o => o.value);
    setRoles(opts);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const r = await updateUserRoles(userId, roles);
    if (r?.success) toast.success("Roles actualizados");
  };

  return (
    <form
      className="max-w-2xl bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_10px_24px_rgba(25,40,84,.10)]"
      onSubmit={onSubmit}
    >
      <h6 className="text-base font-semibold text-[#0f172a] mb-3">Roles</h6>
      <select
        multiple
        className="w-full h-[140px] rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
        value={roles}
        onChange={onChange}
      >
        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
      </select>
      <div className="text-xs text-gray-500 mt-1">Ctrl/Cmd + click para seleccionar varios.</div>

      <div className="mt-4">
        <button className="grg-btn grg-btn-primary disabled:opacity-50" disabled={isLoading}>
          {isLoading ? "Guardando..." : "Actualizar roles"}
        </button>
      </div>
    </form>
  );
};

export default UpdateUserRolesForm;
