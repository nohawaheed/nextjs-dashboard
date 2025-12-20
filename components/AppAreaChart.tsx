"use client"
import { Area, AreaChart, XAxis, YAxis } from "recharts";
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "./ui/chart";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-4)",
  },
  other: {
    label: "Other",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

const chartData = [
  { month: "January", desktop: 186, mobile: 80, other: 45 },
  { month: "February", desktop: 305, mobile: 400, other: 100 },
  { month: "March", desktop: 237, mobile: 120, other: 150 },
  { month: "April", desktop: 73, mobile: 190, other: 50 },
  { month: "May", desktop: 209, mobile: 330, other: 100 },
  { month: "June", desktop: 214, mobile: 140, other: 160 },
];
export default function AppAreaChart() {
  return (
    <div>
      <h2 className="p-2">Showing total visitors for the last 6months</h2>
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <AreaChart accessibilityLayer
          data={chartData}
          style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
          margin={{
              top: 20,
              right: 0,
              left: 0,
              bottom: 0,
          }}
        >
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Area type="monotone" dataKey="mobile" stackId="1" stroke="var(--color-mobile)" fill="var(--color-mobile)" />
          <Area type="monotone" dataKey="desktop" stackId="1" stroke="var(--color-desktop)" fill="var(--color-desktop)" />
          <Area type="monotone" dataKey="other" stackId="1" stroke="var(--color-other)" fill="var(--color-other)" />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
