import React, { type ReactElement } from "react";

const SidebarItem = ({ text, icon }: { text: string; icon: ReactElement }) => {
  return (
    <div className="flex items-center gap-4 py-3 cursor-pointer hover:bg-purple-100 rounded-md max-w-48 pl-4 transition-all duration-100">
      {icon}
      <span className="text-gray-700">{text}</span>
    </div>
  );
};

export default SidebarItem;
