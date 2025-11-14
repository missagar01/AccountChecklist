import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { getStatusColor } from "@/lib/mockData";

interface AuditPhase {
  id: string;
  phase: string;
  status: string;
  startDate: string;
}

interface AuditWorkflowStepperProps {
  phases: AuditPhase[];
  clientName: string;
}

const phaseOrder = ["Planning", "PBC", "Execution", "Review", "Closure"];

export function AuditWorkflowStepper({ phases, clientName }: AuditWorkflowStepperProps) {
  const sortedPhases = [...phases].sort(
    (a, b) => phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase)
  );

  const getPhaseIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return <CheckCircle2 className="h-6 w-6 text-green-600" />;
      case "in progress":
        return <Clock className="h-6 w-6 text-yellow-600" />;
      default:
        return <Circle className="h-6 w-6 text-gray-400" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Audit Workflow - {clientName}</span>
          <Badge variant="outline">5 Phases</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-border" />
          <div className="space-y-6">
            {sortedPhases.map((phase, index) => (
              <div key={phase.id} className="relative flex items-start gap-4" data-testid={`phase-${phase.phase.toLowerCase()}`}>
                <div className="relative z-10 bg-card">
                  {getPhaseIcon(phase.status)}
                </div>
                <div className="flex-1 space-y-1 pb-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">{phase.phase}</h4>
                    <Badge className={getStatusColor(phase.status)}>
                      {phase.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Start Date: {new Date(phase.startDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
