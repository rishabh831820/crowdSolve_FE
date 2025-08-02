import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <div className="h-[auto]">
        <Header />
      </div>
      <Outlet  />
    </>
  );
};

export default Layout;
