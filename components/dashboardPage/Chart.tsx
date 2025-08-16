"use client";

import * as React from "react";
import { Label, Pie, PieChart } from "recharts";
import { Square } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useHabitSections } from "@/hooks/useHabitSections";

export const description = "A donut chart with text";

export function Chart() {
  const { successHabits, successBreaks, failedHabits, failedBreaks } =
    useHabitSections();

  const totalSuccess = successHabits.length + successBreaks.length;
  const totalFailed = failedHabits.length + failedBreaks.length;
  const totalHabits = totalSuccess + totalFailed;

  const successPercentage =
    totalHabits > 0
      ? Math.round((totalSuccess / totalHabits) * 100 * 10) / 10
      : 0;

  const failedPercentage =
    totalHabits > 0
      ? Math.round((totalFailed / totalHabits) * 100 * 10) / 10
      : 0;

  if (totalHabits === 0) {
    return (
      <p className="text-muted-foreground text-lg">📊 There is no chart yet.</p>
    );
  }

  const chartData = [
    { browser: "success", value: successPercentage, fill: "#4CAF50" },
    { browser: "failed", value: failedPercentage, fill: "#F44336" },
  ];

  const chartConfig = {
    success: {
      label: "success",
      color: "var(--chart-1)",
    },
    failed: {
      label: "failed",
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig;



  return (
    <Card className="flex flex-col bg-background shadow-none border-0">
      <CardHeader className="items-center pb-0">
        <CardTitle>Success/Failure Habit Distribution</CardTitle>
        <CardDescription>The Percentage of Successful Habits.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent formatter={(value) => [`${value}%`, ""]} />
              }
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="browser"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {`${successPercentage}%`.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        ></tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-lg items-start">
        <div className="flex items-center gap-2 leading-none font-medium">
          <Square className="bg-[#4CAF50] h-5 w-5 text-[#4CAF50] " /> Successful
          habits
        </div>
        <div className="flex items-center gap-2 leading-none font-medium">
          <Square className="bg-[#F44336] h-5 w-5 text-[#F44336] " /> Failed
          habits
        </div>
      </CardFooter>
    </Card>
  );
}
