"use client";

import { useState } from "react";

export const useSidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleTimeDropdown = () => {
    setTimeDropdownOpen(!timeDropdownOpen);
  };

  return {
    sidebarOpen,
    setSidebarOpen,
    toggleSidebar,
    timeDropdownOpen,
    setTimeDropdownOpen,
    toggleTimeDropdown,
  };
};