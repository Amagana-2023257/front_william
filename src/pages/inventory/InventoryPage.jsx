import React from "react";
import { InventoryContent } from "../../components/inventory/InventoryContent.jsx";

export const InventoryPage = () => {
  return (
    <div className="min-h-dvh w-full bg-gray-50 text-grg-texto">
      <div className="max-w-[1200px] mx-auto p-4 md:p-6">
        <InventoryContent />
      </div>
    </div>
  );
};

export default InventoryPage;
