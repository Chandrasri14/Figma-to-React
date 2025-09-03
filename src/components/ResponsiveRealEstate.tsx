import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Home from "../imports/Home-6-1096";

interface Property {
  id: number;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  type: string;
  featured: boolean;
}

interface Agent {
  id: number;
  name: string;
  position: string;
  experience: string;
  sales: number;
  rating: number;
}

interface Testimonial {
  id: number;
  name: string;
  position: string;
  content: string;
  rating: number;
}

export default function ResponsiveRealEstate() {
  // State management
  const [showContactModal, setShowContactModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  // Dynamic content state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [propertiesSold, setPropertiesSold] = useState(1247);
  const [happyClients, setHappyClients] = useState(892);
  const [yearsExperience, setYearsExperience] = useState(15);
  const [ongoingProjects, setOngoingProjects] = useState(23);

  // Mock dynamic data
  const properties: Property[] = [
    {
      id: 1,
      title: "Modern Downtown Loft",
      price: "$750,000",
      location: "Manhattan, NY",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,200 sq ft",
      type: "Loft",
      featured: true
    },
    {
      id: 2,
      title: "Luxury Penthouse Suite",
      price: "$2,100,000",
      location: "Beverly Hills, CA",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,500 sq ft",
      type: "Penthouse",
      featured: true
    },
    {
      id: 3,
      title: "Cozy Family Home",
      price: "$485,000",
      location: "Austin, TX",
      bedrooms: 3,
      bathrooms: 2,
      area: "2,100 sq ft",
      type: "House",
      featured: false
    },
    {
      id: 4,
      title: "Waterfront Condo",
      price: "$920,000",
      location: "Miami Beach, FL",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,850 sq ft",
      type: "Condo",
      featured: true
    }
  ];

  const agents: Agent[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Senior Real Estate Agent",
      experience: "8 years",
      sales: 156,
      rating: 4.9
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Luxury Property Specialist",
      experience: "12 years",
      sales: 203,
      rating: 4.8
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Commercial Real Estate Expert",
      experience: "6 years",
      sales: 89,
      rating: 4.9
    }
  ];

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "David Martinez",
      position: "Tech Executive",
      content: "Skyline helped me find my dream home in Manhattan. Their service was exceptional!",
      rating: 5
    },
    {
      id: 2,
      name: "Lisa Thompson",
      position: "Marketing Director",
      content: "Professional, knowledgeable, and always available. Highly recommend Skyline!",
      rating: 5
    },
    {
      id: 3,
      name: "Robert Kim",
      position: "Investment Banker",
      content: "The team at Skyline made buying my first property a breeze. Outstanding service!",
      rating: 5
    }
  ];

  // Dynamic counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setPropertiesSold(prev => prev + Math.floor(Math.random() * 3));
      setHappyClients(prev => prev + Math.floor(Math.random() * 2));
      if (Math.random() > 0.7) {
        setOngoingProjects(prev => prev + (Math.random() > 0.5 ? 1 : -1));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Testimonial rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Form handlers
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setContactForm({ name: '', email: '', message: '' });
    setShowContactModal(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
    alert(`Searching for properties: "${searchQuery}"`);
    setShowSearchModal(false);
  };

  return (
    <div className="relative w-full min-h-screen">
      {/* Contact Modal */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">Get In Touch</h3>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all"
                  required
                />
                <textarea
                  placeholder="Your Message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg h-32 resize-none focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all"
                  required
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-[#e3572b] text-white py-4 rounded-lg hover:bg-[#d14520] transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg hover:bg-gray-200 transition-all duration-200 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {showSearchModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={() => setShowSearchModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">Find Your Dream Home</h3>
              <form onSubmit={handleSearch} className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter location, property type, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all"
                  required
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all">
                    <option>Property Type</option>
                    <option>Apartment</option>
                    <option>House</option>
                    <option>Condo</option>
                    <option>Villa</option>
                    <option>Loft</option>
                    <option>Penthouse</option>
                  </select>
                  <select className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all">
                    <option>Price Range</option>
                    <option>Under $300k</option>
                    <option>$300k - $500k</option>
                    <option>$500k - $750k</option>
                    <option>$750k - $1M</option>
                    <option>$1M - $2M</option>
                    <option>Over $2M</option>
                  </select>
                  <select className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none transition-all">
                    <option>Bedrooms</option>
                    <option>1 Bedroom</option>
                    <option>2 Bedrooms</option>
                    <option>3 Bedrooms</option>
                    <option>4+ Bedrooms</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-[#e3572b] text-white py-4 rounded-lg hover:bg-[#d14520] transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  >
                    Search Properties
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSearchModal(false)}
                    className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg hover:bg-gray-200 transition-all duration-200 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      

      {/* Main Content with Enhanced Click Handlers */}
      <div 
        className="relative w-full"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          const button = target.closest('[data-name="Button"]');
          const logo = target.closest('[data-name="Logo"]');
          const scrollDown = target.closest('[data-name="Scroll down"]');
          const navItem = target.closest('[data-name="Nav menu"] > div');

          // Handle button clicks - Fixed approach
          if (button && !button.hasAttribute('data-processed')) {
            e.preventDefault();
            e.stopPropagation();
            button.setAttribute('data-processed', 'true');
            setTimeout(() => button.removeAttribute('data-processed'), 100);
            
            const buttonText = button.querySelector('p')?.textContent?.toLowerCase() || '';
            
            if (buttonText.includes('contact')) {
              setShowContactModal(true);
            } else if (buttonText.includes('find a house') || buttonText.includes('find house')) {
              setShowSearchModal(true);
            } else if (buttonText.includes('subscribe') || buttonText.includes('newsletter')) {
              alert('Thank you for subscribing! You\'ll receive our latest property updates.');
            } else if (buttonText.includes('learn more') || buttonText.includes('view details')) {
              alert('More details coming soon!');
            }
          }

          // Handle other interactions
          if (logo && !button) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }

          if (scrollDown && !button) {
            e.preventDefault();
            window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
          }

          if (navItem && !button) {
            e.preventDefault();
            const navText = navItem.querySelector('p')?.textContent?.toLowerCase() || '';
            
            if (navText === 'home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (navText === 'about us') {
              window.scrollBy({ top: window.innerHeight * 1.2, behavior: 'smooth' });
            } else if (navText === 'listing') {
              window.scrollBy({ top: window.innerHeight * 2.4, behavior: 'smooth' });
            } else if (navText === 'agents') {
              window.scrollBy({ top: window.innerHeight * 3.6, behavior: 'smooth' });
            }
          }
        }}
      >
        <Home />
      </div>

      

      {/* Enhanced CSS with Fixed Button Styles */}
      <style jsx global>{`
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }
        
        /* Button fixes - Simplified and robust */
        [data-name="Button"] {
          cursor: pointer !important;
          transition: all 0.2s ease-in-out !important;
          position: relative !important;
          z-index: 1 !important;
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
        }
        
        [data-name="Button"]:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 20px rgba(255, 255, 255, 0.2) !important;
          z-index: 2 !important;
          visibility: visible !important;
          opacity: 1 !important;
        }
        
        [data-name="Button"]:hover > div {
          background: rgba(255, 255, 255, 0.15) !important;
        }
        
        [data-name="Button"]:hover p {
          color: white !important;
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.8) !important;
        }
        
        [data-name="Button"]:hover > div[aria-hidden="true"] {
          border-color: rgba(255, 255, 255, 0.8) !important;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.3) !important;
        }
        
        /* Navigation menu hover effects */
        [data-name="Nav menu"] > div {
          transition: all 0.3s ease !important;
          cursor: pointer !important;
        }
        
        [data-name="Nav menu"] > div:hover {
          transform: scale(1.05) !important;
        }
        
        [data-name="Nav menu"] > div:hover p {
          color: white !important;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.6) !important;
        }
        
        [data-name="Nav menu"] > div:hover svg {
          transform: rotate(180deg) !important;
          transition: transform 0.3s ease !important;
        }
        
        /* Logo hover effects */
        [data-name="Logo"] {
          cursor: pointer !important;
          transition: all 0.3s ease !important;
        }
        
        [data-name="Logo"]:hover [data-name="galaxy"] {
          transform: scale(1.1) rotate(10deg) !important;
        }
        
        [data-name="Logo"]:hover p {
          color: #e3572b !important;
          text-shadow: 0 0 10px rgba(227, 87, 43, 0.5) !important;
        }
        
        /* Scroll down animation */
        [data-name="Scroll down"] {
          cursor: pointer !important;
          transition: all 0.5s ease !important;
        }
        
        [data-name="Scroll down"]:hover {
          transform: scale(1.1) !important;
        }
        
        [data-name="Scroll down"]:hover [data-name="Group"] {
          animation: spin 2s linear infinite !important;
        }
        
        [data-name="Scroll down"]:hover svg {
          transform: translateY(8px) !important;
        }
        
        /* Navigation bar backdrop */
        [data-name="Nav bar"] {
          transition: all 0.5s ease !important;
        }
        
        [data-name="Nav bar"]:hover {
          background: rgba(0, 0, 0, 0.7) !important;
          backdrop-filter: blur(8px) !important;
        }
        
        /* Image hover effects */
        img {
          transition: all 0.4s ease !important;
        }
        
        img:hover {
          transform: scale(1.02) !important;
          filter: brightness(1.1) contrast(1.05) !important;
        }
        
        /* Galaxy rotation */
        [data-name="galaxy"] {
          transition: transform 0.3s ease !important;
        }
        
        /* Keyframe animations */
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        /* Focus states for accessibility */
        [data-name="Button"]:focus,
        [data-name="Logo"]:focus,
        [data-name="Nav menu"] > div:focus {
          outline: 2px solid #e3572b !important;
          outline-offset: 2px !important;
        }
        
        /* Responsive adjustments */
        @media (max-width: 1024px) {
          [data-name="Nav bar"] {
            width: 90% !important;
          }
        }
        
        @media (max-width: 768px) {
          [data-name="Nav bar"] {
            width: 95% !important;
            padding: 15px !important;
          }
          
          [data-name="Nav menu"] {
            flex-direction: column !important;
            gap: 1rem !important;
          }
        }
        
        /* Ensure all interactive elements are clickable */
        [data-name="Button"],
        [data-name="Logo"],
        [data-name="Nav menu"] > div,
        [data-name="Scroll down"] {
          pointer-events: auto !important;
        }
        
        /* Text selection styling */
        ::selection {
          background-color: #e3572b !important;
          color: white !important;
        }
      `}</style>
    </div>
  );
}