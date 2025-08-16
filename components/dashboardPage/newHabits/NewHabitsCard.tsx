"use client";

import { CircleQuestionMark } from "lucide-react";
import CheckLine from "../CheckLine";

import HabitDropDown from "./HabitDropDown";
import { Habit } from "@/components/AllHabits/types/habit";
import Trash from "@/components/shared/Trash";

export default function NewHabitsCard({ habits }: { habits: Habit[] }) {
  return (
    <div className="space-y-4 p-4">
      {habits.map((habit) => {
        const Goal = habit.goal;
        return (
          <div
            key={habit.id}
            className={`bg-blue-50 dark:bg-[var(--muted)] dark:text-white dark:border-[var(--muted-foreground)] border border-[var(--custom-secondary)] p-4 group
              ${
                habit.status === "success" ? "bg-gray-200 border-gray-700 " : ""
              }
              ${habit.status === "failed" ? "bg-gray-200 border-gray-700 " : ""}
            `}
          >
            <div className="flex justify-between items-center gap-3">
              <div className="flex items-center gap-3">
                <CircleQuestionMark
                  className={`h-10 w-10 mt-1 text-[var(--custom-secondary)]
                    ${habit.status === "success" ? "text-green-400" : ""}
                    ${habit.status === "failed" ? "text-red-400" : ""}
                  `}
                />
                <div>
                  <h1
                    className={`font-mono text-lg 
                      ${
                        habit.status === "success"
                          ? "line-through text-[var(--custom-gray-text)] "
                          : ""
                      }
                      ${
                        habit.status === "failed"
                          ? "line-through text-[var(--custom-gray-text)]"
                          : ""
                      }
                    `}
                  >
                    {habit.name}
                  </h1>
                  <p className="text-sm text-[var(--custom-gray-text)]">
                    Goal: {habit.currentProgress} / {Goal}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {habit.status !== "success" && habit.status !== "failed" && (
                  <CheckLine
                    Progress={habit.id}
                    goal={habit.goal}
                    currentProgress={habit.currentProgress}
                  />
                )}{" "}
                <div className="hidden group-hover:block transition-opacity duration-200">
                  <Trash habitId={habit.id} type="habit" />
                </div>
                <HabitDropDown habited={habit} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
