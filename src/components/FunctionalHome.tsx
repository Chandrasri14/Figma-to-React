import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Home from "../imports/Home-6-1096";

export default function FunctionalHome() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showContactModal, setShowContactModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);

  // Smooth scroll functionality
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    // In a real app, you'd send this to an API
    alert('Thank you for your message! We\'ll get back to you soon.');
    setContactForm({ name: '', email: '', message: '' });
    setShowContactModal(false);
  };

  // Handle property search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
    // In a real app, you'd filter properties or navigate to search results
    alert(`Searching for properties: "${searchQuery}"`);
    setShowSearchModal(false);
  };

  // Handle scroll down animation
  const handleScrollDown = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Navigation items
  const navItems = [
    { id: 'home', label: 'Home', active: true },
    { id: 'about', label: 'About us' },
    { id: 'listing', label: 'Listing', hasDropdown: true },
    { id: 'agents', label: 'Agents', hasDropdown: true }
  ];

  return (
    <div className="relative w-full">
      {/* Contact Modal */}
      {showContactModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowContactModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <textarea
                placeholder="Your Message"
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                className="w-full p-3 border rounded-lg h-32 resize-none"
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#e3572b] text-white py-3 rounded-lg hover:bg-[#d14520] transition-colors"
                >
                  Send Message
                </button>
                <button
                  type="button"
                  onClick={() => setShowContactModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* Search Modal */}
      {showSearchModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowSearchModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold mb-4">Find Your Dream Home</h3>
            <form onSubmit={handleSearch} className="space-y-4">
              <input
                type="text"
                placeholder="Enter location, property type, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-3 border rounded-lg"
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <select className="p-3 border rounded-lg">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Condo</option>
                  <option>Villa</option>
                </select>
                <select className="p-3 border rounded-lg">
                  <option>Price Range</option>
                  <option>$100k - $300k</option>
                  <option>$300k - $500k</option>
                  <option>$500k - $1M</option>
                  <option>$1M+</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#e3572b] text-white py-3 rounded-lg hover:bg-[#d14520] transition-colors"
                >
                  Search Properties
                </button>
                <button
                  type="button"
                  onClick={() => setShowSearchModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* Enhanced Home Component with Click Handlers */}
      <div 
        className="relative w-full"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          const button = target.closest('[data-name="Button"]');
          const logo = target.closest('[data-name="Logo"]');
          const scrollDown = target.closest('[data-name="Scroll down"]');
          const navItem = target.closest('[data-name="Nav menu"] > div');

          if (button) {
            e.preventDefault();
            const buttonText = button.querySelector('p')?.textContent;
            if (buttonText?.includes('Contact')) {
              setShowContactModal(true);
            } else if (buttonText?.includes('Find a house')) {
              setShowSearchModal(true);
            }
          }

          if (logo) {
            e.preventDefault();
            scrollToSection('home');
          }

          if (scrollDown) {
            e.preventDefault();
            handleScrollDown();
          }

          if (navItem) {
            e.preventDefault();
            const navText = navItem.querySelector('p')?.textContent?.toLowerCase();
            if (navText) {
              if (navText === 'home') {
                scrollToSection('home');
              } else if (navText === 'about us') {
                scrollToSection('about');
              } else if (navText === 'listing') {
                scrollToSection('listing');
              } else if (navText === 'agents') {
                scrollToSection('agents');
              }
            }
          }
        }}
      >
        <Home />
      </div>
      
      <style jsx global>{`
        /* Enhanced Navigation Menu Hover Effects */
        [data-name="Nav menu"] > div {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }
        
        [data-name="Nav menu"] > div:hover {
          transform: scale(1.05);
        }
        
        [data-name="Nav menu"] > div:hover p {
          color: white !important;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        }
        
        /* Chevron rotation on hover */
        [data-name="Nav menu"] > div:hover svg {
          transform: rotate(180deg);
          transition: transform 0.3s ease;
        }
        
        /* Enhanced Button Hover Effects */
        [data-name="Button"] {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
          z-index: 10;
        }
        
        [data-name="Button"]:hover {
          transform: scale(1.02);
          box-shadow: 0 8px 25px rgba(255, 255, 255, 0.15);
        }
        
        [data-name="Button"]:hover > div:first-child {
          background: rgba(255, 255, 255, 0.1) !important;
          border-radius: 40px;
        }
        
        [data-name="Button"]:hover p {
          color: white !important;
          text-shadow: 0 0 6px rgba(255, 255, 255, 0.6);
        }
        
        [data-name="Button"]:hover > div[aria-hidden="true"] {
          border-color: rgba(255, 255, 255, 0.6) !important;
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
        }
        
        /* Logo and Galaxy Hover Effects */
        [data-name="galaxy"] {
          transition: transform 0.3s ease;
        }
        
        [data-name="Logo"] {
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        [data-name="Logo"]:hover [data-name="galaxy"] {
          transform: scale(1.1) rotate(10deg);
        }
        
        [data-name="Logo"]:hover p {
          color: #e3572b !important;
          text-shadow: 0 0 10px rgba(227, 87, 43, 0.5);
        }
        
        /* Scroll Down Enhanced Animation */
        [data-name="Scroll down"] {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        
        [data-name="Scroll down"]:hover {
          transform: scale(1.1);
        }
        
        [data-name="Scroll down"]:hover [data-name="Group"] {
          animation: spin 2s linear infinite;
        }
        
        [data-name="Scroll down"]:hover svg {
          transform: translateY(8px);
          transition: transform 0.5s ease;
        }
        
        /* Navigation Bar Enhanced Backdrop */
        [data-name="Nav bar"] {
          transition: all 0.5s ease;
        }
        
        [data-name="Nav bar"]:hover {
          background: rgba(0, 0, 0, 0.6) !important;
          backdrop-filter: blur(6px);
        }
        
        /* Image Hover Effects */
        img {
          transition: all 0.4s ease;
        }
        
        img:hover {
          transform: scale(1.02);
          filter: brightness(1.1) contrast(1.05);
        }
        
        /* Card and Container Hover Effects - More Selective */
        [class*="card"]:not([data-name]):hover,
        [class*="Card"]:not([data-name]):hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        /* Enhanced focus states for accessibility */
        [data-name="Button"]:focus,
        [data-name="Logo"]:focus,
        [data-name="Nav menu"] > div:focus {
          outline: 2px solid #e3572b;
          outline-offset: 2px;
        }
        
        /* Keyframes for animations */
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        /* Background hover effects */
        [style*="background-image"]:hover {
          filter: brightness(1.05);
          transition: filter 0.5s ease;
        }
        
        /* Enhanced shadow effects on hover */
        [data-name="Button"]:hover,
        [data-name="Nav bar"]:hover,
        [data-name="Logo"]:hover {
          box-shadow: 0 8px 32px rgba(255, 255, 255, 0.15);
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Ensure buttons maintain visibility */
        [data-name="Button"] * {
          pointer-events: none;
        }
        
        [data-name="Button"] {
          pointer-events: auto;
        }
        
        /* Newsletter and form interactions */
        input:focus,
        textarea:focus,
        select:focus {
          outline: 2px solid #e3572b;
          outline-offset: 2px;
          border-color: #e3572b;
        }
        
        /* Property card hover effects */
        [class*="property"]:hover,
        [class*="listing"]:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
          transition: all 0.3s ease;
        }
        
        /* Team member hover effects */
        [class*="team"]:hover,
        [class*="member"]:hover {
          transform: scale(1.02);
          transition: all 0.3s ease;
        }
        
        /* Testimonial hover effects */
        [class*="testimonial"]:hover {
          transform: translateX(5px);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}