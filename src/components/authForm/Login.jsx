import React, { useState } from "react";
import { Input } from "../UI/Input.jsx";
import { Logo } from "../logo/Logo.jsx";
import {
  validateEmail,
  validatePassword,
  valideEmailMessage,
  validatePasswordMessage,
} from "../../shared/validators";
import { useLogin } from "../../shared/hooks/useLogin";

export const Login = () => {
  const { login, isLoading } = useLogin();
  const [form, setForm] = useState({
    email: { value: "", isValid: false, showError: false },
    password: { value: "", isValid: false, showError: false },
  });

  const handleChange = (val, field) => {
    setForm((f) => ({ ...f, [field]: { ...f[field], value: val } }));
  };

  const handleBlur = (val, field) => {
    const isValid = field === "email" ? validateEmail(val) : validatePassword(val);
    setForm((f) => ({
      ...f,
      [field]: { ...f[field], isValid, showError: !isValid },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login({
      email: form.email.value.trim(),
      password: form.password.value,
    });
  };

  const disabled = isLoading || !form.email.isValid || !form.password.isValid;

  return (
    <section className="min-h-[calc(100dvh-64px)] grid place-items-center bg-grg-hero">
      <article className="w-[min(680px,92vw)] grid md:grid-cols-[1.1fr_1fr] bg-grg-card backdrop-blur-md rounded-xl shadow-grgLg overflow-hidden border border-white/60">
        {/* Lado visual */}
        <div className="p-7 grid content-center gap-4 bg-gradient-to-b from-[rgba(36,178,227,.35)] to-[rgba(136,192,213,.15)]">
          <Logo variant="vertical" size={72} />
          <h1 className="text-grg-azul-institucion text-[clamp(1.35rem,1rem+1.2vw,1.8rem)] leading-tight m-0">
            Bienvenido
          </h1>
          <p className="m-0 text-[#1b2a52]/90">
            Accede al panel con tus credenciales institucionales.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="bg-white/75 p-7 grid gap-4">
          <div className="text-center mb-1">
            <Logo variant="horizontal" size={40} />
          </div>

          <Input
            field="email"
            label="Correo institucional"
            type="email"
            value={form.email.value}
            onChangeHandler={handleChange}
            onBlurHandler={handleBlur}
            showErrorMessage={form.email.showError}
            validationMessage={valideEmailMessage}
            placeholder="tucorreo@ejemplo.com"
            autoComplete="username"
          />

          <Input
            field="password"
            label="Contraseña"
            type="password"
            value={form.password.value}
            onChangeHandler={handleChange}
            onBlurHandler={handleBlur}
            showErrorMessage={form.password.showError}
            validationMessage={validatePasswordMessage}
            placeholder="••••••••"
            autoComplete="current-password"
          />

          <div className="grid gap-2">
            <button type="submit" className="grg-btn grg-btn-primary" disabled={disabled}>
              {isLoading ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </div>
        </form>
      </article>
    </section>
  );
};
