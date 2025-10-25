import { Link } from 'react-router-dom';
import { 
  RecycleIcon, 
  MapPinIcon, 
  AcademicCapIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline';

const LandingPage = () => {
  const wasteTypes = [
    {
      type: 'Plastic',
      icon: '🥤',
      description: 'Bottles, containers, packaging materials',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      type: 'Paper',
      icon: '📄',
      description: 'Newspapers, cardboard, office paper',
      color: 'bg-green-100 text-green-800'
    },
    {
      type: 'E-waste',
      icon: '📱',
      description: 'Electronics, batteries, appliances',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      type: 'Organic',
      icon: '🍎',
      description: 'Food waste, garden trimmings',
      color: 'bg-yellow-100 text-yellow-800'
    }
  ];

  const features = [
    {
      icon: <RecycleIcon className="w-8 h-8" />,
      title: 'Smart Collection',
      description: 'Schedule pickups and track your waste collection in real-time'
    },
    {
      icon: <MapPinIcon className="w-8 h-8" />,
      title: 'Find Centers',
      description: 'Locate nearby recycling centers and drop-off points'
    },
    {
      icon: <AcademicCapIcon className="w-8 h-8" />,
      title: 'Learn & Earn',
      description: 'Get rewarded for recycling and learn eco-friendly practices'
    },
    {
      icon: <ExclamationTriangleIcon className="w-8 h-8" />,
      title: 'Report Issues',
      description: 'Quickly report uncollected waste or environmental concerns'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Keep Your City Clean
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Join our smart waste management platform to create a cleaner, greener future. 
              Connect with collectors, track your recycling, and earn rewards for making a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register" 
                className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
              >
                Get Started Today
              </Link>
              <Link 
                to="/education" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
              >
                Learn How to Recycle
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L1440,32L1440,120L0,120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Building a sustainable future through innovative waste management solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mission</h3>
              <p className="text-gray-600">
                To revolutionize waste management by connecting communities with smart technology, 
                making recycling accessible, efficient, and rewarding for everyone.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vision</h3>
              <p className="text-gray-600">
                A world where waste becomes a resource, cities are cleaner, and every citizen 
                actively participates in creating a sustainable environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Waste Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Waste Types We Handle
            </h2>
            <p className="text-xl text-gray-600">
              We help you properly dispose of all types of waste materials
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wasteTypes.map((waste, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-200">
                <div className="text-5xl mb-4">{waste.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{waste.type}</h3>
                <p className="text-gray-600 mb-4">{waste.description}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${waste.color}`}>
                  Recyclable
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <p className="text-xl text-gray-600">
              Take action today for a cleaner tomorrow
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-200">
                <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link 
              to="/register" 
              className="btn-primary text-center"
            >
              Register Complaint / Pickup Request
            </Link>
            <Link 
              to="/contact" 
              className="btn-outline text-center"
            >
              Locate Nearby Collection Centers
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of citizens already using our platform to create a cleaner, 
            more sustainable environment. Every action counts!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Sign Up Now
            </Link>
            <Link 
              to="/education" 
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;