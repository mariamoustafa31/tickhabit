"use client";

import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface CollapsibleSectionProps {
  title: string;
  count: number;
  open: boolean;
  setOpen: (value: boolean) => void;
  children: React.ReactNode;
}

export function CollapsibleSection({
  title,
  count,
  open,
  setOpen,
  children,
}: CollapsibleSectionProps) {
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full">
      <div className="flex items-center justify-between px-4 py-2 border-b-2">
        <h4 className="font-bold text-black dark:text-white">
          {title} ({count})
        </h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" className="size-8 dark:text-white">
            <ChevronsUpDown />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="p-4 space-y-2">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
