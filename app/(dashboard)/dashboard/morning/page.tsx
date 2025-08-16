import HabitCard from "@/components/dashboardPage/HabitCard";
import { ChevronLeftIcon } from "lucide-react";

import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Morning - TickHabit",
  description: "View and manage your daily habits on the TickHabit dashboard.",
};

const Morning = () => {
  return (
    <div className="sm:ml-64 p-3 w-full  bg-background ">
          <Link 
      href="/" 
      className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors mb-6"
    >
      <ChevronLeftIcon className="h-4 w-4 mr-1" />
      Back to Dashboard
    </Link>
      <HabitCard />
    </div>
  );
};

export default Morning;
