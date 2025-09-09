import React from "react";
import { useActivateUser } from "../../shared/hooks/useActivateUser";

export const ActivateUserButton = ({ userId }) => {
  const { activateUser, isLoading } = useActivateUser();

  const onClick = async () => {
    if (!userId) return;
    await activateUser(userId);
  };

  return (
    <button
      className="grg-btn bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
      onClick={onClick}
      disabled={isLoading || !userId}
      title="Activar usuario"
    >
      {isLoading ? "Activando..." : "Activar"}
    </button>
  );
};

export default ActivateUserButton;
