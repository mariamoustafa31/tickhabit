import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader, CirclePlus } from "lucide-react";

import CheckboxPart from "../CheckboxPart";

import { useHabitForm } from "@/hooks/useHabitForm";
import { Habit } from "@/components/AllHabits/types/habit";
import DataPicker from "@/components/shared/DatePicker";

interface Props {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  type: "habit";
  mode: "add" | "edit";
  habit?: Habit;
}

const HabitDialog = ({
  type,
  mode,
  habit,
  open: controlledOpen,
  onOpenChange,
}: Props) => {
  const {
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
  } = useHabitForm({
    type,
    mode,
    habit,
    controlledOpen,
    onOpenChange,
  });

  return (
    <div className="space-y-2">
      <Dialog open={open} onOpenChange={setOpen}>
        {mode === "add" && (
          <DialogTrigger
            onClick={() => setOpen(true)}
            className=" text-[var(--custom-gray-text)] hover:bg-[var(--custom-hover-sidebar)]   w-full font-medium p-2 rounded-md gap-2 transition flex items-center"
          >
            <CirclePlus /> Add New Habit
          </DialogTrigger>
        )}
        {mode === "edit" && (
          <DialogTrigger asChild>
            <span style={{ display: "none" }} aria-hidden />
          </DialogTrigger>
        )}
        <form>
          <DialogContent className="sm:max-w-[425px] overflow-visible">
            <DialogHeader>
              <DialogTitle>New Habit</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label htmlFor="name-1" className="dark:text-gray-400">
                  Name
                </Label>
                <Input
                  id="name-1"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="dark:bg-neutral-600 dark:text-white"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                {/* Goals Input */}
                <div className="grid gap-2 sm:w-1/3">
                  <Label htmlFor="goals" className="dark:text-gray-400">
                    Goal
                  </Label>
                  <Input
                    type="number"
                    id="goals"
                    name="goals"
                    defaultValue={1}
                    min={1}
                    value={goal}
                    onChange={(e) => setGoal(Number(e.target.value))}
                    className="w-full dark:bg-neutral-600 dark:text-white"
                  />
                </div>

                {/* Date Picker */}
                <div className="grid gap-2 sm:w-2/3">
                  <Label htmlFor="date-picker" className="dark:text-gray-400">
                    Select Date
                  </Label>
                  <DataPicker
                    selectedDate={selectedDate}
                    onChange={setSelectedDate}
                  />
                </div>
              </div>

              {/* checkbox */}
              <CheckboxPart selected={timeOfDay} onChange={setTimeOfDay} />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="button" onClick={handleSubmit} disabled={loading}>
                {loading ? (
                  <Loader className="animate-spin w-4 h-4 mr-2" />
                ) : null}
                Save changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
};

export default HabitDialog;
