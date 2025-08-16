import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Ellipsis } from "lucide-react";

import { useState } from "react";
import BreakHabitDialog from "./BreakHabitDialog";

import { useDispatch } from "react-redux";
import {
  markBreakHabitCompleted,
  markBreakHabitFailed,
} from "@/store/breakHabitSlice";
import { BreakHabit } from "@/components/AllHabits/types/breakHabit";

interface Props {
  habit: BreakHabit;
}

const BreakHabitDropDown = ({ habit }: Props) => {
  const [editOpen, setEditOpen] = useState(false);
  const dispatch = useDispatch();
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Ellipsis className="h-8 w-8 m-3 text-[var(--custom-secondary)] cursor-pointer " />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            onClick={() => dispatch(markBreakHabitCompleted(habit.id))}
          >
            Mark as success
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => dispatch(markBreakHabitFailed(habit.id))}
          >
            Mark as failed
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            Edit
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <BreakHabitDialog
        type={"break"}
        mode={"edit"}
        habit={habit}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
    </div>
  );
};

export default BreakHabitDropDown;
