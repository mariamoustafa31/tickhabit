"use client";

import HabitCard from "@/components/dashboardPage/HabitCard";
import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";


const AllHabitsPage = () => {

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

export default AllHabitsPage;
