// components/DataPicker.tsx
"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type Props = {
  selectedDate: Date | undefined;
  onChange: (date: Date | undefined) => void;
};

const DataPicker = ({ selectedDate, onChange }: Props) => {
  return (
    <Popover modal={false}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!selectedDate}
          className="data-[empty=true]:text-muted-foreground dark:bg-neutral-600 dark:text-white justify-start text-left font-normal"
        >
          <CalendarIcon />
          {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 z-[1000]" side="bottom" align="start">
        <Calendar mode="single" selected={selectedDate} onSelect={onChange} />
      </PopoverContent>
    </Popover>
  );
};

export default DataPicker;
