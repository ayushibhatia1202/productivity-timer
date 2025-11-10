import React from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="flex bg-[#f9fafb] min-h-screen">
      <Sidebar />
      <main className="ml-64 p-8 flex-1 overflow-y-auto">{children}</main>
    </div>
  );
};

export default Layout;
