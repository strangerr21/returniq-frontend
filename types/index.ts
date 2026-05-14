export type Category =
  | "sizing"
  | "quality"
  | "delivery"
  | "packaging"
  | "color_mismatch"
  | "damaged_item"
  | "positive"
  | "neutral"
  | "unknown";

export type Severity = "low" | "medium" | "high";

export type Sentiment = "positive" | "neutral" | "negative";

export type AnalysisStatus = "success" | "fallback" | "failed";

export interface ReviewAnalysis {
  category: Category;
  issue: string;
  severity: Severity;
  sentiment: Sentiment;
  confidence: number;
  analysis_status: AnalysisStatus;
}

export interface Insight {
  title: string;
  description: string;
  severity: Severity;
}

export interface Recommendation {
  title: string;
  description: string;
  priority: Severity;
}

export interface ProblematicSKU {
  product: string;
  issues: number;
}

export interface SKUIntelligence {
  product: string;
  total_reviews: number;
  negative_reviews: number;
  return_rate: number;
  top_category: string;
  top_issue: string;
  severity_breakdown: Record<string, number>;
  estimated_loss: number;
  actual_refund_total?: number | null;
}

export interface RevenueImpact {
  total_estimated_leakage: number;
  avg_order_value: number;
  refund_rate: number;
  category_losses: Record<string, number>;
  high_risk_skus: {
    product: string;
    negative_reviews: number;
    estimated_loss: number;
    risk_score: number;
  }[];
  total_actual_refunds?: number | null;
  total_actual_order_value?: number | null;
  is_estimated: boolean;
}

export interface TrendData {
  category_trends: Record<string, number[]>;
  sentiment_over_time: {
    segment: string;
    positive: number;
    neutral: number;
    negative: number;
  }[];
  issue_velocity: {
    issue: string;
    total: number;
    trend: number[];
  }[];
  is_time_based: boolean;
}

export interface ExecutiveSummary {
  summary: string;
  top_risks: string[];
  key_metrics: Record<string, string>;
}

export interface AnalysisQuality {
  total_analyzed: number;
  successful: number;
  fallback: number;
  failed: number;
  success_rate: number;
}

export interface DataAvailability {
  has_refund_amount: boolean;
  has_order_value: boolean;
  has_currency: boolean;
  has_date: boolean;
  has_return_reason: boolean;
  detected_currency?: string | null;
  warnings: string[];
}

export interface IngestionStats {
  rows_uploaded: number;
  rows_valid: number;
  rows_skipped: number;
  rows_analyzed: number;
  extra_columns_count?: number;
  extra_columns?: string[];
  skip_reasons?: string[];
  column_mapping?: Record<string, string>;
  selected_sheet?: string;
  all_sheets?: string[];
}

export interface DashboardData {
  total_reviews: number;
  negative_percentage: number;
  top_complaint_category: string;
  estimated_refund_impact: number;
  category_breakdown: Record<string, number>;
  sentiment_distribution: Record<string, number>;
  problematic_skus: ProblematicSKU[];
  return_reason_frequency: Record<string, number>;
  analyzed_reviews: ReviewAnalysis[];
  insights: Insight[];
  recommendations: Recommendation[];
  // Operational intelligence fields
  sku_intelligence?: SKUIntelligence[];
  revenue_impact?: RevenueImpact;
  trend_data?: TrendData;
  executive_summary?: ExecutiveSummary;
  analysis_quality?: AnalysisQuality;
  data_availability?: DataAvailability;
  ingestion_stats?: IngestionStats;
}

export type UploadStage =
  | "validating"
  | "detecting"
  | "mapping"
  | "processing"
  | "analyzing"
  | "building";

export interface UploadState {
  status: "idle" | "uploading" | "processing" | "complete" | "error";
  progress: number;
  stage?: UploadStage;
  error?: string;
}
