export interface BreakHabit {
  id: string; 
  name: string;
  startDate: string ; 
  endDate: string ; 
  type: "bad";
  status?: "notStarted" | "inProgress" | "success" | "failed";
}