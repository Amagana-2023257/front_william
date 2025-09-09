// src/components/UI/Input.jsx
import React from "react";
import PropTypes from "prop-types";

export const Input = ({
  field,
  label,
  type = "text",
  value,
  placeholder = "",
  onChangeHandler,
  onBlurHandler,
  showErrorMessage = false,
  validationMessage = "",
  disabled = false,
  className = "",
  autoComplete = "on",
  autoFocus = false,
  rows = 3,
  accept, // útil para type="file"
  maxLength,
  minLength,
}) => {
  const inputId = `input-${field}`;

  const handleChange = (e) => {
    if (!onChangeHandler) return;
    if (type === "file") {
      const file = e.target.files?.[0] ?? null;
      onChangeHandler(file, field);
    } else {
      onChangeHandler(e.target.value, field);
    }
  };

  const handleBlur = (e) => {
    if (!onBlurHandler) return;
    if (type === "file") {
      const file = e.target.files?.[0] ?? null;
      onBlurHandler(file, field);
    } else {
      onBlurHandler(e.target.value, field);
    }
  };

  const controlClass = `form-control ${showErrorMessage ? "is-invalid" : ""}`;

  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
        </label>
      )}

      {type === "textarea" ? (
        <textarea
          id={inputId}
          className={controlClass}
          value={value || ""}
          rows={rows}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          maxLength={maxLength}
        />
      ) : (
        <input
          id={inputId}
          className={controlClass}
          type={type}
          value={type === "file" ? undefined : value || ""}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          accept={accept}
          maxLength={maxLength}
          minLength={minLength}
        />
      )}

      {showErrorMessage && validationMessage && (
        <div className="invalid-feedback d-block">{validationMessage}</div>
      )}
    </div>
  );
};

Input.propTypes = {
  field: PropTypes.string.isRequired, // <-- corregido
  label: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.any,
  placeholder: PropTypes.string,
  onChangeHandler: PropTypes.func,
  onBlurHandler: PropTypes.func,
  showErrorMessage: PropTypes.bool,
  validationMessage: PropTypes.string,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  autoComplete: PropTypes.string,
  autoFocus: PropTypes.bool,
  rows: PropTypes.number,
  accept: PropTypes.string,
  maxLength: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  minLength: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
