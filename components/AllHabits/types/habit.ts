export interface Habit {
  id: string;
  name: string;
  goal: number;
  date: Date | string;
  timeOfDay: string[];
  currentProgress: number;
  type: "good";
  status?: "active" | "success" | "failed";
}
