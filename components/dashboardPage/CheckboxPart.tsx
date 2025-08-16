
"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type Props = {
  selected: string[];
  onChange: (newValues: string[]) => void;
};

const CheckboxPart = ({ selected, onChange }: Props) => {
  const toggleValue = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div className="grid gap-2">
      <Label className="text-sm font-medium dark:text-gray-400">Time of Day</Label>
      <div className="flex gap-6 dark:text-white">
        {["morning", "afternoon", "evening"].map((time) => (
          <div key={time} className="flex items-center gap-2">
            <Checkbox
              id={time}
              checked={selected.includes(time)}
              onCheckedChange={() => toggleValue(time)}
            />
            <Label htmlFor={time}>{time.charAt(0).toUpperCase() + time.slice(1)}</Label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckboxPart;
