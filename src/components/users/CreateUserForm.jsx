import React, { useState } from "react";
import toast from "react-hot-toast";
import { useCreateUser } from "../../shared/hooks/cuseCreateUser";

const ROLES = ["ADMIN","DIRECTOR","MATERIALES","INVENTARIO","ASISTENCIA","EVALUACION","LECTOR"];
const DEPTS = ["DIRECCION","MATERIALES_EDUCATIVOS","INVENTARIO","ASISTENCIA","EVALUACION"];

export const CreateUserForm = () => {
  const { createUser, isLoading } = useCreateUser();
  const [form, setForm] = useState({
    email: "", nombre: "", cargo: "", departamento: DEPTS[0], password: "", roles: []
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const onChangeRoles = (e) => {
    const opts = Array.from(e.target.selectedOptions).map(o => o.value);
    setForm(f => ({ ...f, roles: opts }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      email: form.email.trim(),
      nombre: form.nombre.trim(),
      cargo: form.cargo.trim(),
      departamento: form.departamento,
      password: form.password,
      roles: form.roles
    };
    const r = await createUser(payload);
    if (r?.success) {
      toast.success("Usuario creado");
      setForm({ email:"", nombre:"", cargo:"", departamento:DEPTS[0], password:"", roles:[] });
    }
  };

  return (
    <form
      className="max-w-3xl mx-auto bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_20px_45px_rgba(25,40,84,.15)]"
      onSubmit={onSubmit}
    >
      <h5 className="text-lg font-semibold text-[#0f172a] mb-4">Crear usuario</h5>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
                 name="email" value={form.email} onChange={onChange} required />
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
          <input className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
                 name="nombre" value={form.nombre} onChange={onChange} required />
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Cargo</label>
          <input className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
                 name="cargo" value={form.cargo} onChange={onChange} />
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Departamento</label>
          <select className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
                  name="departamento" value={form.departamento} onChange={onChange} required>
            {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
          <input type="password"
                 className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
                 name="password" value={form.password} onChange={onChange} required />
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Roles (opcional)</label>
          <select multiple
                  className="w-full h-[120px] rounded-xl border border-gray-300 px-3 py-2 text-sm focus:ring-4 focus:ring-[#24b2e33a]"
                  value={form.roles} onChange={onChangeRoles}>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <div className="text-xs text-gray-500 mt-1">Ctrl/Cmd + click para seleccionar varios.</div>
        </div>
      </div>

      <div className="mt-5">
        <button className="grg-btn grg-btn-primary disabled:opacity-50" disabled={isLoading}>
          {isLoading ? "Guardando..." : "Crear"}
        </button>
      </div>
    </form>
  );
};

export default CreateUserForm;
