import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useGetUser } from "../../shared/hooks/useGetUser";
import { useUpdateDepartmentAndCargo } from "../../shared/hooks/useUpdateDepartmentAndCargo";

const DEPTS = ["DIRECCION","MATERIALES_EDUCATIVOS","INVENTARIO","ASISTENCIA","EVALUACION"];

export const MoveUserForm = () => {
  const { userId } = useParams();
  const { getUser, data } = useGetUser();
  const { updateDepartmentAndCargo, isLoading } = useUpdateDepartmentAndCargo();
  const [form, setForm] = useState({ departamento: DEPTS[0], cargo: "" });

  useEffect(() => { if (userId) getUser(userId); }, [userId]); // eslint-disable-line
  useEffect(() => {
    if (data?.user) {
      setForm({
        departamento: data.user.departamento || DEPTS[0],
        cargo: data.user.cargo || ""
      });
    }
  }, [data]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const r = await updateDepartmentAndCargo(userId, form);
    if (r?.success) toast.success("Movimiento aplicado");
  };

  return (
    <form
      className="max-w-3xl bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_10px_24px_rgba(25,40,84,.10)]"
      onSubmit={onSubmit}
    >
      <h6 className="text-base font-semibold text-[#0f172a] mb-4">Movimiento interno</h6>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Departamento</label>
          <select
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
            name="departamento"
            value={form.departamento}
            onChange={onChange}
          >
            {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Cargo</label>
          <input
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
            name="cargo"
            value={form.cargo}
            onChange={onChange}
          />
        </div>
      </div>

      <div className="mt-4">
        <button className="grg-btn grg-btn-primary disabled:opacity-50" disabled={isLoading}>
          {isLoading ? "Guardando..." : "Aplicar movimiento"}
        </button>
      </div>
    </form>
  );
};

export default MoveUserForm;
