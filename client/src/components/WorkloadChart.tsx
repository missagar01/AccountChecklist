import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface WorkloadData {
  userName: string;
  activeTasks: number;
  completedTasks: number;
  workloadPercentage: number;
}

interface WorkloadChartProps {
  data: WorkloadData[];
}

export function WorkloadChart({ data }: WorkloadChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Workload</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((user, index) => (
          <div key={index} className="space-y-2" data-testid={`workload-${user.userName.toLowerCase()}`}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{user.userName}</span>
              <span className="text-muted-foreground">
                {user.activeTasks} active • {user.completedTasks} completed
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={user.workloadPercentage} className="flex-1" />
              <span className="text-sm font-medium w-12 text-right">
                {user.workloadPercentage}%
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
