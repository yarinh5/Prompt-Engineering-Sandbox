export interface Prompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  category?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  version?: number;
}

export interface Execution {
  id: string;
  promptId: string;
  input: string;
  response: {
    content: string;
    usage: {
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
    };
    model: string;
    temperature: number;
  };
  model: string;
  temperature: number;
  maxTokens: number;
  timestamp: string;
}

export interface Evaluation {
  id: string;
  promptId: string;
  score: number;
  feedback: string;
  criteria: string[];
  timestamp: string;
}

export interface ModelConfig {
  name: string;
  displayName: string;
  maxTokens: number;
  temperature: {
    min: number;
    max: number;
    default: number;
  };
  description: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  content: string;
  variables: string[];
  category: string;
  description: string;
}
