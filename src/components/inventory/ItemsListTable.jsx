// src/modules/inventory/ItemsListTable.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useListItems } from "../../shared/hooks/useListItems";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Plus,
  RefreshCw,
  Layers,
  Loader2,
  Tag,
  Building2,
  Boxes,
  ArrowDownToLine,
  ArrowUpFromLine,
  BadgeCheck,
} from "lucide-react";

/* ========================== Cache ligera ========================== */
const TTL_MS = 2 * 60 * 1000; // 2 min
const CACHE = new Map(); // key -> { ts, data }
const INFLIGHT = new Map();
const ALL_KEY = JSON.stringify([["mode", "ALL"], ["sort", "-createdAt"], ["limit", 100]]);

/* ========================== Utils ========================== */
const norm = (v) => (v == null ? "" : String(v)).toLowerCase().trim();

const ESTADOS = ["ACTIVO", "INACTIVO", "AGOTADO"];

export const ItemsListTable = () => {
  const { isLoading, listItems } = useListItems();

  // ===== Items y filtros (front) =====
  const [allItems, setAllItems] = useState([]); // todo el inventario
  const [page, setPage] = useState(1);
  const [limit] = useState(20);

  const [q, setQ] = useState("");
  const [categoria, setCategoria] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [estado, setEstado] = useState(""); // "", "ACTIVO", "INACTIVO", "AGOTADO"

  // concurrencia
  const localPendingRef = useRef(false);

  /* ------------------------- Fetch ALL (paginado front) ------------------------- */
  const fetchAll = async ({ force = false } = {}) => {
    const now = Date.now();
    const cached = CACHE.get(ALL_KEY);
    if (cached && now - cached.ts < TTL_MS && !force) {
      setAllItems(Array.isArray(cached.data) ? cached.data : []);
      return;
    }

    if (INFLIGHT.has(ALL_KEY) && !force) {
      try {
        const p = INFLIGHT.get(ALL_KEY);
        const data = await p;
        setAllItems(Array.isArray(data) ? data : []);
        return;
      } catch {
        /* sigue */
      }
    }

    if (localPendingRef.current) return;
    localPendingRef.current = true;

    const p = (async () => {
      const acc = [];
      let current = 1;
      const perPage = 100; // backend limita a 100
      let totalPages = 1;

      try {
        // Primera
        const r1 = await listItems({ page: current, limit: perPage, sort: "-createdAt" });
        const d1 = r1?.success ? (r1.data || {}) : {};
        const items1 = Array.isArray(d1.items) ? d1.items : [];
        const pages1 = Number(d1?.pagination?.pages || 1);
        acc.push(...items1);
        totalPages = Math.max(1, pages1);

        // Resto
        const remaining = [];
        for (let pgi = 2; pgi <= totalPages; pgi++) {
          remaining.push(
            listItems({ page: pgi, limit: perPage, sort: "-createdAt" }).then((ri) => {
              const di = ri?.success ? (ri.data || {}) : {};
              const it = Array.isArray(di.items) ? di.items : [];
              acc.push(...it);
            })
          );
        }
        if (remaining.length) await Promise.all(remaining);

        CACHE.set(ALL_KEY, { ts: Date.now(), data: acc });
        return acc;
      } finally {
        INFLIGHT.delete(ALL_KEY);
        localPendingRef.current = false;
      }
    })();

    INFLIGHT.set(ALL_KEY, p);
    const data = await p;
    setAllItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* --------------------- Opciones de filtros dinámicas --------------------- */
  const categoriasOptions = useMemo(() => {
    const set = new Set();
    for (const it of allItems) {
      const v = (it?.categoria || "").trim();
      if (v) set.add(v);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));
  }, [allItems]);

  const proveedoresOptions = useMemo(() => {
    const set = new Set();
    for (const it of allItems) {
      const v = (it?.proveedor || "").trim();
      if (v) set.add(v);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));
  }, [allItems]);

  /* ------------------------- Filtros FRONT ------------------------- */
  const filtered = useMemo(() => {
    if (!Array.isArray(allItems) || !allItems.length) return [];

    const qn = norm(q);
    const est = estado.trim();

    const matchQ = (it) => {
      if (!qn) return true;
      const fields = [
        it.codigo,
        it.nombreProducto,
        it.categoria,
        it.proveedor,
        it.vendidoA,
        it.observaciones,
      ].map(norm);
      return fields.some((f) => f.includes(qn));
    };

    const matchCategoria = (it) => {
      if (!categoria) return true;
      return (it?.categoria || "") === categoria;
    };

    const matchProveedor = (it) => {
      if (!proveedor) return true;
      return (it?.proveedor || "") === proveedor;
    };

    const matchEstado = (it) => {
      if (!est) return true;
      return (it?.estado || "").toUpperCase() === est;
    };

    return allItems
      .filter((it) => matchQ(it) && matchCategoria(it) && matchProveedor(it) && matchEstado(it))
      .sort((a, b) => {
        const ad = new Date(a.createdAt || 0).getTime();
        const bd = new Date(b.createdAt || 0).getTime();
        if (ad !== bd) return bd - ad;
        return String(b.codigo || "").localeCompare(String(a.codigo || ""));
      });
  }, [allItems, q, categoria, proveedor, estado]);

  // Paginación front
  const total = filtered.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const pageRows = filtered.slice(start, end);

  useEffect(() => {
    if (start >= total && total > 0) setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (q.trim()) chips.push({ key: "q", label: `Texto: "${q.trim()}"` });
    if (categoria) chips.push({ key: "cat", label: `Categoría: ${categoria}` });
    if (proveedor) chips.push({ key: "prov", label: `Proveedor: ${proveedor}` });
    if (estado) chips.push({ key: "est", label: `Estado: ${estado}` });
    return chips;
  }, [q, categoria, proveedor, estado]);

  const clearFilter = (key) => {
    switch (key) {
      case "q":
        setQ("");
        break;
      case "cat":
        setCategoria("");
        break;
      case "prov":
        setProveedor("");
        break;
      case "est":
        setEstado("");
        break;
      default:
        break;
    }
    setPage(1);
  };

  const busy = isLoading || localPendingRef.current;

  /* -------------------------------- render -------------------------------- */
  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-[#192854]" aria-hidden="true" />
          <h3 className="m-0 text-base md:text-lg font-semibold text-[#0f172a]">Listado de inventario</h3>
        </div>
        {busy && (
          <div className="inline-flex items-center gap-2 text-sm text-gray-500" role="status" aria-live="polite">
            <Loader2 className="h-4 w-4 animate-spin" /> Cargando…
          </div>
        )}
      </div>

      {/* BARRA DE FILTROS */}
      <div className="rounded-2xl border border-gray-200 bg-white p-3 md:p-4 shadow-[0_8px_24px_rgba(25,40,84,.08)]">
        <div className="flex flex-wrap items-center gap-2">
          {/* Búsqueda */}
          <div className="relative w-full md:w-[340px]">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" aria-hidden="true" />
            <input
              className="w-full rounded-xl border border-gray-300 bg-white pl-9 pr-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              placeholder="Buscar (código, nombre, categoría, proveedor…)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && setPage(1)}
              aria-label="Buscar"
            />
          </div>

          {/* Categoría */}
          <div className="relative w-full md:w-[260px]">
            <Tag className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" aria-hidden="true" />
            <select
              className="w-full appearance-none rounded-xl border border-gray-300 bg-white pl-9 pr-8 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={categoria}
              onChange={(e) => {
                setCategoria(e.target.value);
                setPage(1);
              }}
              aria-label="Filtrar por categoría"
            >
              <option value="">— Todas las categorías —</option>
              {categoriasOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Proveedor */}
          <div className="relative w-full md:w-[260px]">
            <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" aria-hidden="true" />
            <select
              className="w-full appearance-none rounded-xl border border-gray-300 bg-white pl-9 pr-8 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={proveedor}
              onChange={(e) => {
                setProveedor(e.target.value);
                setPage(1);
              }}
              aria-label="Filtrar por proveedor"
            >
              <option value="">— Todos los proveedores —</option>
              {proveedoresOptions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Estado */}
          <div className="relative w-[180px]">
            <BadgeCheck className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" aria-hidden="true" />
            <select
              className="w-full appearance-none rounded-xl border border-gray-300 bg-white pl-9 pr-8 py-2 text-sm outline-none focus:ring-4 focus:ring-[#24b2e33a]"
              value={estado}
              onChange={(e) => {
                setEstado(e.target.value);
                setPage(1);
              }}
              aria-label="Filtrar por estado"
            >
              <option value="">Todos</option>
              {ESTADOS.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>

          {/* Botones */}
          <div className="ml-auto flex items-center gap-2">
            <button
              className="grg-btn bg-gray-100 text-gray-800 hover:bg-gray-200 disabled:opacity-50"
              onClick={() => setPage(1)}
              disabled={busy}
              title="Aplicar filtros"
            >
              <Filter className="h-4 w-4 mr-1.5" /> Buscar
            </button>

            <button
              className="grg-btn bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              onClick={() => {
                setQ("");
                setCategoria("");
                setProveedor("");
                setEstado("");
                setPage(1);
              }}
              disabled={busy}
              title="Restablecer filtros"
            >
              <RefreshCw className="h-4 w-4 mr-1.5" /> Limpiar
            </button>

            <button
              className="grg-btn bg-gray-100 text-gray-800 hover:bg-gray-200 disabled:opacity-50"
              onClick={() => fetchAll({ force: true })}
              disabled={busy}
              title="Recargar desde servidor"
            >
              <RefreshCw className="h-4 w-4 mr-1.5" /> Recargar
            </button>

            <Link className="grg-btn grg-btn-primary" to="../create" title="Crear nuevo producto">
              <Plus className="h-4 w-4 mr-1.5" /> Crear
            </Link>
          </div>
        </div>

        {/* Chips de filtros activos */}
        <AnimatePresence initial={false}>
          {activeChips.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-3 flex flex-wrap gap-2"
            >
              {activeChips.map((c) => (
                <span
                  key={c.key}
                  className="inline-flex items-center gap-2 rounded-full bg-[#24b2e31a] text-[#0f172a] px-3 py-1 text-xs"
                >
                  {c.label}
                  <button
                    onClick={() => clearFilter(c.key)}
                    className="hover:text-red-600 transition-colors"
                    title="Quitar filtro"
                    aria-label={`Quitar filtro ${c.label}`}
                  >
                    ✕
                  </button>
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* TABLA */}
      <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-[0_10px_24px_rgba(25,40,84,.08)]">
        <table className="min-w-[980px] w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-gray-700">Código</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Nombre</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Categoría</th>
              <th className="px-4 py-3 font-semibold text-gray-700">Proveedor</th>
              <th className="px-4 py-3 font-semibold text-gray-700">
                <span className="inline-flex items-center gap-1"><ArrowDownToLine className="h-4 w-4" />Ingresos</span>
              </th>
              <th className="px-4 py-3 font-semibold text-gray-700">
                <span className="inline-flex items-center gap-1"><ArrowUpFromLine className="h-4 w-4" />Egresos</span>
              </th>
              <th className="px-4 py-3 font-semibold text-gray-700">
                <span className="inline-flex items-center gap-1"><Boxes className="h-4 w-4" />Stock</span>
              </th>
              <th className="px-4 py-3 font-semibold text-gray-700">Estado</th>
              <th className="px-4 py-3 w-px text-right font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((it, i) => (
              <tr
                key={it.id || it._id}
                className="border-t border-gray-100 hover:bg-gray-50/60 transition-colors"
                style={{ transitionDelay: `${i * 8}ms` }}
              >
                <td className="px-4 py-3 font-medium text-gray-900">{it.codigo}</td>
                <td className="px-4 py-3" title={it.observaciones}>
                  {it.nombreProducto}
                </td>
                <td className="px-4 py-3 text-gray-700">{it.categoria || "—"}</td>
                <td className="px-4 py-3 text-gray-700">{it.proveedor || "—"}</td>
                <td className="px-4 py-3 text-gray-700">{Number(it.ingresos ?? 0)}</td>
                <td className="px-4 py-3 text-gray-700">{Number(it.egresos ?? 0)}</td>
                <td className="px-4 py-3 text-gray-700">{Number(it.stockActual ?? 0)}</td>
                <td className="px-4 py-3">
                  {String(it.estado || "").toUpperCase() === "ACTIVO" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-0.5 text-xs font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Activo
                    </span>
                  ) : String(it.estado || "").toUpperCase() === "AGOTADO" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 text-yellow-800 px-2 py-0.5 text-xs font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" /> Agotado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 text-gray-800 px-2 py-0.5 text-xs font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-500" /> Inactivo
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <Link className="grg-link mr-3" to={`../detail/${it.id || it._id}`}>
                    Ver
                  </Link>
                  <Link className="grg-link" to={`../edit/${it.id || it._id}`}>
                    Editar
                  </Link>
                </td>
              </tr>
            ))}

            {!pageRows.length && !busy && (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-gray-500">
                  No se encontraron resultados con los filtros aplicados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINACIÓN (client-side) */}
      <div className="mt-4 flex justify-end gap-2">
        <button
          className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
          disabled={page <= 1 || busy}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Anterior
        </button>
        <button
          className="grg-btn bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
          disabled={busy || end >= total}
          onClick={() => setPage((p) => p + 1)}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default ItemsListTable;
