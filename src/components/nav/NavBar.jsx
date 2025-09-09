// src/components/navbar/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "../logo/Logo";
import { useUserDetails } from "../../shared/hooks/useUserDetails";
import {
  Menu,
  X,
  Home,
  LayoutDashboard,
  Users as UsersIcon,
  Layers,
  LogIn,
  LogOut,
  UserCircle2,
  Mail,
  Shield,
  Building2,
  BriefcaseBusiness,
  Circle,
  CalendarClock,
  ChevronDown,
  Book,
} from "lucide-react";

/* ===== Estilos planos / neutrales ===== */
const linkClasses = () => ({ isActive }) =>
  [
    "px-3 py-2 rounded-lg transition inline-flex items-center gap-2",
    "text-neutral-800 hover:bg-neutral-100",
    isActive ? "bg-neutral-100 font-semibold text-neutral-900" : "",
  ].join(" ");

const RoleChip = ({ text }) => {
  const tones = {
    ADMIN: "bg-red-600 text-white",
    INVENTARIO: "bg-emerald-100 text-emerald-800",
    DIRECTOR: "bg-indigo-100 text-indigo-800",
    DEFAULT: "bg-neutral-200 text-neutral-800",
  };
  const cls = tones[text] || tones.DEFAULT;
  return (
    <span className={`text-[11px] px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${cls}`}>
      <Shield className="h-3 w-3" />
      {text}
    </span>
  );
};

const Avatar = ({ name, email, active }) => {
  const initials =
    (name && name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("")) ||
    (email ? email[0]?.toUpperCase() : "U");
  return (
    <div className="relative inline-grid place-items-center h-9 w-9 rounded-full bg-neutral-200 text-neutral-800 font-semibold">
      {initials || <UserCircle2 className="h-5 w-5" />}
      <span
        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 ${
          active ? "bg-emerald-500 border-white" : "bg-neutral-400 border-white"
        }`}
        aria-hidden
      />
    </div>
  );
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const userBlockRef = useRef(null);

  const {
    isLogged,
    nombre,
    email,
    roles = [],
    cargo,
    departamento,
    isActive,
    lastLoginAt,
    logout,
  } = useUserDetails();

  // Acceso a Cardex SOLO para Materiales Educativos
  const hasCardexAccess =
    (Array.isArray(roles) && roles.some((r) => String(r).toUpperCase() === "MATERIALES")) ||
    String(departamento || "").toUpperCase() === "MATERIALES_EDUCATIVOS";

  const displayName =
    nombre && nombre.trim()
      ? nombre
      : email && typeof email === "string"
      ? email.split("@")[0]
      : "Usuario";

  useEffect(() => {
    if (!userMenu) return;
    const onPointerDown = (e) => {
      const el = userBlockRef.current;
      if (!el) return;
      if (!el.contains(e.target)) setUserMenu(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setUserMenu(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [userMenu]);

  const flatBtn =
    "inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 text-neutral-800";
  const primaryBtn =
    "inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black text-white hover:bg-neutral-800";

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-neutral-200"
      role="banner"
    >
      <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo (siempre a /) */}
        <Link to="/" className="text-neutral-900" aria-label="Ir al inicio">
          <Logo variant="horizontal" size={36} />
        </Link>

        {/* Acciones derechas (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {!isLogged ? (
            <>
              <NavLink to="/" end className={linkClasses()}>
                <Home className="h-4 w-4" />
                Inicio
              </NavLink>
              <NavLink to="/servicios" className={linkClasses()}>
                <Layers className="h-4 w-4" />
                Servicios
              </NavLink>
              <NavLink to="/contacto" className={linkClasses()}>
                <Mail className="h-4 w-4" />
                Contacto
              </NavLink>
              <NavLink to="/auth" className={primaryBtn}>
                <LogIn className="h-4 w-4" />
                Iniciar sesión
              </NavLink>
            </>
          ) : (
            <>
              {/* BLOQUE USUARIO */}
              <div
                ref={userBlockRef}
                className="relative flex items-center gap-3 pr-3 mr-2 border-r border-neutral-200"
              >
                <Avatar name={displayName} email={email} active={isActive} />
                <div className="leading-tight">
                  <div className="text-sm text-neutral-700">
                    Hola,&nbsp;<strong className="text-neutral-900">{displayName}</strong>
                  </div>
                  <div className="text-xs text-neutral-500 flex items-center gap-2">
                    {departamento ? (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5" /> {departamento}
                      </span>
                    ) : null}
                    {cargo ? (
                      <span className="inline-flex items-center gap-1">
                        <BriefcaseBusiness className="h-3.5 w-3.5" /> {cargo}
                      </span>
                    ) : null}
                    {email ? (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" /> {email}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Botón del menú de usuario */}
                <button
                  onClick={() => setUserMenu((s) => !s)}
                  className="ml-1 inline-flex items-center gap-1 px-2 py-1.5 rounded-md border border-neutral-200 hover:bg-neutral-50 text-neutral-700"
                  aria-haspopup="menu"
                  aria-expanded={userMenu}
                  aria-controls="user-menu"
                  title="Opciones de cuenta"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>

                {/* Menú usuario */}
                {userMenu && (
                  <div
                    id="user-menu"
                    className="absolute right-0 top-12 w-80 rounded-xl border border-neutral-200 bg-white shadow-xl p-3 z-[60]"
                    role="menu"
                  >
                    <div className="flex items-center gap-3 pb-3 border-b border-neutral-200">
                      <Avatar name={displayName} email={email} active={isActive} />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-900 truncate">{displayName}</div>
                        <div className="text-xs text-neutral-600 truncate">{email || "—"}</div>
                      </div>
                    </div>
                    <div className="py-2 space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {roles.length ? roles.map((r) => <RoleChip key={r} text={r} />) : <RoleChip text="SIN ROL" />}
                      </div>
                      <div className="text-xs text-neutral-600 flex items-center gap-2">
                        <Circle className={`h-3 w-3 ${isActive ? "text-emerald-500" : "text-neutral-400"}`} />
                        {isActive ? "Cuenta activa" : "Cuenta inactiva"}
                      </div>
                      <div className="text-xs text-neutral-500 flex items-center gap-2">
                        <CalendarClock className="h-3.5 w-3.5" />
                        Último acceso: {lastLoginAt ? new Date(lastLoginAt).toLocaleString("es-ES") : "—"}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-neutral-200 flex justify-end">
                      <button
                        onClick={() => {
                          setUserMenu(false);
                          logout();
                        }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700"
                      >
                        <LogOut className="h-4 w-4" />
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/dashboard" className={linkClasses()}>
                <LayoutDashboard className="h-4 w-4" />
                Panel
              </NavLink>

              {/* Enlace a CARDEX solo si hasCardexAccess es true */}
              {hasCardexAccess && (
                <NavLink to="/dashboard/cardex/list" className={linkClasses()}>
                  <Book className="h-4 w-4" />
                  Cardex
                </NavLink>
              )}

              <NavLink to="/dashboard/users/list" className={linkClasses()}>
                <UsersIcon className="h-4 w-4" />
                Usuarios
              </NavLink>
              <NavLink to="/dashboard/inventory/list" className={linkClasses()}>
                <Layers className="h-4 w-4" />
                Inventario
              </NavLink>
            </>
          )}
        </div>

        {/* Toggler móvil */}
        <button
          className="inline-flex md:hidden w-10 h-10 rounded-lg items-center justify-center border border-neutral-200 bg-white text-neutral-800"
          aria-label="Abrir menú"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menú móvil (plano) */}
      <nav className={["md:hidden px-4 pb-3", open ? "block bg-white" : "hidden"].join(" ")}>
        {!isLogged ? (
          <div className="grid gap-2">
            <NavLink to="/" end className={linkClasses()} onClick={() => setOpen(false)}>
              <Home className="h-4 w-4" />
              Inicio
            </NavLink>
            <NavLink to="/servicios" className={linkClasses()} onClick={() => setOpen(false)}>
              <Layers className="h-4 w-4" />
              Servicios
            </NavLink>
            <NavLink to="/contacto" className={linkClasses()} onClick={() => setOpen(false)}>
              <Mail className="h-4 w-4" />
              Contacto
            </NavLink>
            <NavLink to="/auth" className={primaryBtn} onClick={() => setOpen(false)}>
              <LogIn className="h-4 w-4" />
              Iniciar sesión
            </NavLink>
          </div>
        ) : (
          <div className="grid gap-2">
            <div className="flex items-center gap-3 p-2 rounded-lg border border-neutral-200 bg-white/60">
              <Avatar name={displayName} email={email} active={isActive} />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-neutral-900 truncate">{displayName}</div>
                <div className="text-xs text-neutral-600 truncate">{email || "—"}</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {roles.length ? roles.map((r) => <RoleChip key={r} text={r} />) : <RoleChip text="SIN ROL" />}
                </div>
              </div>
            </div>

            <NavLink to="/dashboard" className={linkClasses()} onClick={() => setOpen(false)}>
              <LayoutDashboard className="h-4 w-4" />
              Panel
            </NavLink>

            {hasCardexAccess && (
              <NavLink to="/dashboard/cardex/list" className={linkClasses()} onClick={() => setOpen(false)}>
                <Book className="h-4 w-4" />
                Cardex
              </NavLink>
            )}

            <NavLink to="/dashboard/users/list" className={linkClasses()} onClick={() => setOpen(false)}>
              <UsersIcon className="h-4 w-4" />
              Usuarios
            </NavLink>
            <NavLink to="/dashboard/inventory/list" className={linkClasses()} onClick={() => setOpen(false)}>
              <Layers className="h-4 w-4" />
              Inventario
            </NavLink>

            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
