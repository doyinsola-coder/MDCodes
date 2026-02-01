import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronRight, ChevronDown, Code2, Cpu, Rocket, 
  Sparkles, Phone, Mail, ArrowRight 
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { 
      name: 'Services', 
      href: '#services',
      hasDropdown: true,
      dropdownItems: [
        { icon: <Code2 size={18} />, title: 'MERN Stack', desc: 'Full-stack development', href: '#mern' },
        { icon: <Cpu size={18} />, title: 'AI Integration', desc: 'Custom AI solutions', href: '#ai' },
        { icon: <Rocket size={18} />, title: 'MVP Launch', desc: 'Rapid prototyping', href: '#mvp' },
      ]
    },
    { name: 'AI Lab', href: '#ai-lab' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  const contactInfo = [
    { icon: <Phone size={14} />, text: '+1 (555) 123-4567' },
    { icon: <Mail size={14} />, text: 'hello@mdcodes.dev' },
  ];

  return (
    <>
      {/* Compact Top Info Bar */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ 
          y: scrolled ? -40 : 0, 
          opacity: scrolled ? 0 : 1,
          height: scrolled ? 0 : 'auto'
        }}
        transition={{ duration: 0.3 }}
        className="bg-gradient-to-r from-md-navy via-[#0d1f3a] to-md-navy border-b border-md-gold/10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-xs">
          <div className="flex items-center gap-5">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, color: '#D4AF37' }}
                className="flex items-center gap-2 text-gray-400 hover:text-md-gold cursor-pointer transition-colors"
              >
                {info.icon}
                <span className="hidden sm:inline">{info.text}</span>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 text-md-gold font-semibold"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span className="hidden md:inline">Now accepting new projects for Q1 2026</span>
            <span className="md:hidden">Q1 2026 Open</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Sticky Main Navbar - Compact */}
      <motion.nav
        initial={{ y: 0 }}
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-md-navy/98 backdrop-blur-xl shadow-2xl border-b border-md-gold/30' 
            : 'bg-md-navy/90 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo - Compact */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0 cursor-pointer group"
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-md-gold/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span className="relative text-xl md:text-2xl font-black tracking-tighter">
                  MD <span className="text-transparent bg-clip-text bg-gradient-to-r from-md-gold via-yellow-400 to-md-gold animate-gradient">CODES</span>
                </span>
              </div>
            </motion.div>

            {/* Desktop Menu - Compact */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.a
                    href={link.href}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ scale: 1.05 }}
                    className="relative px-3 py-2 text-sm font-semibold text-gray-300 hover:text-md-gold transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <ChevronDown 
                        size={14} 
                        className={`transition-transform duration-300 ${
                          activeDropdown === link.name ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                    
                    {/* Underline animation */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-md-gold to-yellow-400 group-hover:w-full transition-all duration-300" />
                  </motion.a>

                  {/* Compact Dropdown Menu */}
                  <AnimatePresence>
                    {link.hasDropdown && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-72 bg-[#0a1e3f]/98 backdrop-blur-2xl rounded-xl shadow-2xl border border-md-gold/20 overflow-hidden"
                      >
                        {/* Gradient accent */}
                        <div className="h-0.5 bg-gradient-to-r from-md-gold via-yellow-400 to-md-gold" />
                        
                        <div className="p-3 space-y-1">
                          {link.dropdownItems.map((item, i) => (
                            <motion.a
                              key={i}
                              href={item.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.04 }}
                              whileHover={{ x: 4, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                              className="flex items-start gap-3 p-3 rounded-lg hover:bg-md-gold/5 transition-all group/item cursor-pointer"
                            >
                              <div className="p-1.5 bg-gradient-to-br from-md-gold/20 to-yellow-600/20 rounded-lg text-md-gold group-hover/item:scale-110 transition-transform">
                                {item.icon}
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-bold text-white group-hover/item:text-md-gold transition-colors">
                                  {item.title}
                                </div>
                                <div className="text-xs text-gray-400 mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                              <ChevronRight 
                                size={14} 
                                className="text-gray-600 group-hover/item:text-md-gold opacity-0 group-hover/item:opacity-100 transition-all mt-1"
                              />
                            </motion.a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Compact CTA Button */}
            <div className="hidden lg:flex items-center">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)',
                }}
                whileTap={{ scale: 0.95 }}
                className="relative group bg-gradient-to-r from-md-gold to-yellow-500 text-md-navy px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 overflow-hidden shadow-lg"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10">Start Project</span>
                <ChevronRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-md-gold focus:outline-none p-2 rounded-lg hover:bg-md-gold/10 transition-colors"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={28} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={28} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/70 backdrop-blur-sm lg:hidden z-40"
                style={{ top: '64px' }}
              />

              {/* Compact Menu Panel */}
              <motion.div
                initial={{ opacity: 0, x: '100%' }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed right-0 bottom-0 w-full max-w-sm bg-gradient-to-b from-[#0a1e3f] via-[#0c2440] to-[#0a1e3f] lg:hidden overflow-y-auto shadow-2xl z-50"
                style={{ top: '64px' }}
              >
                {/* Decorative gradient */}
                <div className="h-0.5 bg-gradient-to-r from-md-gold via-yellow-400 to-md-gold" />

                <div className="p-5 space-y-3">
                  {/* Mobile Nav Links */}
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      {link.hasDropdown ? (
                        <div className="space-y-2">
                          <button
                            onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                            className="w-full flex items-center justify-between px-4 py-3 text-base font-semibold text-white hover:text-md-gold transition-colors rounded-lg hover:bg-white/5"
                          >
                            <span>{link.name}</span>
                            <ChevronDown 
                              size={18}
                              className={`transition-transform duration-300 ${
                                activeDropdown === link.name ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          
                          <AnimatePresence>
                            {activeDropdown === link.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden ml-3 space-y-1"
                              >
                                {link.dropdownItems.map((item, i) => (
                                  <motion.a
                                    key={i}
                                    href={item.href}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5 hover:bg-md-gold/10 transition-colors"
                                  >
                                    <div className="text-md-gold">{item.icon}</div>
                                    <div>
                                      <div className="font-semibold text-white text-sm">{item.title}</div>
                                      <div className="text-xs text-gray-400">{item.desc}</div>
                                    </div>
                                  </motion.a>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <a
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-4 py-3 text-base font-semibold text-white hover:text-md-gold transition-colors rounded-lg hover:bg-white/5"
                        >
                          {link.name}
                        </a>
                      )}
                    </motion.div>
                  ))}

                  {/* Compact Mobile CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="pt-4 space-y-2.5"
                  >
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="w-full bg-gradient-to-r from-md-gold to-yellow-500 text-md-navy py-3 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
                    >
                      Start a Project
                      <ArrowRight size={18} />
                    </button>
                    
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="w-full border-2 border-md-gold text-md-gold py-3 rounded-xl font-bold text-base hover:bg-md-gold hover:text-md-navy transition-colors"
                    >
                      Schedule Call
                    </button>
                  </motion.div>

                  {/* Compact Contact Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="pt-4 border-t border-white/10 space-y-2.5"
                  >
                    {contactInfo.map((info, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <div className="text-md-gold">{info.icon}</div>
                        <span>{info.text}</span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </>
  );
};

export default Navbar;