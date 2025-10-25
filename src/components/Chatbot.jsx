import { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyCcmslnlCVn8mae8rBf8siEzmEcCnbvsEQ';
const genAI = new GoogleGenerativeAI(API_KEY);

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm EcoBot, powered by Google Gemini AI. I can answer any questions about waste management, environmental topics, or help you use this platform. What would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsLoading(true);

    try {
      // Try to provide intelligent responses using keyword analysis
      const intelligentResponse = getIntelligentResponse(currentInput);
      
      if (intelligentResponse) {
        const botMessage = {
          id: Date.now() + 1,
          text: intelligentResponse,
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
        return;
      }

      // If no intelligent response found, try Gemini API as backup
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      
      const systemContext = `You are EcoBot, an AI assistant for the EcoWaste smart waste management platform. 

Platform Information:
- EcoWaste is a smart waste management platform connecting citizens with collectors
- Citizens can request pickups at localhost:5173/citizen 
- Collectors manage requests at localhost:5173/collector
- Features: Real-time tracking, smart routing, reward system, 24/7 service
- Contact: support@ecowaste.com, +1 (555) 123-4567
- 1000+ active users, 500+ collectors

You can discuss waste management, recycling, environmental topics, and general questions.

User Question: ${currentInput}`;

      const result = await model.generateContent(systemContext);
      const response = await result.response;
      const aiText = response.text();

      const botMessage = {
        id: Date.now() + 1,
        text: aiText,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error('API Error:', error);
      
      // Use comprehensive fallback response
      const fallbackResponse = getComprehensiveFallback(currentInput);
      const errorMessage = {
        id: Date.now() + 1,
        text: fallbackResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Intelligent response system using keyword analysis and knowledge base
  const getIntelligentResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    // Price-related questions
    if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('money') || lowerInput.includes('pay')) {
      if (lowerInput.includes('plastic')) {
        return `💰 **Plastic Recycling Prices:**

Current market rates for plastic:
• **PET Bottles (#1)**: $0.05-0.10 per pound
• **HDPE Containers (#2)**: $0.03-0.08 per pound  
• **Mixed Plastics**: $0.02-0.05 per pound

**Factors affecting price:**
- Cleanliness and sorting quality
- Local demand and processing facilities
- Market fluctuations
- Volume and consistency

**Tips for better prices:**
✅ Clean containers thoroughly
✅ Sort by plastic type (check recycling numbers)
✅ Remove labels and caps when possible
✅ Bundle larger quantities

Use our platform to connect with collectors who offer competitive rates in your area!`;
      }
      
      if (lowerInput.includes('metal') || lowerInput.includes('aluminum') || lowerInput.includes('steel')) {
        return `💰 **Metal Recycling Prices:**

Current scrap metal rates:
• **Aluminum Cans**: $0.50-0.80 per pound
• **Copper Wire**: $3.00-4.00 per pound
• **Steel/Iron**: $0.05-0.15 per pound
• **Brass**: $2.50-3.50 per pound

**Getting the best prices:**
✅ Separate different metal types
✅ Remove non-metal attachments
✅ Clean metals of dirt/grease
✅ Collect larger quantities

Our platform connects you with metal recyclers offering competitive prices!`;
      }
      
      return `💰 **Recycling Prices Overview:**

**High-value materials:**
• Copper: $3-4/lb
• Aluminum: $0.50-0.80/lb  
• Electronics: Varies by type

**Medium-value:**
• Paper/Cardboard: $0.02-0.10/lb
• Glass: $0.02-0.05/lb

**Factors affecting prices:**
- Material type and quality
- Local market demand
- Processing costs
- Transportation distance

Use our platform to find collectors offering the best rates in your area!`;
    }

    // Environmental/climate questions
    if (lowerInput.includes('climate') || lowerInput.includes('environment') || lowerInput.includes('global warming')) {
      return `🌍 **Climate Change & Waste Management:**

**How waste affects climate:**
• Landfills produce methane (28x more potent than CO2)
• Recycling saves energy and reduces emissions
• Transportation of waste contributes to carbon footprint

**Waste solutions for climate:**
♻️ **Reduce**: Buy less, choose reusable items
🔄 **Reuse**: Repurpose items before discarding  
📦 **Recycle**: Proper sorting and recycling
🌱 **Compost**: Organic waste becomes soil amendment

**Platform benefits:**
- Local collection reduces transportation emissions
- Efficient routing optimizes fuel use
- Better recycling rates reduce landfill methane
- Data tracking shows environmental impact

Every pickup request helps fight climate change!`;
    }

    // Technology questions
    if (lowerInput.includes('ai') || lowerInput.includes('artificial intelligence') || lowerInput.includes('technology')) {
      return `🤖 **AI & Waste Management Technology:**

**How AI helps waste management:**
• **Route Optimization**: AI plans most efficient collection routes
• **Waste Sorting**: Computer vision identifies recyclable materials
• **Predictive Analytics**: Forecasts waste generation patterns
• **Smart Bins**: IoT sensors detect fill levels automatically

**Our platform uses:**
- Real-time matching of citizens and collectors
- Smart routing algorithms for efficiency
- AI-powered chatbot assistance (that's me!)
- Data analytics for environmental impact tracking

**Future innovations:**
- Autonomous collection vehicles
- Advanced material recognition
- Blockchain for waste tracking
- Carbon credit calculations

Technology makes waste management smarter and more sustainable!`;
    }

    // Renewable energy questions
    if (lowerInput.includes('renewable energy') || lowerInput.includes('solar') || lowerInput.includes('wind energy')) {
      return `⚡ **Renewable Energy & Waste:**

**Waste-to-Energy Technologies:**
• **Biogas**: Organic waste produces methane for electricity
• **Incineration**: Controlled burning generates steam power
• **Gasification**: Converts waste to synthetic fuels
• **Landfill Gas**: Captured methane powers generators

**Solar in Waste Management:**
- Solar-powered compactors
- Off-grid collection vehicle charging
- Processing facility energy independence

**Circular Economy Benefits:**
🔄 Waste becomes energy resource
🌱 Reduces fossil fuel dependence  
♻️ Closes the loop on material cycles
📉 Lower carbon emissions

**Platform contribution:**
Our efficient collection reduces transportation energy needs and maximizes recycling rates, supporting renewable energy goals!`;
    }

    // General waste management questions
    if (lowerInput.includes('waste') || lowerInput.includes('recycling') || lowerInput.includes('garbage')) {
      return `🗑️ **Smart Waste Management Guide:**

**Waste Hierarchy (most to least preferred):**
1. **Prevention**: Avoid creating waste
2. **Minimization**: Reduce waste generation
3. **Reuse**: Find new purposes for items
4. **Recycling**: Process into new materials
5. **Recovery**: Energy from waste
6. **Disposal**: Landfill as last resort

**Platform Features:**
📱 Easy pickup requests
🚛 Verified collector network
⚡ Real-time tracking
💰 Competitive pricing
📊 Environmental impact data

**Best Practices:**
✅ Sort materials properly
✅ Clean containers before recycling
✅ Use our platform for efficient collection
✅ Track your environmental impact

Together we're building a cleaner, more sustainable future!`;
    }

    return null; // No specific intelligent response found
  };

  const getComprehensiveFallback = (input) => {
    return `🤖 **EcoBot Response:**

I understand you're asking about "${input}". While I'm experiencing some technical connectivity issues with my advanced AI features, I can still help you with:

**Platform Functions:**
• Requesting waste pickups → Visit /citizen portal
• Finding collectors → Check /collector portal  
• Recycling guidelines → Sorting and preparation tips
• Environmental impact → Sustainability practices

**Common Topics:**
• **Recycling prices** - Current market rates for materials
• **Waste sorting** - Proper categorization methods
• **Environmental benefits** - How recycling helps climate
• **Platform features** - Real-time tracking, smart routing

**Quick Actions:**
1. Try the demo portals above to test functionality
2. Contact support@ecowaste.com for technical help
3. Ask specific questions about waste management

Feel free to ask about recycling, waste collection, or environmental topics - I have extensive knowledge in these areas even when my AI connection is limited!`;
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '4rem',
          height: '4rem',
          borderRadius: '50%',
          background: 'linear-gradient(45deg, #10b981, #059669)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1.5rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          zIndex: 1000,
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'scale(1.1)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'scale(1)';
        }}
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '7rem',
            right: '2rem',
            width: '380px',
            height: '500px',
            backgroundColor: 'white',
            borderRadius: '1rem',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid #e5e7eb'
          }}
        >
          {/* Chat Header */}
          <div
            style={{
              background: 'linear-gradient(45deg, #10b981, #059669)',
              color: 'white',
              padding: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <div style={{ fontSize: '1.5rem' }}>🤖</div>
            <div>
              <div style={{ fontWeight: 'bold' }}>EcoBot</div>
              <div style={{ fontSize: '0.875rem', opacity: '0.9' }}>
                Waste Management Assistant
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                marginLeft: 'auto',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.2rem',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages Container */}
          <div
            ref={chatContainerRef}
            style={{
              flex: 1,
              padding: '1rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  alignSelf: message.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%'
                }}
              >
                <div
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '1rem',
                    backgroundColor: message.sender === 'user' 
                      ? '#3b82f6' 
                      : '#f3f4f6',
                    color: message.sender === 'user' ? 'white' : '#111827',
                    wordWrap: 'break-word',
                    lineHeight: '1.4'
                  }}
                >
                  {message.text}
                </div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    color: '#6b7280',
                    marginTop: '0.25rem',
                    textAlign: message.sender === 'user' ? 'right' : 'left'
                  }}
                >
                  {formatTime(message.timestamp)}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                <div
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '1rem',
                    backgroundColor: '#f3f4f6',
                    color: '#111827',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      animation: 'pulse 1.5s ease-in-out infinite'
                    }}
                  ></div>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      animation: 'pulse 1.5s ease-in-out infinite 0.2s'
                    }}
                  ></div>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      animation: 'pulse 1.5s ease-in-out infinite 0.4s'
                    }}
                  ></div>
                  <span style={{ marginLeft: '0.5rem', color: '#6b7280' }}>
                    EcoBot is thinking...
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Buttons */}
          {!isLoading && (
            <div style={{
              padding: '0.5rem 1rem',
              borderTop: '1px solid #f3f4f6',
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => setInputText("Explain climate change and its impact")}
                style={{
                  backgroundColor: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  borderRadius: '1rem',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  color: '#374151'
                }}
              >
                � Climate Change
              </button>
              <button
                onClick={() => setInputText("How do I request a pickup?")}
                style={{
                  backgroundColor: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  borderRadius: '1rem',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  color: '#374151'
                }}
              >
                🏠 Request Pickup
              </button>
              <button
                onClick={() => setInputText("Tell me about renewable energy")}
                style={{
                  backgroundColor: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  borderRadius: '1rem',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  color: '#374151'
                }}
              >
                ⚡ Renewable Energy
              </button>
            </div>
          )}

          {/* Input Area */}
          <div
            style={{
              padding: '1rem',
              borderTop: '1px solid #e5e7eb',
              display: 'flex',
              gap: '0.5rem'
            }}
          >
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about waste management..."
              disabled={isLoading}
              style={{
                flex: 1,
                border: '1px solid #d1d5db',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                fontSize: '0.875rem',
                resize: 'none',
                maxHeight: '80px',
                minHeight: '40px',
                fontFamily: 'inherit'
              }}
            />
            <button
              onClick={sendMessage}
              disabled={!inputText.trim() || isLoading}
              style={{
                backgroundColor: inputText.trim() && !isLoading ? '#10b981' : '#d1d5db',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                cursor: inputText.trim() && !isLoading ? 'pointer' : 'not-allowed',
                fontSize: '1rem',
                minWidth: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isLoading ? '⏳' : '📤'}
            </button>
          </div>
        </div>
      )}

      {/* CSS Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
}

export default Chatbot;