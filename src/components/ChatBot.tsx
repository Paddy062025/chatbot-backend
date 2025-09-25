import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import Message from './Message';
import ChatInput from './ChatInput';

interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  sender?: string;
}

const ChatBot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hello! How can I assist you today?",
      isBot: true,
      timestamp: new Date(),
      sender: "Support Bot",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const callChatAPI = async (prompt: string): Promise<string> => {
    try {
      console.log('Calling /chat API with prompt:', prompt);
      // const body = {
      //   input_text: {prompt},
      //   session_id: "eaa5cc56-5bec-4505-ac69-7a94f68611f1"
      // };
      //console.log(body)      
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt })
        //body: JSON.stringify(body)
      });

      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`);
      }

      const data = await response.json();
      console.log('API response:', data);
      
      // Assuming the API returns { response: "bot message" }
      return data.response || data.message || "I'm sorry, I couldn't process your request.";
    } catch (error) {
      console.error('Error calling chat API:', error);
      return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
    }
  };

  const handleSendMessage = async (text: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
      sender: "Sarah",
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Call the API
      const botResponse = await callChatAPI(text);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date(),
        sender: "Support Bot",
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error in chat conversation:', error);
      
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, something went wrong. Please try again.",
        isBot: true,
        timestamp: new Date(),
        sender: "Support Bot",
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="h-[500px] flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-medium">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 mb-1">Support Bot</span>
                <div className="bg-gray-100 rounded-lg px-4 py-3 max-w-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-gray-50">
          <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
        </div>
      </Card>
    </div>
  );
};

export default ChatBot;
