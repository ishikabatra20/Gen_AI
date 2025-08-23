📘 Day 3 - Generative AI Code Reference

This document provides an in-depth explanation of the AI agent developed on Day 3. The project introduces tool-augmented agents, combining natural language capabilities with programmatic function execution to solve user queries intelligently.

✅ File: AiAgent.js
📌 Purpose

Creates a tool-using AI agent capable of:

Answering general questions using the Gemini model.

Calling external tools (JavaScript functions) when needed:

Summing two numbers.

Checking if a number is prime.

Fetching the current price of a cryptocurrency using a public API.

🧠 Concepts Demonstrated

functionDeclarations with the tools config in Generative AI.

Executing model-suggested functions based on natural language queries.

Maintaining a custom chat history array (History) manually.

Recursively processing user input via command-line interface.

Tool invocation and response chaining.

⚙ Available Tools
Tool Name	Description	Example Usage
sum	Adds two numbers	“What is 20 + 45?”
prime	Checks if a number is prime	“Is 17 a prime number?”
getCryptoPrice	Gets the real-time price of a cryptocurrency	“What’s the price of Bitcoin?”
📄 Code Flow

Imports:

GoogleGenAI – from the official Google GenAI SDK.

readline-sync – for CLI interaction.

API_Key – imported from the config/constants.js.

Tool Declaration:

Defines sum, prime, and getCryptoPrice as async functions.

Wraps them with functionDeclarations containing metadata required by the model.

Agent Logic:

Initializes a manual History array to persist conversation.

Uses ai.models.generateContent() with:

model: "gemini-2.5-flash"

A rich systemInstruction explaining tool access.

Tool declarations in tools.

Function Call Handling:

If the model requests a function call:

Locates the function from availableTools.

Executes it with parsed args.

Pushes both the function call and the result to history.

If no function is called:

The model simply replies with natural text.

CLI Loop:

Asks for user input.

Passes input into runAgent().

Continues recursively for infinite interaction (can be refactored to while(true)).

🤖 Sample Behavior
✅ General Question

"What is the capital of France?"
Model replies: "The capital of France is Paris." (no function call needed)

✅ Tool-Based Questions

"Add 12 and 35"
Triggers: sum({ num1: 12, num2: 35 })
Returns: 47

"Is 29 a prime number?"
Triggers: prime({ num: 29 })
Returns: true

"Price of Ethereum"
Triggers API call to CoinGecko
Returns: Ethereum's current price in USD

⚠ Notes

API call via fetch() uses CoinGecko’s public API — ensure network access.

Recursion in main() may lead to stack overflow for extended use. Replace with a loop for production.

Proper error handling can be added for robustness (e.g., malformed inputs, invalid coin names).

The model autonomously decides when to use tools based on user input.

📌 Summary Table
File Name	Agent Type	Tool Usage	Memory Handling	API Method Used
AiAgent.js	Tool-augmented	sum, prime, getCryptoPrice	Manual (custom array)	ai.models.generateContent() with tools