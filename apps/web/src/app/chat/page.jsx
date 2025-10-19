import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  Home,
  MessageSquare,
  User,
  Briefcase,
  Target,
  FileText,
  TrendingUp,
  Settings,
  Crown,
  Send,
  Paperclip,
  Mic,
  MoreHorizontal,
  Bot,
  User as UserIcon,
  Menu,
  X,
} from "lucide-react";
import useHandleStreamResponse from "@/utils/useHandleStreamResponse";

export default function ChatPage() {
  const [activeNav, setActiveNav] = useState("AI Coach Chat");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm your AI Career Coach. I'm here to help you navigate your career journey, whether you're looking for a new job, want to improve your skills, or need guidance on career transitions. How can I assist you today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  const handleFinish = useCallback((message) => {
    setMessages(prev => [...prev, { 
      id: Date.now() + 1, 
      role: 'assistant', 
      content: message,
      timestamp: new Date().toISOString()
    }]);
    setStreamingMessage('');
    setIsLoading(false);
  }, []);

  const handleStreamResponse = useHandleStreamResponse({ 
    onChunk: setStreamingMessage, 
    onFinish: handleFinish 
  });

  const navItems = [
    { icon: Home, label: "Dashboard", id: "dashboard", href: "/" },
    { icon: MessageSquare, label: "AI Coach Chat", id: "chat", href: "/chat" },
    { icon: User, label: "Career Assessment", id: "assessment", href: "/assessment" },
    { icon: Briefcase, label: "Job Search", id: "jobs", href: "/jobs" },
    { icon: Target, label: "Interview Prep", id: "interview", href: "/interview" },
    { icon: FileText, label: "Resume Builder", id: "resume", href: "/resume" },
    { icon: TrendingUp, label: "Progress Tracker", id: "progress", href: "/progress" },
  ];

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: message.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: "You are an expert AI Career Coach. You provide personalized career guidance, job search advice, interview preparation, resume optimization, skill development recommendations, and career transition support. Always be encouraging, professional, and provide actionable advice. Ask follow-up questions when needed to better understand the user's situation and goals."
            },
            ...messages.map(msg => ({ role: msg.role, content: msg.content })),
            { role: "user", content: userMessage.content }
          ],
          stream: true,
        }),
      });
      handleStreamResponse(response);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: "assistant", 
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toISOString()
      }]);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedPrompts = [
    "Help me optimize my resume for tech jobs",
    "What skills should I develop for a career in data science?",
    "How can I prepare for a software engineering interview?",
    "I want to transition from marketing to product management",
    "What are the current salary trends for my role?",
    "How do I negotiate a better job offer?"
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] font-inter">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white dark:bg-[#121212] border-b border-[#EDEDED] dark:border-[#333333] z-50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="mr-3 p-1 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] active:bg-[#F1F1F1] dark:active:bg-[#333333] rounded-2xl transition-colors"
            >
              <Menu size={24} className="text-[#1E1E1E] dark:text-white" />
            </button>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-2">
                <Target size={16} className="text-white" />
              </div>
              <span className="text-lg font-bold text-[#1E1E1E] dark:text-white">
                CareerAI
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] rounded-2xl transition-colors">
              <MoreHorizontal size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-[#121212] border-r border-[#EDEDED] dark:border-[#333333] transition-all duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 w-60`}
      >
        <div className="p-6 pt-8 h-full flex flex-col">
          {/* Mobile Close Button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-1 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] active:bg-[#F1F1F1] dark:active:bg-[#333333] rounded-2xl transition-colors"
          >
            <X size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
          </button>

          {/* Brand */}
          <div className="flex items-center mb-8">
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] flex items-center justify-center mr-3">
              <Target size={16} className="text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-[#1E1E1E] dark:text-white">
                CareerAI
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center px-4 py-3 rounded-2xl text-left transition-all duration-200 ${
                    isActive
                      ? "bg-[#F1F1F1] dark:bg-[#262626] text-[#1E1E1E] dark:text-white font-bold"
                      : "text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626]"
                  }`}
                >
                  <Icon
                    size={18}
                    className={`mr-3 ${isActive ? "text-[#1E1E1E] dark:text-white" : "text-[#A8ADB4] dark:text-[#70757F]"}`}
                  />
                  <span className="text-sm">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Bottom section */}
          <div className="space-y-2 pt-6 border-t border-[#EDEDED] dark:border-[#333333]">
            <button className="w-full flex items-center px-4 py-3 text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626] rounded-2xl transition-colors">
              <Settings
                size={18}
                className="mr-3 text-[#A8ADB4] dark:text-[#70757F]"
              />
              <span className="text-sm">Settings</span>
            </button>
            <button className="w-full flex items-center px-4 py-3 text-[#F47B20] dark:text-[#FF8C42] hover:bg-[#F7F7F7] dark:hover:bg-[#1E1E1E] active:bg-[#F1F1F1] dark:active:bg-[#262626] rounded-2xl transition-colors">
              <Crown
                size={18}
                className="mr-3 text-[#F47B20] dark:text-[#FF8C42]"
              />
              <span className="text-sm">Upgrade Plan</span>
            </button>

            {/* User Profile */}
            <div className="flex items-center pt-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div className="ml-3 flex-1">
                <div className="text-sm font-bold text-[#1E1E1E] dark:text-white">
                  John Doe
                </div>
                <div className="text-xs text-[#70757F] dark:text-[#A8ADB4]">
                  Software Developer
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-60 pt-20 lg:pt-0 flex flex-col h-screen">
        {/* Header */}
        <div className="px-6 py-6 lg:px-12 lg:py-8 border-b border-[#EDEDED] dark:border-[#333333] bg-white dark:bg-[#121212]">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-[#1E1E1E] dark:text-white mb-1">
                AI Career Coach
              </h1>
              <p className="text-sm lg:text-base text-[#70757F] dark:text-[#A8ADB4]">
                Get personalized career guidance powered by AI
              </p>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <button className="p-3 hover:bg-[#F7F7F7] dark:hover:bg-[#262626] rounded-2xl transition-colors">
                <MoreHorizontal size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 lg:px-12 py-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-4 ${
                  msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-[#219079] to-[#9BC56E]"
                      : "bg-[#F8F9FA] dark:bg-[#262626] border border-[#E2E2E2] dark:border-[#404040]"
                  }`}
                >
                  {msg.role === "user" ? (
                    <UserIcon size={20} className="text-white" />
                  ) : (
                    <Bot size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
                  )}
                </div>
                <div
                  className={`flex-1 ${
                    msg.role === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block max-w-[80%] px-4 py-3 rounded-3xl ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#219079] to-[#9BC56E] text-white"
                        : "bg-[#F8F9FA] dark:bg-[#262626] text-[#1E1E1E] dark:text-white border border-[#E2E2E2] dark:border-[#404040]"
                    }`}
                  >
                    <p className="text-sm lg:text-base leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>
                  <div className="mt-2">
                    <span className="text-xs text-[#70757F] dark:text-[#A8ADB4]">
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Streaming Message */}
            {streamingMessage && (
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#F8F9FA] dark:bg-[#262626] border border-[#E2E2E2] dark:border-[#404040]">
                  <Bot size={20} className="text-[#70757F] dark:text-[#A8ADB4]" />
                </div>
                <div className="flex-1">
                  <div className="inline-block max-w-[80%] px-4 py-3 rounded-3xl bg-[#F8F9FA] dark:bg-[#262626] text-[#1E1E1E] dark:text-white border border-[#E2E2E2] dark:border-[#404040]">
                    <p className="text-sm lg:text-base leading-relaxed whitespace-pre-wrap">
                      {streamingMessage}
                      <span className="inline-block w-2 h-5 bg-[#219079] dark:bg-[#4DD0B1] ml-1 animate-pulse"></span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Suggested Prompts (only show when no messages yet) */}
            {messages.length === 1 && !streamingMessage && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-[#1E1E1E] dark:text-white mb-4">
                  Popular questions to get started:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suggestedPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => setMessage(prompt)}
                      className="text-left p-4 bg-[#F8F9FA] dark:bg-[#262626] border border-[#E2E2E2] dark:border-[#404040] rounded-2xl hover:border-[#D6D6D6] dark:hover:border-[#505050] transition-all duration-200"
                    >
                      <p className="text-sm text-[#1E1E1E] dark:text-white">
                        {prompt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="px-6 lg:px-12 py-6 bg-white dark:bg-[#121212] border-t border-[#EDEDED] dark:border-[#333333]">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#F8F9FA] dark:bg-[#1E1E1E] border border-[#E2E2E2] dark:border-[#333333] rounded-3xl p-4">
              <div className="flex items-end space-x-4">
                <div className="flex-1">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything about your career..."
                    className="w-full resize-none border-none outline-none bg-transparent text-[#1E1E1E] dark:text-white placeholder-[#70757F] dark:placeholder-[#A8ADB4] text-sm lg:text-base"
                    rows={message.split('\n').length || 1}
                    style={{ minHeight: '24px', maxHeight: '120px' }}
                    disabled={isLoading}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="p-3 text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F1F1F1] dark:hover:bg-[#262626] rounded-2xl transition-colors"
                    disabled={isLoading}
                  >
                    <Paperclip size={20} />
                  </button>
                  <button
                    className="p-3 text-[#70757F] dark:text-[#A8ADB4] hover:bg-[#F1F1F1] dark:hover:bg-[#262626] rounded-2xl transition-colors"
                    disabled={isLoading}
                  >
                    <Mic size={20} />
                  </button>
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim() || isLoading}
                    className="p-3 bg-gradient-to-r from-[#219079] to-[#9BC56E] dark:from-[#4DD0B1] dark:to-[#B5D16A] text-white rounded-2xl hover:from-[#1E8169] hover:to-[#8AB05E] dark:hover:from-[#3BC4A3] dark:hover:to-[#A8C75C] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}