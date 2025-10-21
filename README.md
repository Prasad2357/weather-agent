# ⛈️ Weather Agent 🤖

An AI assistant that uses a simple tool to fetch weather details for specific cities, demonstrating an Agentic workflow (Plan, Action, Observation, Output).

## 🚀 Overview

This project implements a conversational AI agent that can process a user's request, plan its steps, execute a pre-defined local function (tool) to get information, and then use that information to generate a final output.

The agent uses a **System Prompt** to strictly enforce an Agentic State machine: `START` -> `PLAN` -> `ACTION` -> `OBSERVATION` -> `OUTPUT`.

## 🛠️ Prerequisites

Before running the agent, you need to have the following installed and set up:

1.  **Node.js**: A JavaScript runtime environment.
2.  **Ollama**: The agent is configured to use a locally running Large Language Model (LLM) via Ollama.
3.  **An LLM Model**: A model like `mistral:7b` must be pulled and running in Ollama.

### Ollama Setup

1.  Ensure Ollama is running on your machine (usually at `http://localhost:11434`).
2.  Pull the required model:
    ```bash
    ollama pull mistral:7b
    ```

## ⚙️ Installation

1.  **Clone the repository** (if applicable) or create the project folder.
2.  **Install dependencies** using npm:

    ```bash
    npm install
    ```
    This will install the `openai` and `readline-sync` packages, which are required for the LLM API calls and user input, respectively.

## 🏃 Usage

Run the agent from your terminal:

```bash
node index.js
```

The agent will prompt you for input:

```bash
>>
```


### Example Conversation

Below is an example of the Agentic State machine in action when a user asks a complex question.

| User Input | Agent Output (Simplified) |
| :--- | :--- |
| `What is the sum of weather of Mumbai and Pune?` | **START:** User prompt received. |
| | **PLAN:** I will call the `getWeatherDetails` function for Mumbai. |
| | **ACTION:** `{"type": "action", "function": "getWeatherDetails", "input": "Mumbai"}` |
| | **OBSERVATION:** `{"type": "observation", "observation": "38°C"}` |
| | **PLAN:** I will call the `getWeatherDetails` function for Pune. |
| | **ACTION:** `{"type": "action", "function": "getWeatherDetails", "input": "Pune"}` |
| | **OBSERVATION:** `{"type": "observation", "observation": "27°C"}` |
| | **OUTPUT:** `The sum of weather of Mumbai and Pune is 65°C` |