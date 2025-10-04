const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs-extra");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Data storage
const dataDir = path.join(__dirname, "data");
const promptsFile = path.join(dataDir, "prompts.json");
const evaluationsFile = path.join(dataDir, "evaluations.json");

// Ensure data directory exists
fs.ensureDirSync(dataDir);

// Initialize data files if they don't exist
if (!fs.existsSync(promptsFile)) {
  fs.writeJsonSync(promptsFile, []);
}
if (!fs.existsSync(evaluationsFile)) {
  fs.writeJsonSync(evaluationsFile, []);
}

// Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Prompt Engineering Sandbox Server is running" });
});

// Prompts CRUD
app.get("/api/prompts", (req, res) => {
  try {
    const prompts = fs.readJsonSync(promptsFile);
    res.json(prompts);
  } catch (error) {
    res.status(500).json({ error: "Failed to read prompts" });
  }
});

app.post("/api/prompts", (req, res) => {
  try {
    const prompts = fs.readJsonSync(promptsFile);
    const newPrompt = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    prompts.push(newPrompt);
    fs.writeJsonSync(promptsFile, prompts, { spaces: 2 });
    res.json(newPrompt);
  } catch (error) {
    res.status(500).json({ error: "Failed to save prompt" });
  }
});

app.put("/api/prompts/:id", (req, res) => {
  try {
    const prompts = fs.readJsonSync(promptsFile);
    const index = prompts.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: "Prompt not found" });
    }
    prompts[index] = {
      ...prompts[index],
      ...req.body,
      updatedAt: new Date().toISOString(),
    };
    fs.writeJsonSync(promptsFile, prompts, { spaces: 2 });
    res.json(prompts[index]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update prompt" });
  }
});

app.delete("/api/prompts/:id", (req, res) => {
  try {
    const prompts = fs.readJsonSync(promptsFile);
    const filteredPrompts = prompts.filter(p => p.id !== req.params.id);
    fs.writeJsonSync(promptsFile, filteredPrompts, { spaces: 2 });
    res.json({ message: "Prompt deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete prompt" });
  }
});

// Execute prompt
app.post("/api/prompts/:id/execute", async (req, res) => {
  try {
    const prompts = fs.readJsonSync(promptsFile);
    const prompt = prompts.find(p => p.id === req.params.id);
    if (!prompt) {
      return res.status(404).json({ error: "Prompt not found" });
    }

    const { model, temperature, maxTokens, input } = req.body;
    
    // Simulate LLM response (replace with actual API call)
    const response = await simulateLLMResponse(prompt.content, input, {
      model: model || "gpt-3.5-turbo",
      temperature: temperature || 0.7,
      maxTokens: maxTokens || 1000,
    });

    // Save execution result
    const execution = {
      id: Date.now().toString(),
      promptId: prompt.id,
      input,
      response,
      model,
      temperature,
      maxTokens,
      timestamp: new Date().toISOString(),
    };

    // Add to evaluations
    const evaluations = fs.readJsonSync(evaluationsFile);
    evaluations.push(execution);
    fs.writeJsonSync(evaluationsFile, evaluations, { spaces: 2 });

    res.json(execution);
  } catch (error) {
    res.status(500).json({ error: "Failed to execute prompt" });
  }
});

// Get execution history
app.get("/api/prompts/:id/executions", (req, res) => {
  try {
    const evaluations = fs.readJsonSync(evaluationsFile);
    const executions = evaluations.filter(e => e.promptId === req.params.id);
    res.json(executions);
  } catch (error) {
    res.status(500).json({ error: "Failed to get executions" });
  }
});

// Evaluations
app.get("/api/evaluations", (req, res) => {
  try {
    const evaluations = fs.readJsonSync(evaluationsFile);
    res.json(evaluations);
  } catch (error) {
    res.status(500).json({ error: "Failed to read evaluations" });
  }
});

// Simulate LLM response (replace with actual API integration)
async function simulateLLMResponse(prompt, input, options) {
  // This is a simulation - replace with actual OpenAI API call
  const responses = [
    "This is a simulated response to your prompt. In a real implementation, this would call the OpenAI API or another LLM service.",
    "The AI model has processed your input and generated this response based on the prompt template.",
    "Here's what the language model would typically respond with given your prompt and input parameters.",
    "This response demonstrates how the prompt engineering sandbox would work with a real LLM integration.",
  ];
  
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  return {
    content: randomResponse,
    usage: {
      promptTokens: Math.floor(prompt.length / 4),
      completionTokens: Math.floor(randomResponse.length / 4),
      totalTokens: Math.floor((prompt.length + randomResponse.length) / 4),
    },
    model: options.model,
    temperature: options.temperature,
  };
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Prompt Engineering Sandbox Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
