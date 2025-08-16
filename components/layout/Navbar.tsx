"use client";

import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSidebar } from "@/hooks/useSidebar";
import { Menu } from "lucide-react";

const Navbar = () => {
  const {  toggleSidebar } = useSidebar();
  return (
    <div className=" bg-[var(--custom-light-gray-text)] dark:bg-[var(--background)] px-6 h-14 py-3 border-b sticky top-0 z-50 flex items-center justify-center">
      <button
        className="sm:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-gray-200 dark:bg-gray-800"
        onClick={toggleSidebar}
      >
        <Menu className="h-6 w-6" />
      </button>
      <TabsList className="w-[400px] bg-background">
        <TabsTrigger value="list">List</TabsTrigger>
        <TabsTrigger value="chart">Chart</TabsTrigger>
      </TabsList>
    </div>
  );
};

export default Navbar;
