import React from "react";
import { UsersContent } from "../../components/users/UsersContent";

export const UsersPage = () => {
  return (
    <div className="min-h-dvh w-full bg-gray-50 text-grg-texto">
      <div className="max-w-[1200px] mx-auto p-4 md:p-6">
        <UsersContent />
      </div>
    </div>
  );
};

export default UsersPage;
