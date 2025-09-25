import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(() => uuidv4());
  const [context, setContext] = useState({});

  const sendMessage = useCallback(async (message) => {
    if (!message.trim()) return;

    const userMessage = {
      id: uuidv4(),
      role: 'user',
      content: message,
      timestamp: new Date()
    };

    // Add user message immediately
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Send message to backend
      const response = await fetch('http://localhost:5000/api/chat/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          message,
          context
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();

      // Add bot response
      const botMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
        sources: data.sources || [],
        allergenMatches: data.allergenMatches || [],
        confidence: data.confidence,
        riskLevel: data.riskLevel,
        recommendations: data.recommendations || []
      };

      setMessages(prev => [...prev, botMessage]);

      // Update context if provided
      if (data.updatedContext) {
        setContext(prev => ({ ...prev, ...data.updatedContext }));
      }

    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error while processing your request. Please try again.',
        timestamp: new Date(),
        isError: true
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, context]);

  const clearChat = useCallback(async () => {
    try {
      // Clear chat on backend
      await fetch(`http://localhost:5000/api/chat/session/${sessionId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      console.error('Error clearing chat session:', error);
    }

    // Clear local state
    setMessages([]);
    setContext({});
    setSessionId(uuidv4());
  }, [sessionId]);

  const loadChatSession = useCallback(async (sessionId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/chat/session/${sessionId}`);
      
      if (response.ok) {
        const data = await response.json();
        
        // Convert backend messages to frontend format
        const formattedMessages = data.messages.map(msg => ({
          id: uuidv4(),
          role: msg.role,
          content: msg.content,
          timestamp: new Date(msg.timestamp),
          ...(msg.metadata && {
            sources: msg.metadata.sources || [],
            allergenMatches: msg.metadata.allergenMatches || [],
            confidence: msg.metadata.confidence,
            riskLevel: msg.metadata.riskLevel,
            recommendations: msg.metadata.recommendations || []
          })
        }));

        setMessages(formattedMessages);
        setContext(data.context || {});
        setSessionId(sessionId);
      }
    } catch (error) {
      console.error('Error loading chat session:', error);
    }
  }, []);

  const getQuickResponses = useCallback(() => {
    return [
      "What are the most common food allergens?",
      "How do I know if I'm having an allergic reaction?",
      "What should I avoid if I have a nut allergy?",
      "Tell me about shellfish allergies",
      "What are the symptoms of dairy allergies?",
      "How can I manage environmental allergies?"
    ];
  }, []);

  const value = {
    messages,
    isLoading,
    sessionId,
    context,
    sendMessage,
    clearChat,
    loadChatSession,
    getQuickResponses
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

