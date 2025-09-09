import React, { useState } from "react";
import { useBulkSetActive } from "../../shared/hooks/useBulkSetActive";

/** Activa/Desactiva usuarios en masa. */
export const BulkSetActiveForm = () => {
  const { bulkSetActive, isLoading } = useBulkSetActive();
  const [ids, setIds] = useState("");
  const [isActive, setIsActive] = useState(true);

  const onSubmit = async (e) => {
    e.preventDefault();
    const list = ids
      .split(/[,\n\r\t\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!list.length) return;
    await bulkSetActive({ ids: list, isActive });
  };

  return (
    <form
      className="max-w-3xl mx-auto bg-white/90 backdrop-blur rounded-2xl p-5 shadow-[0_20px_45px_rgba(25,40,84,.15)]"
      onSubmit={onSubmit}
    >
      <h5 className="text-lg font-semibold text-[#0f172a] mb-4">
        Activación/Desactivación masiva
      </h5>

      <label className="block text-sm font-medium text-gray-700 mb-1">
        IDs de usuario (separados por coma, espacio o salto de línea)
      </label>
      <textarea
        className="w-full min-h-[140px] rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
        value={ids}
        onChange={(e) => setIds(e.target.value)}
        placeholder="68a8ad73d779d747cd58da62, 68a8ad73d779d747cd58da63, ..."
      />

      <label
        htmlFor="bulkIsActive"
        className="mt-4 inline-flex items-center gap-2 cursor-pointer select-none"
      >
        <input
          id="bulkIsActive"
          type="checkbox"
          className="h-4 w-4 rounded border-gray-300 text-[#192854] focus:ring-[#24b2e3]"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        <span className="text-sm text-gray-700">Marcar como activo</span>
      </label>

      <div className="mt-5">
        <button className="grg-btn grg-btn-primary disabled:opacity-50" disabled={isLoading}>
          {isLoading ? "Procesando..." : "Aplicar"}
        </button>
      </div>
    </form>
  );
};

export default BulkSetActiveForm;
