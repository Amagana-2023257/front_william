import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useChangePassword } from "../../shared/hooks/useChangePassword";

/** Cambiar contraseña de un usuario (dueño o ADMIN/DIRECTOR). */
export const ChangePasswordForm = () => {
  const { userId } = useParams();
  const { changePassword, isLoading } = useChangePassword();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!userId) return;
    await changePassword(userId, { currentPassword, newPassword });
    setCurrentPassword("");
    setNewPassword("");
  };

  return (
    <form
      className="max-w-2xl bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_10px_24px_rgba(25,40,84,.10)]"
      onSubmit={onSubmit}
    >
      <h5 className="text-lg font-semibold text-[#0f172a] mb-4">Cambiar contraseña</h5>

      <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña actual</label>
      <input
        type="password"
        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a] mb-3"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        placeholder="••••••••"
      />

      <label className="block text-sm font-medium text-gray-700 mb-1">Nueva contraseña</label>
      <input
        type="password"
        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        placeholder="mínimo 8 caracteres"
      />

      <div className="mt-4">
        <button
          className="grg-btn grg-btn-primary disabled:opacity-50"
          disabled={isLoading || newPassword.length < 8}
        >
          {isLoading ? "Guardando..." : "Actualizar contraseña"}
        </button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;
