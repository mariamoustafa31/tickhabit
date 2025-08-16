"use client";

import { CircleQuestionMark } from "lucide-react";
import BreakHabitTimer from "./BreakHabitTimer";

import BreakHabitDropDown from "./BreakHabitDropDown";
import { BreakHabit } from "@/components/AllHabits/types/breakHabit";
import Trash from "@/components/shared/Trash";

export default function BreakHabitCard({
  breakHabits,
}: {
  breakHabits: BreakHabit[];
}) {
  return (
    <div className="space-y-4 p-4">
      {breakHabits.map((breakhabit) => {
        return (
          <div
            key={breakhabit.id}
            className={`bg-blue-50 border dark:text-white dark:bg-[var(--muted)] dark:border-[var(--muted-foreground)] border-[var(--custom-secondary)] p-4 group
              ${
                breakhabit.status === "success"
                  ? "bg-gray-200 border-gray-700 "
                  : ""
              }
              ${
                breakhabit.status === "failed"
                  ? "bg-gray-200 border-gray-700 "
                  : ""
              }
            `}
          >
            <div className="flex justify-between items-center gap-3">
              <div className="flex items-center gap-3">
                <CircleQuestionMark
                  className={`h-10 w-10 mt-1 text-[var(--custom-secondary)]
                    ${breakhabit.status === "success" ? "text-green-400" : ""}
                    ${breakhabit.status === "failed" ? "text-red-400" : ""}
                  `}
                />
                <div>
                  <h1
                    className={`font-mono text-lg 
                      ${
                        breakhabit.status === "success"
                          ? "line-through text-[var(--custom-gray-text)]"
                          : ""
                      }
                      ${
                        breakhabit.status === "failed"
                          ? "line-through text-[var(--custom-gray-text)]"
                          : ""
                      }
                    `}
                  >
                    {breakhabit.name}
                  </h1>
                  {breakhabit.status === "success" && (
                    <span className="text-green-400 font-medium">
                      {" "}
                      Mission accomplished! Habit broken
                    </span>
                  )}
                  {breakhabit.status === "failed" && (
                    <span className="text-red-400 font-medium">
                      {" "}
                      Habit streak broken - try again!
                    </span>
                  )}
                  {!breakhabit.status && (
                    <BreakHabitTimer
                      habitId={breakhabit.id}
                      startDate={breakhabit.startDate}
                      endDate={breakhabit.endDate}
                    />
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden group-hover:block transition-opacity duration-200">
                  <Trash habitId={breakhabit.id} type="break" />
                </div>
                <BreakHabitDropDown habit={breakhabit} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
