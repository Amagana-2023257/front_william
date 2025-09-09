import React from "react";
import { useExportUsersCsv } from "../../shared/hooks/useExportUsersCsv";

export const ExportUsersCsvButton = () => {
  const { exportUsersCsv, isLoading } = useExportUsersCsv();

  const onClick = async () => {
    const r = await exportUsersCsv({});
    if (r?.success && r.blob) {
      const url = window.URL.createObjectURL(r.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "usuarios.csv";
      a.click();
      window.URL.revokeObjectURL(url);
    }
  };

  return (
    <button
      className="grg-btn bg-white shadow-[0_6px_14px_rgba(25,40,84,.10)] hover:shadow-[0_10px_24px_rgba(25,40,84,.12)] disabled:opacity-50"
      onClick={onClick}
      disabled={isLoading}
      title="Exportar CSV"
    >
      {isLoading ? "Exportando..." : "Exportar CSV"}
    </button>
  );
};

export default ExportUsersCsvButton;
