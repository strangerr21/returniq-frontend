"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    category: "Getting Started",
    question: "What file formats are supported?",
    answer:
      "ReturnIQ supports CSV (.csv) and Excel (.xlsx, .xls) file formats. We automatically detect encoding, delimiters, and column structures. Multi-sheet Excel files are supported — ReturnIQ will automatically select the sheet containing review data.",
  },
  {
    category: "Getting Started",
    question: "What columns does my file need?",
    answer:
      'Three columns are required: product (the product name or SKU), review (the review text), and rating (1–5 star rating). Optional columns include return_reason, refund_amount, order_value, currency, and date. Column aliases and fuzzy matching are supported — for example, "feedback" will be mapped to "review" automatically.',
  },
  {
    category: "Getting Started",
    question: "Can I upload Shopify or Amazon exports?",
    answer:
      "Yes. ReturnIQ uses smart column mapping with alias detection and fuzzy matching to handle exports from Shopify, Amazon Seller Central, WooCommerce, and other e-commerce platforms. Unknown columns are safely ignored without affecting the analysis.",
  },
  {
    category: "AI Analysis",
    question: "How does AI sentiment analysis work?",
    answer:
      "Each review is analyzed by our AI engine which classifies sentiment (positive, neutral, negative), identifies the issue category (sizing, quality, delivery, packaging, etc.), assigns a severity level, and extracts the core complaint. The analysis runs asynchronously in optimized batches for speed.",
  },
  {
    category: "AI Analysis",
    question: "How accurate is AI analysis?",
    answer:
      "ReturnIQ uses large language models optimized for e-commerce review analysis. Accuracy depends on review quality and language. The platform reports analysis quality metrics (success rate, fallback count) for full transparency. Reviews that cannot be confidently classified are marked as fallback rather than guessed.",
  },
  {
    category: "AI Analysis",
    question: "What happens after upload?",
    answer:
      "After upload, ReturnIQ validates your file structure, maps columns, processes each row, and runs AI analysis on every valid review. Results appear on the Dashboard with sentiment distribution, complaint categories, problematic SKUs, revenue impact, trend analytics, and AI-generated recommendations.",
  },
  {
    category: "Data & Privacy",
    question: "Does ReturnIQ store uploaded data?",
    answer:
      "Yes, upload data is stored in a PostgreSQL database for historical comparison and trend analysis. Each upload creates a snapshot so you can track improvements over time. Data stays on your infrastructure and is never shared with third parties.",
  },
  {
    category: "Analytics",
    question: "How is revenue leakage estimated?",
    answer:
      "If your data includes a refund_amount column, ReturnIQ uses actual refund values for precise financial analytics. If not, revenue leakage is estimated using negative sentiment count multiplied by the average order value (from your data or a $45 default). The dashboard clearly labels whether financial metrics are 'Actual' or 'Estimated'.",
  },
  {
    category: "Analytics",
    question: "Why are repeated complaints preserved?",
    answer:
      "ReturnIQ treats every uploaded review as a separate customer event. If 100 customers say 'battery drains quickly', that counts as 100 complaints — not 1. Complaint frequency drives issue severity scoring, anomaly detection, SKU risk assessment, and revenue leakage estimation. Deduplication would silently destroy operational intelligence.",
  },
  {
    category: "Analytics",
    question: "Does ReturnIQ remove duplicate reviews?",
    answer:
      "No. Repeated reviews are preserved because they represent separate customer experiences. The only scenario where deduplication would apply is if true unique identifiers (like order_id or transaction_id) confirm the exact same transaction was uploaded twice — which is not currently enforced.",
  },
  {
    category: "Analytics",
    question: "What if my data is missing optional columns?",
    answer:
      "ReturnIQ adapts intelligently. Without refund_amount, revenue analytics show estimated values. Without a date column, trends are approximated from row ordering. Without return_reason, the system relies on AI-extracted categories. The dashboard clearly communicates any limitations.",
  },
];

const categories = Array.from(new Set(faqs.map((f) => f.category)));

function FAQItem({ faq }: { faq: FAQ }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border transition-all duration-200",
        isOpen
          ? "border-brand-100 bg-brand-50/20 shadow-sm"
          : "border-gray-200/60 bg-white hover:border-gray-300/80"
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-5 text-left"
      >
        <span className="text-sm font-semibold text-gray-900 pr-4">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-colors",
              isOpen ? "text-brand-500" : "text-gray-400"
            )}
          />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = searchQuery.trim()
    ? faqs.filter(
        (f) =>
          f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs;

  return (
    <div className="min-h-screen bg-gray-50/40">
      <TopNavbar title="FAQs" subtitle="Help center" />

      <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 border border-brand-100">
            <HelpCircle className="h-6 w-6 text-brand-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-gray-500">
            Everything you need to know about ReturnIQ
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100 transition-all"
            />
          </div>
        </motion.div>

        {/* FAQ Groups */}
        {searchQuery.trim() ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            {filtered.length === 0 ? (
              <p className="text-center text-sm text-gray-400 py-8">
                No matching questions found.
              </p>
            ) : (
              filtered.map((faq) => <FAQItem key={faq.question} faq={faq} />)
            )}
          </motion.div>
        ) : (
          categories.map((category, catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.1, duration: 0.4 }}
              className="space-y-3"
            >
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1">
                {category}
              </h2>
              <div className="space-y-2.5">
                {faqs
                  .filter((f) => f.category === category)
                  .map((faq) => (
                    <FAQItem key={faq.question} faq={faq} />
                  ))}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
