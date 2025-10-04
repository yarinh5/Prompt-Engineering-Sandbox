import axios from "axios";
import { Prompt, Execution, Evaluation } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Prompts API
export const promptsApi = {
  getAll: async (): Promise<Prompt[]> => {
    const response = await api.get("/prompts");
    return response.data;
  },

  getById: async (id: string): Promise<Prompt> => {
    const response = await api.get(`/prompts/${id}`);
    return response.data;
  },

  create: async (prompt: Omit<Prompt, "id" | "createdAt" | "updatedAt">): Promise<Prompt> => {
    const response = await api.post("/prompts", prompt);
    return response.data;
  },

  update: async (id: string, prompt: Partial<Prompt>): Promise<Prompt> => {
    const response = await api.put(`/prompts/${id}`, prompt);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/prompts/${id}`);
  },

  execute: async (
    id: string,
    input: string,
    model: string = "gpt-3.5-turbo",
    temperature: number = 0.7,
    maxTokens: number = 1000
  ): Promise<Execution> => {
    const response = await api.post(`/prompts/${id}/execute`, {
      input,
      model,
      temperature,
      maxTokens,
    });
    return response.data;
  },

  getExecutions: async (id: string): Promise<Execution[]> => {
    const response = await api.get(`/prompts/${id}/executions`);
    return response.data;
  },
};

// Evaluations API
export const evaluationsApi = {
  getAll: async (): Promise<Evaluation[]> => {
    const response = await api.get("/evaluations");
    return response.data;
  },

  create: async (evaluation: Omit<Evaluation, "id" | "timestamp">): Promise<Evaluation> => {
    const response = await api.post("/evaluations", evaluation);
    return response.data;
  },
};

// Health check
export const healthCheck = async (): Promise<{ status: string; message: string }> => {
  const response = await api.get("/health");
  return response.data;
};
