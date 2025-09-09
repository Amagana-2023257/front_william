import React from "react";
import { useRoutes } from "react-router-dom";
import { routes } from "./routes.jsx";
import { Toaster } from "react-hot-toast";


export const App = () => {
  const element = useRoutes(routes);

  return (
    <div className="w-full">
      {element}
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
};

export default App;
