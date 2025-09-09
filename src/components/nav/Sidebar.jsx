import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useUserDetails } from "../../shared/hooks/useUserDetails";
import {
  LayoutDashboard,
  Home,
  Users as UsersIcon,
  UserPlus,
  UserCheck,
  BarChart3,
  Layers,
  ListChecks,
  PlusCircle,
  GitPullRequest,
  FileSearch,
  PencilLine,
  CircleCheck,
  Ban,
  ChevronDown,
  Shield,
  LogOut,
  Building2,
  BriefcaseBusiness,
  Mail,
  // 👇 ICONOS CORRECTOS PARA CARDEX
  Book,
  BookPlus,
} from "lucide-react";

/* ========================== Config centralizada ========================== */
const SIDEBAR_SECTIONS = [
  {
    title: "Dashboard",
    items: [{ path: "/dashboard", label: "Inicio", icon: Home, allowedRoles: ["ALL"] }],
  },
  {
    title: "Usuarios",
    items: [
      { path: "/dashboard/users/list", label: "Listado", icon: UsersIcon, allowedRoles: ["ADMIN", "DIRECTOR"] },
      { path: "/dashboard/users/create", label: "Crear usuario", icon: UserPlus, allowedRoles: ["ADMIN", "DIRECTOR"] },
    ],
  },
  {
    title: "Inventario",
    items: [
      { path: "/dashboard/inventory", label: "Inicio", icon: Layers, allowedRoles: ["ADMIN", "INVENTARIO"] },
      { path: "/dashboard/inventory/list", label: "Ver inventario", icon: ListChecks, allowedRoles: ["ADMIN", "INVENTARIO"] },
      { path: "/dashboard/inventory/create", label: "Crear bien", icon: PlusCircle, allowedRoles: ["ADMIN", "INVENTARIO"] },

    ],
  }
];

/* =============================== UI helpers ============================== */
const itemClass = (isActive) =>
  [
    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition select-none",
    isActive
      ? "bg-[#88C0D5]/25 text-[#192854] font-semibold"
      : "text-gray-700 hover:bg-gray-100",
  ].join(" ");

const RoleChip = ({ text }) => {
  const tones = {
    ADMIN: "bg-red-600 text-white",
    DIRECTOR: "bg-indigo-100 text-indigo-800",
    INVENTARIO: "bg-emerald-100 text-emerald-800",
    DEFAULT: "bg-gray-200 text-gray-800",
  };
  const cls = tones[text] || tones.DEFAULT;
  return (
    <span className={`text-[11px] px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${cls}`}>
      <Shield className="h-3 w-3" />
      {text}
    </span>
  );
};

const SectionHeader = ({ title, open, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
    aria-expanded={open}
  >
    <span>{title}</span>
    <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
  </button>
);

/* ============================== Subcomponentes =========================== */
const NavSection = ({ title, items }) => {
  const location = useLocation();
  const [open, setOpen] = useState(true);

  const inInventoryDetailOrEdit =
    location.pathname.startsWith("/dashboard/inventory/detail") ||
    location.pathname.startsWith("/dashboard/inventory/edit");

  const inTransfersSubroutes =
    location.pathname.startsWith("/dashboard/inventory/transfers/") &&
    location.pathname !== "/dashboard/inventory/transfers";

  return (
    <div className="mb-5">
      <SectionHeader title={title} open={open} onToggle={() => setOpen((s) => !s)} />

      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            className="space-y-1"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.25 }}
          >
            {items.map(({ path, label, icon: Icon, dynamic }) => {
              if (dynamic) {
                return (
                  <li
                    key={path}
                    className="px-3 py-2 text-xs rounded-lg text-gray-400 bg-gray-50 border border-dashed border-gray-200 flex items-center gap-2"
                    title="Ruta dinámica: se accede desde acciones del listado"
                  >
                    {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                    {label}
                  </li>
                );
              }

              const extendActive =
                (path === "/dashboard/inventory/list" && inInventoryDetailOrEdit) ||
                (path === "/dashboard/inventory/transfers" && inTransfersSubroutes);

              return (
                <motion.li key={path} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <NavLink
                    to={path}
                    className={({ isActive }) => itemClass(isActive || extendActive)}
                    end={path === "/dashboard" || path === "/dashboard/inventory"}
                  >
                    {Icon ? <Icon className="h-4 w-4 opacity-80" /> : <LayoutDashboard className="h-4 w-4" />}
                    {label}
                  </NavLink>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

NavSection.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      allowedRoles: PropTypes.arrayOf(PropTypes.string).isRequired,
      icon: PropTypes.any,
      dynamic: PropTypes.bool,
    })
  ).isRequired,
};

/* ================================== Main ================================== */
export const Sidebar = () => {
  const { roles, nombre, email, departamento, cargo, isActive, logout } = useUserDetails();

  const canAccess = (allowedRoles = []) => {
    if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) return true;
    if (allowedRoles.includes("ALL")) return true;
    if (!Array.isArray(roles) || roles.length === 0) return false;
    const allow = allowedRoles.map((r) => String(r).toUpperCase().trim());
    return roles.some((r) => allow.includes(String(r).toUpperCase().trim()));
  };

  const visibleSections = useMemo(
    () =>
      SIDEBAR_SECTIONS
        .map(({ title, items }) => ({
          title,
          items: items.filter(({ allowedRoles }) => canAccess(allowedRoles)),
        }))
        .filter((section) => section.items.length > 0),
    [roles]
  );

  const displayName =
    (nombre && nombre.trim()) || (email && typeof email === "string" ? email.split("@")[0] : "Usuario");

  return (
    <aside
      className="h-dvh w-[264px] bg-white/90 backdrop-blur border-r border-black/10 p-4 flex flex-col"
      style={{ fontFamily: "'Altivo','Verdana','system-ui',sans-serif" }}
    >
      {/* Pleca bandera superior */}
      <div className="h-1.5 w-full rounded-lg mb-3 bg-gradient-to-r from-[#24B2E3] via-white to-[#24B2E3]" />

      {/* Header usuario */}
      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(25,40,84,.06)]">
        <div className="text-sm font-semibold text-[#0f172a] truncate">{displayName}</div>
        <div className="text-xs text-gray-600 truncate flex items-center gap-2 mt-0.5">
          {email ? (
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3.5 w-3.5" /> {email}
            </span>
          ) : null}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {departamento ? (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 inline-flex items-center gap-1">
              <Building2 className="h-3 w-3" /> {departamento}
            </span>
          ) : null}
          {cargo ? (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 inline-flex items-center gap-1">
              <BriefcaseBusiness className="h-3 w-3" /> {cargo}
            </span>
          ) : null}
          {(roles?.length ? roles : ["SIN ROL"]).map((r) => (
            <RoleChip key={r} text={r} />
          ))}
          <span
            className={`ml-auto h-2 w-2 rounded-full ${isActive ? "bg-emerald-500" : "bg-gray-400"}`}
            title={isActive ? "Cuenta activa" : "Cuenta inactiva"}
            aria-label={isActive ? "Cuenta activa" : "Cuenta inactiva"}
          />
        </div>
      </div>

      {/* Secciones */}
      <nav className="flex-1 overflow-y-auto pr-1">
        {visibleSections.map(({ title, items }) => (
          <NavSection key={title} title={title} items={items} />
        ))}
      </nav>

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 text-white px-3 py-2 hover:bg-red-700 transition"
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
