import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, AlertCircle, Calendar } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  description: string;
}

function StatsCard({ title, value, icon, description }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-count`}>{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

interface DashboardStatsProps {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  dueTodayTasks: number;
}

export function DashboardStats({
  totalTasks,
  completedTasks,
  overdueTasks,
  dueTodayTasks,
}: DashboardStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Tasks"
        value={totalTasks}
        icon={<CheckCircle2 className="h-4 w-4 text-muted-foreground" />}
        description="All active tasks"
      />
      <StatsCard
        title="Completed"
        value={completedTasks}
        icon={<CheckCircle2 className="h-4 w-4 text-green-600" />}
        description="Successfully completed"
      />
      <StatsCard
        title="Overdue"
        value={overdueTasks}
        icon={<AlertCircle className="h-4 w-4 text-red-600" />}
        description="Needs immediate attention"
      />
      <StatsCard
        title="Due Today"
        value={dueTodayTasks}
        icon={<Calendar className="h-4 w-4 text-yellow-600" />}
        description="Tasks due today"
      />
    </div>
  );
}
