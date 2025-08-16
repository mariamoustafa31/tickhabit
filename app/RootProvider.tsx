"use client";

import { setBreakHabits } from "@/store/breakHabitSlice";
import { setHabits } from "@/store/habitSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";


export default function RootProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedHabits = localStorage.getItem("habits");
    if (storedHabits) {
      dispatch(setHabits(JSON.parse(storedHabits)));
    }


    const storedBreaks = localStorage.getItem("breakHabits");
    if (storedBreaks) {
      dispatch(setBreakHabits(JSON.parse(storedBreaks)));
    }
  }, [dispatch]);

  return <>{children}</>;
}
