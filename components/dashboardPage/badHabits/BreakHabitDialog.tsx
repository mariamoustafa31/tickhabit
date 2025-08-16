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
import { CirclePlus, Loader } from "lucide-react";


import { useBreakHabitForm } from "@/hooks/useBreakHabitForm";
import { BreakHabit } from "@/components/AllHabits/types/breakHabit";
import DataPicker from "@/components/shared/DatePicker";

interface Props {
  type: "break";
  mode: "add" | "edit";
  habit?: BreakHabit;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const BreakHabitDialog = ({
  habit,
  type,
  mode,
  open: controlledOpen,
  onOpenChange,
}: Props) => {
  const {
    name,
    setName,
    loading,
    handleSubmit,
    open,
    setOpen,
    selectedStartDate,
    setSelectedStartDate,
    selectedEndDate,
    setSelectedEndDate,
  } = useBreakHabitForm({
    habit,
    type,
    mode,
    open: controlledOpen,
    onOpenChange,
  });

  return (
    <div className="space-y-2 ">
      <Dialog open={open} onOpenChange={setOpen}>
        {mode === "add" && (
          <DialogTrigger
            onClick={() => setOpen(true)}
            className=" text-[var(--custom-gray-text)]   hover:bg-[var(--custom-hover-sidebar)]   w-full font-medium p-2 rounded-md gap-2 transition flex items-center"
          >
            <CirclePlus /> Break Bad Habit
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
                  className="dark:text-white"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                {/* Goals Input */}
                <div className="grid gap-2 sm:w-1/2">
                  <Label htmlFor="date-picker" className="dark:text-gray-400">
                    Start Date
                  </Label>
                  <DataPicker
                    selectedDate={selectedStartDate}
                    onChange={setSelectedStartDate}
                  />
                </div>

                {/* Date Picker */}
                <div className="grid gap-2 sm:w-1/2">
                  <Label htmlFor="date-picker" className="dark:text-gray-400">
                    End Date
                  </Label>
                  <DataPicker
                    selectedDate={selectedEndDate}
                    onChange={setSelectedEndDate}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit" onClick={handleSubmit} disabled={loading}>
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

export default BreakHabitDialog;
