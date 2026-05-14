"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, X, CloudUpload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isAcceptedFileType, ACCEPTED_FILE_TYPES } from "@/lib/api";

interface UploadZoneProps {
  onUpload: (file: File) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (isAcceptedFileType(file.name)) {
        setSelectedFile(file);
      }
    }
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        setSelectedFile(files[0]);
      }
    },
    []
  );

  const handleSubmit = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <motion.div
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        whileHover={{ scale: 1.003 }}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-14 transition-all duration-300 cursor-pointer",
          isDragging
            ? "border-brand-400 bg-brand-50/50"
            : "border-gray-200 hover:border-gray-300 bg-white"
        )}
      >
        <input
          type="file"
          accept={ACCEPTED_FILE_TYPES.join(",")}
          onChange={handleFileSelect}
          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
        />

        <motion.div
          animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
          className={cn(
            "mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-all",
            isDragging
              ? "bg-brand-50 border border-brand-200 shadow-md shadow-brand-100"
              : "bg-gray-50 border border-gray-100"
          )}
        >
          <CloudUpload
            className={cn(
              "h-7 w-7 transition-colors",
              isDragging ? "text-brand-500" : "text-gray-400"
            )}
          />
        </motion.div>

        <p className="text-sm font-semibold text-gray-900 mb-1">
          {isDragging ? "Drop your file here" : "Drag & drop your data file"}
        </p>
        <p className="text-xs text-gray-400 mb-4">or click anywhere to browse</p>
        <div className="flex items-center gap-3 text-[11px] text-gray-400">
          <span className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100">.csv</span>
          <span className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100">.xlsx</span>
          <span className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100">.xls</span>
        </div>
      </motion.div>

      {/* Selected File */}
      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between rounded-2xl border border-brand-100 bg-brand-50/30 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 border border-brand-200">
              <FileSpreadsheet className="h-5 w-5 text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {selectedFile.name}
              </p>
              <p className="text-[11px] text-gray-400">
                {(selectedFile.size / 1024).toFixed(1)} KB — Ready to analyze
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleSubmit} className="gap-2">
              <Upload className="h-3.5 w-3.5" />
              Analyze with AI
            </Button>
            <button
              onClick={() => setSelectedFile(null)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
