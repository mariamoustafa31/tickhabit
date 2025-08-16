import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useEffect, useRef, useState, useMemo } from "react";

export function useHabitSections(selectedDate?: Date) {
    const habits = useSelector((state: RootState) => state.habits.habits);
  const breakHabits = useSelector(
    (state: RootState) => state.breakHabits.breakHabits
  );
  const timeFilter = useSelector((state: RootState) => state.ui.timeFilter);

  function isSameDay(date1: Date, date2: Date) {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
}
   let dateFilteredHabits = habits;
   let dateFilteredBreakHabits = breakHabits;

  if (selectedDate ){
    dateFilteredHabits = habits.filter(habit =>{
      const habitDate = new Date(habit.date);
      return isSameDay(habitDate,selectedDate)
    })
  }

  if (selectedDate ){
    dateFilteredBreakHabits = breakHabits.filter(breakHabit => {
    const start = new Date(breakHabit.startDate);
    const end = breakHabit.endDate ? new Date(breakHabit.endDate) : start; 
    return selectedDate >= start && selectedDate <= end;
  });
  }

  const filteredHabits =
    timeFilter === "any"
      ? dateFilteredHabits
      : dateFilteredHabits.filter((habit) => habit.timeOfDay.includes(timeFilter));

  const activeHabits = filteredHabits.filter((h) => !h.status);
  const activeBreakHabits =dateFilteredBreakHabits.filter((b) => !b.status);

  const successHabits = filteredHabits.filter((h) => h.status === "success");
  const successBreaks = dateFilteredBreakHabits.filter((b) => b.status === "success");

  const failedHabits = filteredHabits.filter((h) => h.status === "failed");
  const failedBreaks = dateFilteredBreakHabits.filter((h) => h.status === "failed");

  const [loading, setLoading] = useState(true);
  const [newHabitsOpen, setNewHabitsOpen] = useState(true);
  const [badHabitsOpen, setBadHabitsOpen] = useState(true);
  const [successOpen, setSuccessOpen] = useState(false);
  const [failedOpen, setFailedOpen] = useState(false);

    
  const prevSuccessCount = useRef(successHabits.length + successBreaks.length);
  const prevFailedCount = useRef(failedHabits.length + failedBreaks.length);





  // Loader simulation
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
  // Success Check
  const currentSuccess = successHabits.length + successBreaks.length;
  if (currentSuccess > prevSuccessCount.current) {
    setSuccessOpen(true);
  }
  prevSuccessCount.current = currentSuccess;

  // Failure Check
  const currentFailed = failedHabits.length + failedBreaks.length;
  if (currentFailed > prevFailedCount.current) {
    setFailedOpen(true);
  }
  prevFailedCount.current = currentFailed;
}, [
  successHabits.length, 
  successBreaks.length,
  failedHabits.length, 
  failedBreaks.length
]);
const hasAnyHabits = filteredHabits.length > 0 || dateFilteredBreakHabits.length > 0;

return {
    loading,
    hasAnyHabits,
    activeHabits,
    activeBreakHabits,
    successHabits,
    successBreaks,
    failedHabits,
    failedBreaks,
    newHabitsOpen,
    setNewHabitsOpen,
    badHabitsOpen,
    setBadHabitsOpen,
    successOpen,
    setSuccessOpen,
    failedOpen,
    setFailedOpen
  };
}