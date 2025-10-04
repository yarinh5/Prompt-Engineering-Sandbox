import { useState, useEffect } from "react";
import { promptsApi } from "@/lib/api";
import { Execution } from "@/types";
import toast from "react-hot-toast";

export const useExecutions = (promptId: string) => {
  const [executions, setExecutions] = useState<Execution[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExecutions = async () => {
    if (!promptId) return;
    
    try {
      setLoading(true);
      const data = await promptsApi.getExecutions(promptId);
      setExecutions(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch executions");
      toast.error("Failed to fetch executions");
    } finally {
      setLoading(false);
    }
  };

  const executePrompt = async (
    input: string,
    model: string = "gpt-3.5-turbo",
    temperature: number = 0.7,
    maxTokens: number = 1000
  ) => {
    try {
      setLoading(true);
      const execution = await promptsApi.execute(promptId, input, model, temperature, maxTokens);
      setExecutions(prev => [execution, ...prev]);
      toast.success("Prompt executed successfully");
      return execution;
    } catch (err) {
      toast.error("Failed to execute prompt");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExecutions();
  }, [promptId]);

  return {
    executions,
    loading,
    error,
    fetchExecutions,
    executePrompt,
  };
};
