import { useEffect, useRef, useState } from "react";

import {
  Bot,
  MessageCircle,
  Send,
  Trash2,
  X,
} from "lucide-react";

import "./Chatbot.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:3001";

const WELCOME_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm your AI assistant. How can I help you today?",
};

const QUICK_QUESTIONS = [
  "What services do you offer?",
  "How much does it cost?",
  "How can I contact you?",
];

function loadMessages() {
  try {
    const saved = localStorage.getItem(
      "website-chat-history"
    );

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    }
  } catch {
    // Start a new chat if saved data is invalid
  }

  return [WELCOME_MESSAGE];
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] =
    useState(loadMessages);

  const [input, setInput] = useState("");

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  const inputRef = useRef(null);

  // Save conversation on this device
  useEffect(() => {
    try {
      localStorage.setItem(
        "website-chat-history",
        JSON.stringify(messages)
      );
    } catch {
      // Chat can still work without local storage
    }
  }, [messages]);

  // Automatically scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  // Focus input when chatbot opens
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  async function sendMessage(text) {
    const userMessage = text.trim();

    if (!userMessage || isLoading) {
      return;
    }

    if (userMessage.length > 2000) {
      setError("Please enter a shorter message.");
      return;
    }

    const newMessage = {
      role: "user",
      content: userMessage,
    };

    const updatedMessages = [
      ...messages,
      newMessage,
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,

            // Send recent conversation,
            // excluding the initial greeting.
            history: messages.slice(1).slice(-6),
          }),
          signal: AbortSignal.timeout(125000),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      const assistantMessage = {
        role: "assistant",
        content: data.reply,
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    sendMessage(input);
  }

  function clearConversation() {
    if (isLoading) {
      return;
    }

    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setError("");

    try {
      localStorage.removeItem(
        "website-chat-history"
      );
    } catch {
      // Nothing else required
    }
  }

  return (
    <div className="chatbot-root">
      {isOpen && (
        <section
          className="chat-window"
          aria-label="AI assistant"
        >
          {/* Header */}
          <header className="chat-header">
            <div className="chat-header-info">
              <div className="bot-avatar">
                <Bot size={22} />
              </div>

              <div>
                <h2>Nexora AI</h2>

                <p>
                  <span className="status-dot" />
                  AI Assistant
                </p>
              </div>
            </div>

            <div className="chat-header-actions">
              <button
                type="button"
                onClick={clearConversation}
                disabled={isLoading}
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <Trash2 size={19} />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                <X size={22} />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div
            className="chat-messages"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                className={`message-row ${message.role}`}
                key={index}
              >
                {message.role === "assistant" && (
                  <div className="message-avatar">
                    <Bot size={17} />
                  </div>
                )}

                <div className="message-bubble">
                  {message.content}
                </div>
              </div>
            ))}

            {/* Quick questions */}
            {messages.length === 1 &&
              !isLoading && (
                <div className="quick-questions">
                  {QUICK_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() =>
                        sendMessage(question)
                      }
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

            {/* Typing animation */}
            {isLoading && (
              <div className="message-row assistant">
                <div className="message-avatar">
                  <Bot size={17} />
                </div>

                <div
                  className="message-bubble typing"
                  aria-label="AI is thinking"
                >
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            {error && (
              <div
                className="chat-error"
                role="alert"
              >
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            className="chat-input-area"
            onSubmit={handleSubmit}
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask me anything..."
              value={input}
              maxLength={2000}
              onChange={(event) =>
                setInput(event.target.value)
              }
              aria-label="Chat message"
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={20} />
            </button>
          </form>

          <footer className="chat-footer">
            AI can make mistakes. Verify important
            information.
          </footer>
        </section>
      )}

      {/* Floating chatbot button */}
      <button
        type="button"
        className="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen ? "Close chatbot" : "Open chatbot"
        }
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={27} />
        ) : (
          <MessageCircle size={27} />
        )}
      </button>
    </div>
  );
}