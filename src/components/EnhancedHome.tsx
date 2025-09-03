import Home from "../imports/Home-6-1096";

export default function EnhancedHome() {
  return (
    <div className="relative w-full">
      {/* Apply global hover effects and transitions to the entire component */}
      <div className="[&_[data-name='Button']]:transition-all [&_[data-name='Button']]:duration-300 [&_[data-name='Button']]:hover:scale-105 [&_[data-name='Button']]:hover:shadow-lg [&_[data-name='Button']]:hover:shadow-white/20 [&_[data-name='Button']]:cursor-pointer">
        <div className="[&_[data-name='Logo']]:transition-all [&_[data-name='Logo']]:duration-300 [&_[data-name='Logo']]:hover:scale-105 [&_[data-name='Logo']]:cursor-pointer">
          <div className="[&_nav]:backdrop-blur-[4px] [&_nav]:transition-all [&_nav]:duration-500">
            <div className="[&_img]:transition-all [&_img]:duration-400 [&_img]:hover:scale-102 [&_img]:hover:brightness-110">
              <div className="[&_.group]:transition-all [&_.group]:duration-300">
                <Home />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        /* Enhanced Navigation Menu Hover Effects */
        [data-name="Nav menu"] > div {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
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
        
        /* Card and Container Hover Effects */
        [class*="card"]:hover,
        [class*="Card"]:hover,
        [class*="frame"]:hover,
        [class*="Frame"]:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        /* Text Hover Effects for Interactive Elements */
        .cursor-pointer:hover p,
        .group:hover p {
          color: #e3572b !important;
          transition: color 0.3s ease;
        }
        
        /* Smooth transitions for all interactive elements */
        [data-name],
        .cursor-pointer,
        .group {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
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
        
        /* Subtle animations for text elements */
        h1, h2, h3, p {
          transition: all 0.3s ease;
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
        
        /* Smooth color transitions */
        * {
          transition-property: color, background-color, border-color, fill, stroke;
          transition-duration: 0.3s;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </div>
  );
}