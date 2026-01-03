import React from "react";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Body = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  return (
    <div className="flex">
      {isMenuOpen && (
        <div className="hidden md:block w-56">
          <Sidebar />
        </div>
      )}

      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
};

export default Body;
