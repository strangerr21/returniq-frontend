"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProblematicSKU } from "@/types";
import { Package, AlertTriangle } from "lucide-react";

interface ProblematicSKUsProps {
  data: ProblematicSKU[];
}

export function ProblematicSKUs({ data }: ProblematicSKUsProps) {
  const maxIssues = data.length > 0 ? data[0].issues : 1;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Product Risk Index</CardTitle>
          <div className="flex items-center gap-1.5 text-[11px] text-red-500 font-medium">
            <AlertTriangle className="h-3 w-3" />
            {data.length} products flagged
          </div>
        </div>
      </CardHeader>
      <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
        {data.map((sku, i) => {
          const riskPct = (sku.issues / maxIssues) * 100;
          const isHighRisk = riskPct > 70;

          return (
            <div
              key={sku.product}
              className="flex items-center gap-3 rounded-xl bg-gray-50/80 border border-gray-100 p-3 hover:bg-gray-50 hover:border-gray-200 transition-all group cursor-pointer"
            >
              <div className={`flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold ${
                isHighRisk
                  ? "bg-red-50 text-red-600 border border-red-100"
                  : "bg-gray-100 text-gray-500"
              }`}>
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {sku.product}
                  </p>
                </div>
                <div className="mt-1.5 h-1 w-full rounded-full bg-gray-200/80 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isHighRisk
                        ? "bg-gradient-to-r from-red-500 to-red-400"
                        : "bg-gradient-to-r from-amber-400 to-amber-300"
                    }`}
                    style={{ width: `${riskPct}%` }}
                  />
                </div>
              </div>
              <Badge variant={isHighRisk ? "high" : "medium"} className="flex-shrink-0">
                {sku.issues}
              </Badge>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
