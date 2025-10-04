import { useState, useEffect } from "react";
import { promptsApi } from "@/lib/api";
import { Prompt } from "@/types";
import toast from "react-hot-toast";

export const usePrompts = () => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPrompts = async () => {
    try {
      setLoading(true);
      const data = await promptsApi.getAll();
      setPrompts(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch prompts");
      toast.error("Failed to fetch prompts");
    } finally {
      setLoading(false);
    }
  };

  const createPrompt = async (prompt: Omit<Prompt, "id" | "createdAt" | "updatedAt">) => {
    try {
      const newPrompt = await promptsApi.create(prompt);
      setPrompts(prev => [...prev, newPrompt]);
      toast.success("Prompt created successfully");
      return newPrompt;
    } catch (err) {
      toast.error("Failed to create prompt");
      throw err;
    }
  };

  const updatePrompt = async (id: string, prompt: Partial<Prompt>) => {
    try {
      const updatedPrompt = await promptsApi.update(id, prompt);
      setPrompts(prev => prev.map(p => p.id === id ? updatedPrompt : p));
      toast.success("Prompt updated successfully");
      return updatedPrompt;
    } catch (err) {
      toast.error("Failed to update prompt");
      throw err;
    }
  };

  const deletePrompt = async (id: string) => {
    try {
      await promptsApi.delete(id);
      setPrompts(prev => prev.filter(p => p.id !== id));
      toast.success("Prompt deleted successfully");
    } catch (err) {
      toast.error("Failed to delete prompt");
      throw err;
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  return {
    prompts,
    loading,
    error,
    fetchPrompts,
    createPrompt,
    updatePrompt,
    deletePrompt,
  };
};
