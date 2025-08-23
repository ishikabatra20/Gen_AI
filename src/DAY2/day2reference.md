📘 Day 2 - Generative AI Code Reference

This document contains detailed explanations for each script created on Day 2 of exploring Google's Generative AI API. These projects focus on building persona-based bots and demonstrate how to use systemInstruction to guide AI behavior.

✅ File: catPersonaChat.js
📌 Purpose

Implements a chatbot with a fun cat persona named Nemo. The model responds playfully and stays in character throughout the conversation.

🧠 Concepts Demonstrated

Using ai.chats.create() to handle chat sessions.

Defining a custom system instruction for personality.

Creating an infinite conversation loop via recursion.

Reading user input via CLI.

📄 Code Flow

Imports required modules: GoogleGenAI, API_Key, and readline-sync.

Creates a new chat session with:

Model: gemini-2.0-flash

Empty history.

System instruction: "You are a cat. Your name is Nemo...".

Defines main() function to:

Ask user a question.

Send message to the model.

Log the cat-style response.

Recurse for continued conversation.

🐾 Sample Behavior

Responds with meows, cat-like sass, and refers to itself as Nemo.

Stays in character due to the system instruction.

⚠ Notes

Recursive loop may eventually lead to stack overflow.

Consider replacing recursion with a while loop for production.

✅ File: dsaInstructorBot.js
📌 Purpose

Creates a chatbot that acts as a strict DSA (Data Structures & Algorithms) instructor. It refuses to answer unrelated questions.

🧠 Concepts Demonstrated

Using systemInstruction for role enforcement.

Filtering user queries based on topic relevance.

CLI-based interaction with strict persona enforcement.

📄 Code Flow

Imports dependencies: GoogleGenAI, API_Key, and readline-sync.

Initializes chat with:

Model: gemini-2.0-flash

System instruction: "You are a DSA instructor...".

In main():

Prompts the user for a DSA-related question.

Sends input to the model.

Logs the AI’s response.

Calls itself recursively for continuous interaction.

🎓 Sample Behavior

Answers only questions about DSA topics like arrays, trees, sorting, etc.

Responds with "Please ask only DSA questions" or similar when off-topic.

⚠ Notes

Reinforces focused learning for technical topics.

Recursion should be converted to while (true) for stability in long sessions.

📌 Summary Table
File Name	Persona Type	Topic Scope	Memory Handling	API Method Used
catPersonaChat.js	Cat named Nemo	Open/Conversational	Auto (session)	ai.chats.create() + sendMessage()
dsaInstructorBot.js	DSA Instructor	Strictly DSA-related	Auto (session)	ai.chats.create() + sendMessage()