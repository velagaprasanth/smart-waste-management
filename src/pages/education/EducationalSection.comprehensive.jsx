import { useState } from 'react';

function EducationalSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Mock data for educational content
  const [articles] = useState([
    {
      id: 1,
      title: 'The Complete Guide to Waste Segregation',
      category: 'segregation',
      author: 'Dr. Sarah Green',
      date: '2024-01-10',
      readTime: '8 min read',
      excerpt: 'Learn the proper way to separate different types of waste for maximum recycling efficiency and environmental impact.',
      content: `
        <p>Proper waste segregation is the foundation of effective waste management. By separating waste at the source, we can significantly increase recycling rates and reduce environmental impact.</p>
        
        <h3>Types of Waste Categories</h3>
        <ul>
          <li><strong>Organic Waste:</strong> Kitchen scraps, garden waste, food leftovers</li>
          <li><strong>Recyclable Waste:</strong> Paper, cardboard, plastic bottles, glass containers</li>
          <li><strong>Electronic Waste:</strong> Old phones, computers, batteries, appliances</li>
          <li><strong>Hazardous Waste:</strong> Chemicals, paint, medical waste, batteries</li>
        </ul>
        
        <h3>Best Practices</h3>
        <p>Always clean containers before recycling, remove labels when possible, and separate different materials into designated bins.</p>
      `,
      image: '/api/placeholder/400/250',
      tags: ['recycling', 'environment', 'guide'],
      likes: 245,
      shares: 89,
      featured: true
    },
    {
      id: 2,
      title: '10 Creative DIY Projects from Recycled Materials',
      category: 'diy',
      author: 'Mike Creative',
      date: '2024-01-08',
      readTime: '12 min read',
      excerpt: 'Transform your everyday waste into beautiful and functional items with these easy DIY recycling projects.',
      content: `
        <p>Recycling doesn't have to mean just putting items in a bin. Get creative and give new life to everyday objects!</p>
        
        <h3>Project 1: Plastic Bottle Planters</h3>
        <p>Turn plastic bottles into beautiful hanging gardens for your home or office.</p>
        
        <h3>Project 2: Cardboard Organizers</h3>
        <p>Create custom storage solutions using cardboard boxes and tubes.</p>
        
        <h3>Project 3: Glass Jar Lanterns</h3>
        <p>Transform glass jars into decorative lighting for your garden or patio.</p>
      `,
      image: '/api/placeholder/400/250',
      tags: ['diy', 'creative', 'upcycling'],
      likes: 189,
      shares: 156,
      featured: false
    },
    {
      id: 3,
      title: 'The Environmental Impact of Electronic Waste',
      category: 'environment',
      author: 'Prof. Emily Earth',
      date: '2024-01-05',
      readTime: '6 min read',
      excerpt: 'Understanding the serious environmental consequences of improper e-waste disposal and how we can make a difference.',
      content: `
        <p>Electronic waste is one of the fastest-growing waste streams globally, with serious environmental implications if not handled properly.</p>
        
        <h3>The Problem</h3>
        <p>E-waste contains toxic materials like lead, mercury, and cadmium that can contaminate soil and water sources.</p>
        
        <h3>The Solution</h3>
        <p>Proper e-waste recycling can recover valuable materials while preventing environmental contamination.</p>
        
        <h3>What You Can Do</h3>
        <ul>
          <li>Use certified e-waste recycling centers</li>
          <li>Donate working electronics</li>
          <li>Buy refurbished devices when possible</li>
          <li>Extend device lifespan through proper care</li>
        </ul>
      `,
      image: '/api/placeholder/400/250',
      tags: ['e-waste', 'environment', 'pollution'],
      likes: 167,
      shares: 92,
      featured: true
    },
    {
      id: 4,
      title: 'Composting 101: Turn Waste into Garden Gold',
      category: 'composting',
      author: 'Garden Guru',
      date: '2024-01-03',
      readTime: '10 min read',
      excerpt: 'Learn how to transform your organic waste into nutrient-rich compost for your garden.',
      content: `
        <p>Composting is nature's way of recycling organic matter into nutrient-rich soil amendment.</p>
        
        <h3>Getting Started</h3>
        <p>You'll need a mix of "green" materials (nitrogen-rich) and "brown" materials (carbon-rich).</p>
        
        <h3>Green Materials</h3>
        <ul>
          <li>Fruit and vegetable scraps</li>
          <li>Coffee grounds</li>
          <li>Fresh grass clippings</li>
        </ul>
        
        <h3>Brown Materials</h3>
        <ul>
          <li>Dry leaves</li>
          <li>Paper</li>
          <li>Cardboard</li>
        </ul>
      `,
      image: '/api/placeholder/400/250',
      tags: ['composting', 'gardening', 'organic'],
      likes: 203,
      shares: 145,
      featured: false
    },
    {
      id: 5,
      title: 'Zero Waste Living: A Beginner\'s Guide',
      category: 'lifestyle',
      author: 'Zero Waste Zoe',
      date: '2024-01-01',
      readTime: '15 min read',
      excerpt: 'Discover practical steps to reduce your environmental footprint and embrace a zero waste lifestyle.',
      content: `
        <p>Zero waste living is about reducing what we need, reusing what we have, and recycling what we can't avoid.</p>
        
        <h3>The 5 R's of Zero Waste</h3>
        <ol>
          <li><strong>Refuse:</strong> Say no to things you don't need</li>
          <li><strong>Reduce:</strong> Minimize what you do need</li>
          <li><strong>Reuse:</strong> Find new purposes for items</li>
          <li><strong>Recycle:</strong> Process materials for new use</li>
          <li><strong>Rot:</strong> Compost organic materials</li>
        </ol>
        
        <h3>Simple Swaps</h3>
        <p>Start with easy changes like reusable bags, water bottles, and containers.</p>
      `,
      image: '/api/placeholder/400/250',
      tags: ['zero-waste', 'lifestyle', 'sustainability'],
      likes: 298,
      shares: 187,
      featured: true
    },
    {
      id: 6,
      title: 'Plastic Pollution: Facts and Solutions',
      category: 'environment',
      author: 'Ocean Defender',
      date: '2023-12-28',
      readTime: '7 min read',
      excerpt: 'Explore the alarming facts about plastic pollution and discover actionable solutions for individuals and communities.',
      content: `
        <p>Plastic pollution has become one of the most pressing environmental issues of our time.</p>
        
        <h3>Shocking Statistics</h3>
        <ul>
          <li>8 million tons of plastic enter our oceans annually</li>
          <li>Only 9% of plastic waste is actually recycled</li>
          <li>Plastic takes 400+ years to decompose</li>
        </ul>
        
        <h3>Solutions</h3>
        <p>From individual actions to policy changes, everyone has a role to play in reducing plastic pollution.</p>
      `,
      image: '/api/placeholder/400/250',
      tags: ['plastic', 'pollution', 'ocean'],
      likes: 156,
      shares: 234,
      featured: false
    }
  ]);

  const [tips] = useState([
    {
      id: 1,
      title: 'Reduce Paper Waste',
      tip: 'Go digital with bills and receipts. Use both sides of paper when printing.',
      icon: '📄'
    },
    {
      id: 2,
      title: 'Reuse Glass Jars',
      tip: 'Clean glass jars make perfect storage containers for pantry items.',
      icon: '🫙'
    },
    {
      id: 3,
      title: 'Compost Food Scraps',
      tip: 'Turn vegetable peels and coffee grounds into nutrient-rich soil.',
      icon: '🌱'
    },
    {
      id: 4,
      title: 'Repair Before Replace',
      tip: 'Fix broken items before buying new ones. Learn basic repair skills.',
      icon: '🔧'
    },
    {
      id: 5,
      title: 'Buy in Bulk',
      tip: 'Reduce packaging waste by purchasing items in bulk with reusable containers.',
      icon: '🛍️'
    },
    {
      id: 6,
      title: 'Donate Old Clothes',
      tip: 'Give clothes a second life by donating to charity or clothing banks.',
      icon: '👕'
    }
  ]);

  const [infographics] = useState([
    {
      id: 1,
      title: 'Recycling Symbols Decoded',
      description: 'Learn what those numbers and symbols on plastic containers really mean.',
      image: '/api/placeholder/300/400',
      downloadUrl: '#'
    },
    {
      id: 2,
      title: 'Composting Timeline',
      description: 'Visual guide showing how long different materials take to decompose.',
      image: '/api/placeholder/300/400',
      downloadUrl: '#'
    },
    {
      id: 3,
      title: 'E-Waste Facts',
      description: 'Shocking statistics about electronic waste around the world.',
      image: '/api/placeholder/300/400',
      downloadUrl: '#'
    },
    {
      id: 4,
      title: 'Ocean Plastic Impact',
      description: 'How plastic pollution affects marine life and ecosystems.',
      image: '/api/placeholder/300/400',
      downloadUrl: '#'
    }
  ]);

  const categories = [
    { id: 'all', label: 'All Articles', icon: '📚' },
    { id: 'segregation', label: 'Waste Segregation', icon: '🗂️' },
    { id: 'diy', label: 'DIY Projects', icon: '🔨' },
    { id: 'environment', label: 'Environment', icon: '🌍' },
    { id: 'composting', label: 'Composting', icon: '🌱' },
    { id: 'lifestyle', label: 'Lifestyle', icon: '🌿' }
  ];

  const filteredArticles = activeCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  const featuredArticles = articles.filter(article => article.featured);

  const openArticle = (article) => {
    setSelectedArticle(article);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedArticle(null);
  };

  const renderHeroSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
      color: 'white',
      padding: '4rem 2rem',
      borderRadius: '1rem',
      marginBottom: '3rem',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        🌱 EcoWaste Education Center
      </h1>
      <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.9 }}>
        Learn, Discover, and Act for a Sustainable Future
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📖</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>{articles.length}</div>
          <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Articles</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💡</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>{tips.length}</div>
          <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Tips</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>{infographics.length}</div>
          <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Infographics</div>
        </div>
      </div>
    </div>
  );

  const renderFeaturedArticles = () => (
    <div style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>
        ⭐ Featured Articles
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {featuredArticles.map(article => (
          <div key={article.id} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}
               onClick={() => openArticle(article)}>
            <div style={{
              width: '100%',
              height: '200px',
              backgroundColor: '#f3f4f6',
              backgroundImage: `url(${article.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                backgroundColor: '#16a34a',
                color: 'white',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.75rem',
                fontWeight: '600'
              }}>
                FEATURED
              </div>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <span className="badge">{article.category}</span>
                <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{article.readTime}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem', lineHeight: '1.4' }}>
                {article.title}
              </h3>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                {article.excerpt}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  By {article.author} • {article.date}
                </div>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                  <span>👍 {article.likes}</span>
                  <span>📤 {article.shares}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCategoryFilter = () => (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginBottom: '1rem'
      }}>
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            style={{
              padding: '0.75rem 1.5rem',
              border: activeCategory === category.id ? '2px solid #16a34a' : '2px solid #e5e7eb',
              borderRadius: '2rem',
              backgroundColor: activeCategory === category.id ? '#f0fdf4' : 'white',
              color: activeCategory === category.id ? '#16a34a' : '#6b7280',
              fontWeight: activeCategory === category.id ? '600' : '400',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <span>{category.icon}</span>
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );

  const renderArticleGrid = () => (
    <div style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>
        📚 All Articles
      </h2>
      {renderCategoryFilter()}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {filteredArticles.map(article => (
          <div key={article.id} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}
               onClick={() => openArticle(article)}>
            <div style={{
              width: '100%',
              height: '150px',
              backgroundColor: '#f3f4f6',
              backgroundImage: `url(${article.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} />
            <div style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                <span className="badge" style={{ fontSize: '0.75rem' }}>{article.category}</span>
                <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{article.readTime}</span>
              </div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem', lineHeight: '1.4' }}>
                {article.title}
              </h3>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', lineHeight: '1.4', marginBottom: '1rem' }}>
                {article.excerpt.substring(0, 100)}...
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                <div style={{ color: '#6b7280' }}>
                  {article.author} • {article.date}
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', color: '#6b7280' }}>
                  <span>👍 {article.likes}</span>
                  <span>📤 {article.shares}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderQuickTips = () => (
    <div style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>
        💡 Quick Tips & Tricks
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        {tips.map(tip => (
          <div key={tip.id} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{tip.icon}</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.75rem' }}>
              {tip.title}
            </h4>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', lineHeight: '1.5' }}>
              {tip.tip}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInfographics = () => (
    <div style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>
        📊 Educational Infographics
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {infographics.map(infographic => (
          <div key={infographic.id} className="card" style={{ overflow: 'hidden' }}>
            <div style={{
              width: '100%',
              height: '200px',
              backgroundColor: '#f3f4f6',
              backgroundImage: `url(${infographic.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} />
            <div style={{ padding: '1.25rem' }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.75rem' }}>
                {infographic.title}
              </h4>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', lineHeight: '1.4', marginBottom: '1rem' }}>
                {infographic.description}
              </p>
              <a 
                href={infographic.downloadUrl}
                className="btn-primary"
                style={{ 
                  width: '100%', 
                  textAlign: 'center', 
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  padding: '0.75rem'
                }}
              >
                📥 Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderModal = () => {
    if (!showModal || !selectedArticle) return null;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '1rem',
          maxWidth: '800px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative'
        }}>
          {/* Header Image */}
          <div style={{
            width: '100%',
            height: '250px',
            backgroundColor: '#f3f4f6',
            backgroundImage: `url(${selectedArticle.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '1rem 1rem 0 0',
            position: 'relative'
          }}>
            <button
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '1.25rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <span className="badge">{selectedArticle.category}</span>
              <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{selectedArticle.readTime}</span>
            </div>
            
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', lineHeight: '1.3' }}>
              {selectedArticle.title}
            </h1>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '2rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                By <span style={{ fontWeight: '600' }}>{selectedArticle.author}</span> • {selectedArticle.date}
              </div>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  👍 {selectedArticle.likes}
                </button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  📤 {selectedArticle.shares}
                </button>
              </div>
            </div>
            
            <div 
              style={{ 
                lineHeight: '1.7', 
                fontSize: '1rem',
                color: '#374151'
              }}
              dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
            />
            
            <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Tags:</strong>
                {selectedArticle.tags.map(tag => (
                  <span key={tag} className="badge" style={{ marginLeft: '0.5rem', fontSize: '0.75rem' }}>
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-primary" style={{ flex: 1 }}>
                  👍 Like Article
                </button>
                <button className="btn-secondary" style={{ flex: 1 }}>
                  📤 Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1400px', margin: '0 auto' }}>
      {renderHeroSection()}
      {renderFeaturedArticles()}
      {renderArticleGrid()}
      {renderQuickTips()}
      {renderInfographics()}
      {renderModal()}
    </div>
  );
}

export default EducationalSection;