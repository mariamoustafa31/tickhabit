"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Select value={theme} onValueChange={setTheme}>
      <SelectTrigger className="w-[180px] px-4 py-2 rounded-md dark:border-[var(--custom-hover-sidebar)] border-[var(--custom-primary)]">
        <SelectValue placeholder="theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="light">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4" />
            Light
          </div>
        </SelectItem>
        <SelectItem value="dark">
          <div className="flex items-center gap-2 dark:text-white  ">
            <Moon className="h-4 w-4" />
            Dark
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
