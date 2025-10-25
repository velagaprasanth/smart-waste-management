import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import CollectorMap from '../components/CollectorMap';

function ProfessionalLanding() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { signup, signin, logout, user, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignup) {
        await signup(email, password, { name, role: 'citizen' });
        setShowAuthModal(false);
      } else {
        await signin(email, password);
        setShowAuthModal(false);
      }
    } catch (error) {
      setError(error.message);
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌱</div>
          <h2>Loading EcoWaste...</h2>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
        {/* Navigation */}
        <nav style={{
          backgroundColor: 'white',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          padding: '1rem 0'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 2rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '2rem' }}>🌱</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>
                EcoWaste
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: '#6b7280' }}>Welcome, {user.email}</span>
              <button onClick={logout} style={{
                backgroundColor: '#dc2626',
                color: 'white',
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer'
              }}>
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Dashboard Selection */}
        <div style={{ padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <h1 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              Choose Your Portal
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: '#6b7280',
              marginBottom: '3rem'
            }}>
              Access your personalized dashboard to manage waste pickup requests
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '2rem',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              {/* Citizen Portal */}
              <div style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                padding: '3rem 2rem',
                borderRadius: '1rem',
                color: 'white',
                textAlign: 'center',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                transform: 'translateY(0)',
                transition: 'transform 0.3s ease'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏠</div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                  Citizen Portal
                </h2>
                <p style={{ marginBottom: '1rem', opacity: '0.9' }}>
                  Request waste pickup, track your requests, and earn points for eco-friendly actions
                </p>
                <p style={{ marginBottom: '2rem', fontSize: '0.875rem', opacity: '0.7' }}>
                  🔒 Authentication required to access portal
                </p>
                <Link
                  to="/citizen"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    padding: '0.75rem 2rem',
                    borderRadius: '0.5rem',
                    textDecoration: 'none',
                    display: 'inline-block',
                    fontWeight: '500',
                    border: '1px solid rgba(255,255,255,0.3)'
                  }}
                >
                  Enter Portal →
                </Link>
              </div>

              {/* Collector Portal */}
              <div style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                padding: '3rem 2rem',
                borderRadius: '1rem',
                color: 'white',
                textAlign: 'center',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                transform: 'translateY(0)',
                transition: 'transform 0.3s ease'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚚</div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                  Collector Portal
                </h2>
                <p style={{ marginBottom: '1rem', opacity: '0.9' }}>
                  Accept pickup requests, manage your routes, and earn money from completed collections
                </p>
                <p style={{ marginBottom: '2rem', fontSize: '0.875rem', opacity: '0.7' }}>
                  🔒 Authentication required to access portal
                </p>
                <Link
                  to="/collector"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    padding: '0.75rem 2rem',
                    borderRadius: '0.5rem',
                    textDecoration: 'none',
                    display: 'inline-block',
                    fontWeight: '500',
                    border: '1px solid rgba(255,255,255,0.3)'
                  }}
                >
                  Enter Portal →
                </Link>
              </div>
            </div>

            {/* Real-time Status */}
            <div style={{
              marginTop: '3rem',
              padding: '1rem',
              backgroundColor: '#f0fdf4',
              borderRadius: '0.5rem',
              border: '1px solid #bbf7d0'
            }}>
              <p style={{ color: '#166534', fontWeight: '500' }}>
                🔴 Real-time updates active • All changes sync instantly across devices
              </p>
            </div>

            {/* Debug Auth Status */}
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#fef3c7',
              borderRadius: '0.5rem',
              border: '1px solid #fbbf24'
            }}>
              <p style={{ color: '#92400e', fontWeight: '500', fontSize: '0.875rem' }}>
                🔧 Debug: Auth Status - Loading: {loading ? 'Yes' : 'No'} | User: {user ? `✅ ${user.email}` : '❌ Not logged in'}
              </p>
              <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#92400e' }}>
                <p>🔗 Demo Links (No Auth Required):</p>
                <p>• <a href="/citizen?demo=true" style={{ color: '#1d4ed8', textDecoration: 'underline' }}>Citizen Portal Demo</a></p>
                <p>• <a href="/collector?demo=true" style={{ color: '#1d4ed8', textDecoration: 'underline' }}>Collector Portal Demo</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Hero Section with Video Background */}
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1
          }}
        >
          <source src="/assets/videos/waste-management-bg.mp4" type="video/mp4" />
        </video>
        
        {/* Video Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%)',
          zIndex: 2
        }}></div>
        {/* Navigation */}
        <nav style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '1rem 2rem',
          zIndex: 15,
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '2rem' }}>🌱</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                EcoWaste
              </span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <a
                href="/citizen?demo=true"
                style={{
                  backgroundColor: 'rgba(59,130,246,0.9)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}
              >
                🏠 Demo Citizen
              </a>
              <a
                href="/collector?demo=true"
                style={{
                  backgroundColor: 'rgba(16,185,129,0.9)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}
              >
                🚛 Demo Collector
              </a>
              <button
                onClick={() => setShowAuthModal(true)}
                style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Get Started
            </button>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
          minHeight: '100vh',
          position: 'relative',
          zIndex: 5
        }}>
          <div style={{ color: 'white' }}>
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: 'bold',
              lineHeight: '1.1',
              marginBottom: '1.5rem'
            }}>
              Smart Waste Management for a
              <span style={{
                background: 'linear-gradient(45deg, #10b981, #3b82f6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'block'
              }}>
                Cleaner Future
              </span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              opacity: '0.9',
              marginBottom: '2rem',
              lineHeight: '1.6'
            }}>
              Connect citizens with waste collectors through our real-time platform. 
              Request pickups, track progress, and contribute to a sustainable environment.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => setShowAuthModal(true)}
                style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  padding: '1rem 2rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
              >
                Start Now →
              </button>
              <button
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '1rem 2rem',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderRadius: '0.5rem',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '15rem',
              opacity: '0.1',
              position: 'absolute',
              right: '-5rem',
              top: '50%',
              transform: 'translateY(-50%)'
            }}>
              ♻️
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '3rem',
              borderRadius: '2rem',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🌍</div>
              <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>
                Real-Time Platform
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                Instant updates • Live tracking • Smart routing
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" style={{ padding: '6rem 2rem', backgroundColor: '#f8fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              Powerful Features
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
              Everything you need for efficient waste management
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {/* Feature 1 */}
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Real-Time Updates
              </h3>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Instant notifications and live tracking of pickup requests. 
                See changes happen in real-time across all devices.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Smart Matching
              </h3>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Intelligent system matches pickup requests with nearby collectors 
                for optimal efficiency and reduced carbon footprint.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏆</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Reward System
              </h3>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Earn points for responsible waste disposal and collectors 
                earn money for completed pickups. Win-win for everyone!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery Section */}
      <div style={{ padding: '6rem 2rem', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              Our Impact in Action
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
              See how we're making a difference in waste management and environmental sustainability
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {/* Gallery Item 1 */}
            <div style={{
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              backgroundColor: 'white'
            }}>
              <img 
                src="/assets/images/recycling-team.jpeg" 
                alt="Professional recycling team at work"
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#111827' }}>
                  Professional Team
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  Our expert waste collectors ensure efficient and safe pickup services for all types of waste materials.
                </p>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div style={{
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              backgroundColor: 'white'
            }}>
              <img 
                src="/assets/images/environmental-ethics.jpeg" 
                alt="Environmental sustainability and ethics"
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#111827' }}>
                  Environmental Ethics
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  Committed to sustainable practices that protect our environment and promote responsible waste management.
                </p>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div style={{
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              backgroundColor: 'white'
            }}>
              <img 
                src="/assets/images/waste-management.jpeg" 
                alt="Modern waste management facility"
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#111827' }}>
                  Smart Infrastructure
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  State-of-the-art facilities and technology-driven solutions for comprehensive waste management.
                </p>
              </div>
            </div>

            {/* Gallery Item 4 */}
            <div style={{
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              backgroundColor: 'white'
            }}>
              <img 
                src="/assets/images/recyclable-materials.jpeg" 
                alt="Various recyclable materials and sorting"
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#111827' }}>
                  Material Recovery
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  Advanced sorting and processing systems to maximize recycling efficiency and material recovery rates.
                </p>
              </div>
            </div>

            {/* Gallery Item 5 */}
            <div style={{
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              backgroundColor: 'white'
            }}>
              <img 
                src="/assets/images/industrial-bins.jpeg" 
                alt="Industrial waste bins and collection systems"
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#111827' }}>
                  Industrial Solutions
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  Scalable solutions for industrial and commercial waste management with specialized collection systems.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div style={{
            textAlign: 'center',
            marginTop: '4rem',
            padding: '3rem',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            borderRadius: '1rem',
            color: 'white'
          }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Ready to Make a Difference?
            </h3>
            <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: '0.9' }}>
              Join thousands of users making their communities cleaner and greener
            </p>
            <button
              onClick={() => setShowAuthModal(true)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                padding: '1rem 2rem',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '0.5rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              Get Started Today →
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Map Section */}
      <div style={{ padding: '6rem 2rem', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              Find Collectors Near You
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
              Discover waste collectors in Indian cities with our interactive map
            </p>
          </div>

          <div style={{
            backgroundColor: '#f8fafc',
            padding: '2rem',
            borderRadius: '1rem',
            border: '1px solid #e5e7eb'
          }}>
            <CollectorMap 
              selectedCity="all" 
              onCollectorSelect={(collector) => {
                alert(`Contact ${collector.name}\nPhone: ${collector.phone}\nCity: ${collector.city}\nSpecialties: ${collector.specialties.join(', ')}`);
              }}
            />
          </div>
        </div>
      </div>

      {/* Contact & Information Section */}
      <div style={{ padding: '6rem 2rem', backgroundColor: '#f8fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              Get in Touch
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
              Have questions? We're here to help you with your waste management needs
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem'
          }}>
            {/* Contact Information */}
            <div style={{
              backgroundColor: 'white',
              padding: '3rem 2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem', color: '#111827' }}>
                Contact Information
              </h3>
              
              <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>📧</div>
                <div>
                  <div style={{ fontWeight: '600', color: '#111827' }}>Email</div>
                  <div style={{ color: '#6b7280' }}>support@ecowaste.com</div>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>📞</div>
                <div>
                  <div style={{ fontWeight: '600', color: '#111827' }}>Phone</div>
                  <div style={{ color: '#6b7280' }}>+1 (555) 123-4567</div>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>📍</div>
                <div>
                  <div style={{ fontWeight: '600', color: '#111827' }}>Address</div>
                  <div style={{ color: '#6b7280' }}>123 Green Street, Eco City, EC 12345</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>🕒</div>
                <div>
                  <div style={{ fontWeight: '600', color: '#111827' }}>Operating Hours</div>
                  <div style={{ color: '#6b7280' }}>24/7 Service Available</div>
                </div>
              </div>
            </div>

            {/* About the Platform */}
            <div style={{
              backgroundColor: 'white',
              padding: '3rem 2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem', color: '#111827' }}>
                About EcoWaste Platform
              </h3>
              
              <p style={{ color: '#6b7280', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                EcoWaste is a revolutionary smart waste management platform that connects citizens with professional waste collectors through real-time technology.
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>🌟 Key Features:</h4>
                <ul style={{ color: '#6b7280', lineHeight: '1.6', paddingLeft: '1rem' }}>
                  <li>Real-time pickup request system</li>
                  <li>Smart route optimization</li>
                  <li>Environmental impact tracking</li>
                  <li>Reward points system</li>
                  <li>24/7 customer support</li>
                </ul>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>🎯 Mission:</h4>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  To create cleaner, more sustainable communities through innovative waste management technology and environmentally responsible practices.
                </p>
              </div>

              <div>
                <h4 style={{ fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>📊 Platform Stats:</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                  <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>1000+</div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Active Users</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb' }}>500+</div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Collectors</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{
            marginTop: '4rem',
            padding: '2rem',
            backgroundColor: '#111827',
            borderRadius: '1rem',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>🌱</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>EcoWaste</span>
            </div>
            <p style={{ opacity: '0.8', marginBottom: '1rem' }}>
              Making the world cleaner, one pickup at a time.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', fontSize: '0.875rem' }}>
              <span>© 2025 EcoWaste Platform</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span>Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '3rem',
            borderRadius: '1rem',
            maxWidth: '400px',
            width: '90%',
            boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>
                {isSignup ? 'Create Account' : 'Welcome Back'}
              </h2>
              <button
                onClick={() => setShowAuthModal(false)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: '#6b7280'
                }}
              >
                ×
              </button>
            </div>

            {error && (
              <div style={{
                backgroundColor: '#fef2f2',
                color: '#dc2626',
                padding: '0.75rem',
                borderRadius: '0.375rem',
                marginBottom: '1rem',
                fontSize: '0.875rem'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {isSignup && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    marginBottom: '1rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '1rem'
                  }}
                />
              )}
              
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  marginBottom: '1rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '1rem'
                }}
              />
              
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  marginBottom: '1.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '1rem'
                }}
              />
              
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  padding: '0.75rem',
                  border: 'none',
                  borderRadius: '0.375rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  marginBottom: '1rem'
                }}
              >
                {isSignup ? 'Create Account' : 'Sign In'}
              </button>
              
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                style={{
                  width: '100%',
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  cursor: 'pointer'
                }}
              >
                {isSignup ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfessionalLanding;