import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Ellipsis } from "lucide-react";

import { useState } from "react";

import { useDispatch } from "react-redux";
import { markHabitFailed, markHabitSuccess } from "@/store/habitSlice";
import { Habit } from "@/components/AllHabits/types/habit";
import HabitDialog from "./HabitDialog";

interface Props {
  habited: Habit;
}

const HabitDropDown = ({ habited }: Props) => {
  const [editOpen, setEditOpen] = useState(false);
  const dispatch = useDispatch();
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Ellipsis className="h-8 w-8 m-3 text-[var(--custom-secondary)] cursor-pointer" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            onClick={() => dispatch(markHabitSuccess(habited.id))}
          >
            Mark as success
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => dispatch(markHabitFailed(habited.id))}
          >
            Mark as failed
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            Edit
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <HabitDialog
        type={"habit"}
        mode={"edit"}
        habit={habited}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
    </div>
  );
};

export default HabitDropDown;
