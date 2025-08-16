"use client";

import EmptyState from "./EmptyState";
import NewHabitsCard from "./newHabits/NewHabitsCard";
import BreakHabitCard from "./badHabits/BreakHabitCard";

import { useHabitSections } from "@/hooks/useHabitSections";
import CardLoader from "../shared/CardLoader";
import { CollapsibleSection } from "../shared/CollapsibleSection";


interface Props {
  selectedDate?: Date | undefined;
}

export default function HabitCard({ selectedDate }: Props) {
  const {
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
    setFailedOpen,
  } = useHabitSections(selectedDate);

  if (loading) return <CardLoader />;

  if (!hasAnyHabits) return <EmptyState />;

  return (
    <div className="mt-4 space-y-4">
      {activeHabits.length > 0 && (
        <CollapsibleSection
          title="New Habits"
          count={activeHabits.length}
          open={newHabitsOpen}
          setOpen={setNewHabitsOpen}
        >
          <NewHabitsCard habits={activeHabits} />
        </CollapsibleSection>
      )}

      {activeBreakHabits.length > 0 && (
        <CollapsibleSection
          title="Bad Habits"
          count={activeBreakHabits.length}
          open={badHabitsOpen}
          setOpen={setBadHabitsOpen}
        >
          <BreakHabitCard breakHabits={activeBreakHabits} />
        </CollapsibleSection>
      )}

      {successHabits.length + successBreaks.length > 0 && (
        <CollapsibleSection
          title="Success"
          count={successHabits.length + successBreaks.length}
          open={successOpen}
          setOpen={setSuccessOpen}
        >
          {successHabits.length > 0 && <NewHabitsCard habits={successHabits} />}
          {successBreaks.length > 0 && (
            <BreakHabitCard breakHabits={successBreaks} />
          )}
        </CollapsibleSection>
      )}

      {failedHabits.length + failedBreaks.length > 0 && (
        <CollapsibleSection
          title="Failed"
          count={failedHabits.length + failedBreaks.length}
          open={failedOpen}
          setOpen={setFailedOpen}
        >
          {failedHabits.length > 0 && <NewHabitsCard habits={failedHabits} />}
          {failedBreaks.length > 0 && (
            <BreakHabitCard breakHabits={failedBreaks} />
          )}
        </CollapsibleSection>
      )}
    </div>
  );
}
