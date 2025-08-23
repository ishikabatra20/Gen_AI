# 📘 Day 1 - Generative AI Code Reference

This document contains explanations for each script written during Day 1 of exploring Google's Generative AI API. It helps revisit what each file does, how it works, and why it's useful.

---

## ✅ File: `basicChat.js` 

### 📌 Purpose
Simulates a predefined back-and-forth conversation with Gemini using the `generateContent` method and hardcoded chat history.

### 🧠 Concepts Demonstrated
- Using `GoogleGenAI` with an API key.
- Making a static request to `generateContent()`.
- Structuring messages with roles (`user`, `model`).
- Handling and logging response.

### 📄 Code Flow
1. Imports `GoogleGenAI`, `readline-sync`, and `API_Key`.
2. Creates a new AI instance.
3. Defines a **static conversation** with multiple turns.
4. Sends the message sequence to the model.
5. Logs the model’s latest response to the console.

### ⚠ Notes
- This file **does not accept user input**.
- It simulates a multi-turn conversation as if you're playing both roles manually.

---

## ✅ File: `chatWithMemory.js` 

### 📌 Purpose
Creates a command-line chatbot where each user question and model response is stored in an array (`History`) to simulate memory over multiple turns.

### 🧠 Concepts Demonstrated
- Accepting real-time user input with `readline-sync`.
- Persisting conversation history manually.
- Looping the chat with recursion.

### 📄 Code Flow
1. Imports dependencies and initializes the Gemini API.
2. Declares an empty `History` array.
3. Defines a `Chatting()` function that:
   - Adds user input to history.
   - Sends the entire history to the model.
   - Logs and stores the model's reply.
4. Defines `main()` to:
   - Continuously ask the user for input.
   - Call the `Chatting()` function.
   - Recurse to loop the conversation.

### ⚠ Notes
- Recursion is used to loop `main()`, which can lead to a **stack overflow** after many iterations.
- More realistic for real-world conversations than `basicChat.js`.

---

## ✅ File: `chatUsingSession.js`

### 📌 Purpose
Uses `ai.chats.create()` to manage session and history internally via the SDK. Simplifies state handling.

### 🧠 Concepts Demonstrated
- Creating a chat session using `ai.chats.create()`.
- Relying on internal memory/state (no manual history tracking).
- Easier implementation for continuous conversations.

### 📄 Code Flow
1. Creates a new chat session using `ai.chats.create()` with an empty history.
2. Uses `readline-sync` to get user input.
3. Sends user message with `chat.sendMessage()`.
4. Logs the response.
5. Loops the conversation using recursion.

### ⚠ Notes
- Less control than manual history (e.g., can't inspect or modify memory directly).
- Great for prototyping chat UIs or simple bots.

---

## 📌 Summary Table

| File Name            | Input Type        | Memory Handling       | API Method Used            |
|---------------------|-------------------|------------------------|----------------------------|
| `basicChat.js`       | None (predefined) | Manual (hardcoded)     | `generateContent()`        |
| `chatWithMemory.js`  | CLI (user input)  | Manual (custom array)  | `generateContent()`        |
| `chatUsingSession.js`| CLI (user input)  | Auto (session-managed) | `ai.chats.create()` + `sendMessage()` |

---

## 🛠 Suggestions for Future Improvements

- Replace recursive loops with a `while (true)` loop for long-running chats.
- Use `.env` for managing secrets like `API_Key`.
- Explore streaming responses if SDK supports it.
- Try different models (e.g., `gemini-1.5-pro`).

---

Happy coding and keep exploring! 🚀
