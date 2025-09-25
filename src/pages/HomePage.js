import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  MessageCircle, 
  Shield, 
  Zap, 
  Users, 
  Brain,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const [inputMessage, setInputMessage] = useState('');
  const [showChat, setShowChat] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  
  const { messages, isLoading, sendMessage } = useChat();
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    await sendMessage(inputMessage);
    setInputMessage('');
    
    if (!showChat) {
      setShowChat(true);
    }
  };

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
    setShowChat(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const quickQuestions = [
    "What are the most common food allergens?",
    "How do I know if I'm having an allergic reaction?",
    "What should I avoid if I have a nut allergy?",
    "Can allergies develop later in life?",
    "What's the difference between food intolerance and allergy?",
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced AI interprets real-time data from trusted medical sources to provide accurate allergy information."
    },
    {
      icon: Shield,
      title: "Real-Time Protection",
      description: "Get instant alerts and recommendations based on your personal allergy profile and current environment."
    },
    {
      icon: Zap,
      title: "Instant Responses",
      description: "Receive immediate answers to your allergy questions with sources from reputable health organizations."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with others who share similar allergies and learn from their experiences."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-gradient">ALLERGEN</span>
                <br />
                <span className="text-white">DETECT</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Your intelligent shield against allergens. Get real-time protection, 
                personalized advice, and instant answers from trusted medical sources.
              </p>
            </motion.div>

            {/* Chat Interface */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              <div className="card mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-r from-primary-600 to-purple-600 rounded-lg">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">FREE ASSESSMENT</h2>
                      <p className="text-gray-400 text-sm">Ask about your allergy symptoms</p>
                    </div>
                  </div>
                  {!showChat && (
                    <motion.button
                      onClick={() => setShowChat(!showChat)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ChevronDown className={`w-5 h-5 transition-transform ${showChat ? 'rotate-180' : ''}`} />
                    </motion.button>
                  )}
                </div>

                {/* Chat Messages */}
                {showChat && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.5 }}
                    className="mb-6"
                  >
                    <div className="h-96 overflow-y-auto scrollbar-hide bg-dark-800/50 rounded-lg p-4 space-y-4">
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                            message.role === 'user'
                              ? 'bg-primary-600 text-white rounded-br-md'
                              : 'bg-dark-700 text-white rounded-bl-md border border-dark-600'
                          }`}>
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            {message.metadata?.sources && (
                              <div className="mt-2 pt-2 border-t border-dark-600">
                                <p className="text-xs text-gray-400">
                                  Sources: {message.metadata.sources.length} trusted medical references
                                </p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                      
                      {isLoading && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex justify-start"
                        >
                          <div className="bg-dark-700 rounded-2xl rounded-bl-md px-4 py-2 border border-dark-600">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </motion.div>
                )}

                {/* Chat Input */}
                <form onSubmit={handleSendMessage} className="flex space-x-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Describe your allergy symptoms or ask a question..."
                    className="flex-1 input-field"
                    disabled={isLoading}
                  />
                  <motion.button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>

                {/* Quick Questions */}
                {!showChat && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6"
                  >
                    <p className="text-gray-400 text-sm mb-3">Quick questions to get started:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickQuestions.slice(0, 3).map((question, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleQuickQuestion(question)}
                          className="text-xs bg-dark-800 hover:bg-dark-700 text-gray-300 hover:text-white px-3 py-2 rounded-full transition-all duration-200 border border-dark-600 hover:border-primary-500"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {question}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Powered by Advanced Technology
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our platform combines real-time web scraping, AI interpretation, and trusted medical sources 
              to provide you with the most accurate and up-to-date allergy information.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group hover:bg-dark-800/70 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card bg-gradient-to-r from-primary-600/20 to-purple-600/20 border-primary-500/30"
            >
              <div className="flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-primary-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Ready to Get Started?</h2>
              </div>
              <p className="text-xl text-gray-300 mb-8">
                Create your personalized allergy profile and get real-time notifications, 
                dietary recommendations, and emergency alerts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/register"
                  className="btn-primary text-lg px-8 py-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Create Free Account
                </motion.a>
                <motion.a
                  href="/login"
                  className="btn-secondary text-lg px-8 py-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign In
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;

