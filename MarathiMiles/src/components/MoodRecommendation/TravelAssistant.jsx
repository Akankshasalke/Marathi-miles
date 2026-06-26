import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { generateAssistantResponse } from '../../utils/destinationAssistant';
import './TravelAssistant.css';

const QUICK_QUESTIONS = [
  { label: '🍽️ Local food', question: 'What are the local food specialties?' },
  { label: '🏞️ Attractions', question: 'Top attractions to visit?' },
  { label: '🎉 Festivals', question: 'Any festivals happening?' },
  { label: '🌤️ Weather', question: 'Weather forecast?' },
  { label: '🛍️ Shopping', question: 'Shopping recommendations?' },
  { label: '💡 Travel tips', question: 'Travel tips for this place?' },
  { label: '📍 How to reach', question: 'How to reach this place?' },
  { label: '🏨 Where to stay', question: 'Hotel and accommodation options?' }
];

function renderMessageText(text) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('•')) {
      return (
        <span key={i} className="ta-bubble-bullet">
          {line}
        </span>
      );
    }
    return (
      <span key={i} className="ta-bubble-line">
        {line}
        {i < lines.length - 1 && trimmed !== '' ? '\n' : ''}
      </span>
    );
  });
}

const TravelAssistant = ({
  destination,
  placeData,
  userLocation,
  isOpen,
  onClose,
  pendingQuestion,
  onPendingQuestionHandled
}) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const isTypingRef = useRef(false);
  const inputRef = useRef(null);

  const destLabel = destination?.replace(/^Multi-destination:\s*/i, '').split(',')[0].trim() || 'this place';

  useEffect(() => {
    if (!destination) return;
    setMessages([
      {
        id: 1,
        text: `Hi! I'm your travel assistant for ${destLabel}.\n\nAsk me about food, attractions, festivals, weather, shopping, hotels, or how to get there — or tap a quick question below!`,
        sender: 'ai'
      }
    ]);
    setInput('');
    setIsTyping(false);
    isTypingRef.current = false;
  }, [destination, destLabel]);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 300);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const sendMessage = useCallback((text) => {
    const userMessage = (text ?? '').trim();
    if (!userMessage || isTypingRef.current) return;

    isTypingRef.current = true;
    setMessages((prev) => [...prev, { id: Date.now(), text: userMessage, sender: 'user' }]);
    setInput('');
    setIsTyping(true);

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      const aiResponse = generateAssistantResponse(userMessage, destination, placeData, userLocation);
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: aiResponse, sender: 'ai' }]);
      isTypingRef.current = false;
      setIsTyping(false);
    }, 700);
  }, [destination, placeData, userLocation]);

  useEffect(() => {
    if (!isOpen || !pendingQuestion) return;
    const timer = setTimeout(() => {
      sendMessage(pendingQuestion);
      onPendingQuestionHandled?.();
    }, 150);
    return () => clearTimeout(timer);
  }, [isOpen, pendingQuestion, sendMessage, onPendingQuestionHandled]);

  useEffect(() => {
    const handleAskQuestion = (event) => {
      if (event?.detail) sendMessage(event.detail);
    };
    window.addEventListener('travel-assistant-ask', handleAskQuestion);
    return () => window.removeEventListener('travel-assistant-ask', handleAskQuestion);
  }, [sendMessage]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) onClose?.();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleSend = () => sendMessage(input);

  if (!isOpen) return null;

  const panel = (
    <>
      <div className="travel-assistant-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="travel-assistant-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`Travel assistant for ${destLabel}`}
      >
        <div className="travel-assistant-inner">
          <div className="ta-header">
            <button type="button" className="ta-close-btn" onClick={onClose} aria-label="Close assistant">
              ✕
            </button>
            <div className="ta-header-badge">🤖 AI Travel Guide</div>
            <h4>{destLabel}</h4>
            <p>Food · Places · Festivals · Weather · Tips</p>
          </div>

          <div className="ta-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`ta-message-row ${msg.sender}`}>
                <div className="ta-avatar" aria-hidden="true">
                  {msg.sender === 'ai' ? '🤖' : '👤'}
                </div>
                <div className="ta-bubble">{renderMessageText(msg.text)}</div>
              </div>
            ))}
            {isTyping && (
              <div className="ta-message-row ai">
                <div className="ta-avatar" aria-hidden="true">🤖</div>
                <div className="ta-bubble">
                  <div className="ta-typing">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="ta-quick-section">
            <p>Quick questions</p>
            <div className="ta-quick-grid">
              {QUICK_QUESTIONS.map(({ label, question }) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendMessage(question)}
                  className="ta-quick-btn"
                  disabled={isTyping}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="ta-input-row">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${destLabel}...`}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSend();
                }
              }}
              disabled={isTyping}
            />
            <button
              type="button"
              onClick={handleSend}
              className="ta-send-btn"
              disabled={isTyping || !input.trim()}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(panel, document.body);
};

export default TravelAssistant;
