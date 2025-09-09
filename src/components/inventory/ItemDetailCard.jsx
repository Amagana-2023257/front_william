// src/modules/inventory/ItemDetailCard.jsx
import React, { useEffect, useMemo, useRef, useState, memo } from "react";
import { useGetItem } from "../../shared/hooks/useGetItem";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Layers,
  BadgeCheck,
  AlertCircle,
  StickyNote,
  FileText,
  Hash,
  ArrowLeft,
  PencilLine,
  CalendarClock,
  Tag,
  Building2,
  Boxes,
  ArrowDownToLine,
  ArrowUpFromLine,
  User,
  Copy,
  Check,
} from "lucide-react";

/* =============================================================================
   Estilo compartido
============================================================================= */
const GRADIENT = "linear-gradient(135deg, #192854 0%, #4993cc 60%, #24b2e3 100%)";

/* =============================================================================
   Caché + dedup
============================================================================= */
const TTL_ITEM_MS = 5 * 60 * 1000;
const ITEM_CACHE = new Map();            // itemId -> { ts, data }
const ITEM_IN_FLIGHT = new Map();        // itemId -> Promise<object>

const getCachedItem = (id) => {
  const entry = ITEM_CACHE.get(String(id));
  if (!entry) return null;
  if (Date.now() - entry.ts > TTL_ITEM_MS) return null;
  return entry.data;
};
const setCachedItem = (id, data) => {
  ITEM_CACHE.set(String(id), { ts: Date.now(), data });
};

/* =============================================================================
   Utilidades
============================================================================= */
const fmt = (v) => (v === null || v === undefined || String(v).trim() === "" ? "—" : String(v));
const fmtNum = (v) => (v === null || v === undefined || v === "" ? "—" : Number(v));
const fmtDate = (v) => {
  if (!v) return "—";
  try {
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("es-ES");
  } catch {
    return "—";
  }
};

const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse rounded-lg bg-gray-200/70 ${className}`} />
);

const CopyableMono = ({ text, ariaLabel }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-mono text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#24b2e3]/40"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(String(text || ""));
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch { /* noop */ }
      }}
      aria-label={ariaLabel || "Copiar al portapapeles"}
    >
      {String(text || "—")}
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-gray-500" />}
    </button>
  );
};

const FieldRow = memo(function FieldRow({ icon: Icon, label, value, highlight = false, mono = false }) {
  return (
    <div
      className="group rounded-xl border border-gray-200 bg-white p-3 hover:shadow-sm transition-shadow"
      role="group"
      aria-label={label}
    >
      <div className="flex items-center gap-3">
        <div
          className="shrink-0 grid place-items-center h-9 w-9 rounded-xl text-white"
          style={{ background: GRADIENT }}
          aria-hidden="true"
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
          <div
            className={`text-sm ${highlight ? "font-semibold text-[#0f172a]" : "text-gray-800"} break-words ${
              mono ? "font-mono" : ""
            }`}
          >
            {value}
          </div>
        </div>
      </div>
    </div>
  );
});

/* =============================================================================
   Componente principal
============================================================================= */
export const ItemDetailCard = () => {
  const { itemId } = useParams();
  const { getItem, isLoading } = useGetItem();
  const getItemRef = useRef(getItem);
  getItemRef.current = getItem;

  const [item, setItem] = useState(null);

  const fechaEmision = useMemo(
    () =>
      new Date().toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    []
  );

  /* ------------------- cargar item ------------------- */
  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!itemId) return;

      const cached = getCachedItem(itemId);
      if (cached) {
        setItem(cached);
        return;
      }

      if (ITEM_IN_FLIGHT.has(itemId)) {
        try {
          const inflight = ITEM_IN_FLIGHT.get(itemId);
          const data = await inflight;
          if (!cancelled) setItem(data);
        } catch {}
        return;
      }

      const p = (async () => {
        const r = await getItemRef.current(itemId);
        const data = r?.success ? r.data?.item || r.data : null;
        if (data) setCachedItem(itemId, data);
        return data;
      })();

      ITEM_IN_FLIGHT.set(itemId, p);

      try {
        const data = await p;
        if (!cancelled) setItem(data);
      } finally {
        ITEM_IN_FLIGHT.delete(itemId);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [itemId]);

  /* ----------------------- estados vacíos/loading ----------------------- */
  if (isLoading && !item) {
    return (
      <div className="max-w-5xl mx-auto overflow-hidden rounded-2xl bg-white/90 backdrop-blur shadow-[0_20px_45px_rgba(25,40,84,.15)] p-4">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl" style={{ background: GRADIENT }} />
            <Skeleton className="h-6 w-64" />
          </div>
          <Skeleton className="h-9 w-24" />
        </div>
        <div className="mt-4 grid gap-3 md:gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-40 md:col-span-2" />
          <Skeleton className="h-36 md:col-span-2" />
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="max-w-5xl mx-auto rounded-2xl bg-white/90 backdrop-blur p-6 text-center shadow-[0_10px_24px_rgba(25,40,84,.12)]">
        Producto no encontrado
      </div>
    );
  }

  const EstadoBadge = ({ estado }) => {
    const e = String(estado || "").toUpperCase();
    if (e === "ACTIVO")
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-0.5 text-xs font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Activo
        </span>
      );
    if (e === "AGOTADO")
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 text-yellow-800 px-2 py-0.5 text-xs font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" /> Agotado
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 text-gray-800 px-2 py-0.5 text-xs font-semibold">
        <span className="h-1.5 w-1.5 rounded-full bg-gray-500" /> Inactivo
      </span>
    );
  };

  return (
    <motion.div
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="max-w-5xl mx-auto overflow-hidden rounded-2xl bg-white/90 backdrop-blur shadow-[0_20px_45px_rgba(25,40,84,.15)]"
      aria-label="Ficha técnica del producto"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-3">
          <div
            className="h-10 w-10 rounded-xl grid place-items-center text-white"
            style={{ background: GRADIENT }}
            title="Detalle de producto"
            aria-hidden="true"
          >
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="m-0 text-lg md:text-xl font-semibold text-[#0f172a]">
              Ficha: {fmt(item.nombreProducto)}
            </h2>
            <div className="text-xs text-gray-500 inline-flex items-center gap-1">
              <CalendarClock className="h-3.5 w-3.5" />
              DIGECUR · Emisión {fechaEmision}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <EstadoBadge estado={item.estado} />
          <Link
            to="../list"
            className="grg-btn bg-gray-100 text-gray-800 hover:bg-gray-200 hidden md:inline-flex"
            title="Volver al listado"
          >
            <ArrowLeft className="h-4 w-4 mr-1.5" /> Volver
          </Link>
          <Link
            to={`../edit/${item.id || item._id}`}
            className="grg-btn grg-btn-primary"
            title="Editar este producto"
          >
            <PencilLine className="h-4 w-4 mr-1.5" /> Editar
          </Link>
        </div>
      </div>

      {/* Meta banner */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#f7fbff] to-white border-b border-gray-200">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-1.5 shadow-[0_2px_8px_rgba(25,40,84,.06)]">
            <Hash className="h-4 w-4 text-[#192854]" />
            <span className="text-gray-700">Código:</span>
            <strong className="font-semibold text-[#0f172a]">{fmt(item.codigo)}</strong>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-1.5 shadow-[0_2px_8px_rgba(25,40,84,.06)]">
            <BadgeCheck className="h-4 w-4 text-[#192854]" />
            <span className="text-gray-700">Estado:</span>
            <strong className="font-semibold text-[#0f172a]">{fmt(item.estado)}</strong>
          </div>
          {item?.vendidoA && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-3 py-1.5 shadow-[0_2px_8px_rgba(25,40,84,.06)]">
              <User className="h-4 w-4 text-[#192854]" />
              <span className="text-gray-700">Vendido a:</span>
              <strong className="font-semibold text-[#0f172a]">{fmt(item.vendidoA)}</strong>
            </div>
          )}
        </div>
      </div>

      {/* Content grid */}
      <div className="p-4 md:p-5">
        <div className="grid gap-3 md:gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          <FieldRow icon={FileText} label="Nombre del producto" value={fmt(item.nombreProducto)} highlight />
          <FieldRow icon={Tag} label="Categoría" value={fmt(item.categoria)} />
          <FieldRow icon={Building2} label="Proveedor" value={fmt(item.proveedor)} />
          <FieldRow icon={CalendarClock} label="Fecha de ingreso" value={fmtDate(item.fechaIngreso)} mono />
          <FieldRow icon={ArrowDownToLine} label="Ingresos" value={fmtNum(item.ingresos)} mono />
          <FieldRow icon={CalendarClock} label="Fecha de salida" value={fmtDate(item.fechaSalida)} mono />
          <FieldRow icon={ArrowUpFromLine} label="Egresos" value={fmtNum(item.egresos)} mono />
          <FieldRow icon={Boxes} label="Stock actual" value={fmtNum(item.stockActual)} mono />

          {/* Observaciones */}
          <div className="md:col-span-2 lg:col-span-3 rounded-xl border border-gray-200 bg-white p-3 hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3 mb-2">
              <div className="shrink-0 grid place-items-center h-9 w-9 rounded-xl text-white" style={{ background: GRADIENT }}>
                <StickyNote className="h-4 w-4" />
              </div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Observaciones</div>
            </div>
            <div className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {fmt(item.observaciones)}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <div className="inline-flex items-center gap-1">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>Última actualización:</span>
            <span className="font-medium text-[#0f172a]">
              {item?.updatedAt ? new Date(item.updatedAt).toLocaleString("es-ES") : "—"}
            </span>
          </div>
          <div className="inline-flex items-center gap-2">
            <Layers className="h-3.5 w-3.5" />
            <span>Id interno:</span>
            <CopyableMono text={item.id || item._id} ariaLabel="Copiar id interno" />
          </div>
        </div>

        {/* Acciones móviles */}
        <div className="mt-4 flex md:hidden gap-2">
          <Link to="../list" className="grg-btn bg-gray-100 text-gray-800 hover:bg-gray-200 w-full">
            <ArrowLeft className="h-4 w-4 mr-1.5" /> Volver
          </Link>
          <Link to={`../edit/${item.id || item._id}`} className="grg-btn grg-btn-primary w-full">
            <PencilLine className="h-4 w-4 mr-1.5" /> Editar
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ItemDetailCard;
