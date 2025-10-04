"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Cpu, Zap, Copy, ThumbsUp, ThumbsDown } from "lucide-react";
import { Execution } from "@/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import toast from "react-hot-toast";

interface ExecutionResultsProps {
  executions: Execution[];
  onRate?: (executionId: string, rating: "positive" | "negative") => void;
}

export const ExecutionResults: React.FC<ExecutionResultsProps> = ({
  executions,
  onRate,
}) => {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Response copied to clipboard");
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatTokens = (tokens: number) => {
    return tokens.toLocaleString();
  };

  if (executions.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50 rounded-2xl">
        <div className="text-center">
          <Zap className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Executions Yet</h3>
          <p className="text-gray-500">Execute a prompt to see results here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white rounded-2xl shadow-soft border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Execution Results</h2>
        <p className="text-gray-500 mt-1">{executions.length} execution(s)</p>
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto">
        {executions.map((execution, index) => (
          <motion.div
            key={execution.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border-b border-gray-200 last:border-b-0"
          >
            <div className="p-6">
              {/* Execution Info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{formatTimestamp(execution.timestamp)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Cpu size={16} />
                    <span>{execution.model}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Zap size={16} />
                    <span>T: {execution.temperature}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopy(execution.response.content)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Copy size={16} />
                  </button>
                  {onRate && (
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => onRate(execution.id, "positive")}
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <ThumbsUp size={16} />
                      </button>
                      <button
                        onClick={() => onRate(execution.id, "negative")}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <ThumbsDown size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Input */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Input:</h4>
                <div className="p-3 bg-gray-50 rounded-lg border">
                  <p className="text-sm text-gray-900">{execution.input}</p>
                </div>
              </div>

              {/* Response */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Response:</h4>
                <div className="p-4 bg-gray-50 rounded-lg border">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    className="prose prose-sm max-w-none"
                  >
                    {execution.response.content}
                  </ReactMarkdown>
                </div>
              </div>

              {/* Usage Stats */}
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium text-blue-900">
                    {formatTokens(execution.response.usage.promptTokens)}
                  </div>
                  <div className="text-blue-600">Prompt Tokens</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="font-medium text-green-900">
                    {formatTokens(execution.response.usage.completionTokens)}
                  </div>
                  <div className="text-green-600">Completion Tokens</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="font-medium text-purple-900">
                    {formatTokens(execution.response.usage.totalTokens)}
                  </div>
                  <div className="text-purple-600">Total Tokens</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
