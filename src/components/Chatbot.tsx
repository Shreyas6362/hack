import React, { useEffect, useRef, useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Settings2, MessageSquare, X, Save } from "lucide-react";

const speak = (text: string) => {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 1.0; u.pitch = 1.0;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
};

const Chatbot: React.FC = () => {
  const { grokApiKey, voiceEnabled, language, setGrokApiKey } = useSettings();
  const [open, setOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(grokApiKey || "");
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<{ role: "user" | "assistant"; text: string }[]>([
    { role: "assistant", text: "Namaste! I'm your farming copilot. Ask about yields, rotations, irrigation, or pests." },
  ]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

    // Function to send message to the API
  const sendMessageToAPI = async (message: string) => {
    console.log('Sending message to API:', message);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              content: message,
            },
          ],
        }),
        credentials: 'include',
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
          console.error('API Error:', errorData);
        } catch (e) {
          console.error('Failed to parse error response:', e);
          errorData = { details: 'Invalid server response' };
        }
        throw new Error(errorData.details || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      console.log('API Response:', data);
      return data.message?.content || 'No response content';
      
    } catch (error) {
      console.error('Error in sendMessageToAPI:', {
        error,
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
      });
      return `I'm sorry, I'm having trouble connecting to the AI service. ${error instanceof Error ? error.message : 'Please try again later.'}`;
    }
  };

  const send = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setMsgs((m) => [...m, { role: "user", text }]);
    
    try {
      setBusy(true);
      
      // Send message to the API and get response
      const reply = await sendMessageToAPI(text);
      
      setMsgs((m) => [...m, { role: "assistant", text: reply }]);
      if (voiceEnabled) speak(reply);
    } catch (e: any) {
      setMsgs((m) => [...m, { role: "assistant", text: `Error: ${e?.message || 'Something went wrong. Please try again.'}` }]);
    } finally {
      setBusy(false);
    }
  };

  // Auto-focus input when chat is opened
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[min(90vw,400px)]">
      {open ? (
        <Card className="rounded-xl border shadow-2xl overflow-hidden flex flex-col h-[500px] bg-white dark:bg-gray-900">
          {/* Header */}
          <div className="bg-green-600 dark:bg-green-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold">
              <MessageSquare className="h-5 w-5" />
              <span>Farmer's Assistant</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                aria-label="settings"
                className="p-1.5 rounded-full hover:bg-green-700 dark:hover:bg-green-800 transition-colors"
                onClick={() => setShowSettings(true)}
              >
                <Settings2 className="h-4 w-4" />
              </button>
              <button
                aria-label="minimize"
                className="p-1.5 rounded-full hover:bg-green-700 dark:hover:bg-green-800 transition-colors"
                onClick={() => setOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages */}
          <div 
            ref={listRef} 
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-800"
          >
            {msgs.map((m, i) => (
              <div 
                key={i} 
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                    m.role === "user" 
                      ? "bg-green-600 text-white rounded-br-none"
                      : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 shadow-sm rounded-bl-none border"
                  }`}
                >
                  <div className="whitespace-pre-line">{m.text}</div>
                  <div className="text-xs mt-1 opacity-70 text-right">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-bl-none px-4 py-2.5 text-gray-800 dark:text-gray-100">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-900">
            <div className="flex items-center gap-2">
              <Input
                ref={inputRef}
                placeholder="Ask about farming..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), send())}
                className="flex-1 rounded-full border-2 border-gray-200 dark:border-gray-700 focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:border-transparent"
                disabled={busy}
              />
              <Button 
                onClick={send} 
                disabled={busy || !input.trim()}
                className="rounded-full h-10 w-10 p-0 flex items-center justify-center bg-green-600 hover:bg-green-700 text-white"
              >
                {busy ? (
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                )}
              </Button>
            </div>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
              Ask about crops, soil, irrigation, or pests
            </p>
          </div>
            
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="bg-green-600 dark:bg-green-700 text-white p-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold">Settings</h3>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="p-1 rounded-full hover:bg-green-700 dark:hover:bg-green-800 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    API Configuration
                  </label>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Grok API Key
                      </label>
                      <div className="flex space-x-2">
                        <Input
                          type="password"
                          value={apiKeyInput}
                          onChange={(e) => setApiKeyInput(e.target.value)}
                          placeholder="Enter your Grok API key (starts with xai-)"
                          className="flex-1"
                        />
                      </div>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Currently using mock responses. For full functionality, add a valid Grok API key.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-end space-x-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowSettings(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => {
                        setGrokApiKey(apiKeyInput.trim() || undefined);
                        setShowSettings(false);
                      }}
                      disabled={!apiKeyInput.trim()}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Save className="h-4 w-4 mr-2" /> Save Settings
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
          </Card>
        ) : (
          <button
            onClick={() => setOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-all hover:scale-105"
            aria-label="Open chat"
          >
            <MessageSquare className="h-6 w-6" />
          </button>
        )}
    </div>
  );
};

export default Chatbot;
