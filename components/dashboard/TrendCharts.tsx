"use client";

import { TrendData } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface SentimentTrendChartProps {
  data: TrendData;
}

const SENTIMENT_COLORS: Record<string, string> = {
  negative: "#ef4444",
  neutral: "#f59e0b",
  positive: "#10b981",
};

export function SentimentTrendChart({ data }: SentimentTrendChartProps) {
  if (!data.sentiment_over_time || data.sentiment_over_time.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Trends</CardTitle>
      </CardHeader>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data.sentiment_over_time}
            margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
            <XAxis
              dataKey="segment"
              tick={{ fill: "#6b7280", fontSize: 11 }}
              axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 11 }}
              axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                color: "#111827",
                fontSize: "12px",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px", color: "#6b7280" }}
              formatter={(value) => (
                <span style={{ color: "#6b7280" }}>{value}</span>
              )}
            />
            <Bar
              dataKey="positive"
              fill={SENTIMENT_COLORS.positive}
              fillOpacity={0.8}
              radius={[4, 4, 0, 0]}
              stackId="stack"
            />
            <Bar
              dataKey="neutral"
              fill={SENTIMENT_COLORS.neutral}
              fillOpacity={0.8}
              radius={[0, 0, 0, 0]}
              stackId="stack"
            />
            <Bar
              dataKey="negative"
              fill={SENTIMENT_COLORS.negative}
              fillOpacity={0.8}
              radius={[0, 0, 0, 0]}
              stackId="stack"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

interface IssueVelocityChartProps {
  data: TrendData;
}

const ISSUE_COLORS = ["#6366f1", "#818cf8", "#a5b4fc", "#f43f5e", "#fb923c"];

export function IssueVelocityChart({ data }: IssueVelocityChartProps) {
  if (!data.issue_velocity || data.issue_velocity.length === 0) {
    return null;
  }

  // Transform to chartable format
  const segments = data.issue_velocity[0]?.trend.length || 0;
  const chartData = Array.from({ length: segments }, (_, i) => {
    const point: Record<string, string | number> = { segment: `Q${i + 1}` };
    data.issue_velocity.forEach((item) => {
      point[item.issue] = item.trend[i] || 0;
    });
    return point;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Issue Velocity Tracking</CardTitle>
      </CardHeader>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
            <XAxis
              dataKey="segment"
              tick={{ fill: "#6b7280", fontSize: 11 }}
              axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 11 }}
              axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                color: "#111827",
                fontSize: "12px",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "11px", color: "#6b7280" }}
              formatter={(value) => (
                <span
                  style={{ color: "#9ca3af" }}
                  title={String(value)}
                >
                  {String(value).length > 20 ? `${String(value).slice(0, 20)}…` : value}
                </span>
              )}
            />
            {data.issue_velocity.map((item, idx) => (
              <Line
                key={item.issue}
                type="monotone"
                dataKey={item.issue}
                stroke={ISSUE_COLORS[idx % ISSUE_COLORS.length]}
                strokeWidth={2}
                dot={{ fill: ISSUE_COLORS[idx % ISSUE_COLORS.length], r: 3 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
