"use client";

import React, { useEffect} from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ChevronDown,
  ChevronRight,
  GalleryVerticalEnd,
} from "lucide-react";

import BreakHabitDialog from "../dashboardPage/badHabits/BreakHabitDialog";
import { useDispatch } from "react-redux";
import { setTimeFilter } from "@/store/uiSlice";
import { ModeToggle } from "../shared/ModeToggle";
import { useSidebar } from "@/hooks/useSidebar";
import HabitDialog from "../dashboardPage/newHabits/HabitDialog";

const Sidebar = () => {
  const {
    sidebarOpen,
    timeDropdownOpen,
    toggleTimeDropdown,
  } = useSidebar();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTimeFilter("any"));
  }, [dispatch]);

  return (
    
      <>
      {/* Mobile Hamburger Button */}


      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-[var(--custom-light-gray-text)] dark:bg-background dark:border-r
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0 
        p-3 space-y-6 w-64 shadow-md px-4 py-16 flex-col gap-6 transition-transform duration-300 z-40`}
      >    {/*  Logo or Guest UI */}

      <div className="flex items-center gap-4  p-2 rounded-md  bg-[var(--custom-hover-sidebar)] dark:text-white ">
        <Avatar className="w-6 h-6">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>GN</AvatarFallback>
        </Avatar>
        <div className="text-md font-medium ">Guest</div>
      </div>

      {/*  Navigation Links */}
      <nav className="flex flex-col gap-4">
        <Link
          href="/dashboard/allhabit"
          onClick={() => dispatch(setTimeFilter("any"))}
          className=" focus:bg-[var(--custom-primary)]  hover:bg-[var(--custom-hover-sidebar)] focus:text-white  font-medium p-2 gap-2 flex items-center rounded-md text-[var(--custom-gray-text)]  transition"
        >
          <GalleryVerticalEnd /> All Habits
        </Link>

        {/*  Time of Day Dropdown */}
        <div className="w-full ">
          <button
            onClick={toggleTimeDropdown }
            className="  w-full font-medium p-2 rounded-md flex items-center  text-left text-[var(--custom-gray-text)]   transition"
          >
            {timeDropdownOpen ? (
              <ChevronDown />
            ) : (
              <ChevronRight  />
            )}{" "}
            Time Of Day
          </button>

          {timeDropdownOpen && (
            <div className="mt-2  dark:bg-[var(--background)] flex flex-col bg-[var(--custom-light-gray-text)] text-[var(--custom-gray-text)]  overflow-hidden transition-all">
              <Link
                href="/dashboard/morning"
                onClick={() => dispatch(setTimeFilter("morning"))}
                className="px-4 py-2 rounded-md   hover:bg-[var(--custom-hover-sidebar)]  focus:bg-[var(--custom-primary)] focus:text-white "
              >
                Morning
              </Link>
              <Link
                href="/dashboard/afternoon"
                onClick={() => dispatch(setTimeFilter("afternoon"))}
                className="px-4 py-2 rounded-md   hover:bg-[var(--custom-hover-sidebar)]  focus:bg-[var(--custom-primary)] focus:text-white "
              >
                Afternoon
              </Link>
              <Link
                href="/dashboard/evening"
                onClick={() => dispatch(setTimeFilter("evening"))}
                className="px-4 py-2 rounded-md hover:bg-[var(--custom-hover-sidebar)]  focus:bg-[var(--custom-primary)] focus:text-white "
              >
                Evening
              </Link>
            </div>
          )}
        </div>
        <div className="border-b-2 border-gray-300 dark:border-[var(--custom-hover-sidebar)]"></div>

        <HabitDialog type={"habit"} mode={"add"} />
        <BreakHabitDialog type={"break"} mode={"add"} />
        <ModeToggle/>
      </nav>
    </aside>
    </>
  );
};

export default Sidebar;
