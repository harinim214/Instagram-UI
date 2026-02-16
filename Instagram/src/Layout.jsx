import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 d-flex justify-content-center">
        <div style={{ maxWidth: "470px", width: "100%" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
