import { useState } from 'react';
import { motion } from 'motion/react';
import Home from "../imports/Home-6-1096";

export default function EnhancedHomeWithSections() {
  const [showContactModal, setShowContactModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setContactForm({ name: '', email: '', message: '' });
    setShowContactModal(false);
  };

  // Handle property search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
    alert(`Searching for properties: "${searchQuery}"`);
    setShowSearchModal(false);
  };

  // Smooth scroll functionality
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Contact Us</h3>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none"
                required
              />
              <textarea
                placeholder="Your Message"
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                className="w-full p-3 border rounded-lg h-32 resize-none focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none"
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#e3572b] text-white py-3 rounded-lg hover:bg-[#d14520] transition-colors font-medium"
                >
                  Send Message
                </button>
                <button
                  type="button"
                  onClick={() => setShowContactModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors font-medium"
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
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Find Your Dream Home</h3>
            <form onSubmit={handleSearch} className="space-y-4">
              <input
                type="text"
                placeholder="Enter location, property type, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none"
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <select className="p-3 border rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Condo</option>
                  <option>Villa</option>
                </select>
                <select className="p-3 border rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none">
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
                  className="flex-1 bg-[#e3572b] text-white py-3 rounded-lg hover:bg-[#d14520] transition-colors font-medium"
                >
                  Search Properties
                </button>
                <button
                  type="button"
                  onClick={() => setShowSearchModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* Newsletter Signup Handler */}
      <div
        className="relative w-full"
        onSubmit={(e) => {
          const form = e.target as HTMLFormElement;
          if (form.tagName === 'FORM') {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]') as HTMLInputElement;
            if (emailInput && emailInput.value) {
              alert(`Thank you for subscribing with email: ${emailInput.value}`);
              emailInput.value = '';
            }
          }
        }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          const button = target.closest('[data-name="Button"]');
          const logo = target.closest('[data-name="Logo"]');
          const scrollDown = target.closest('[data-name="Scroll down"]');
          const navItem = target.closest('[data-name="Nav menu"] > div');

          // Handle button clicks
          if (button) {
            e.preventDefault();
            const buttonText = button.querySelector('p')?.textContent?.toLowerCase() || '';
            
            if (buttonText.includes('contact')) {
              setShowContactModal(true);
            } else if (buttonText.includes('find a house') || buttonText.includes('find house')) {
              setShowSearchModal(true);
            } else if (buttonText.includes('subscribe') || buttonText.includes('newsletter')) {
              const emailInput = button.closest('form')?.querySelector('input[type="email"]') as HTMLInputElement;
              if (emailInput && emailInput.value) {
                alert(`Thank you for subscribing with email: ${emailInput.value}`);
                emailInput.value = '';
              } else {
                alert('Please enter a valid email address');
              }
            } else if (buttonText.includes('learn more') || buttonText.includes('view details')) {
              alert('More details coming soon!');
            }
          }

          // Handle logo click
          if (logo) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }

          // Handle scroll down
          if (scrollDown) {
            e.preventDefault();
            window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
          }

          // Handle navigation menu
          if (navItem) {
            e.preventDefault();
            const navText = navItem.querySelector('p')?.textContent?.toLowerCase() || '';
            
            if (navText === 'home') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (navText === 'about us') {
              // Scroll to about section (approximating based on typical layout)
              window.scrollBy({ top: window.innerHeight * 1.5, behavior: 'smooth' });
            } else if (navText === 'listing') {
              // Scroll to listings section
              window.scrollBy({ top: window.innerHeight * 2.5, behavior: 'smooth' });
            } else if (navText === 'agents') {
              // Scroll to agents section
              window.scrollBy({ top: window.innerHeight * 3.5, behavior: 'smooth' });
            }
          }

          // Handle property card clicks
          const propertyCard = target.closest('[class*="property"], [class*="listing"]');
          if (propertyCard) {
            alert('Property details would open here!');
          }

          // Handle team member clicks
          const teamMember = target.closest('[class*="team"], [class*="member"]');
          if (teamMember) {
            alert('Agent profile would open here!');
          }
        }}
      >
        <Home />
      </div>
      
      <style jsx global>{`
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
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
        
        /* Enhanced Button Hover Effects - Fixed visibility issue */
        [data-name="Button"] {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
          z-index: 1;
        }
        
        [data-name="Button"]:hover {
          transform: scale(1.02);
          box-shadow: 0 8px 25px rgba(255, 255, 255, 0.15);
          z-index: 2;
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
        
        /* Ensure buttons maintain their structure */
        [data-name="Button"] > div {
          pointer-events: none;
        }
        
        [data-name="Button"] > div > div {
          pointer-events: none;
        }
        
        [data-name="Button"] > div > div > p {
          pointer-events: none;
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
          cursor: pointer;
        }
        
        img:hover {
          transform: scale(1.02);
          filter: brightness(1.1) contrast(1.05);
        }
        
        /* Card Hover Effects */
        div[style*="background-image"]:hover {
          transform: translateY(-3px);
          transition: all 0.3s ease;
          cursor: pointer;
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
        
        /* Form input styling */
        input[type="email"]:focus,
        input:focus,
        textarea:focus,
        select:focus {
          outline: 2px solid #e3572b;
          outline-offset: 2px;
          border-color: #e3572b;
        }
        
        /* Text selection styling */
        ::selection {
          background-color: #e3572b;
          color: white;
        }
        
        /* Interactive cursor for clickable elements */
        [data-name="Button"],
        [data-name="Logo"],
        [data-name="Nav menu"] > div,
        [data-name="Scroll down"],
        img,
        div[style*="background-image"] {
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}