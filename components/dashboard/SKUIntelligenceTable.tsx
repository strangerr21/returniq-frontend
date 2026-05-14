"use client";

import { SKUIntelligence as SKUIntelligenceType } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCategory } from "@/lib/utils";
import { Package, AlertTriangle, TrendingDown } from "lucide-react";

interface SKUIntelligenceTableProps {
  data: SKUIntelligenceType[];
}

export function SKUIntelligenceTable({ data }: SKUIntelligenceTableProps) {
  if (data.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>SKU-Level Intelligence</CardTitle>
          <span className="text-xs text-gray-500">
            {data.length} products analyzed
          </span>
        </div>
      </CardHeader>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {data.slice(0, 10).map((sku, i) => {
          const riskLevel =
            sku.return_rate > 60 ? "high" : sku.return_rate > 30 ? "medium" : "low";

          return (
            <div
              key={sku.product}
              className="rounded-xl bg-gray-50 border border-gray-200 p-4 hover:border-gray-300 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-500">
                    {i + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Package className="h-3.5 w-3.5 text-gray-400" />
                      <p className="text-sm font-medium text-gray-900">
                        {sku.product}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Top review: {sku.top_issue}
                    </p>
                  </div>
                </div>
                <Badge variant={riskLevel}>
                  {riskLevel} risk
                </Badge>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-4 gap-2">
                <div className="rounded-lg bg-gray-100 p-2 text-center">
                  <p className="text-[10px] text-gray-500 uppercase">Reviews</p>
                  <p className="text-sm font-bold text-gray-900">{sku.total_reviews}</p>
                </div>
                <div className="rounded-lg bg-gray-100 p-2 text-center">
                  <p className="text-[10px] text-gray-500 uppercase">Negative</p>
                  <p className="text-sm font-bold text-red-600">{sku.negative_reviews}</p>
                </div>
                <div className="rounded-lg bg-gray-100 p-2 text-center">
                  <p className="text-[10px] text-gray-500 uppercase">Neg Rate</p>
                  <p className="text-sm font-bold text-amber-600">{sku.return_rate}%</p>
                </div>
                <div className="rounded-lg bg-gray-100 p-2 text-center">
                  <p className="text-[10px] text-gray-500 uppercase">Est. Loss</p>
                  <p className="text-sm font-bold text-red-600">${sku.estimated_loss.toLocaleString()}</p>
                </div>
              </div>

              {/* Severity Breakdown */}
              {Object.keys(sku.severity_breakdown).length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] text-gray-400">Severity:</span>
                  {Object.entries(sku.severity_breakdown).map(([sev, count]) => (
                    <Badge
                      key={sev}
                      variant={sev as "high" | "medium" | "low"}
                      className="text-[10px] px-1.5 py-0"
                    >
                      {sev}: {count}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
