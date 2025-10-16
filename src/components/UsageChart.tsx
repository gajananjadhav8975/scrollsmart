import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface UsageChartProps {
  data: {
    productive: number;
    nonProductive: number;
    harmful: number;
  };
}

export const UsageChart = ({ data }: UsageChartProps) => {
  const chartData = [
    { name: "Productive", value: data.productive, color: "hsl(142 76% 36%)" },
    { name: "Non-Productive", value: data.nonProductive, color: "hsl(38 92% 50%)" },
    { name: "Harmful", value: data.harmful, color: "hsl(0 84% 60%)" },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};
