import { GoogleGenAI } from "@google/genai";
import { API_Key } from "../../config/constants.js";
import readlineSync from "readline-sync";


const ai = new GoogleGenAI({ apiKey: API_Key });
const History = [];
async function Chatting(userProblems) {
  History.push({
    role: "user",
    parts: [{ text: userProblems }],
  });
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: History,
  });

 History.push({
    role: "model",
    parts: [{ text: response.text }],
  });
  console.log("\n");
  console.log(response.text);
}

async function main() {
  const userProblems = readlineSync.question("Ask me anything........");
 await Chatting(userProblems);
  main();
}

main();
