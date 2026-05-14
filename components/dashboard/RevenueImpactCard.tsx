"use client";

import { RevenueImpact as RevenueImpactType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingDown, AlertTriangle } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatCategory } from "@/lib/utils";

interface RevenueImpactCardProps {
  data: RevenueImpactType;
}

const COLORS = ["#ef4444", "#f97316", "#f59e0b", "#eab308", "#84cc16", "#22c55e"];

export function RevenueImpactCard({ data }: RevenueImpactCardProps) {
  const categoryData = Object.entries(data.category_losses)
    .map(([category, loss]) => ({
      name: formatCategory(category),
      value: loss,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Revenue Impact Analysis</CardTitle>
          <Badge variant="high">
            ${data.total_estimated_leakage.toLocaleString()} leakage
          </Badge>
        </div>
      </CardHeader>

      <div className="space-y-5">
        {/* Key Metrics Row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <DollarSign className="h-3.5 w-3.5 text-red-600" />
              <span className="text-[10px] font-medium text-gray-500 uppercase">
                Total Leakage
              </span>
            </div>
            <p className="text-lg font-bold text-red-600">
              ${data.total_estimated_leakage.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <TrendingDown className="h-3.5 w-3.5 text-amber-600" />
              <span className="text-[10px] font-medium text-gray-500 uppercase">
                Refund Rate
              </span>
            </div>
            <p className="text-lg font-bold text-amber-600">
              {data.refund_rate}%
            </p>
          </div>
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <DollarSign className="h-3.5 w-3.5 text-blue-600" />
              <span className="text-[10px] font-medium text-gray-500 uppercase">
                Avg Order Value
              </span>
            </div>
            <p className="text-lg font-bold text-blue-600">
              ${data.avg_order_value}
            </p>
          </div>
        </div>

        {/* Category Loss Chart */}
        {categoryData.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              Loss by Category
            </p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  layout="vertical"
                  margin={{ top: 0, right: 20, bottom: 0, left: 80 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: "#6b7280", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: "#6b7280", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
                    tickLine={false}
                    width={75}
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
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Est. Loss"]}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                    {categoryData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        fillOpacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* High Risk SKUs Table */}
        {data.high_risk_skus.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              High-Risk Products
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {data.high_risk_skus.slice(0, 5).map((sku, i) => (
                <div
                  key={sku.product}
                  className="flex items-center justify-between rounded-lg bg-gray-50 border border-gray-200 p-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-red-50 text-[10px] font-bold text-red-600">
                      {i + 1}
                    </span>
                    <span className="text-xs font-medium text-gray-900 truncate max-w-[180px]">
                      {sku.product}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">
                      {sku.negative_reviews} neg
                    </span>
                    <Badge variant="high">
                      ${sku.estimated_loss.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
