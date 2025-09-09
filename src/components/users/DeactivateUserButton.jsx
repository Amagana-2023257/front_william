import React from "react";
import PropTypes from "prop-types";
import { useDeactivateUser } from "../../shared/hooks/useDeactivateUser";

/** Botón para DESACTIVAR un usuario. */
export const DeactivateUserButton = ({ userId }) => {
  const { deactivateUser, isLoading } = useDeactivateUser();

  const onClick = async () => {
    if (!userId) return;
    const ok = window.confirm("¿Seguro que deseas desactivar este usuario?");
    if (!ok) return;
    await deactivateUser(userId);
  };

  return (
    <button
      type="button"
      className="grg-btn bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
      onClick={onClick}
      disabled={isLoading || !userId}
      title="Desactivar usuario"
    >
      {isLoading ? "Desactivando..." : "Desactivar"}
    </button>
  );
};

DeactivateUserButton.propTypes = {
  userId: PropTypes.string.isRequired,
};

export default DeactivateUserButton;
