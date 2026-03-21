import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Login from "./Login";
import Register from "./Register";
import { gsap } from 'gsap';
import { 
  Send, 
  Scale, 
  BookOpen, 
  History, 
  Search, 
  Shield, 
  Menu, 
  X, 
  ChevronRight,
  Gavel,
  Info,
  ExternalLink,
  RefreshCw,
  MessageSquare,
  FileText,
  Mic,
  Globe,
  Lock,
  ArrowRight,
  CheckCircle2,
  Users,
  Sun,
  Moon,
  Coffee,
  Bookmark,
  Trash2,
  Download,
  Zap,
  Cpu,
  Database,
  Award
} from 'lucide-react';
import Markdown from 'react-markdown';
import { startLegalChat, Message } from './services/gemini';

const FEATURES = [
  { 
    title: "AI Legal Chat", 
    desc: "Ask any question about Indian law and get instant, accurate answers.",
    icon: <MessageSquare className="w-6 h-6" />
  },
  { 
    title: "Case Laws", 
    desc: "Access real case references and precedents from Indian courts.",
    icon: <Gavel className="w-6 h-6" />
  },
  { 
    title: "Document Analysis", 
    desc: "Upload legal documents for AI-powered summarization and analysis.",
    icon: <FileText className="w-6 h-6" />
  },
  { 
    title: "Privacy First", 
    desc: "Your legal queries are fully private and encrypted.",
    icon: <Lock className="w-6 h-6" />
  }
];

const STATS = [
  { label: "Legal Acts Covered", value: "2,500+" },
  { label: "Court Cases", value: "1200+" },
  { label: "Sections Summarized – Quick legal insights", value: "1500+" },
  { label: "Accuracy Rate", value: "99.2%" }
];

const FAQS = [
  { q: "What types of legal queries can LawSage answer?", a: "LawSage can answer queries related to the Constitution of India, Criminal Laws (BNS, BNSS, BSA), Civil Laws, Family Law, Property Law, and more." },
  { q: "Is the information provided legally binding?", a: "No, LawSage provides legal information and research assistance. It is not a substitute for professional legal advice from a qualified advocate." },
  { q: "Does it support multiple languages?", a: "Yes, you can interact with LawSage in English, Hindi, and several other Indian regional languages." }
];

const LANGUAGES = ["English", "Hindi", "Marathi", "Bengali", "Tamil", "Telugu", "Gujarati", "Kannada"];

type Theme = 'light' | 'dark' | 'sepia';

interface Note {
  id: string;
  content: string;
  timestamp: Date;
}

const LEGAL_AREAS = [
  { title: "Criminal Law", desc: "BNS, BNSS, BSA and IPC related queries.", icon: <Shield className="w-5 h-5" /> },
  { title: "Civil Law", desc: "Property, contracts, and torts.", icon: <Scale className="w-5 h-5" /> },
  { title: "Family Law", desc: "Marriage, divorce, and inheritance.", icon: <Users className="w-5 h-5" /> },
  { title: "Corporate Law", desc: "Company compliance and startups.", icon: <Zap className="w-5 h-5" /> },
  { title: "Constitutional", desc: "Fundamental rights and duties.", icon: <Award className="w-5 h-5" /> },
  { title: "Taxation", desc: "GST, Income Tax, and audits.", icon: <Database className="w-5 h-5" /> }
];

const STEPS = [
  { title: "Ask a Question", desc: "Type your query in any Indian language.", step: "01" },
  { title: "AI Analysis", desc: "Our engine scans 100+ years of legal data.", step: "02" },
  { title: "Get Verified Answers", desc: "Receive accurate info with citations.", step: "03" }
];

export default function App() {
  // const [view, setView] = useState<'landing' | 'chat'>('landing');
  const [view, setView] = useState<'landing' | 'login' | 'register' | 'chat'>('landing');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState('English');
  const [notes, setNotes] = useState<Note[]>([]);
  const [showNotes, setShowNotes] = useState(false);
  
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);
  const lastCallRef = useRef<number>(0);

// useEffect(() => {

//   const user = JSON.parse(localStorage.getItem("user"));
//   const loadHistory = async () => {
//     try {
//       // const res = await fetch("http://localhost:5000/history/${user._id}");
//       const res = await fetch(`http://localhost:5000/history/${user._id}`);
//       const data = await res.json();

//       if (!user?._id) {
//   console.error("User not found or invalid");
//   return;
// }

//       const formattedMessages = [];

//       data.forEach((chat: any) => {
//         // user message
//         formattedMessages.push({
//           role: "user",
//           text: chat.message,
//           timestamp: new Date(chat.createdAt),
//         });

//         // bot reply
//         formattedMessages.push({
//           role: "model",
//           text: chat.response,
//           timestamp: new Date(chat.createdAt),
//           sources: []
//         });
//       });

//       setMessages(formattedMessages);

//     } catch (error) { 
//       console.error("Error loading history:", error);
//     }
//   };

//   loadHistory();
// }, []);
  

// useEffect(() => {
//   const loadHistory = async () => {
//     const user = JSON.parse(localStorage.getItem("user"));

//     if (!user?._id) {
//       console.error("User not found or not logged in");
//       return;
//     }

//     try {
//       const res = await fetch(`http://localhost:5000/history/${user._id}`);
//       const data = await res.json();

//       const formattedMessages = [];

//       data.forEach((chat) => {
//         formattedMessages.push({
//           role: "user",
//           text: chat.message,
//           timestamp: new Date(chat.createdAt),
//         });

//         formattedMessages.push({
//           role: "model",
//           text: chat.response,
//           timestamp: new Date(chat.createdAt),
//           sources: []
//         });
//       });

//       setMessages(formattedMessages);

//     } catch (error) {
//       console.error("Error loading history:", error);
//     }
//   };

//   loadHistory();
// }, []);





const [user, setUser] = useState(null);
useEffect(() => {
  
  const storedUser = JSON.parse(localStorage.getItem("user"));
  setUser(storedUser);
}, []);

useEffect(() => {
  if (!user?._id) return;

  const loadHistory = async () => {
    try {
      const res = await fetch(`http://localhost:5000/history/${user._id}`);
      const data = await res.json();

      const formattedMessages = [];

      data.forEach((chat) => {
        formattedMessages.push({
          role: "user",
          text: chat.message,
          timestamp: new Date(chat.createdAt),
        });

        formattedMessages.push({
          role: "model",
          text: chat.response,
          timestamp: new Date(chat.createdAt),
          sources: []
        });
      });

      setMessages(formattedMessages);

    } catch (error) {
      console.error("Error loading history:", error);
    }
  };

  loadHistory();
  

}, [user]); // 🔥 THIS IS THE KEY


  useLayoutEffect(() => {
    if (view === 'landing' && landingRef.current) {
      const ctx = gsap.context(() => {
        gsap.from(".gsap-hero-title", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
          delay: 0.2
        });
        gsap.from(".gsap-hero-p", {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
          delay: 0.4
        });
        gsap.from(".gsap-hero-btn", {
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          delay: 0.6,
          stagger: 0.2
        });
        gsap.from(".gsap-stat-card", {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.8,
          stagger: 0.1
        });
        gsap.from(".gsap-feature-card", {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          delay: 1,
          stagger: 0.1
        });
        gsap.from(".gsap-step-card", {
          x: -30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 1.2,
          stagger: 0.2
        });
      }, landingRef);
      return () => ctx.revert();
    }
  }, [view]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (view === 'chat') {
      chatRef.current = startLegalChat(language);
      if (messages.length === 0) {
        setMessages([
          {
            role: 'model',
            text: language === 'Hindi' ? "नमस्ते। मैं LawSage AI हूँ, आपका भारतीय कानूनी सहायक। आज मैं कानूनी जानकारी या शोध में आपकी कैसे मदद कर सकता हूँ?" : "Namaste. I am LawSage, your Indian legal assistant. How may I assist you with legal information or research today?",
            timestamp: new Date()
          }
        ]);
      }
    }
  }, [view, language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (view === 'login') {
  return <Login setView={setView} setUser={setUser} />;
}
 if (view === 'register') {
    return <Register setView={setView} />;
  }
  
const handleSend = async () => {
  if (!input) return;

  setIsLoading(true);

  // ✅ ADD THIS (user message)
  const userMessage: Message = {
    role: "user",
    text: input,
    timestamp: new Date(),
  };

  const user = JSON.parse(localStorage.getItem("user"));

  setMessages((prev) => [...prev, userMessage]);

  try {
    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input,
        userId: user._id
       }),
    });

    const data = await res.json();

    const modelMessage: Message = {
      role: "model",
      text: data.reply || "I apologize, I couldn't process that request.",
      timestamp: new Date(),
      sources: []
    };

    setMessages((prev) => [...prev, modelMessage]);

  } catch (error) {
    console.error("Chat Error:", error);

    setMessages((prev) => [
      ...prev,
      {
        role: "model",
        text: "An error occurred while connecting to the legal database.",
        timestamp: new Date(),
      },
    ]);

  } finally {
    setIsLoading(false);
    setInput(""); // ✅ clear input
  }
};
  
  const saveNote = (content: string) => {
    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      content,
      timestamp: new Date()
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const toggleTheme = () => {
    const themes: Theme[] = ['light', 'dark', 'sepia'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  if (view === 'landing') {
    return (
      <div ref={landingRef} className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        {/* Navigation */}
        <nav className="glass-nav px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-600 rounded-lg">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">LawSage</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-[var(--text-secondary)]">
              <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
              <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleTheme}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                title="Toggle Theme"
              >
                {theme === 'light' && <Sun className="w-5 h-5" />}
                {theme === 'dark' && <Moon className="w-5 h-5" />}
                {theme === 'sepia' && <Coffee className="w-5 h-5" />}
              </button>
             <button
  onClick={() => setView("login")}
  className="btn btn-primary px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-200"
>
  Login
</button>
<button
  onClick={() => setView("register")}
  className="btn btn-secondary px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-200"
>
  Register
</button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero-gradient pt-24 pb-32 px-6 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
            
            <motion.div>
              <div className="gsap-hero-title inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-8 border border-blue-100">
                <Users className="w-3.5 h-3.5" />
                Helping users navigate legal queries efficiently
              </div>
              <h1 className="gsap-hero-title text-6xl md:text-8xl font-bold mb-10 leading-[1.05] tracking-tight">
                Empowering India with <br />
                <span className="text-blue-600">Intelligent Law</span>
              </h1>
              <p className="gsap-hero-p text-xl md:text-2xl text-[var(--text-secondary)] mb-14 max-w-3xl mx-auto leading-relaxed">
                The most advanced AI legal assistant for Indian Law. Instant research, case precedents, and document analysis at your fingertips.
              </p>
              
              <div className="flex flex-col items-center gap-10">
                <div className="gsap-hero-btn flex flex-wrap justify-center gap-3">
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        language === lang 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-blue-400'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <div className="gsap-hero-btn flex flex-col sm:flex-row items-center justify-center gap-5">
                  <button 
                    onClick={() => setView('chat')}
                    className="w-full sm:w-auto bg-blue-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-3 group"
                  >
                    Start Chatting in {language}
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <div className="flex items-center gap-3 text-slate-500 text-sm font-bold uppercase tracking-widest">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    Free & Private
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6 border-y border-[var(--border-color)] bg-[var(--bg-primary)]">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat, idx) => (
              <div key={idx} className="gsap-stat-card text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 px-6 bg-[var(--bg-secondary)]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Unmatched Legal Intelligence</h2>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">Powerful AI tools designed for lawyers, students, and citizens to navigate the Indian legal system.</p>
            </div>
            <div className="opacity-100 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="gsap-feature-card bg-[var(--card-bg)] p-10 rounded-[40px] border border-[var(--border-color)] hover:shadow-2xl transition-all group hover:-translate-y-2 duration-9000">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-9000 rotate-3 group-hover:rotate-0">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="py-32 px-6 bg-[var(--bg-primary)]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">How LawSage <br /> Works for You</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-10">Our advanced neural engine processes complex legal queries in three simple steps.</p>
                <button 
                  onClick={() => setView('chat')}
                  className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
                >
                  Try it now <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="lg:col-span-2 grid md:grid-cols-3 gap-8">
                {STEPS.map((step, idx) => (
                  <div key={idx} className="gsap-step-card p-8 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-color)] relative overflow-hidden">
                    <div className="text-6xl font-black text-blue-600/10 absolute -right-2 -top-2">{step.step}</div>
                    <h3 className="text-xl font-bold mb-4 relative z-10">{step.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed relative z-10">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Legal Areas Grid */}
        <section className="py-32 px-6 bg-[var(--bg-secondary)]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Comprehensive Legal Coverage</h2>
              <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">Our AI is trained on the entire spectrum of Indian jurisprudence.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {LEGAL_AREAS.map((area, idx) => (
                <div key={idx} className="bg-[var(--card-bg)] p-6 rounded-3xl border border-[var(--border-color)] text-center hover:border-blue-400 transition-all group">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {area.icon}
                  </div>
                  <h4 className="font-bold text-sm mb-2">{area.title}</h4>
                  <p className="text-[10px] text-[var(--text-secondary)] leading-tight">{area.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-32 px-6 bg-[var(--bg-primary)]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">Why Legal Professionals <br /> Choose LawSage</h2>
                <div className="space-y-6">
                  {[
                    { title: "BNS & BNSS Ready", desc: "Fully updated with the latest criminal law reforms in India.", icon: <Zap className="w-5 h-5" /> },
                    { title: "Neural Research Engine", desc: "Advanced semantic search across 100+ years of case law.", icon: <Cpu className="w-5 h-5" /> },
                    { title: "Secure & Private", desc: "Enterprise-grade encryption for all your legal queries.", icon: <Shield className="w-5 h-5" /> },
                    { title: "Multi-Source Grounding", desc: "Verified answers with direct links to official gazettes.", icon: <Database className="w-5 h-5" /> }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-5 p-6 rounded-3xl hover:bg-[var(--bg-secondary)] transition-colors border border-transparent hover:border-[var(--border-color)]">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                        <p className="text-[var(--text-secondary)] text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-blue-600/10 rounded-[60px] blur-3xl -z-10" />
                <div className="bg-slate-900 rounded-[60px] p-12 text-white border border-slate-800 shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Excellence in Legal Tech</h3>
                    </div>
                  </div>
                  <blockquote className="text-2xl font-serif italic mb-8 leading-relaxed">
                    "LawSage can transform any law firm and handle research. What take days now takes seconds with incredible accuracy."
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-700 rounded-full" />
                    <div>
                      <p className="font-bold">Adv. Rajesh Kumar</p>
                      <p className="text-xs text-slate-400">Senior Counsel, Supreme Court of India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 px-6 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Scale className="w-6 h-6 text-blue-600" />
                <span className="text-2xl font-bold">LawSage</span>
              </div>
              <p className="text-[var(--text-secondary)] max-w-sm leading-relaxed">
                India's leading legal AI platform, empowering citizens and professionals with instant legal intelligence.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Platform</h4>
              <ul className="space-y-4 text-sm text-[var(--text-secondary)]">
                <li><a href="#" className="hover:text-blue-600">Legal Chat</a></li>
                <li><a href="#" className="hover:text-blue-600">Case Research</a></li>
                <li><a href="#" className="hover:text-blue-600">Document Analysis</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Legal</h4>
              <ul className="space-y-4 text-sm text-[var(--text-secondary)]">
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
                <li><a href="#" className="hover:text-blue-600">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[var(--text-secondary)] text-xs font-bold uppercase tracking-widest">© 2026 LawSage. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Globe className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Made in India</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-80 bg-[var(--bg-secondary)] flex-col border-r border-[var(--border-color)] z-20">
        <div className="p-6 flex items-center justify-between border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <button onClick={() => setView('landing')} className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
              <Scale className="w-5 h-5 text-white" />
            </button>
            <div>
              <h1 className="text-lg font-bold tracking-tight">LawSage</h1>
              <p className="text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-bold">Legal Assistant</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="flex gap-2 p-1 bg-[var(--bg-primary)] rounded-xl border border-[var(--border-color)]">
            <button 
              onClick={() => setShowNotes(false)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${!showNotes ? 'bg-blue-600 text-white shadow-md' : 'text-[var(--text-secondary)] hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              Chat
            </button>
            <button 
              onClick={() => setShowNotes(true)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${showNotes ? 'bg-blue-600 text-white shadow-md' : 'text-[var(--text-secondary)] hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              Smart Notes ({notes.length})
            </button>
          </div>

          {!showNotes ? (
            <div>
              <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mb-4 px-2">Capabilities</h3>
              <div className="space-y-1">
                {[
                  { name: "BNS Analysis", icon: <Gavel className="w-4 h-4" /> },
                  { name: "Constitutional Law", icon: <Shield className="w-4 h-4" /> },
                  { name: "Case Research", icon: <Search className="w-4 h-4" /> },
                  { name: "Drafting Help", icon: <FileText className="w-4 h-4" /> },
                ].map((link) => (
                  <button
                    key={link.name}
                    onClick={() => setInput(`Help me with ${link.name}`)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)] rounded-xl transition-all text-left group border border-transparent hover:border-[var(--border-color)]"
                  >
                    <span className="text-slate-500 group-hover:text-blue-400 transition-colors">{link.icon}</span>
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {notes.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <Bookmark className="w-12 h-12 text-[var(--border-color)] mx-auto mb-4" />
                  <p className="text-sm text-[var(--text-secondary)]">No notes saved yet. Click the bookmark icon on any AI response to save it here.</p>
                </div>
              ) : (
                notes.map(note => (
                  <div key={note.id} className="bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-color)] group relative">
                    <p className="text-xs text-[var(--text-secondary)] mb-2 line-clamp-3 leading-relaxed">{note.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-slate-400">{note.timestamp.toLocaleDateString()}</span>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => {
                            const blob = new Blob([note.content], { type: 'text/plain' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `legal-note-${note.id}.txt`;
                            a.click();
                          }}
                          className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"
                        >
                          <Download className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => deleteNote(note.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[var(--border-color)]">
          <div className="bg-blue-600/10 rounded-2xl p-4 border border-blue-600/20">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <Globe className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Language: {language}</span>
            </div>
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg px-2 py-1.5 text-xs outline-none"
            >
              {LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
            </select>
          </div>
        </div>
      </aside>

      {/* Chat Interface */}
      <main className="flex-1 flex flex-col relative bg-[var(--bg-primary)]">
        <header className="h-16 border-b border-[var(--border-color)] flex items-center justify-between px-6 bg-[var(--bg-primary)]/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView('landing')}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors text-[var(--text-secondary)]"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">LawSage Engine Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors border border-[var(--border-color)]"
              title="Toggle Theme"
            >
              {theme === 'light' && <Sun className="w-4 h-4" />}
              {theme === 'dark' && <Moon className="w-4 h-4" />}
              {theme === 'sepia' && <Coffee className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => setMessages([{
                role: 'model',
                text: language === 'Hindi' ? "नमस्ते। मैं न्याय AI हूँ, आपका भारतीय कानूनी सहायक। आज मैं कानूनी जानकारी या शोध में आपकी कैसे मदद कर सकता हूँ?" : "Namaste. I am LawSage, your Indian legal assistant. How may I assist you with legal information or research today?",
                timestamp: new Date()
              }])}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-[var(--text-secondary)] hover:bg-slate-100 rounded-full transition-colors border border-[var(--border-color)]"
            >
              <RefreshCw className="w-3 h-3" />
              Clear
            </button>
          </div>
        </header>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 md:p-12 space-y-8 scroll-smooth"
        >
          <div className="max-w-3xl mx-auto w-full">
            {messages.map((msg, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={idx}
                className={`flex gap-6 mb-12 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-sm ${
                  msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                }`}>
                  {msg.role === 'user' ? <Users className="w-5 h-5" /> : <Scale className="w-5 h-5" />}
                </div>
                
                <div className={`flex-1 space-y-3 ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block max-w-full text-left relative group ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white px-6 py-4 rounded-3xl rounded-tr-none shadow-xl shadow-blue-100' 
                      : 'text-[var(--text-primary)]'
                  }`}>
                    {msg.role === 'model' ? (
                      <>
                        <div className="markdown-body">
                          <Markdown>{msg.text}</Markdown>
                        </div>
                        <button 
                          onClick={() => saveNote(msg.text)}
                          className="absolute -right-12 top-0 p-2 text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all"
                          title="Save to Smart Notes"
                        >
                          <Bookmark className="w-5 h-5" />
                        </button>
                      </>
                    ) : (
                      <p className="text-sm md:text-base leading-relaxed font-medium">{msg.text}</p>
                    )}
                  </div>

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {msg.sources.map((source, sIdx) => (
                        <a
                          key={sIdx}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-secondary)] hover:bg-blue-50 hover:text-blue-600 text-[10px] font-bold text-[var(--text-secondary)] rounded-full transition-all border border-[var(--border-color)] hover:border-blue-200"
                        >
                          <Globe className="w-3 h-3" />
                          {source.title}
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isLoading && (
              <div className="flex gap-6 mb-10">
                <div className="w-10 h-10 rounded-2xl bg-[var(--bg-secondary)] text-slate-400 flex items-center justify-center animate-pulse">
                  <Scale className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-3 pt-2">
                  <div className="h-4 bg-[var(--bg-secondary)] rounded-full w-3/4 animate-pulse" />
                  <div className="h-4 bg-[var(--bg-secondary)] rounded-full w-1/2 animate-pulse" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 bg-[var(--bg-primary)] border-t border-[var(--border-color)]">
          <div className="max-w-3xl mx-auto relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={language === 'Hindi' ? "अपनी कानूनी क्वेरी यहाँ टाइप करें..." : "Type your legal query here..."}
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] focus:border-blue-600 focus:bg-[var(--bg-primary)] rounded-3xl py-5 pl-6 pr-20 outline-none transition-all text-[var(--text-primary)] font-medium shadow-inner"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                <Mic className="w-5 h-5" />
              </button>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-widest">
            {language} Legal AI Engine
          </p>
        </div>
      </main>
    </div>
  );
}
