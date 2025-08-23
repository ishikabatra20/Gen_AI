# 🤖 GENAI Learning Project

This is a beginner-friendly project where I’m learning how to interact with Google's Generative AI models using JavaScript. It includes different ways of chatting with the model using the `@google/genai` library.

---

## 📁 Project Structure



GENAI/
│
├── src/
│   ├── day1/
│   │   ├── basicChat.js              # Predefined static conversation
│   │   ├── chatWithMemory.js         # User-interactive chat with memory (custom History array)
│   │   ├── chatUsingSession.js       # Uses ai.chats.create() for session-based chat
│   │
│   ├── day2/
│   │   ├── catPersonaChat.js         # Chat with a cat persona named Nemo
│   │   ├── dsaInstructorBot.js       # DSA-specific instructor persona
│   │
│   ├── day3/
│   │   ├── AiAgent.js                # AI agent logic
│
├── config/
│   └── constants.js                  # API key and other config values
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

