import { incrementProgress, markHabitSuccess } from "@/store/habitSlice";
import { CheckLineIcon } from "lucide-react";
import { useDispatch } from "react-redux";

interface Props {
  Progress: string;
  goal: number;
  currentProgress: number;
}

const CheckLine = ({ Progress, goal, currentProgress }: Props) => {
  const dispatch = useDispatch();

  const handleSubmit = () => {
    console.log("CheckLine clicked for habitId:", Progress);
    dispatch(incrementProgress(Progress));

    if (currentProgress + 1 >= goal) {
      dispatch(markHabitSuccess(Progress));
    }
  };
  return (
    <div>
      <button
        onClick={handleSubmit}
        className="hover:transform hover:-translate-y-0.5 transition-transform duration-200 ease-in-out"
      >
        <CheckLineIcon className="rounded-md text-[var(--custom-secondary)]" />
      </button>
    </div>
  );
};

export default CheckLine;
