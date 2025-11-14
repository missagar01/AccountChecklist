import { TasksByCategoryChart } from '../TasksByCategoryChart';

export default function TasksByCategoryChartExample() {
  const data = [
    { category: "GST", count: 3, color: "hsl(217, 91%, 48%)" },
    { category: "TDS", count: 1, color: "hsl(142, 76%, 36%)" },
    { category: "Income Tax", count: 1, color: "hsl(271, 91%, 48%)" },
  ];

  return <TasksByCategoryChart data={data} />;
}
