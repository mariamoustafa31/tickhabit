import { useDispatch } from "react-redux";
import { deleteHabit } from "@/store/habitSlice";
import { deleteBreakHabit } from "@/store/breakHabitSlice";
import { Trash2 } from "lucide-react";

type TrashProps = {
  habitId: string;
  type: "habit" | "break";
};

const Trash = ({ habitId, type }: TrashProps) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (type === "habit") {
      dispatch(deleteHabit(habitId));
    } else if (type === "break") {
      dispatch(deleteBreakHabit(habitId));
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="text-red-500 hover:text-red-600 transition-colors"
      title="Delete habit"
    >
      <Trash2 className="w-5 h-5" />
    </button>
  );
};

export default Trash;
