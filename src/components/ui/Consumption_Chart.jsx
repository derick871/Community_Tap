"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

// 1. Data Definition
const chartData = [
  { month: 'Jan', usage: 4.2 },
  { month: 'Feb', usage: 5.1 },
  { month: 'Mar', usage: 4.8 },
  { month: 'Apr', usage: 8.5 },
  { month: 'May', usage: 5.2 },
]

// 2. shadcn Chart Configuration
// This maps your data keys to labels and colors using CSS variables
const chartConfig = {
  usage: {
    label: "Usage",
    color: "hsl(var(--chart-1))", // Uses shadcn theme colors
  },
}

export function ConsumptionChart() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Usage Analytics</CardTitle>
        <CardDescription>Monthly consumption overview</CardDescription>
      </CardHeader>
      <CardContent>
        {/* 3. The Chart Container handles scaling and accessibility */}
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <LineChart
            data={chartData}
            margin={{
              left: -20, // Adjusts spacing to make numbers visible
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-muted" />
            
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            
            <YAxis 
              tickLine={false} 
              axisLine={false} 
              tickMargin={8} 
            />

            {/* 4. Optimized Tooltip from shadcn */}
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />

            <Line
              dataKey="usage"
              type="monotone"
              stroke="var(--color-usage)" // Linked to chartConfig above
              strokeWidth={2}
              dot={{
                fill: "var(--color-usage)",
              }}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default ConsumptionChart