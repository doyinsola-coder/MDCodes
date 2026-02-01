import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Code2, Cpu, Rocket, Send, Sparkles, Github, 
  Linkedin, Twitter, ChevronRight, CheckCircle2,
  Zap, Shield, TrendingUp, Globe, Database, Brain,
  MessageSquare, Lightbulb, ArrowRight, Star
} from 'lucide-react';

// --- Components ---
// Import your premium navbar component here:
// import Navbar from './OptimizedNavbar';

// Floating Animation Component
const FloatingElement = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ 
      y: [0, -20, 0],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
  >
    {children}
  </motion.div>
);

// Particle Background
const ParticleBackground = () => {
  const particles = Array.from({ length: 50 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-md-gold/30 rounded-full"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
          }}
          animate={{
            y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)],
            x: [null, Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );
};

export default function MDCodesPage() {
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      text: "👋 Hello! I'm the MD Codes AI Architect. I can help you plan your next big project. What are you looking to build?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const handleAiQuery = () => {
    if (!query.trim()) return;
    
    // Add user message
    const userMessage = {
      type: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = {
        type: 'ai',
        text: `🚀 Excellent idea! For "${userMessage.text}", here's my analysis:

**Tech Stack Recommendation:**
• Frontend: React + TypeScript
• Backend: Node.js + Express
• Database: MongoDB + Redis
• AI Integration: Claude API / GPT-4

**Timeline:** 4-6 weeks for MVP
**Estimated Budget:** $15k-25k
**Team Size:** 2-3 developers

Ready to start? Let's schedule a technical deep-dive call! 📞`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2500);
  };

  const quickPrompts = [
    { icon: <Code2 size={16} />, text: "Build an AI SaaS platform", color: "from-blue-500 to-cyan-500" },
    { icon: <Zap size={16} />, text: "E-commerce with AI recommendations", color: "from-purple-500 to-pink-500" },
    { icon: <Lightbulb size={16} />, text: "Real estate platform with virtual tours", color: "from-orange-500 to-red-500" },
  ];

  const features = [
    { icon: <CheckCircle2 size={20} />, text: "Real-time Technical Roadmaps" },
    { icon: <TrendingUp size={20} />, text: "Cost & Timeline Estimates" },
    { icon: <Shield size={20} />, text: "Security Best Practices" },
    { icon: <Globe size={20} />, text: "Scalability Analysis" },
  ];

  return (
    <div className="font-sans bg-md-grey text-md-navy selection:bg-md-gold selection:text-md-navy overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }
        
        h1, h2, h3, .font-display {
          font-family: 'Space Grotesk', sans-serif;
        }
        
        .aurora-bg {
          background: linear-gradient(135deg, #0a1628 0%, #1a2f4f 50%, #0a1628 100%);
          position: relative;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .neumorphic {
          background: #e8e8e8;
          box-shadow: 12px 12px 24px #bebebe, -12px -12px 24px #ffffff;
        }
        
        .neumorphic-inset {
          background: #e8e8e8;
          box-shadow: inset 8px 8px 16px #bebebe, inset -8px -8px 16px #ffffff;
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #0a1628 0%, #2563eb 50%, #0a1628 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .animate-aurora {
          animation: aurora 8s ease-in-out infinite;
        }
        
        @keyframes aurora {
          0%, 100% { opacity: 0.5; transform: translate(0, 0) scale(1); }
          33% { opacity: 0.8; transform: translate(50px, -50px) scale(1.1); }
          66% { opacity: 0.6; transform: translate(-50px, 50px) scale(0.9); }
        }
        
        .gradient-border {
          position: relative;
          background: linear-gradient(#e8e8e8, #e8e8e8) padding-box,
                      linear-gradient(135deg, #D4AF37, #FFD700) border-box;
          border: 2px solid transparent;
        }
      `}</style>

      {/* TODO: Import and add your OptimizedNavbar component here */}
      {/* <Navbar /> */}

      {/* Hero Section with Aurora Effect */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden aurora-bg">
        {/* Aurora Gradient Orbs */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/30 rounded-full blur-[120px] animate-aurora"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-md-gold/20 rounded-full blur-[120px]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-[40%] left-[50%] w-[30%] h-[30%] bg-purple-500/20 rounded-full blur-[100px]"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>

        <ParticleBackground />

        <motion.div 
          style={{ opacity }}
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 text-center z-10 relative"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="glass-card px-6 py-3 rounded-full text-md-gold font-bold flex items-center gap-2 text-sm">
              <Sparkles size={16} className="animate-pulse" />
              AI-POWERED DEVELOPMENT STUDIO
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter text-white font-display"
          >
            WE BUILD <br />
            <span className="text-gradient relative inline-block">
              INTELLIGENT
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-md-gold"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 0.8 }}
              />
            </span> <br />
            WEB SYSTEMS.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 font-medium"
          >
            High-performance MERN applications meet custom AI engineering. 
            Scaling startups with code that thinks.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="group bg-md-gold text-md-navy px-10 py-4 rounded-2xl font-bold shadow-2xl transition-all relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Our Builds
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-md-gold"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-card text-white px-10 py-4 rounded-2xl font-bold hover:border-md-gold transition-all"
            >
              The AI Lab
            </motion.button>
          </motion.div>

          {/* Floating Tech Icons */}
          <div className="mt-20 flex justify-center gap-8 flex-wrap">
            {[
              { icon: <Code2 size={32} />, delay: 0 },
              { icon: <Database size={32} />, delay: 0.2 },
              { icon: <Brain size={32} />, delay: 0.4 },
              { icon: <Zap size={32} />, delay: 0.6 },
            ].map((item, i) => (
              <FloatingElement key={i} delay={item.delay}>
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className="glass-card p-4 rounded-2xl text-md-gold"
                >
                  {item.icon}
                </motion.div>
              </FloatingElement>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-md-gold rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section - Glassmorphism */}
      <section id="services" className="py-24 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #0a1628 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black uppercase font-display mb-4"
            >
              Core Solutions
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-2 bg-md-gold mx-auto rounded-full"
            />
            <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
              Cutting-edge technology stacks designed for scale, performance, and intelligence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Code2 size={40} />, 
                title: "MERN Stack", 
                desc: "Enterprise-grade web apps built for massive scale with MongoDB, Express, React, and Node.js.",
                features: ["Scalable Architecture", "Real-time Features", "API Development"],
                color: "from-blue-500 to-cyan-500"
              },
              { 
                icon: <Cpu size={40} />, 
                title: "AI Integration", 
                desc: "LLMs, RAG systems, and custom automation seamlessly integrated into your application.",
                features: ["GPT-4 & Claude", "Custom Models", "Smart Automation"],
                color: "from-purple-500 to-pink-500"
              },
              { 
                icon: <Rocket size={40} />, 
                title: "MVP Launch", 
                desc: "Lightning-fast time to market without compromising on code quality or scalability.",
                features: ["3-6 Week Delivery", "Agile Process", "Production Ready"],
                color: "from-orange-500 to-red-500"
              }
            ].map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ 
                  y: -15,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                <div className="neumorphic p-10 rounded-3xl h-full transition-all duration-300 hover:shadow-2xl">
                  {/* Gradient Accent */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${s.color} rounded-t-3xl`} />
                  
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`text-white mb-6 p-4 bg-gradient-to-br ${s.color} inline-block rounded-2xl shadow-lg`}
                  >
                    {s.icon}
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 font-display">{s.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
                  
                  <div className="space-y-2">
                    {s.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 + idx * 0.1 }}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 size={16} className="text-md-gold" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full py-3 bg-md-navy text-white rounded-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          >
            {[
              { number: "50+", label: "Projects Delivered" },
              { number: "98%", label: "Client Satisfaction" },
              { number: "24/7", label: "Support Available" },
              { number: "3-6", label: "Weeks to MVP" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="text-center neumorphic p-8 rounded-2xl"
              >
                <div className="text-4xl font-black text-md-navy mb-2 font-display">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section id="ai-lab" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0d1f3a] to-[#0a1628]">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-1/4 w-96 h-96 bg-md-gold/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-md-gold/10 border border-md-gold/20 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles size={18} className="text-md-gold animate-pulse" />
              <span className="text-md-gold font-bold text-sm">AI-POWERED CONSULTING</span>
            </motion.div>
            
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-white font-display">
              Test Your Idea with AI
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Get instant technical analysis, cost estimates, and development roadmaps powered by advanced AI
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
            {/* Left Side - Features */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:border-md-gold/30 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-md-gold/10 rounded-lg text-md-gold group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm group-hover:text-md-gold transition-colors">
                          {feature.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-md-gold/10 to-transparent border border-md-gold/20 p-6 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-md-gold/20 rounded-lg">
                    <Star className="text-md-gold" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">500+</p>
                    <p className="text-sm text-gray-400">Projects Analyzed</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">
                  Join hundreds of founders who've validated their ideas with our AI architect
                </p>
              </motion.div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-md-gold to-yellow-500 text-md-navy py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-shadow"
              >
                Schedule Expert Consultation
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>

            {/* Right Side - Chat Interface */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-md-gold/20 via-blue-500/20 to-md-gold/20 rounded-3xl blur-2xl opacity-50" />
              
              {/* Chat Container */}
              <div className="relative bg-[#0d1f3a]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-md-gold/20 to-blue-500/20 border-b border-white/10 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-md-gold to-yellow-600 rounded-full flex items-center justify-center">
                        <Brain size={20} className="text-white" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#0d1f3a] rounded-full" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-white">MD Codes AI Architect</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Online • Instant responses
                      </p>
                    </div>
                    <MessageSquare size={20} className="text-gray-400" />
                  </div>
                </div>

                {/* Messages Area */}
                <div className="h-96 overflow-y-auto p-6 space-y-4 scroll-smooth bg-gradient-to-b from-transparent to-black/20">
                  <AnimatePresence>
                    {messages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                          <div
                            className={`px-5 py-3 rounded-2xl ${
                              message.type === 'user'
                                ? 'bg-gradient-to-br from-md-gold to-yellow-600 text-md-navy rounded-tr-none'
                                : 'bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-tl-none'
                            }`}
                          >
                            <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                          </div>
                          <p className="text-xs text-gray-500 mt-1 px-2">{message.timestamp}</p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white/10 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl rounded-tl-none">
                        <div className="flex gap-1.5">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                              className="w-2 h-2 bg-md-gold rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Quick Prompts */}
                {messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="px-6 pb-4 space-y-2"
                  >
                    <p className="text-xs text-gray-400 mb-2">Quick prompts:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickPrompts.map((prompt, i) => (
                        <motion.button
                          key={i}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setQuery(prompt.text)}
                          className={`flex items-center gap-2 px-3 py-2 bg-gradient-to-r ${prompt.color} bg-opacity-10 border border-white/10 rounded-lg text-xs text-white hover:border-md-gold/30 transition-all`}
                        >
                          {prompt.icon}
                          {prompt.text}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Input Area */}
                <div className="border-t border-white/10 p-4 bg-black/20">
                  <div className="relative flex items-center gap-2">
                    <input 
                      value={query} 
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAiQuery()}
                      className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl py-3 px-5 pr-12 focus:outline-none focus:border-md-gold/50 transition-all text-white placeholder-gray-400 text-sm"
                      placeholder="Describe your project idea..." 
                    />
                    <motion.button 
                      onClick={handleAiQuery}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      disabled={!query.trim()}
                      className={`absolute right-2 p-2.5 rounded-lg transition-all ${
                        query.trim()
                          ? 'bg-gradient-to-br from-md-gold to-yellow-600 text-md-navy shadow-lg hover:shadow-xl'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Send size={18} />
                    </motion.button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Powered by advanced AI • Your data is secure
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials with Images */}
      <section id="testimonials" className="py-24 bg-md-grey relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-4 font-display">Trusted by Founders</h2>
            <div className="w-20 h-2 bg-md-gold mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              { 
                name: "Sarah Johnson", 
                role: "CEO, FinFlow", 
                text: "MD Codes delivered our MVP in 3 weeks. The AI features are game-changing and our users are absolutely loving the experience.",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
                rating: 5
              },
              { 
                name: "Marcus Thompson", 
                role: "Founder, HealthAI", 
                text: "Cleanest MERN code I've seen. Professional, fast, and highly intelligent. They understood our vision from day one.",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
                rating: 5
              }
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="gradient-border neumorphic p-8 rounded-3xl text-left relative overflow-hidden group"
              >
                {/* Decorative Quote */}
                <div className="text-[120px] text-md-gold/10 absolute -top-4 -right-4 font-serif leading-none">
                  "
                </div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 + idx * 0.1 }}
                      className="text-md-gold text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>

                <p className="text-gray-700 mb-6 text-lg italic leading-relaxed relative z-10">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-4">
                  <motion.img
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    src={t.avatar}
                    alt={t.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-md-gold shadow-lg"
                  />
                  <div>
                    <div className="font-bold text-md-navy text-lg">{t.name}</div>
                    <div className="text-md-gold font-medium">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 aurora-bg relative overflow-hidden">
        <ParticleBackground />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 font-display">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
              Let's turn your vision into a powerful, AI-driven web application
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 30px 60px rgba(212, 175, 55, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-md-gold text-md-navy px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-md-gold/50 transition-all"
            >
              Schedule Free Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer / Social */}
      <footer className="bg-md-navy py-12 border-t border-md-gold/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-black text-md-grey font-display"
            >
              MD <span className="text-md-gold">CODES</span>
            </motion.div>
            
            <div className="flex gap-4">
              {[
                { icon: <Github />, href: "#" },
                { icon: <Linkedin />, href: "#" },
                { icon: <Twitter />, href: "#" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-card rounded-full text-md-grey hover:bg-md-gold hover:text-md-navy transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2026 MD Codes. All rights reserved. Built with ❤️ and AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}