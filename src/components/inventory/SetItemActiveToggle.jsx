import React from "react";
import { useSetItemActive } from "../../shared/hooks/useSetItemActive";
import { useGetItem } from "../../shared/hooks/useGetItem";
import { useParams } from "react-router-dom";

export const SetItemActiveToggle = () => {
  const { itemId } = useParams();
  const { getItem } = useGetItem();
  const { setItemActive, isLoading } = useSetItemActive();

  const toggle = async () => {
    const r = await getItem(itemId);
    const current = r?.success ? (r.data?.item?.isActive ?? r.data?.isActive) : true;
    await setItemActive(itemId, !current);
  };

  return (
    <button
      className="grg-btn bg-white shadow-[0_6px_14px_rgba(25,40,84,.10)] hover:shadow-[0_10px_24px_rgba(25,40,84,.12)] disabled:opacity-50"
      disabled={isLoading}
      onClick={toggle}
      title="Activar / desactivar"
    >
      Alternar activo
    </button>
  );
};

export default SetItemActiveToggle;
