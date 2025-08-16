"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import HabitCard from "@/components/dashboardPage/HabitCard";
import DataPicker from "@/components/shared/DatePicker";
import { Chart } from "@/components/dashboardPage/Chart";

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );

  return (
    <div className="dashboard-page w-full sm:ml-64 bg-background ">
      <Tabs
        defaultValue="list"
        className="flex flex-col overflow-hidden flex-1 "
      >
        <Navbar />
        <div className="flex-1  p-4  ">
          <TabsContent value="list">
            <div>
              <DataPicker
                selectedDate={selectedDate}
                onChange={setSelectedDate}
              />
            </div>
            <div className="mt-4">
              <HabitCard selectedDate={selectedDate} />
            </div>
          </TabsContent>
          <TabsContent value="chart">
            <Chart />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Dashboard;
