import React, { useState, useEffect, useRef } from 'react';

const BillboardChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFirstMessage, setIsFirstMessage] = useState(true);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const API_BASE_URL = 'http://localhost:5000/api/billboard';

  const suggestions = [
    'What are the best billboard sizes for highway advertising?',
    'How much does a digital billboard cost?',
    'What makes an effective billboard design?',
    'Billboard regulations and permits'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addMessage = (content, sender) => {
    const newMessage = {
      id: Date.now(),
      content,
      sender,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const sendMessage = async (message = inputMessage.trim()) => {
    if (!message) return;

    if (isFirstMessage) {
      setIsFirstMessage(false);
    }

    addMessage(message, 'user');
    setInputMessage('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      addMessage(data.reply, 'bot');

    } catch (error) {
      console.error('Error:', error);
      setError('Sorry, I encountered an error. Please check if the server is running and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendSuggestion = (suggestion) => {
    sendMessage(suggestion);
  };

  const clearError = () => {
    setError(null);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    chatBox: {
      width: '100%',
      maxWidth: '800px',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      animation: 'slideUp 0.8s ease-out'
    },
    header: {
      background: 'linear-gradient(135deg, #ec4899, #f97316)',
      color: 'white',
      padding: '30px',
      textAlign: 'center'
    },
    title: {
      fontSize: '2.5em',
      margin: '0 0 10px 0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px'
    },
    subtitle: {
      fontSize: '1.2em',
      margin: 0,
      opacity: 0.9
    },
    chatContainer: {
      height: '500px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column'
    },
    messages: {
      flex: 1,
      overflowY: 'auto',
      padding: '10px',
      marginBottom: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    welcomeMessage: {
      textAlign: 'center',
      padding: '40px 20px'
    },
    welcomeTitle: {
      fontSize: '2em',
      color: '#333',
      marginBottom: '15px'
    },
    welcomeText: {
      fontSize: '1.1em',
      color: '#666',
      marginBottom: '25px'
    },
    suggestions: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '10px'
    },
    suggestionButton: {
      background: 'linear-gradient(135deg, #e0e7ff, #f3e8ff)',
      color: '#4338ca',
      border: '1px solid #a5b4fc',
      padding: '10px 16px',
      borderRadius: '25px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '14px',
      fontWeight: '500'
    },
    message: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: '12px',
      animation: 'messageSlide 0.5s ease-out'
    },
    messageUser: {
      flexDirection: 'row-reverse'
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '16px',
      flexShrink: 0
    },
    avatarUser: {
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
    },
    avatarBot: {
      background: 'linear-gradient(135deg, #ec4899, #f97316)'
    },
    messageContent: {
      maxWidth: '400px',
      padding: '12px 16px',
      borderRadius: '18px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      wordWrap: 'break-word',
      whiteSpace: 'pre-wrap'
    },
    messageContentUser: {
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      color: 'white',
      borderBottomRightRadius: '4px'
    },
    messageContentBot: {
      background: 'white',
      color: '#333',
      border: '1px solid #e5e7eb',
      borderBottomLeftRadius: '4px'
    },
    typingIndicator: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: '12px'
    },
    typingContent: {
      background: 'white',
      border: '1px solid #e5e7eb',
      padding: '12px 16px',
      borderRadius: '18px',
      borderBottomLeftRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    typingDots: {
      display: 'flex',
      gap: '4px'
    },
    typingDot: {
      width: '8px',
      height: '8px',
      background: '#6366f1',
      borderRadius: '50%',
      animation: 'typing 1.4s ease-in-out infinite both'
    },
    inputContainer: {
      display: 'flex',
      gap: '12px',
      alignItems: 'center',
      background: '#f9fafb',
      borderRadius: '25px',
      padding: '8px',
      border: '2px solid #e5e7eb',
      transition: 'all 0.3s ease'
    },
    input: {
      flex: 1,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      padding: '12px 16px',
      fontSize: '16px',
      color: '#333'
    },
    sendButton: {
      width: '48px',
      height: '48px',
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease'
    },
    errorMessage: {
      background: '#ef4444',
      color: 'white',
      padding: '15px',
      borderRadius: '12px',
      textAlign: 'center',
      position: 'relative'
    },
    errorClose: {
      position: 'absolute',
      top: '8px',
      right: '8px',
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      fontSize: '18px'
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(50px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes messageSlide {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes typing {
            0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
            40% { transform: scale(1); opacity: 1; }
          }
          
          .suggestion-button:hover {
            background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
            color: white !important;
            transform: translateY(-2px);
          }
          
          .send-button:hover:not(:disabled) {
            transform: scale(1.1);
          }
          
          .send-button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            transform: none;
          }
          
          .input-container:focus-within {
            border-color: #6366f1;
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
          }
        `}
      </style>

      <div style={styles.chatBox}>
        <div style={styles.header}>
          <h1 style={styles.title}>
            🎯 Billboard Expert
          </h1>
          <p style={styles.subtitle}>Your AI assistant for all billboard and advertising needs</p>
        </div>

        <div style={styles.chatContainer}>
          <div style={styles.messages}>
            {isFirstMessage && (
              <div style={styles.welcomeMessage}>
                <div style={{fontSize: '4em', marginBottom: '20px'}}>🤖</div>
                <h3 style={styles.welcomeTitle}>Welcome to Billboard Expert!</h3>
                <p style={styles.welcomeText}>I'm here to help you with billboard design, placement, costs, regulations, and marketing strategies.</p>
                
                <div style={styles.suggestions}>
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => sendSuggestion(suggestion)}
                      style={styles.suggestionButton}
                      className="suggestion-button"
                    >
                      {suggestion.length > 30 ? `${suggestion.substring(0, 30)}...` : suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  ...styles.message,
                  ...(message.sender === 'user' ? styles.messageUser : {})
                }}
              >
                <div style={{
                  ...styles.avatar,
                  ...(message.sender === 'user' ? styles.avatarUser : styles.avatarBot)
                }}>
                  {message.sender === 'user' ? '👤' : '🤖'}
                </div>

                <div style={{
                  ...styles.messageContent,
                  ...(message.sender === 'user' ? styles.messageContentUser : styles.messageContentBot)
                }}>
                  {message.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div style={styles.typingIndicator}>
                <div style={{...styles.avatar, ...styles.avatarBot}}>
                  🤖
                </div>
                <div style={styles.typingContent}>
                  <div style={styles.typingDots}>
                    <div style={{...styles.typingDot, animationDelay: '-0.32s'}}></div>
                    <div style={{...styles.typingDot, animationDelay: '-0.16s'}}></div>
                    <div style={{...styles.typingDot, animationDelay: '0s'}}></div>
                  </div>
                  <span style={{color: '#666', fontSize: '14px', fontStyle: 'italic'}}>
                    Billboard Expert is typing...
                  </span>
                </div>
              </div>
            )}

            {error && (
              <div style={styles.errorMessage}>
                ⚠️ {error}
                <button onClick={clearError} style={styles.errorClose}>
                  ×
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div style={styles.inputContainer} className="input-container">
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about billboards..."
              style={styles.input}
              disabled={isLoading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={isLoading || !inputMessage.trim()}
              style={styles.sendButton}
              className="send-button"
            >
              {isLoading ? (
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid white',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
              ) : (
                '➤'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillboardChatbot;