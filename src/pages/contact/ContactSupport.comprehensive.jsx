import { useState } from 'react';

function ContactSupport() {
  const [activeTab, setActiveTab] = useState('contact');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: '',
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [chatOpen, setChatOpen] = useState(false);

  // Mock data for FAQ
  const [faqs] = useState([
    {
      id: 1,
      category: 'general',
      question: 'How do I schedule a waste pickup?',
      answer: 'You can schedule a pickup through your citizen dashboard by clicking "Request Pickup" and filling out the required information including waste type, quantity, and preferred time slot.'
    },
    {
      id: 2,
      category: 'general',
      question: 'What types of waste do you collect?',
      answer: 'We collect organic waste, recyclable materials, electronic waste, and general household waste. Hazardous materials require special handling - please contact us for guidance.'
    },
    {
      id: 3,
      category: 'billing',
      question: 'How is the pickup service charged?',
      answer: 'Pricing depends on waste type and quantity. Regular household pickups start at $15, while bulk items and special waste types have different rates. Check our pricing page for details.'
    },
    {
      id: 4,
      category: 'technical',
      question: 'I can\'t log into my account',
      answer: 'Try resetting your password using the "Forgot Password" link. If the issue persists, clear your browser cache or contact our technical support team.'
    },
    {
      id: 5,
      category: 'pickup',
      question: 'What if I miss my scheduled pickup?',
      answer: 'Don\'t worry! You can reschedule through your dashboard or contact us directly. We try to accommodate missed pickups within 24-48 hours.'
    },
    {
      id: 6,
      category: 'rewards',
      question: 'How do I earn and redeem reward points?',
      answer: 'You earn points for each successful pickup, proper waste segregation, and referrals. Points can be redeemed for discounts, gift cards, or donated to environmental causes.'
    }
  ]);

  const [supportTickets] = useState([
    {
      id: 'TKT-001',
      subject: 'Missed pickup yesterday',
      status: 'in-progress',
      priority: 'high',
      date: '2024-01-15',
      lastUpdate: '2 hours ago'
    },
    {
      id: 'TKT-002',
      subject: 'Question about e-waste disposal',
      status: 'resolved',
      priority: 'medium',
      date: '2024-01-12',
      lastUpdate: '3 days ago'
    }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setContactForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        category: '',
        message: '',
        priority: 'medium'
      });
    } catch (err) {
      console.error('Contact form error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleChat = () => {
    setChatOpen(!chatOpen);
  };

  const renderContactForm = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
      {/* Contact Form */}
      <div className="card">
        <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>
          📧 Send us a Message
        </h3>
        
        {submitStatus === 'success' && (
          <div style={{
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            color: '#16a34a',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem'
          }}>
            ✅ Your message has been sent successfully! We'll get back to you within 24 hours.
          </div>
        )}

        {submitStatus === 'error' && (
          <div style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem'
          }}>
            ❌ Something went wrong. Please try again or contact us directly.
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={contactForm.name}
                onChange={handleInputChange}
                className="input-field"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={contactForm.email}
                onChange={handleInputChange}
                className="input-field"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={contactForm.phone}
                onChange={handleInputChange}
                className="input-field"
                placeholder="(555) 123-4567"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
                Category *
              </label>
              <select
                name="category"
                required
                value={contactForm.category}
                onChange={handleInputChange}
                className="input-field"
              >
                <option value="">Select category</option>
                <option value="pickup">Pickup Issues</option>
                <option value="billing">Billing Questions</option>
                <option value="technical">Technical Support</option>
                <option value="feedback">Feedback</option>
                <option value="complaint">Complaint</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              required
              value={contactForm.subject}
              onChange={handleInputChange}
              className="input-field"
              placeholder="Brief description of your inquiry"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
              Priority
            </label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['low', 'medium', 'high'].map(priority => (
                <label key={priority} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="priority"
                    value={priority}
                    checked={contactForm.priority === priority}
                    onChange={handleInputChange}
                  />
                  <span style={{ textTransform: 'capitalize' }}>{priority}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>
              Message *
            </label>
            <textarea
              name="message"
              required
              value={contactForm.message}
              onChange={handleInputChange}
              className="input-field"
              rows="5"
              placeholder="Please provide detailed information about your inquiry..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary"
            style={{
              padding: '1rem',
              fontSize: '1rem',
              fontWeight: '600',
              opacity: isSubmitting ? 0.7 : 1,
              cursor: isSubmitting ? 'not-allowed' : 'pointer'
            }}
          >
            {isSubmitting ? '🔄 Sending...' : '📤 Send Message'}
          </button>
        </form>
      </div>

      {/* Contact Information */}
      <div>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            📞 Contact Information
          </h3>
          
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#dbeafe',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                📞
              </div>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Customer Service</div>
                <div style={{ color: '#6b7280' }}>1-800-ECO-HELP (1-800-326-4357)</div>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Mon-Fri: 8AM-6PM, Sat: 9AM-3PM</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#dcfce7',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                🚨
              </div>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Emergency Line</div>
                <div style={{ color: '#6b7280' }}>1-800-ECO-911 (24/7)</div>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>For urgent environmental hazards</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#fef3c7',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                📧
              </div>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Email Support</div>
                <div style={{ color: '#6b7280' }}>support@ecowaste.com</div>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Response within 24 hours</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#f3e8ff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                📍
              </div>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Office Address</div>
                <div style={{ color: '#6b7280' }}>123 Green Street, Eco City, EC 12345</div>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Visitors by appointment only</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
            ⏰ Support Hours
          </h3>
          <div style={{ display: 'grid', gap: '0.75rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Monday - Friday</span>
              <span style={{ fontWeight: '600' }}>8:00 AM - 6:00 PM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Saturday</span>
              <span style={{ fontWeight: '600' }}>9:00 AM - 3:00 PM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Sunday</span>
              <span style={{ fontWeight: '600', color: '#dc2626' }}>Closed</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Emergency Line</span>
              <span style={{ fontWeight: '600', color: '#16a34a' }}>24/7 Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFAQ = () => (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          ❓ Frequently Asked Questions
        </h2>
        <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>
          Find quick answers to common questions
        </p>
      </div>

      {/* FAQ Categories */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['all', 'general', 'pickup', 'billing', 'technical', 'rewards'].map(category => (
          <button
            key={category}
            className="btn-secondary"
            style={{ 
              fontSize: '0.875rem',
              textTransform: 'capitalize',
              padding: '0.5rem 1rem'
            }}
          >
            {category === 'all' ? 'All Categories' : category}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <div style={{ display: 'grid', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
        {faqs.map(faq => (
          <div key={faq.id} className="card">
            <details style={{ cursor: 'pointer' }}>
              <summary style={{ 
                fontWeight: '600', 
                fontSize: '1.125rem',
                padding: '0.5rem 0',
                listStyle: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                {faq.question}
                <span style={{ fontSize: '1.5rem', transition: 'transform 0.2s' }}>❓</span>
              </summary>
              <div style={{ 
                marginTop: '1rem', 
                paddingTop: '1rem',
                borderTop: '1px solid #e5e7eb',
                color: '#6b7280',
                lineHeight: '1.6'
              }}>
                {faq.answer}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSupportTickets = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>
          🎫 Support Tickets
        </h2>
        <button className="btn-primary">
          ➕ Create New Ticket
        </button>
      </div>

      <div className="card">
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
            Your Recent Tickets
          </h3>
        </div>

        {supportTickets.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎫</div>
            <div style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              No support tickets
            </div>
            <div style={{ fontSize: '0.875rem' }}>
              Create a ticket if you need assistance
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {supportTickets.map(ticket => (
              <div key={ticket.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                backgroundColor: '#f9fafb',
                borderRadius: '0.5rem',
                border: '1px solid #e5e7eb'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: '600' }}>{ticket.id}</div>
                    <span className="badge" style={{
                      backgroundColor: ticket.status === 'resolved' ? '#dcfce7' : 
                                     ticket.status === 'in-progress' ? '#fef3c7' : '#dbeafe',
                      color: ticket.status === 'resolved' ? '#16a34a' : 
                             ticket.status === 'in-progress' ? '#d97706' : '#2563eb'
                    }}>
                      {ticket.status.replace('-', ' ')}
                    </span>
                    <span className="badge" style={{
                      backgroundColor: ticket.priority === 'high' ? '#fef2f2' : 
                                     ticket.priority === 'medium' ? '#fef3c7' : '#f0fdf4',
                      color: ticket.priority === 'high' ? '#dc2626' : 
                             ticket.priority === 'medium' ? '#d97706' : '#16a34a'
                    }}>
                      {ticket.priority} priority
                    </span>
                  </div>
                  <div style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                    {ticket.subject}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    Created: {ticket.date} • Last update: {ticket.lastUpdate}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                    View
                  </button>
                  <button className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderChatBot = () => (
    chatOpen && (
      <div style={{
        position: 'fixed',
        bottom: '100px',
        right: '20px',
        width: '300px',
        height: '400px',
        backgroundColor: 'white',
        borderRadius: '1rem',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
        border: '1px solid #e5e7eb',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Chat Header */}
        <div style={{
          backgroundColor: '#16a34a',
          color: 'white',
          padding: '1rem',
          borderRadius: '1rem 1rem 0 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontWeight: '600' }}>🤖 EcoBot</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Online • Ready to help</div>
          </div>
          <button
            onClick={toggleChat}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '1.25rem',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>

        {/* Chat Messages */}
        <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
          <div style={{
            backgroundColor: '#f3f4f6',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            fontSize: '0.875rem'
          }}>
            👋 Hi! I'm EcoBot, your waste management assistant. How can I help you today?
          </div>
          
          <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.875rem' }}>
            <button className="btn-secondary" style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.75rem' }}>
              🗑️ Schedule a pickup
            </button>
            <button className="btn-secondary" style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.75rem' }}>
              ❓ Waste segregation help
            </button>
            <button className="btn-secondary" style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.75rem' }}>
              💰 Check pricing
            </button>
            <button className="btn-secondary" style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.75rem' }}>
              🏆 Reward points info
            </button>
          </div>
        </div>

        {/* Chat Input */}
        <div style={{ padding: '1rem', borderTop: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Type your message..."
              className="input-field"
              style={{ flex: 1, fontSize: '0.875rem' }}
            />
            <button className="btn-primary" style={{ padding: '0.5rem', fontSize: '0.875rem' }}>
              📤
            </button>
          </div>
        </div>
      </div>
    )
  );

  const renderChatButton = () => (
    <button
      onClick={toggleChat}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '60px',
        height: '60px',
        backgroundColor: '#16a34a',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        fontSize: '1.5rem',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        zIndex: 999,
        transition: 'all 0.2s'
      }}
      onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
      onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
    >
      💬
    </button>
  );

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          💬 Contact & Support
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '2rem' }}>
          We're here to help! Get in touch with our friendly support team.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center',
        borderBottom: '1px solid #e5e7eb', 
        marginBottom: '3rem',
        overflowX: 'auto'
      }}>
        {[
          { id: 'contact', label: '📧 Contact Us' },
          { id: 'faq', label: '❓ FAQ' },
          { id: 'tickets', label: '🎫 Support Tickets' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '1rem 2rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid #16a34a' : '2px solid transparent',
              color: activeTab === tab.id ? '#16a34a' : '#6b7280',
              fontWeight: activeTab === tab.id ? '600' : '400',
              cursor: 'pointer',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              fontSize: '1rem'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'contact' && renderContactForm()}
      {activeTab === 'faq' && renderFAQ()}
      {activeTab === 'tickets' && renderSupportTickets()}

      {/* Chat Components */}
      {renderChatBot()}
      {renderChatButton()}
    </div>
  );
}

export default ContactSupport;