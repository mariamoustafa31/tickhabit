"use client";

import { useEffect, useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { markBreakHabitCompleted } from "@/store/breakHabitSlice";

interface Props {
  startDate: Date | string;
  endDate: Date | string;
  habitId: string;
}

const BreakHabitTimer = ({ startDate, endDate, habitId }: Props) => {
  const dispatch = useDispatch();


  const calculateTimeParts = (diffInMs: number) => {
    const totalHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const totalDays = Math.floor(totalHours / 24);

    return {
      months: Math.floor(totalDays / 30),
      days: totalDays % 30,
      hours: totalHours % 24,
    };
  };


  const calculateStatus = useCallback(() => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) {
      const diffInMs = start.getTime() - now.getTime();
      return { status: "notStarted" as const, ...calculateTimeParts(diffInMs) };
    } else if (now >= start && now < end) {
      const diffInMs = end.getTime() - now.getTime();
      return { status: "inProgress" as const, ...calculateTimeParts(diffInMs) };
    } else {

      dispatch(markBreakHabitCompleted(habitId));
      return { status: "success" as const, months: 0, days: 0, hours: 0 };
    }
  }, [startDate, endDate, habitId, dispatch]);

  const [time, setTime] = useState(calculateStatus);

  useEffect(() => {
    setTime(calculateStatus());
    const interval = setInterval(() => {
      setTime(calculateStatus());
    }, 1000 * 60 * 60); 

    return () => clearInterval(interval);
  }, [calculateStatus]);

  if (time.status === "notStarted") {
    return (
      <p className="text-sm text-yellow-600">
        Starts in: {time.months} months {time.days} days {time.hours} hours
      </p>
    );
  } else if (time.status === "inProgress") {
    return (
      <p className="text-sm text-[var(--custom-gray-text)]">
        Quit: {time.months} months {time.days} days {time.hours} hours
      </p>
    );
  } else if (time.status === "success") {
    return (
      <span className="text-green-400">Mission accomplished! Habit broken</span>
    );
  } else {
    return null;
  }
};

export default BreakHabitTimer;
