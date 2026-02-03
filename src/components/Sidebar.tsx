import React from "react";
import SidebarItem from "./SidebarItem";
import TwitterIcon from "../icons/TwitterIcon";
import YoutubeIcon from "../icons/YoutubeIcon";
import Logo from "../icons/Logo";

const Sidebar = () => {
  return (
    <div className="h-screen border-r border-gray-200 border-2 bg-white w-72 absolute left-0 top-0 pl-4">
      <div className="flex items-center gap-4 pt-4">
        <Logo />
        <h1 className="text-2xl font-semibold tracking-wider leading-10">
          Brainly
        </h1>
      </div>
      <div className="pt-4 pl-4">
        <SidebarItem text="twitter" icon={<TwitterIcon />} />
        <SidebarItem text="youtube" icon={<YoutubeIcon />} />
      </div>
    </div>
  );
};

export default Sidebar;
