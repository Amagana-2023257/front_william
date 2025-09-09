import React from "react";
import { useDeleteItem } from "../../shared/hooks/useDeleteItem";
import { useParams, useNavigate } from "react-router-dom";

export const DeleteItemButton = () => {
  const { itemId } = useParams();
  const nav = useNavigate();
  const { deleteItem, isLoading } = useDeleteItem();

  const onDelete = async () => {
    if (!confirm("¿Eliminar este bien?")) return;
    const r = await deleteItem(itemId);
    if (r?.success) nav("../list");
  };

  return (
    <button
      className="grg-btn bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
      disabled={isLoading}
      onClick={onDelete}
    >
      Eliminar bien
    </button>
  );
};

export default DeleteItemButton;
