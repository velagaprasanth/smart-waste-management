const EducationSection = () => {
  const articles = [
    {
      title: "Complete Guide to Waste Segregation",
      excerpt: "Learn how to properly separate different types of waste for effective recycling.",
      image: "🗂️",
      category: "Guide"
    },
    {
      title: "DIY Recycling Projects for Home",
      excerpt: "Creative ways to repurpose waste materials into useful household items.",
      image: "🏠",
      category: "DIY"
    },
    {
      title: "Environmental Impact of Proper Waste Management",
      excerpt: "Understanding how proper waste disposal affects our planet's health.",
      image: "🌍",
      category: "Environment"
    },
    {
      title: "Composting Made Simple",
      excerpt: "Step-by-step guide to creating nutrient-rich compost from organic waste.",
      image: "🌱",
      category: "Organic"
    }
  ];

  const tips = [
    "Rinse containers before recycling to avoid contamination",
    "Remove labels and caps from bottles when possible",
    "Never mix different types of waste in the same bag",
    "Compost organic waste to reduce landfill burden",
    "Donate or sell items that are still usable",
    "Use both sides of paper before recycling"
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Learn to Make a Difference
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover best practices for waste management, recycling tips, and 
            environmental awareness to help build a sustainable future.
          </p>
        </div>

        {/* Quick Tips */}
        <div className="card mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Recycling Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Articles Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Educational Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
                <div className="text-6xl mb-4 text-center">{article.image}</div>
                <div className="mb-2">
                  <span className="inline-block bg-primary-100 text-primary-800 text-sm font-medium px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <button className="btn-outline">
                  Read More
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Waste Type Guide */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Waste Segregation Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🥤</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Plastic</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Bottles & containers</li>
                <li>• Packaging materials</li>
                <li>• Plastic bags</li>
                <li>• Food containers</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Paper</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Newspapers</li>
                <li>• Cardboard boxes</li>
                <li>• Office paper</li>
                <li>• Magazines</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">E-waste</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Mobile phones</li>
                <li>• Computers</li>
                <li>• Batteries</li>
                <li>• Appliances</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🍎</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Organic</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Food waste</li>
                <li>• Garden trimmings</li>
                <li>• Fruit peels</li>
                <li>• Leaves</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;