"use client";

import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { addHabit, updateHabit } from "@/store/habitSlice";
import { Habit } from "@/components/AllHabits/types/habit";

interface UseHabitFormProps {
  type: "habit";
  mode: "add" | "edit";
  habit?: Habit;
  controlledOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function useHabitForm({
  type,
  mode,
  habit,
  controlledOpen,
  onOpenChange,
}: UseHabitFormProps) {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [timeOfDay, setTimeOfDay] = useState<string[]>([]);

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;

  useEffect(() => {
    if (mode === "edit" && habit) {
      setName(habit.name);
      setGoal(habit.goal);
      setSelectedDate(new Date(habit.date));
      setTimeOfDay(habit.timeOfDay);
    }
  }, [mode, habit]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 500));

    if (!selectedDate) {
      setLoading(false);
      return;
    }

    if (mode === "add") {
      const newHabit: Habit = {
        id: uuidv4(),
        name,
        goal,
        date: selectedDate.toISOString(),
        timeOfDay,
        currentProgress: 0,
        type: "good",
      };
      dispatch(addHabit(newHabit));
    } else if (mode === "edit" && habit) {
      const updatedHabit: Habit = {
        ...habit,
        name,
        goal,
        date: selectedDate.toISOString(),
        timeOfDay,
      };
      if (type === "habit") {
        dispatch(updateHabit(updatedHabit));
      }
    }

    setLoading(false);
    setOpen(false);
  };

  return {
    loading,
    open,
    setOpen,
    name,
    setName,
    goal,
    setGoal,
    selectedDate,
    setSelectedDate,
    timeOfDay,
    setTimeOfDay,
    handleSubmit,
  };
}
