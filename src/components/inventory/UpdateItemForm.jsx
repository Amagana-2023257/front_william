// src/modules/inventory/UpdateItemForm.jsx
import React, { useEffect, useState } from "react";
import { useGetItem } from "../../shared/hooks/useGetItem";
import { useUpdateItem } from "../../shared/hooks/useUpdateItem";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Layers,
  Save,
  ArrowLeft,
  FileText,
  StickyNote,
  BadgeCheck,
  Tag,
  Building2,
  CalendarClock,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  User,
} from "lucide-react";

const ESTADOS = ["ACTIVO", "INACTIVO", "AGOTADO"];

export const UpdateItemForm = () => {
  const { itemId } = useParams();
  const nav = useNavigate();
  const { getItem } = useGetItem();
  const { updateItem, isLoading } = useUpdateItem();

  const [form, setForm] = useState(null);

  /* ========================= Cargar item ========================= */
  useEffect(() => {
    (async () => {
      const r = await getItem(itemId);
      if (r?.success) {
        const it = r.data?.item || r.data;
        setForm({
          codigo: it?.codigo ?? "",
          nombreProducto: it?.nombreProducto ?? "",
          categoria: it?.categoria ?? "",
          proveedor: it?.proveedor ?? "",
          fechaIngreso: it?.fechaIngreso ? new Date(it.fechaIngreso).toISOString().slice(0, 10) : "",
          ingresos: it?.ingresos ?? "",
          fechaSalida: it?.fechaSalida ? new Date(it.fechaSalida).toISOString().slice(0, 10) : "",
          egresos: it?.egresos ?? "",
          vendidoA: it?.vendidoA ?? "",
          stockActual: it?.stockActual ?? "",
          estado: it?.estado ?? "ACTIVO",
          observaciones: it?.observaciones ?? "",
        });
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  if (!form) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl bg-white/90 p-4 md:p-6 shadow-[0_10px_24px_rgba(25,40,84,.08)]">
        Cargando...
      </div>
    );
  }

  /* ========================= Helpers ========================= */
  const onChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const onChangeNumber = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      // código único: normalmente no se toca en edición; si quieres hacerlo editable, cámbialo arriba
      // ...(form.codigo ? { codigo: form.codigo.trim().toUpperCase() } : {}),
      nombreProducto: form.nombreProducto?.trim(),
      categoria: form.categoria?.trim(),
      proveedor: form.proveedor?.trim(),
      ...(form.fechaIngreso ? { fechaIngreso: new Date(form.fechaIngreso) } : { fechaIngreso: null }),
      ...(form.ingresos !== "" ? { ingresos: Number(form.ingresos) } : { ingresos: undefined }),
      ...(form.fechaSalida ? { fechaSalida: new Date(form.fechaSalida) } : { fechaSalida: null }),
      ...(form.egresos !== "" ? { egresos: Number(form.egresos) } : { egresos: undefined }),
      vendidoA: form.vendidoA?.trim(),
      ...(form.stockActual !== "" ? { stockActual: Number(form.stockActual) } : { stockActual: undefined }),
      estado: (form.estado || "ACTIVO").trim(),
      observaciones: form.observaciones?.trim(),
    };

    const r = await updateItem(itemId, payload);
    if (r?.success) nav("../detail/" + itemId);
  };

  const disabled = isLoading || !form.nombreProducto?.trim();

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="max-w-3xl mx-auto bg-white/90 backdrop-blur rounded-2xl p-4 md:p-6 shadow-[0_20px_45px_rgba(25,40,84,.15)]"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="inline-flex items-center gap-3">
          <div
            className="h-10 w-10 rounded-xl grid place-items-center text-white"
            style={{ background: "linear-gradient(135deg, #192854 0%, #4993cc 60%, #24b2e3 100%)" }}
          >
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="m-0 text-xl font-semibold text-[#0f172a]">Editar producto</h1>
            <p className="m-0 text-sm text-gray-500">
              Actualiza los datos de <strong>{form.codigo || "—"}</strong>.
            </p>
          </div>
        </div>
        <Link to={"../detail/" + itemId} className="grg-btn bg-gray-100 text-gray-800 hover:bg-gray-200">
          <ArrowLeft className="h-4 w-4 mr-1.5" /> Volver
        </Link>
      </div>

      {/* Campos */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Código (solo lectura por seguridad; si deseas editarlo, quita readOnly) */}
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Código</label>
          <input
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700"
            value={form.codigo}
            readOnly
          />
        </div>

        <div className="md:col-span-8">
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del producto</label>
          <div className="relative">
            <FileText className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.nombreProducto}
              onChange={onChange("nombreProducto")}
              required
            />
          </div>
        </div>

        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
          <div className="relative">
            <Tag className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.categoria}
              onChange={onChange("categoria")}
            />
          </div>
        </div>

        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Proveedor</label>
          <div className="relative">
            <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.proveedor}
              onChange={onChange("proveedor")}
            />
          </div>
        </div>

        {/* Ingresos */}
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de ingreso</label>
          <div className="relative">
            <CalendarClock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="date"
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.fechaIngreso}
              onChange={onChange("fechaIngreso")}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Ingresos</label>
          <div className="relative">
            <ArrowDownToLine className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.ingresos}
              onChange={onChangeNumber("ingresos")}
              placeholder="0"
            />
          </div>
        </div>

        {/* Egresos */}
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de salida</label>
          <div className="relative">
            <CalendarClock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="date"
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.fechaSalida}
              onChange={onChange("fechaSalida")}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Egresos</label>
          <div className="relative">
            <ArrowUpFromLine className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.egresos}
              onChange={onChangeNumber("egresos")}
              placeholder="0"
            />
          </div>
        </div>

        {/* Stock / Vendido A */}
        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Vendido a</label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.vendidoA}
              onChange={onChange("vendidoA")}
              placeholder="Cliente / Dependencia"
            />
          </div>
        </div>

        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock actual</label>
          <div className="relative">
            <Boxes className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.stockActual}
              onChange={onChangeNumber("stockActual")}
              placeholder="0"
            />
          </div>
        </div>

        <div className="md:col-span-12">
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <div className="relative">
            <BadgeCheck className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <select
              className="w-full appearance-none rounded-xl border border-gray-300 bg-white pl-9 pr-8 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={form.estado}
              onChange={onChange("estado")}
            >
              {ESTADOS.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Observaciones */}
        <div className="md:col-span-12">
          <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones</label>
          <div className="relative">
            <StickyNote className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <textarea
              rows={3}
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a] resize-y"
              value={form.observaciones}
              onChange={onChange("observaciones")}
            />
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="grg-btn grg-btn-primary disabled:opacity-50" disabled={disabled}>
          <Save className="h-4 w-4 mr-1.5" />
          {isLoading ? "Guardando..." : "Guardar"}
        </button>
        <Link to={"../detail/" + itemId} className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300">
          <ArrowLeft className="h-4 w-4 mr-1.5" /> Cancelar
        </Link>
      </div>
    </motion.form>
  );
};

export default UpdateItemForm;
