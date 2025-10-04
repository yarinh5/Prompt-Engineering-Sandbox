"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, BarChart3, Settings, Play } from "lucide-react";
import { PromptList } from "@/components/PromptList";
import { PromptEditor } from "@/components/PromptEditor";
import { ExecutionResults } from "@/components/ExecutionResults";
import { NewPromptModal } from "@/components/NewPromptModal";
import { usePrompts } from "@/hooks/usePrompts";
import { useExecutions } from "@/hooks/useExecutions";
import { Prompt, Execution } from "@/types";
import { healthCheck } from "@/lib/api";
import toast from "react-hot-toast";

export default function Home() {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [showNewPromptModal, setShowNewPromptModal] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [serverStatus, setServerStatus] = useState<"checking" | "online" | "offline">("checking");

  const {
    prompts,
    loading: promptsLoading,
    createPrompt,
    updatePrompt,
    deletePrompt,
  } = usePrompts();

  const {
    executions,
    loading: executionsLoading,
    executePrompt,
  } = useExecutions(selectedPrompt?.id || "");

  // Check server status
  useEffect(() => {
    const checkServer = async () => {
      try {
        await healthCheck();
        setServerStatus("online");
      } catch (error) {
        setServerStatus("offline");
        toast.error("Server is offline. Please start the backend server.");
      }
    };

    checkServer();
    const interval = setInterval(checkServer, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const handleSelectPrompt = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
  };

  const handleCreatePrompt = async (promptData: Omit<Prompt, "id" | "createdAt" | "updatedAt">) => {
    try {
      const newPrompt = await createPrompt(promptData);
      setSelectedPrompt(newPrompt);
      setShowNewPromptModal(false);
    } catch (error) {
      // Error is handled in the hook
    }
  };

  const handleUpdatePrompt = async (promptData: Partial<Prompt>) => {
    if (!selectedPrompt) return;
    
    try {
      const updatedPrompt = await updatePrompt(selectedPrompt.id, promptData);
      setSelectedPrompt(updatedPrompt);
    } catch (error) {
      // Error is handled in the hook
    }
  };

  const handleDeletePrompt = async (id: string) => {
    try {
      await deletePrompt(id);
      if (selectedPrompt?.id === id) {
        setSelectedPrompt(null);
      }
    } catch (error) {
      // Error is handled in the hook
    }
  };

  const handleExecutePrompt = async (
    input: string,
    model: string,
    temperature: number,
    maxTokens: number
  ) => {
    if (!selectedPrompt) return;

    try {
      setIsExecuting(true);
      await executePrompt(input, model, temperature, maxTokens);
    } catch (error) {
      // Error is handled in the hook
    } finally {
      setIsExecuting(false);
    }
  };

  const handleRateExecution = (executionId: string, rating: "positive" | "negative") => {
    // TODO: Implement rating system
    toast.success(`Rated execution as ${rating}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-soft border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Prompt Engineering Sandbox</h1>
                <p className="text-sm text-gray-500">Experiment, test, and optimize your prompts</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  serverStatus === "online" ? "bg-green-500" : 
                  serverStatus === "offline" ? "bg-red-500" : "bg-yellow-500"
                }`} />
                <span className="text-sm text-gray-600">
                  {serverStatus === "online" ? "Server Online" : 
                   serverStatus === "offline" ? "Server Offline" : "Checking..."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-12rem)]">
          {/* Left Panel - Prompts List */}
          <div className="lg:col-span-1">
            <PromptList
              prompts={prompts}
              loading={promptsLoading}
              onSelectPrompt={handleSelectPrompt}
              onDeletePrompt={handleDeletePrompt}
              onCreatePrompt={() => setShowNewPromptModal(true)}
            />
          </div>

          {/* Right Panel - Editor and Results */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-8">
            {selectedPrompt ? (
              <>
                {/* Prompt Editor */}
                <div className="h-1/2">
                  <PromptEditor
                    prompt={selectedPrompt}
                    onSave={handleUpdatePrompt}
                    onExecute={handleExecutePrompt}
                    isExecuting={isExecuting}
                  />
                </div>

                {/* Execution Results */}
                <div className="h-1/2">
                  <ExecutionResults
                    executions={executions}
                    onRate={handleRateExecution}
                  />
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center bg-white rounded-2xl shadow-soft border border-gray-200">
                <div className="text-center">
                  <Play className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Select a Prompt</h3>
                  <p className="text-gray-500 mb-6">Choose a prompt from the list to start editing and testing</p>
                  <button
                    onClick={() => setShowNewPromptModal(true)}
                    className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Create Your First Prompt
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* New Prompt Modal */}
      <NewPromptModal
        isOpen={showNewPromptModal}
        onClose={() => setShowNewPromptModal(false)}
        onCreate={handleCreatePrompt}
      />
    </div>
  );
}
