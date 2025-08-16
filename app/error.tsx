"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HabitsError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Habits Error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] sm:ml-64 p-6 text-center">
      <div className="max-w-md w-full space-y-4">
        <div className="flex flex-col items-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-500">
            Error Loading Habits
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {"An unexpected error occurred while loading habits"}
          </p>
        </div>

        <div className="flex gap-3 justify-center ">
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="bg-[var(--custom-primary)] text-white"
          >
            Refresh Page
          </Button>
        </div>

        {error.digest && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
            Error Reference: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
