import React, { useState, useRef, useEffect } from 'react';
import bg1 from "./assets/bgws.png"

// Main App component for the entire landing page and chatbot
const App = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Predefined questions and answers
  const faq = new Map([
    ["hours", "We are open Monday to Friday, from 9 AM to 5 PM."],
    ["contact", "You can reach us at support@example.com or call us at (123) 456-7890."],
    ["services", "We offer a variety of services including web design, mobile app development, and consulting."],
    ["about", "We are a technology company dedicated to creating innovative solutions."],
    ["help", "How can I help you? Try asking about our hours, services, or contact information."],
    ["name", "My name is Alexa."],
    ["doing", "I am Just assist to you."],
  ]);

  // Sets the initial welcome message when the chat opens
  useEffect(() => {
    if (isChatOpen && messages.length === 0) {
      setMessages([
        { sender: 'bot', text: "Hello! I'm your virtual assistant. How can I help you today?" },
      ]);
    }
  }, [isChatOpen, messages]);

  // Scrolls to the bottom of the message list
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Handles sending a new message from the user
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const newUserMessage = { sender: 'user', text: input.trim() };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);

    const lowercaseInput = input.trim().toLowerCase();
    let botResponse = { sender: 'bot', text: "I'm sorry, I don't understand. Please try rephrasing your question." };

    for (const [keyword, answer] of faq.entries()) {
      if (lowercaseInput.includes(keyword)) {
        botResponse = { sender: 'bot', text: answer };
        break;
      }
    }

    // Adds the bot's response to the chat history
    setTimeout(() => {
      setMessages((prevMessages) => [...prevMessages, botResponse]);
    }, 500);

    setInput('');
  };

  return (
    <div className="app-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        
        body {
          font-family: 'Poppins', sans-serif;
          color: #000000ff;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
          background:#f8f8f8;
          background-image: url(${bg1});
          background-position: right;
          background-repeat: no-repeat !important;
        }

        .app-container {
          min-height: 100vh;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 4rem;
          background-color: #ff5722;
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .navbar .logo {
          display: flex;
          align-items: center;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .navbar .nav-links {
          display: flex;
          gap: 2rem;
        }

        .navbar .nav-links a {
          color: #9ca3af;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .hero-section {
          display: flex;
          align-items: center;
          padding: 4rem 4rem;
          position: relative;
          z-index: 1;
        }

        .hero-section .text-content {
          max-width: 45%;
          text-align: left;
        }

        .hero-section .text-content .introducing {
          color: #000000ff;
          font-size: 1.25rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .hero-section .text-content h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        /* Gradient + Fade-in + Slide-up animation */
        .hero-section .text-content h1 span {
          display: inline-block;
          background: linear-gradient(270deg, #ff5722, #ff5722, #ff5722);
          background-size: 600% 600%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          
          /* Animation properties */
          animation: gradientSlide 5s ease infinite, fadeUp 1.5s ease forwards;
          opacity: 0; /* initial state for fade-in */
          transform: translateY(20px); /* initial position for slide-up */
        }


        /* Gradient moving animation */
        @keyframes gradientSlide {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Fade-in + slide-up animation */
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .hero-section .text-content h1 span {
          background: linear-gradient(to right, #ff5722, #ff5722);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
          

        .hero-section .text-content p {
          font-size: 1rem;
          color: #000000ff;
          margin-bottom: 1.5rem;
        }
        
        /* New button styling */
        .hero-section .cta-buttons {
          display: flex;
          gap: 1rem;
        }

        .hero-section .cta-buttons .btn {
          padding: 0.75rem 2rem;
          border-radius: 9999px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .hero-section .cta-buttons .btn.primary {
          background: linear-gradient(to right, #ff5722, #ff5722);
          color: white;
        }

        .hero-section .cta-buttons .btn.primary:hover {
          transform: translateY(-2px);
        }

        .hero-section .cta-buttons .btn.secondary {
          background-color: transparent;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.3);
        }

        .hero-section .cta-buttons .btn.secondary:hover {
          background-color: rgba(255,255,255,0.1);
        }

        .chatbot-image {
          position: absolute;
          right: 5rem;
          top: 50%;
          transform: translateY(-50%);
          width: 30rem;
          height: auto;
        }

        .features-section {
          padding: 2rem 4rem;
          display: flex;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .feature-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .feature-card p {
          color: #a0aec0;
          font-size: 0.9rem;
        }

        .chat-button {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem; /* Changed from left */
          padding: 1rem;
          background-image: linear-gradient(to right, #ff5722, #ff5722);
          color: white;
          border-radius: 9999px;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2), 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          z-index: 50;
          border: none;
          cursor: pointer;
        }
        .chat-button:hover {
          transform: scale(1.1);
        }
          .nav-logo{
          color:white!important;
          }
        
        .chat-container {
          position: fixed;
          bottom: 6rem;
          right: 1.5rem; /* Changed from left */
          width: 100%;
          max-width: 28rem;
          height: 35.25rem;
          background-color: white;
          border-radius: 0.75rem;
          box-shadow: 0 20px 25px rgba(0, 0, 0, 0.2), 0 10px 10px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          z-index: 40;
        }

        .chat-header {
          background: linear-gradient(to right, #ff5722, #ff5722);
          color: white;
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .chat-header .title-container {
          display: flex;
          align-items: center;
        }
        .chat-header .title-container .icon-circle {
          width: 2rem;
          height: 2rem;
          border-radius: 9999px;
          background-color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 0.5rem;
        }
        .chat-header .title-container .icon-circle svg {
          height: 1.25rem;
          width: 1.25rem;
          color: #4f46e5;
        }
        .chat-header h1 {
          font-size: 1.125rem;
          font-weight: 700;
          margin: 0;
        }
        .chat-header .close-button {
          color: white;
          transition: color 0.3s ease;
          border: none;
          background: none;
          cursor: pointer;
        }
        .chat-header .close-button:hover {
          color: #e5e7eb;
        }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background-color: #f3f4f6;
          color: #1f2937;
        }

        .message-row {
          display: flex;
          justify-content: flex-start;
        }
        .message-row.user-message {
          justify-content: flex-end;
        }

        .message-bubble {
          max-width: 70%;
          padding: 0.75rem;
          border-radius: 0.75rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06);
        }
        .message-bubble.user-message {
          background-color: #ff5722;
          color: white;
          border-bottom-right-radius: 0;
        }
        .message-bubble.bot-message {
          background-color: #e5e7eb;
          color: #1f2937;
          border-bottom-left-radius: 0;
        }
        
        .message-bubble p {
            margin: 0;
            padding: 0;
        }

        .chat-input-form {
          padding: 1rem;
          background-color: #fff;
          border-top: 1px solid #e5e7eb;
        }
        .chat-input-form .input-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .chat-input-form input {
          flex: 1;
          padding: 0.75rem;
          border-radius: 9999px;
          border: 1px solid #d1d5db;
          transition: all 0.3s ease;
        }
        .chat-input-form input:focus {
          outline: none;
          box-shadow: 0 0 0 2px #ff5722;
        }

        .chat-input-form button {
          background: linear-gradient(to right, #ff5722, #ff5722);
          color: white;
          border-radius: 9999px;
          padding: 0.75rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .chat-input-form button:hover {
          background-image: linear-gradient(to right, #ff5722, #ff5722);
        }
        .chat-input-form button:active {
          transform: scale(0.95);
        }

        @media (max-width: 768px) {
            .navbar {
              flex-direction: column;
              gap: 1rem;
              padding: 1rem 2rem;
            }

            .hero-section {
              padding: 2rem;
              flex-direction: column;
              text-align: center;
            }
            .hero-section .text-content {
                max-width: 100%;
                text-align: center;
            }

            .hero-section .cta-buttons {
                justify-content: center;
            }

            .hero-section h1 {
              font-size: 2.5rem;
            }
            .hero-section p {
                font-size: 1rem;
            }
            .chatbot-image {
                position: relative;
                right: auto;
                top: auto;
                transform: none;
                width: 100%;
                margin-top: 2rem;
            }

            .features-section {
              flex-direction: column;
              align-items: center;
              padding: 2rem;
            }
            .feature-card {
                width: 100%;
            }
          }
      `}</style>
      
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo nav-logo">
          QUA<span style={{ marginLeft: '0.25rem', color: '#ffffffff' }}>IT TEAM</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="text-content">
          <p className="introducing">Introducing</p>
          <h1>Smart Assistant<br/> <span>24*7 Support AI Technology</span></h1>
          <p>
            Interact with our intelligent chatbot to get instant answers, support, and guidance anytime. Our AI-powered assistant helps you solve queries, navigate services, and provides a seamless user experience—fast, reliable, and available round the clock.
          </p>
          <div className="cta-buttons">
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="btn primary"
            >
              {isChatOpen ? "Close Chat" : "Open Chatbot"}
            </button>
          </div>
        </div>
        <div className="chatbot-image">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}>
              <defs>
                <linearGradient id="spline-bot-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:'#ff5722',stopOpacity:1}} />
                  {/* <stop offset="100%" style={{stopColor:'#3b82f6',stopOpacity:1}} /> */}
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"></feGaussianBlur>
                  <feMerge>
                    <feMergeNode in="blur"></feMergeNode>
                    <feMergeNode in="SourceGraphic"></feMergeNode>
                  </feMerge>
                </filter>
              </defs>
              <circle cx="100" cy="100" r="90" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="2"/>
              <circle cx="100" cy="100" r="75" fill="rgba(255, 255, 255, 0.1)" />
              <circle cx="100" cy="100" r="60" fill="rgba(255, 255, 255, 0.15)" filter="url(#glow)"/>
              <rect x="70" y="80" width="60" height="20" rx="10" fill="url(#spline-bot-gradient)"/>
              <path d="M 80 110 C 80 130, 120 130, 120 110" stroke="url(#spline-bot-gradient)" strokeWidth="5" fill="none"/>
              <circle cx="85" cy="90" r="3" fill="white"/>
              <circle cx="115" cy="90" r="3" fill="white"/>
            </svg>
        </div>
      </section>

      {/* Chatbot Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="chat-button"
        aria-label="Open Chatbot"
      >
        {isChatOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot-off">
            <path d="M8 11.5c.67.33 1.5.5 2.5.5.96 0 1.83-.17 2.5-.5"/><path d="M4 8v12h12"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M12 4h.01"/><path d="M16 4h.01"/><path d="M8 4h.01"/><path d="m2 2 20 20"/>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot">
            <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>
          </svg>
        )}
      </button>

      {/* Chatbot container - conditionally rendered */}
      {isChatOpen && (
        <div className="chat-container">
          {/* Chatbot Header */}
          <header className="chat-header">
            <div className="title-container">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot">
                  <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>
                </svg>
              </div>
              <h1>TEAM SUPPORT</h1>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="close-button" aria-label="Close Chatbot">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          {/* Chat messages area */}
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message-row ${message.sender === 'user' ? 'user-message' : ''}`}
              >
                <div
                  className={`message-bubble ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
                >
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input form */}
          <form onSubmit={handleSendMessage} className="chat-input-form">
            <div className="input-container">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
              />
              <button type="submit">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" viewBox="0 0 24 24" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default App;