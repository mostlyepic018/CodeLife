import React, { useState, useEffect } from "react";
import { Send, Moon, Sun } from "lucide-react";

const API_KEY = "AIzaSyCMf4crSdsr9z8rw6AMhIEtNhkzPp8kf4I"; // Replace with your actual API key
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

interface Message {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface Conversation {
  messages: Message[];
  attemptCount: number;
  currentTopic: string | null;
}

interface ChatbotProps {
  darkMode: boolean;
  onDarkModeToggle: () => void;
}

function Chatbot({ darkMode, onDarkModeToggle }: ChatbotProps) {
  const [conversation, setConversation] = useState<Conversation>(() => {
    // Load saved conversation from localStorage on component mount
    const savedConversation = localStorage.getItem('chatConversation');
    if (savedConversation) {
      const parsed = JSON.parse(savedConversation);
      // Convert string timestamps back to Date objects
      parsed.messages = parsed.messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }));
      return parsed;
    }
    // Default initial state if no saved conversation
    return {
      messages: [
        {
          text: "Hi! I'm your interactive programming assistant. Submit your code and ask a query!",
          isUser: false,
          timestamp: new Date(),
        },
      ],
      attemptCount: 0,
      currentTopic: null,
    };
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<string[]>([]);

  // Save conversation to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('chatConversation', JSON.stringify(conversation));
  }, [conversation]);

  // Function to determine if input is a new topic or a follow-up
  const isNewTopic = (input: string): boolean => {
    // If this is the first message or the input contains code-like structures
    if (conversation.currentTopic === null) return true;
    
    // Check if input contains code-like structures (functions, classes, loops, etc.)
    const codePatterns = [
      /class\s+\w+/i,
      /def\s+\w+/i,
      /function\s+\w+/i,
      /for\s*\(/i,
      /while\s*\(/i,
      /if\s*\(/i,
      /import\s+\w+/i,
      /^\s*\w+\s*=/i,
    ];
    
    // If input contains code patterns and is significantly different from current topic
    if (codePatterns.some(pattern => pattern.test(input)) && input.length > 50) {
      return true;
    }
    
    return false;
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);

    // Determine if this is a new topic or a follow-up
    const newTopic = isNewTopic(input);
    const attemptCount = newTopic ? 1 : conversation.attemptCount + 1;
    const currentTopic = newTopic ? input : conversation.currentTopic;

    // Update messages
    const newMessages = [
      ...conversation.messages,
      { 
        text: `<pre style="white-space: pre-wrap; word-wrap: break-word;">${input}</pre>`, 
        isUser: true, 
        timestamp: new Date() 
      }
    ];

    // Update conversation state
    setConversation({
      messages: newMessages,
      attemptCount: attemptCount,
      currentTopic: currentTopic,
    });

    const updatedHistory = [...conversationHistory, `User: ${input}`];
    setConversationHistory(updatedHistory);

    try {
      // Explicitly track attempt count in the prompt
      const responseType = attemptCount >= 3 ? "solution" : `hint ${attemptCount}/2`;
      
      const prompt = `
        You are an expert programming assistant. Your task is to:
        1. Analyze the user's input: "${input}"
        2. Review the full conversation history: ${JSON.stringify(updatedHistory)}
        3. Detect the programming language (e.g., C, Python, Java, JavaScript) if code is present.
        
        THIS IS ATTEMPT NUMBER ${attemptCount} FOR THE CURRENT TOPIC.
        
        Based on the attempt count:
        ${attemptCount === 1 ? '- This is attempt 1: Provide a concise hint (label as "Hint 1/2").' : ''}
        ${attemptCount === 2 ? '- This is attempt 2: Provide another concise hint (label as "Hint 2/2").' : ''}
        ${attemptCount >= 3 ? '- This is attempt 3 or more: YOU MUST PROVIDE THE FULL SOLUTION (label as "Solution").' : ''}
        
        For hints:
        - Guide the user toward the solution without giving the full answer.
        - Focus on common issues like syntax, execution flow, or output problems.
        
        For solutions:
        - Provide a corrected code example and explain the fix.
        - Be complete and thorough.
        
        Format your response:
        - Start with "Language: [detected language]" if code is present.
        - Follow with "${responseType === "solution" ? "Solution: [solution text]" : `Hint ${attemptCount}/2: [hint text]`}".
        
        Respond only with the formatted response text, nothing else.
      `;

      const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        }),
      });
      

      const result = await response.json();
      console.log("Full API Response:", result);
      console.log("Current attempt count:", attemptCount);

      if (!response.ok || !result.candidates || result.candidates.length === 0) {
        throw new Error(result.error?.message || "Invalid API Response");
      }

      let responseText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Hmm, let's think about this together!";
      
      const formattedResponse = `<pre style="white-space: pre-wrap; word-wrap: break-word;">${responseText.replace(/\n/g, "<br>")}</pre>`;

      setConversation(prev => ({
        ...prev,
        messages: [...prev.messages, { 
          text: formattedResponse, 
          isUser: false, 
          timestamp: new Date() 
        }],
      }));

      setConversationHistory([...updatedHistory, `Assistant: ${responseText}`]);
    } catch (error) {
      console.error("Error fetching response:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
      setConversation(prev => ({
        ...prev,
        messages: [...prev.messages, { 
          text: `Oops! Something went wrong: ${errorMessage}`, 
          isUser: false, 
          timestamp: new Date() 
        }],
      }));
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  // Function to clear chat history
  const clearChat = () => {
    setConversation({
      messages: [
        {
          text: "Hi! I'm your interactive programming assistant. Submit your code and ask a query!",
          isUser: false,
          timestamp: new Date(),
        },
      ],
      attemptCount: 0,
      currentTopic: null,
    });
    setConversationHistory([]);
    localStorage.removeItem('chatConversation');
  };

  return (
    <div className={`flex flex-col h-screen max-w-full w-full mx-auto p-4 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Interactive Programming Assistant</h1>
        <div className="flex items-center gap-2">
          <button 
            onClick={clearChat}
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-red-300 hover:bg-gray-600' : 'bg-gray-200 text-red-600 hover:bg-gray-300'}`}
            aria-label="Clear chat"
          >
            Clear Chat
          </button>
          <button 
            onClick={onDarkModeToggle}
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>Submit your code and let's learn together!</p>
      <div className="flex-1 overflow-y-auto mb-4">
        {conversation.messages.map((message, index) => (
          <div key={index} className={`flex ${message.isUser ? "justify-end" : "justify-start"} mb-4`}>
            <div className={`max-w-[70%] rounded-2xl p-4 ${
              message.isUser 
                ? "bg-indigo-600 text-white" 
                : darkMode 
                  ? "bg-gray-800 text-gray-100 shadow-md" 
                  : "bg-white text-gray-800 shadow-sm"
            }`}>
              <div 
                className="break-words" 
                style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }} 
                dangerouslySetInnerHTML={{ __html: message.text }}
              />
              <div className={`text-xs mt-2 ${
                message.isUser 
                  ? "text-indigo-200" 
                  : darkMode 
                    ? "text-gray-400" 
                    : "text-gray-500"
              }`}>
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        {conversation.attemptCount > 0 && (
          <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2 ml-2`}>
            Current topic attempt: {conversation.attemptCount}
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Submit your code and ask a query..."
          className={`flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent h-16 resize-none ${
            darkMode ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-800 border-gray-300'
          }`}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className={`bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition-colors flex items-center gap-2 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Thinking..." : "Send"}
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

export default Chatbot;