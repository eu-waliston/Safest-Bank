import React from "react";
import AllRoutes from "./routes/routes";
import { DemoAuthProvider } from "./auth/DemoAuthContext";

function App() {
  return (
    <DemoAuthProvider>
      <AllRoutes />
    </DemoAuthProvider>
  );
}

export default App;
