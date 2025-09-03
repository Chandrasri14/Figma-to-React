import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ResponsiveRealEstate from './ResponsiveRealEstate';

export default function MobileOptimizedRealEstate() {
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'agent', message: 'Hi! How can I help you find your dream property today?', time: '2:30 PM' }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [showQuickSearch, setShowQuickSearch] = useState(false);
  const [marketTrends, setMarketTrends] = useState({
    averagePrice: 785000,
    priceChange: 2.3,
    inventory: 234,
    daysOnMarket: 18
  });

  // Mock live market data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketTrends(prev => ({
        ...prev,
        averagePrice: prev.averagePrice + (Math.random() * 1000 - 500),
        priceChange: prev.priceChange + (Math.random() * 0.2 - 0.1),
        inventory: prev.inventory + Math.floor(Math.random() * 6 - 3),
        daysOnMarket: prev.daysOnMarket + Math.floor(Math.random() * 3 - 1)
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const quickSearchOptions = [
    { label: 'Under $500k', value: 'under-500k', icon: '💰' },
    { label: 'Family Homes', value: 'family-homes', icon: '🏠' },
    { label: 'Luxury Properties', value: 'luxury', icon: '✨' },
    { label: 'Condos', value: 'condos', icon: '🏢' },
    { label: 'New Listings', value: 'new', icon: '🆕' },
    { label: 'Open Houses', value: 'open-house', icon: '🚪' }
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const userMessage = {
        id: Date.now(),
        sender: 'user' as const,
        message: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setChatMessages(prev => [...prev, userMessage]);
      setNewMessage('');
      
      // Simulate agent response
      setTimeout(() => {
        const responses = [
          "I'd be happy to help you with that! Let me find some properties that match your criteria.",
          "That's a great question! Our average response time for property inquiries is under 2 hours.",
          "I can schedule a viewing for you right away. What time works best?",
          "Let me connect you with our specialist for that area. They have extensive local knowledge."
        ];
        
        const agentMessage = {
          id: Date.now() + 1,
          sender: 'agent' as const,
          message: responses[Math.floor(Math.random() * responses.length)],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setChatMessages(prev => [...prev, agentMessage]);
      }, 1500);
    }
  };

  const handleQuickSearch = (option: typeof quickSearchOptions[0]) => {
    alert(`Searching for ${option.label}... Found 127 matching properties!`);
    setShowQuickSearch(false);
  };

  return (
    <div className="relative min-h-screen">
      {/* Main Content */}
      <ResponsiveRealEstate />
      
      {/* Mobile-First Quick Actions */}
      <div className="fixed bottom-4 left-4 right-4 z-50 flex gap-2 md:hidden">
        <motion.button
          className="flex-1 bg-[#e3572b] text-white py-3 px-4 rounded-full shadow-lg flex items-center justify-center gap-2"
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowQuickSearch(!showQuickSearch)}
        >
          🔍 Quick Search
        </motion.button>
        <motion.button
          className="flex-1 bg-white text-[#e3572b] py-3 px-4 rounded-full shadow-lg flex items-center justify-center gap-2 border border-[#e3572b]"
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowLiveChat(!showLiveChat)}
        >
          💬 Live Chat
        </motion.button>
      </div>

      {/* Desktop Quick Actions */}
      <div className="hidden md:block fixed bottom-8 right-8 z-50">
        <div className="space-y-4">
          <motion.button
            className="bg-[#e3572b] text-white p-4 rounded-full shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowLiveChat(!showLiveChat)}
          >
            💬
          </motion.button>
          <motion.button
            className="bg-white text-[#e3572b] p-4 rounded-full shadow-lg hover:shadow-xl border border-[#e3572b]"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowQuickSearch(!showQuickSearch)}
          >
            🔍
          </motion.button>
        </div>
      </div>

      {/* Live Market Data Widget */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="fixed top-1/2 left-4 transform -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg z-40 hidden xl:block max-w-xs"
      >
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          📊 Live Market Data
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Avg. Price:</span>
            <span className="font-semibold text-[#e3572b]">
              ${Math.round(marketTrends.averagePrice).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Change:</span>
            <span className={`font-semibold ${marketTrends.priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {marketTrends.priceChange >= 0 ? '+' : ''}{marketTrends.priceChange.toFixed(1)}%
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Inventory:</span>
            <span className="font-semibold text-gray-800">{marketTrends.inventory}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Avg. DOM:</span>
            <span className="font-semibold text-gray-800">{marketTrends.daysOnMarket} days</span>
          </div>
        </div>
        <div className="mt-3 text-xs text-gray-500">Updates every 8 seconds</div>
      </motion.div>

      {/* Quick Search Modal */}
      <AnimatePresence>
        {showQuickSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setShowQuickSearch(false)}
          >
            <motion.div
              initial={{ y: 300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 300, opacity: 0 }}
              className="bg-white rounded-t-2xl md:rounded-2xl p-6 w-full max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">Quick Property Search</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {quickSearchOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    className="p-4 border border-gray-200 rounded-lg hover:border-[#e3572b] hover:bg-[#e3572b]/5 transition-all flex flex-col items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuickSearch(option)}
                  >
                    <span className="text-2xl">{option.icon}</span>
                    <span className="text-sm font-medium text-center">{option.label}</span>
                  </motion.button>
                ))}
              </div>
              <button
                onClick={() => setShowQuickSearch(false)}
                className="w-full mt-6 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Chat Modal */}
      <AnimatePresence>
        {showLiveChat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 md:inset-auto md:bottom-4 md:right-4 md:w-96 md:h-[500px] bg-black/50 md:bg-transparent z-50 flex items-end md:items-stretch justify-center md:justify-end p-4 md:p-0"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowLiveChat(false);
            }}
          >
            <motion.div
              initial={{ y: 300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 300, opacity: 0 }}
              className="bg-white rounded-t-2xl md:rounded-2xl w-full md:w-96 h-[70vh] md:h-full flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Chat Header */}
              <div className="bg-[#e3572b] text-white p-4 rounded-t-2xl flex justify-between items-center">
                <div>
                  <h3 className="font-bold">Live Support</h3>
                  <p className="text-sm opacity-90">Sarah Johnson - Online</p>
                </div>
                <button
                  onClick={() => setShowLiveChat(false)}
                  className="text-white/80 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.sender === 'user'
                          ? 'bg-[#e3572b] text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                      }`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e3572b] focus:border-[#e3572b] outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#e3572b] text-white px-4 py-3 rounded-lg hover:bg-[#d14520] transition-colors"
                  >
                    Send
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-40">
        <div className="flex justify-around">
          <button className="flex flex-col items-center gap-1 text-gray-600">
            <span>🏠</span>
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600">
            <span>🔍</span>
            <span className="text-xs">Search</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600">
            <span>❤️</span>
            <span className="text-xs">Saved</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600">
            <span>👤</span>
            <span className="text-xs">Account</span>
          </button>
        </div>
      </div>

      {/* Notification Toast */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 hidden"
        id="notification-toast"
      >
        <p className="text-sm">New property matches your criteria!</p>
      </motion.div>
    </div>
  );
}