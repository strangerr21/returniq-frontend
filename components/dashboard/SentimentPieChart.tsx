"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface SentimentPieChartProps {
  data: Record<string, number>;
}

const SENTIMENT_COLORS: Record<string, string> = {
  negative: "#ef4444",
  neutral: "#f59e0b",
  positive: "#10b981",
};

const SENTIMENT_LABELS: Record<string, string> = {
  negative: "Negative",
  neutral: "Neutral",
  positive: "Positive",
};

export function SentimentPieChart({ data }: SentimentPieChartProps) {
  const chartData = Object.entries(data).map(([sentiment, count]) => ({
    name: SENTIMENT_LABELS[sentiment] || sentiment,
    value: count,
    color: SENTIMENT_COLORS[sentiment] || "#6366f1",
    key: sentiment,
  }));

  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Distribution</CardTitle>
      </CardHeader>
      <div className="flex items-center gap-6">
        <div className="h-52 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
                cornerRadius={4}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.9} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #f3f4f6",
                  borderRadius: "12px",
                  fontSize: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  padding: "8px 12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        {/* Legend as vertical stat list */}
        <div className="space-y-3 pr-2">
          {chartData.map((entry) => (
            <div key={entry.key} className="flex items-center gap-3">
              <div
                className="h-3 w-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {total > 0 ? Math.round((entry.value / total) * 100) : 0}%
                </p>
                <p className="text-[11px] text-gray-400">{entry.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
