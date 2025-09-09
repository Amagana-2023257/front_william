import React from "react";
import PropTypes from "prop-types";
import logoH from "../../assets/logo-horizontal.png";
import logoV from "../../assets/logo-vertical.png";

/**
 * Logo institucional
 * @param {"horizontal"|"vertical"} variant
 * @param {number|string} size   alto (px) para horizontal; ancho (px) para vertical
 * @param {boolean} withText     muestra título a la derecha (para headers/cards)
 */
export const Logo = ({ variant = "horizontal", size = 40, withText = false, title = "" }) => {
  const isHorizontal = variant === "horizontal";
  const src = isHorizontal ? logoH : logoV;
  const style = isHorizontal ? { height: size } : { width: size };

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
      <img src={src} alt="Logo" style={{ ...style, display: "block" }} />
      {withText && !!title && (
        <span style={{ fontWeight: 700, fontSize: "1.05rem", letterSpacing: ".2px" }}>
          {title}
        </span>
      )}
    </div>
  );
};

Logo.propTypes = {
  variant: PropTypes.oneOf(["horizontal", "vertical"]),
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  withText: PropTypes.bool,
  title: PropTypes.string,
};
