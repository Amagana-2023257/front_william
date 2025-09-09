// src/modules/inventory/CreateInventoryItemForm.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Layers,
  FileText,
  Plus,
  Tag,
  Building2,
  CalendarClock,
  ArrowDownToLine,
  ArrowUpFromLine,
  User,
  Boxes,
  BadgeCheck,
  StickyNote,
} from "lucide-react";

import { useCreateItem } from "../../shared/hooks/useCreateItem";

const ESTADOS = ["ACTIVO", "INACTIVO", "AGOTADO"];

export const CreateInventoryItemForm = () => {
  const nav = useNavigate();
  const { createItem, isLoading } = useCreateItem();

  const [form, setForm] = useState({
    codigo: "",
    nombreProducto: "",
    categoria: "",
    proveedor: "",
    fechaIngreso: "",
    ingresos: "",
    fechaSalida: "",
    egresos: "",
    vendidoA: "",
    stockActual: 0,
    estado: "ACTIVO",
    observaciones: "",
  });

  const onChange = (field) => (e) => {
    let v = e.target.value;
    if (field === "codigo") v = v.toUpperCase();
    setForm((f) => ({ ...f, [field]: v }));
  };

  const onChangeNumber = (field) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [field]: v }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      codigo: form.codigo.trim().toUpperCase(),
      nombreProducto: form.nombreProducto.trim(),
      categoria: form.categoria?.trim(),
      proveedor: form.proveedor?.trim(),
      ...(form.fechaIngreso ? { fechaIngreso: new Date(form.fechaIngreso) } : {}),
      ...(form.fechaSalida ? { fechaSalida: new Date(form.fechaSalida) } : {}),
      ...(form.ingresos !== "" ? { ingresos: Number(form.ingresos) } : {}),
      ...(form.egresos !== "" ? { egresos: Number(form.egresos) } : {}),
      ...(form.stockActual !== "" ? { stockActual: Number(form.stockActual) } : {}),
      vendidoA: form.vendidoA?.trim(),
      estado: (form.estado || "ACTIVO").trim(),
      observaciones: form.observaciones?.trim(),
    };

    const r = await createItem(payload);
    if (r?.success) nav("../list");
  };

  const disabled = isLoading || !form.codigo.trim() || !form.nombreProducto.trim();

  // ===== estilos flat =====
  const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors";
  const btnPrimary = `${btn} bg-black text-white hover:bg-neutral-800`;
  const btnGhost = `${btn} bg-neutral-100 text-neutral-900 hover:bg-neutral-200`;
  const inputBase =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-800/20";

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="max-w-3xl mx-auto bg-white border border-neutral-200 rounded-2xl p-4 md:p-6"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="inline-flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg grid place-items-center text-black bg-neutral-100 border border-neutral-200">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="m-0 text-xl font-semibold text-black">Crear producto</h1>
            <p className="m-0 text-sm text-neutral-600">Registra un nuevo ítem en el inventario.</p>
          </div>
        </div>
        <Link to="../list" className={btnGhost}>
          Volver
        </Link>
      </div>

      {/* Formulario */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Código</label>
          <input
            className={inputBase}
            value={form.codigo}
            onChange={onChange("codigo")}
            placeholder="EG-INV-0001"
            required
          />
        </div>

        <div className="md:col-span-7">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Nombre del producto</label>
          <div className="relative">
            <FileText className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              className={`${inputBase} pl-9`}
              value={form.nombreProducto}
              onChange={onChange("nombreProducto")}
              placeholder="Computadora portátil"
              required
            />
          </div>
        </div>

        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Categoría</label>
          <div className="relative">
            <Tag className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              className={`${inputBase} pl-9`}
              value={form.categoria}
              onChange={onChange("categoria")}
              placeholder="Electrónica / Mobiliario / Insumo…"
            />
          </div>
        </div>

        <div className="md:col-span-6">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Proveedor</label>
          <div className="relative">
            <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              className={`${inputBase} pl-9`}
              value={form.proveedor}
              onChange={onChange("proveedor")}
              placeholder="Nombre del proveedor"
            />
          </div>
        </div>

        {/* Ingresos */}
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Fecha de ingreso</label>
          <div className="relative">
            <CalendarClock className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="date"
              className={`${inputBase} pl-9`}
              value={form.fechaIngreso}
              onChange={onChange("fechaIngreso")}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Ingresos</label>
          <div className="relative">
            <ArrowDownToLine className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className={`${inputBase} pl-9`}
              value={form.ingresos}
              onChange={onChangeNumber("ingresos")}
              placeholder="0"
            />
          </div>
        </div>

        {/* Egresos */}
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Fecha de salida</label>
          <div className="relative">
            <CalendarClock className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="date"
              className={`${inputBase} pl-9`}
              value={form.fechaSalida}
              onChange={onChange("fechaSalida")}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Egresos</label>
          <div className="relative">
            <ArrowUpFromLine className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className={`${inputBase} pl-9`}
              value={form.egresos}
              onChange={onChangeNumber("egresos")}
              placeholder="0"
            />
          </div>
        </div>

        {/* Stock / Vendido A */}
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Vendido a</label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              className={`${inputBase} pl-9`}
              value={form.vendidoA}
              onChange={onChange("vendidoA")}
              placeholder="Cliente / Dependencia (opcional)"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Stock actual</label>
          <div className="relative">
            <Boxes className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              className={`${inputBase} pl-9`}
              value={form.stockActual}
              onChange={onChangeNumber("stockActual")}
              placeholder="0"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-neutral-800 mb-1">Estado</label>
          <div className="relative">
            <BadgeCheck className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <select
              className={`${inputBase} pl-9 pr-8`}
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
          <label className="block text-sm font-medium text-neutral-800 mb-1">Observaciones</label>
          <div className="relative">
            <StickyNote className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <textarea
              rows={3}
              className={`${inputBase} pl-9 resize-y`}
              value={form.observaciones}
              onChange={onChange("observaciones")}
              placeholder="Notas adicionales…"
            />
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="mt-6 flex flex-wrap gap-3 items-center">
        <button type="submit" className={`${btnPrimary} disabled:opacity-50`} disabled={disabled}>
          <Plus className="h-4 w-4" />
          {isLoading ? "Guardando..." : "Guardar"}
        </button>
        <Link to="../list" className={btnGhost}>
          Cancelar
        </Link>
      </div>
    </motion.form>
  );
};

export default CreateInventoryItemForm;
