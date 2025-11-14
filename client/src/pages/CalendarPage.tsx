import { useState } from "react";
import { CalendarView } from "@/components/CalendarView";
import { mockTasks } from "@/lib/mockData";

export default function CalendarPage() {
  // TODO: remove mock functionality
  const [tasks] = useState(mockTasks);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Calendar</h1>
        <p className="text-muted-foreground">
          View tasks and deadlines in calendar format
        </p>
      </div>

      <CalendarView tasks={tasks} />
    </div>
  );
}
