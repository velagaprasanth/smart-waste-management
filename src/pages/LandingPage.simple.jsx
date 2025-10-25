import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div style={{ width: '100vw', minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Hero Section - Attractive Banner */}
      <div style={{
        position: 'relative',
        color: 'white',
        padding: '6rem 1rem',
        textAlign: 'center',
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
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
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
            zIndex: 1
          }}
        >
          <source src="/assets/videos/background-video.mp4" type="video/mp4" />
        </video>
        
        {/* Dark overlay for better text readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 2
        }} />
        
        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          fontSize: '4rem',
          opacity: '0.2',
          zIndex: 3
        }}><img src="https://img.icons8.com/color/96/recycle.png" alt="Recycle" style={{width: '64px', height: '64px'}} /></div>
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          fontSize: '3rem',
          opacity: '0.3',
          zIndex: 3
        }}><img src="https://img.icons8.com/color/48/plant.png" alt="Plant" style={{width: '48px', height: '48px'}} /></div>
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '20%',
          fontSize: '3.5rem',
          opacity: '0.2',
          zIndex: 3
        }}>🏙️</div>
        
        <div style={{ 
          position: 'relative', 
          zIndex: 4, 
          width: '100%', 
          maxWidth: '1200px', 
          margin: '0 auto',
          padding: '0 2rem'
        }}>
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: 'bold', 
            marginBottom: '1.5rem',
            textShadow: '3px 3px 8px rgba(0,0,0,0.7)'
          }}>
            <img src="https://img.icons8.com/color/48/plant.png" alt="Plant" style={{width: '32px', height: '32px', verticalAlign: 'middle', marginRight: '10px'}} />
            Keep Your City Clean
          </h1>
          <p style={{ 
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', 
            marginBottom: '2rem',
            maxWidth: '800px',
            margin: '0 auto 2rem auto',
            lineHeight: '1.6',
            textShadow: '2px 2px 6px rgba(0,0,0,0.7)'
          }}>
            Join our smart waste management platform to create a cleaner, greener future. 
            Connect with collectors, track your recycling, and earn rewards for making a difference.
          </p>
          
          {/* Main Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '2rem'
          }}>
            <Link 
              to="/register" 
              style={{
                backgroundColor: '#16a34a',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s',
                boxShadow: '0 8px 16px rgba(0,0,0,0.4)',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                border: '2px solid #16a34a'
              }}
            >
              🚀 Get Started Today
            </Link>
            <Link 
              to="/education" 
              style={{
                border: '2px solid rgba(255,255,255,0.9)',
                color: 'white',
                backgroundColor: 'rgba(255,255,255,0.1)',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
              }}
            >
              📚 Learn How to Recycle
            </Link>
          </div>

          {/* Quick Action Buttons */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link 
              to="/pickup-request" 
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: '500',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <img src="https://img.icons8.com/color/48/form.png" alt="Register" style={{width: '24px', height: '24px', verticalAlign: 'middle', marginRight: '8px'}} />
              Register Complaint / Pickup Request
            </Link>
            <Link 
              to="/collection-centers" 
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: '500',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              📍 Locate Nearby Collection Centers
            </Link>
          </div>
        </div>
      </div>

      {/* Mission and Vision Section */}
      <div style={{ padding: '4rem 1rem', backgroundColor: 'white' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              Our Mission & Vision
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
              Building a sustainable future through innovative waste management solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card text-center" style={{ 
              backgroundColor: '#f0f9ff',
              border: '2px solid #0ea5e9',
              borderRadius: '1rem',
              padding: '2rem',
              transition: 'transform 0.3s'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/target.png" alt="Target" style={{width: '64px', height: '64px'}} />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#0ea5e9' }}>
                Mission
              </h3>
              <p style={{ color: '#374151', lineHeight: '1.6' }}>
                To revolutionize waste management by connecting communities with smart technology, 
                making recycling accessible, efficient, and rewarding for everyone.
              </p>
            </div>
            
            <div className="card text-center" style={{ 
              backgroundColor: '#f0fdf4',
              border: '2px solid #16a34a',
              borderRadius: '1rem',
              padding: '2rem',
              transition: 'transform 0.3s'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👁️</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#16a34a' }}>
                Vision
              </h3>
              <p style={{ color: '#374151', lineHeight: '1.6' }}>
                A world where waste becomes a resource, cities are cleaner, and every citizen 
                actively participates in creating a sustainable environment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Impact Section - Before & After */}
      <div style={{ padding: '4rem 1rem', backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              <img src="https://img.icons8.com/color/48/earth-planet.png" alt="Earth" style={{width: '32px', height: '32px', verticalAlign: 'middle', marginRight: '10px'}} />
              The Impact of Our Actions
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280', maxWidth: '800px', margin: '0 auto' }}>
              See the difference proper waste management makes in our environment
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
            {/* Problem: Pollution */}
            <div className="card" style={{ 
              backgroundColor: '#fef2f2',
              border: '2px solid #f87171',
              borderRadius: '1rem',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <div style={{
                width: '100%',
                height: '250px',
                borderRadius: '0.5rem',
                backgroundImage: 'url("/assets/images/pollution-bottles.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                marginBottom: '1.5rem',
                border: '3px solid #f87171'
              }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc2626' }}>
                ❌ The Problem
              </h3>
              <p style={{ color: '#7f1d1d', fontSize: '1rem', lineHeight: '1.6' }}>
                <strong>Environmental Pollution:</strong> Improperly disposed plastic bottles and waste contaminate our soil, water sources, and harm wildlife. This creates lasting damage to our ecosystem.
              </p>
            </div>
            
            {/* Solution: Proper Management */}
            <div className="card" style={{ 
              backgroundColor: '#f0fdf4',
              border: '2px solid #22c55e',
              borderRadius: '1rem',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <div style={{
                width: '100%',
                height: '250px',
                borderRadius: '0.5rem',
                backgroundImage: 'url("/assets/images/recycling-organized.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                marginBottom: '1.5rem',
                border: '3px solid #22c55e'
              }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#16a34a' }}>
                <img src="https://img.icons8.com/color/48/checkmark.png" alt="Checkmark" style={{width: '24px', height: '24px', verticalAlign: 'middle', marginRight: '8px'}} />
                The Solution
              </h3>
              <p style={{ color: '#166534', fontSize: '1rem', lineHeight: '1.6' }}>
                <strong>Organized Recycling:</strong> Proper waste segregation and systematic collection transforms waste into valuable resources, protecting our environment and creating a sustainable future.
              </p>
            </div>
          </div>

          {/* Collection Process Showcase */}
          <div className="card" style={{ 
            backgroundColor: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            textAlign: 'center',
            border: '2px solid #3b82f6'
          }}>
            <div style={{
              width: '100%',
              height: '300px',
              borderRadius: '0.5rem',
              backgroundImage: 'url("/assets/images/collection-container.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              marginBottom: '1.5rem',
              border: '3px solid #3b82f6'
            }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#2563eb' }}>
              🗂️ Smart Collection System
            </h3>
            <p style={{ color: '#1e40af', fontSize: '1rem', lineHeight: '1.6', maxWidth: '600px', margin: '0 auto' }}>
              Our efficient collection system uses specialized containers and organized pickup schedules to ensure maximum recycling efficiency. 
              Every bottle collected contributes to a cleaner, greener future.
            </p>
          </div>
          
          {/* Call to Action */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              <img src="https://img.icons8.com/color/48/heart--v1.png" alt="Heart" style={{width: '32px', height: '32px', verticalAlign: 'middle', marginRight: '10px'}} />
              Be Part of the Solution
            </h3>
            <p style={{ fontSize: '1.125rem', color: '#6b7280', marginBottom: '2rem' }}>
              Join thousands of environmentally conscious citizens making a real difference
            </p>
            <Link 
              to="/register" 
              className="btn-primary"
              style={{
                backgroundColor: '#16a34a',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                display: 'inline-block'
              }}
            >
              <img src="https://img.icons8.com/color/48/plant.png" alt="Plant" style={{width: '32px', height: '32px', verticalAlign: 'middle', marginRight: '10px'}} />
              Start Making a Difference Today
            </Link>
          </div>
        </div>
      </div>

      {/* Waste Types Section */}
      <div style={{ padding: '4rem 1rem', backgroundColor: '#f9fafb' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              Waste Types We Handle
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
              We help you properly dispose of all types of waste materials
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card text-center" style={{ 
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              transition: 'all 0.3s',
              border: '2px solid #3b82f6',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/plastic-bottle.png" alt="Plastic" style={{width: '64px', height: '64px'}} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#3b82f6' }}>
                Plastic
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem' }}>
                Bottles, containers, packaging materials, plastic bags
              </p>
              <span style={{
                backgroundColor: '#dbeafe',
                color: '#1e40af',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                fontWeight: '500'
              }}>
                <img src="https://img.icons8.com/color/48/recycle.png" alt="Recyclable" style={{width: '16px', height: '16px', verticalAlign: 'middle', marginRight: '4px'}} />
                Recyclable
              </span>
            </div>
            
            <div className="card text-center" style={{ 
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              transition: 'all 0.3s',
              border: '2px solid #16a34a',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/paper.png" alt="Paper" style={{width: '64px', height: '64px'}} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#16a34a' }}>
                Paper
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem' }}>
                Newspapers, cardboard, office paper, magazines
              </p>
              <span style={{
                backgroundColor: '#dcfce7',
                color: '#166534',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                fontWeight: '500'
              }}>
                <img src="https://img.icons8.com/color/48/recycle.png" alt="Recyclable" style={{width: '16px', height: '16px', verticalAlign: 'middle', marginRight: '4px'}} />
                Recyclable
              </span>
            </div>
            
            <div className="card text-center" style={{ 
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              transition: 'all 0.3s',
              border: '2px solid #7c3aed',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/smartphone.png" alt="E-waste" style={{width: '64px', height: '64px'}} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#7c3aed' }}>
                E-waste
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem' }}>
                Electronics, batteries, appliances, computers
              </p>
              <span style={{
                backgroundColor: '#ede9fe',
                color: '#581c87',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                fontWeight: '500'
              }}>
                ⚠️ Special Handling
              </span>
            </div>
            
            <div className="card text-center" style={{ 
              backgroundColor: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              transition: 'all 0.3s',
              border: '2px solid #eab308',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/apple.png" alt="Organic" style={{width: '64px', height: '64px'}} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#eab308' }}>
                Organic
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem' }}>
                Food waste, garden trimmings, fruit peels
              </p>
              <span style={{
                backgroundColor: '#fef3c7',
                color: '#a16207',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                fontWeight: '500'
              }}>
                <img src="https://img.icons8.com/color/48/compost.png" alt="Compostable" style={{width: '16px', height: '16px', verticalAlign: 'middle', marginRight: '4px'}} />
                Compostable
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ padding: '4rem 1rem', backgroundColor: 'white' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
              Smart Features
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
              Everything you need for efficient waste management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center" style={{ 
              backgroundColor: '#fefefe',
              borderRadius: '1rem',
              padding: '2rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/smartphone.png" alt="App" style={{width: '48px', height: '48px'}} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Smart Pickup Requests
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                Schedule pickups with photo verification, address details, and preferred time slots
              </p>
              <Link to="/pickup-request" className="btn-primary" style={{ textDecoration: 'none' }}>
                Request Pickup
              </Link>
            </div>
            
            <div className="card text-center" style={{ 
              backgroundColor: '#fefefe',
              borderRadius: '1rem',
              padding: '2rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Collection Centers Map
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                Find nearby collection centers with GPS navigation and operating hours
              </p>
              <Link to="/collection-centers" className="btn-primary" style={{ textDecoration: 'none' }}>
                Find Centers
              </Link>
            </div>
            
            <div className="card text-center" style={{ 
              backgroundColor: '#fefefe',
              borderRadius: '1rem',
              padding: '2rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                <img src="https://img.icons8.com/color/96/trophy.png" alt="Rewards" style={{width: '48px', height: '48px'}} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
                Rewards & Points
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                Earn points for recycling and redeem them for vouchers and rewards
              </p>
              <Link to="/rewards" className="btn-primary" style={{ textDecoration: 'none' }}>
                View Rewards
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div style={{ padding: '4rem 1rem', backgroundColor: '#16a34a', color: 'white' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Our Impact
            </h2>
            <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
              Together, we're making a difference
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                10,000+
              </div>
              <p style={{ opacity: '0.9' }}>Pickups Completed</p>
            </div>
            <div className="text-center">
              <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                5,000+
              </div>
              <p style={{ opacity: '0.9' }}>Active Users</p>
            </div>
            <div className="text-center">
              <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                50+
              </div>
              <p style={{ opacity: '0.9' }}>Collection Centers</p>
            </div>
            <div className="text-center">
              <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                98%
              </div>
              <p style={{ opacity: '0.9' }}>Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div style={{ padding: '4rem 1rem', backgroundColor: '#111827', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Ready to Make a Difference?
          </h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: '0.9' }}>
            Join thousands of citizens already using our platform to create a cleaner, more sustainable environment.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              to="/register" 
              style={{
                backgroundColor: '#16a34a',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s'
              }}
            >
              🚀 Sign Up Now
            </Link>
            <Link 
              to="/contact" 
              style={{
                border: '2px solid #16a34a',
                color: '#16a34a',
                backgroundColor: 'transparent',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                transition: 'all 0.3s'
              }}
            >
              📞 Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;