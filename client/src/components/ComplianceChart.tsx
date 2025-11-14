import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ComplianceData {
  clientName: string;
  completionPercentage: number;
  totalTasks: number;
  completedTasks: number;
}

interface ComplianceChartProps {
  data: ComplianceData[];
}

export function ComplianceChart({ data }: ComplianceChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Client Compliance Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((client, index) => (
          <div key={index} className="space-y-2" data-testid={`compliance-${client.clientName.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{client.clientName}</span>
              <span className="text-muted-foreground">
                {client.completedTasks}/{client.totalTasks} tasks
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={client.completionPercentage} className="flex-1" />
              <span className="text-sm font-medium w-12 text-right">
                {client.completionPercentage}%
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
