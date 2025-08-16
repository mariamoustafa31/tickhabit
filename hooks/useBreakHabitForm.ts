import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import { addBreakHabit, updateBreakHabit } from "@/store/breakHabitSlice";
import { BreakHabit } from "@/components/AllHabits/types/breakHabit";


interface UseBreakHabitFormProps{
  type: "break";
  mode: "add" | "edit";
  habit?: BreakHabit;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  }

export function useBreakHabitForm({
  habit,
  type,
  mode,
  open: controlledOpen,
  onOpenChange,
}: UseBreakHabitFormProps){
    const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [internalOpen, setInternalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(
    new Date()
  );
  const [selectedEndDate, setSelectedEndDate] = useState<Date | undefined>(
    new Date()
  );

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;

  useEffect(() => {
    if (mode === "edit" && habit) {
      setName(habit.name);
      setSelectedStartDate(new Date(habit.startDate));
      setSelectedEndDate(new Date(habit.endDate));
    }
  }, [mode, habit]);

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();

    await new Promise((res) => setTimeout(res, 500)); // remove if not needed

    if (!selectedStartDate || !selectedEndDate) {
      return;
    }
    if (mode === "add") {
      const badHabit = {
        id: uuidv4(),
        name,
        startDate: selectedStartDate.toISOString(),
        endDate: selectedEndDate.toISOString(),
        type: "bad" as const,
      };
      dispatch(addBreakHabit(badHabit));
    } else if (mode === "edit" && habit) {
      const updatedBreakHabit = {
        ...habit,
        name,
        startDate: selectedStartDate.toISOString(),
        endDate: selectedEndDate.toISOString(),
      };
      if (type === "break") {
        dispatch(updateBreakHabit(updatedBreakHabit));
      }
    }

    setLoading(false);
    setOpen(false);
  };
  
  return {
    name, setName,
    loading, handleSubmit,
    open, setOpen,
    selectedStartDate, setSelectedStartDate,
    selectedEndDate, setSelectedEndDate,
  }
}