"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  Coffee, 
  Search, 
  ShoppingBag, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Plus, 
  Minus, 
  Info, 
  Clock, 
  Volume2, 
  VolumeX, 
  Moon, 
  Sun, 
  MapPin, 
  Phone, 
  Check, 
  UtensilsCrossed, 
  Heart,
  RotateCcw
} from "lucide-react";

import { menuData, MenuItem } from "./data/menu";
import { 
  SketchFilter, 
  CafeLogoIcon, 
  CafeSceneSketch, 
  CoffeeSteamSketch, 
  CroissantSketch, 
  CozyPlantSketch 
} from "./components/Sketches";

export default function Home() {
  // Navigation & Page State
  // Desktop spreads: 0 = Closed Cover, 1 = Pages 1 & 2, 2 = Pages 3 & 4, 3 = Pages 5 & 6, 4 = Pages 7 & 8
  const [spreadIndex, setSpreadIndex] = useState(0);
  // Mobile single pages: 0 = Front Cover, 1 = Welcome, 2 = Brunch, 3 = Coffee, 4 = Tea, 5 = Desserts, 6 = Bakeries, 7 = Contact, 8 = Back Cover
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next

  // Settings State
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Order Cart State
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number; notes: string; size?: string }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderStatus, setOrderStatus] = useState<"idle" | "reviewing" | "preparing" | "ready">("idle");
  const [orderProgress, setOrderProgress] = useState(0);

  // Selected Item Modal State
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [itemNotes, setItemNotes] = useState("");
  const [itemSize, setItemSize] = useState("Regular");

  // Dynamic Clock
  const [currentTime, setCurrentTime] = useState("");

  // Refs for tracking layout
  const trackerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Synth Audio Helpers
  const playPageFlipSound = () => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const bufferSize = audioCtx.sampleRate * 0.35; // 0.35s
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(600, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.25);
      filter.Q.setValueAtTime(2.0, audioCtx.currentTime);
      
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.33);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      
      // Pitch rub
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(45, audioCtx.currentTime + 0.3);
      
      oscGain.gain.setValueAtTime(0, audioCtx.currentTime);
      oscGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.05);
      oscGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
      
      osc.connect(oscGain);
      oscGain.connect(audioCtx.destination);
      
      noise.start();
      osc.start();
      noise.stop(audioCtx.currentTime + 0.35);
      osc.stop(audioCtx.currentTime + 0.35);
    } catch (e) {
      console.warn("Audio Context error", e);
    }
  };

  const playDingSound = () => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, audioCtx.currentTime); // B5 note
      osc.frequency.exponentialRampToValueAtTime(493.88, audioCtx.currentTime + 0.6); // B4
      
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch (e) {
      console.warn("Ding sound failed", e);
    }
  };

  const playClickSound = () => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {
      console.warn("Click sound failed", e);
    }
  };

  // Check viewport sizing
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update dynamic clock
  useEffect(() => {
    const timer = setInterval(() => {
      const date = new Date();
      setCurrentTime(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    return () => clearInterval(timer);
  }, []);

  // Sync mobile page and desktop spreads
  const setPageBoth = (page: number) => {
    if (page < 0) return;
    playPageFlipSound();
    if (isMobile) {
      if (page > 8) return;
      setDirection(page > mobilePageIndex ? 1 : -1);
      setMobilePageIndex(page);
    } else {
      const spread = Math.floor((page + 1) / 2);
      if (spread > 4) return;
      setDirection(spread > spreadIndex ? 1 : -1);
      setSpreadIndex(spread);
    }
  };

  const turnPageNext = () => {
    if (isMobile) {
      if (mobilePageIndex < 8) {
        setDirection(1);
        setMobilePageIndex(prev => prev + 1);
        playPageFlipSound();
      }
    } else {
      if (spreadIndex < 4) {
        setDirection(1);
        setSpreadIndex(prev => prev + 1);
        playPageFlipSound();
      }
    }
  };

  const turnPagePrev = () => {
    if (isMobile) {
      if (mobilePageIndex > 0) {
        setDirection(-1);
        setMobilePageIndex(prev => prev - 1);
        playPageFlipSound();
      }
    } else {
      if (spreadIndex > 0) {
        setDirection(-1);
        setSpreadIndex(prev => prev - 1);
        playPageFlipSound();
      }
    }
  };

  // Jump to specific category and page
  const selectCategoryTab = (category: string) => {
    playClickSound();
    setActiveCategory(category);
    // Find page mappings
    // 2: Brunch, 3: Coffee, 4: Tea, 5: Desserts, 6: Bakeries
    let targetPage = 2;
    if (category === "brunch") targetPage = 2;
    else if (category === "coffee") targetPage = 3;
    else if (category === "tea") targetPage = 4;
    else if (category === "desserts") targetPage = 5;
    else if (category === "bakeries") targetPage = 6;
    
    setPageBoth(targetPage);
  };

  // Cart Management
  const addToCart = (item: MenuItem, qty: number = 1, notes: string = "", size: string = "Regular") => {
    playClickSound();
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id && i.size === size);
      if (existing) {
        return prev.map(i => (i.item.id === item.id && i.size === size) ? { ...i, quantity: i.quantity + qty, notes: notes || i.notes } : i);
      }
      return [...prev, { item, quantity: qty, notes, size }];
    });
    
    // Tiny toast or visual confirmation
    confetti({
      particleCount: 15,
      spread: 40,
      origin: { y: 0.9 },
      colors: ['#D43A43', '#F5C846', '#FAF8F5']
    });
  };

  const updateCartQuantity = (id: string, size: string | undefined, delta: number) => {
    playClickSound();
    setCart(prev => {
      return prev.map(item => {
        if (item.item.id === id && item.size === size) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as any;
    });
  };

  const subTotal = useMemo(() => {
    return cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
  }, [cart]);

  const salesTax = useMemo(() => subTotal * 0.08, [subTotal]);
  const orderTotal = useMemo(() => subTotal + salesTax, [subTotal, salesTax]);

  // Order Submission & Tracker
  const submitOrder = () => {
    if (cart.length === 0) return;
    playDingSound();
    setOrderStatus("reviewing");
    setOrderProgress(10);
    setCartOpen(false);
    
    // Confetti explosion
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });

    if (trackerIntervalRef.current) clearInterval(trackerIntervalRef.current);

    trackerIntervalRef.current = setInterval(() => {
      setOrderProgress(prev => {
        if (prev >= 100) {
          clearInterval(trackerIntervalRef.current!);
          setOrderStatus("ready");
          confetti({
            particleCount: 80,
            spread: 60,
            colors: ['#5B7065', '#F5C846']
          });
          return 100;
        }
        
        const nextProgress = prev + Math.floor(Math.random() * 15) + 5;
        if (nextProgress >= 40 && nextProgress < 75) {
          setOrderStatus("preparing");
        } else if (nextProgress >= 100) {
          setOrderStatus("ready");
          return 100;
        }
        return nextProgress > 100 ? 100 : nextProgress;
      });
    }, 2000);
  };

  // Close Order Tracker
  const resetOrder = () => {
    playClickSound();
    setOrderStatus("idle");
    setOrderProgress(0);
    setCart([]);
  };

  // Filter items by search query
  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return menuData;
    return menuData.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  // Group items by category for searching overlay
  const groupedSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const groups: { [key: string]: MenuItem[] } = {
      brunch: [],
      coffee: [],
      tea: [],
      desserts: [],
      bakeries: []
    };
    filteredItems.forEach(item => {
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems, searchQuery]);

  // Clean up timers
  useEffect(() => {
    return () => {
      if (trackerIntervalRef.current) clearInterval(trackerIntervalRef.current);
    };
  }, []);

  // Motion variants for pages sliding like paper sheets
  const paperSlideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "105%" : "-105%",
      rotate: dir > 0 ? 6 : -6,
      opacity: 0.9,
      z: -10,
    }),
    center: {
      x: 0,
      rotate: 0,
      opacity: 1,
      z: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 220, damping: 25 },
        rotate: { duration: 0.4 },
        opacity: { duration: 0.2 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? "105%" : "-105%",
      rotate: dir < 0 ? 6 : -6,
      opacity: 0.9,
      z: -10,
      transition: {
        x: { type: "spring" as const, stiffness: 220, damping: 25 },
        rotate: { duration: 0.4 },
        opacity: { duration: 0.2 }
      }
    })
  };

  return (
    <div className={`flex flex-col flex-1 min-h-screen transition-colors duration-500 ${darkMode ? "bg-zinc-950 text-zinc-100" : "bg-brand-cream-dark text-brand-charcoal"}`}>
      {/* Hand drawn global SVG filter */}
      <SketchFilter />
      
      {/* TOP DECORATIVE CAFE BAR */}
      <header className={`px-6 py-4 flex items-center justify-between border-b-2 border-dashed ${darkMode ? "border-zinc-800 bg-zinc-900/50" : "border-brand-charcoal/20 bg-white/40"} backdrop-blur-md sticky top-0 z-30`}>
        <div className="flex items-center gap-4">
          <div className="relative group cursor-pointer" onClick={() => setPageBoth(0)}>
            <CafeLogoIcon className={`w-10 h-10 ${darkMode ? "text-brand-red" : "text-brand-red"}`} />
            {/* Soft Steam Animation above icon */}
            <div className="absolute -top-3 left-3 flex gap-1 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="w-0.5 h-3 bg-brand-red/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
              <span className="w-0.5 h-4 bg-brand-red/50 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
              <span className="w-0.5 h-3 bg-brand-red/50 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></span>
            </div>
          </div>
          <div>
            <h1 className="font-serif text-xl md:text-2xl font-bold tracking-tight">Palette café</h1>
            <p className="text-xs text-brand-sage uppercase font-semibold tracking-widest hidden sm:block">A place for dreamers, doers & coffee lovers</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-3">
          {/* Clock */}
          <div className={`hidden md:flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold uppercase ${darkMode ? "bg-zinc-800 border-zinc-700 text-zinc-300" : "bg-brand-cream border-brand-charcoal/10 text-brand-charcoal-light"}`}>
            <Clock className="w-3.5 h-3.5" />
            <span>Local Time: {currentTime}</span>
          </div>

          {/* Sound toggle */}
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-full border transition-all ${darkMode ? "bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-zinc-300" : "bg-white border-brand-charcoal/10 hover:bg-brand-cream text-brand-charcoal"}`}
            title={soundEnabled ? "Mute sounds" : "Enable page turn sound"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Dark Mode toggle */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full border transition-all ${darkMode ? "bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-zinc-100" : "bg-white border-brand-charcoal/10 hover:bg-brand-cream text-brand-charcoal"}`}
            title="Toggle Cafe Mood"
          >
            {darkMode ? <Sun className="w-4 h-4 text-brand-yellow" /> : <Moon className="w-4 h-4 text-brand-charcoal" />}
          </button>

          {/* Cart Icon */}
          <button 
            onClick={() => { playClickSound(); setCartOpen(true); }}
            className={`relative p-2.5 rounded-full border transition-all ${darkMode ? "bg-brand-red hover:bg-brand-red-dark border-brand-red/40 text-white" : "bg-brand-red hover:bg-brand-red-dark border-brand-red/20 text-white"} shadow-lg hover:scale-105`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-brand-yellow text-brand-charcoal font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-red">
                {cart.reduce((a,c) => a + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* SEARCH AND CATEGORY NAVIGATION TABS */}
      <nav className={`px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 border-b ${darkMode ? "border-zinc-900 bg-zinc-950/40" : "border-brand-charcoal/5 bg-brand-cream/60"}`}>
        {/* Category Hand-Drawn Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none select-none">
          {["brunch", "coffee", "tea", "desserts", "bakeries"].map((cat) => (
            <button
              key={cat}
              onClick={() => selectCategoryTab(cat)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold uppercase tracking-wider sketch-border border-2 transition-all cursor-pointer whitespace-nowrap
                ${activeCategory === cat 
                  ? "bg-brand-red text-white border-brand-red scale-105 shadow-md" 
                  : darkMode 
                    ? "border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 bg-zinc-900/30" 
                    : "border-brand-charcoal/15 text-brand-charcoal-light hover:border-brand-charcoal hover:bg-white bg-white/40"
                }`}
            >
              {cat === "coffee" ? "Coffee / Drinks" : cat === "bakeries" ? "Pastries" : cat}
            </button>
          ))}
          {activeCategory && (
            <button 
              onClick={() => { playClickSound(); setActiveCategory(null); }}
              className={`p-2 text-xs rounded-full border border-dashed ${darkMode ? "border-zinc-800 text-zinc-400 hover:text-zinc-200" : "border-brand-charcoal/20 text-brand-charcoal-light hover:text-brand-charcoal"}`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dynamic Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-brand-sage" />
          <input
            type="text"
            placeholder="Search coffee, tea, croissants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-9 py-2.5 rounded-full text-sm font-medium border focus:outline-none transition-all
              ${darkMode 
                ? "bg-zinc-900 border-zinc-800 text-zinc-200 focus:border-brand-red focus:ring-1 focus:ring-brand-red" 
                : "bg-white border-brand-charcoal/15 text-brand-charcoal focus:border-brand-red focus:ring-1 focus:ring-brand-red"
              }`}
          />
          {searchQuery && (
            <button 
              onClick={() => { playClickSound(); setSearchQuery(""); }}
              className="absolute right-3 top-3 text-brand-sage hover:text-brand-red"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </nav>

      {/* MAIN COZY DESK ENVIRONMENT */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden select-none">
        {/* Animated ambient background steam/particles in dark mode */}
        {darkMode && (
          <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
            <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl filter animate-pulse"></div>
            <div className="absolute top-10 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl filter animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
        )}

        {/* Scattered Cozy Props around the book (Desktop only) */}
        {!isMobile && (
          <div className="absolute inset-0 pointer-events-none z-0 hidden lg:block overflow-hidden">
            {/* Cozy Steaming Coffee Cup on the side */}
            <div className="absolute bottom-10 left-8 pointer-events-auto flex flex-col items-center">
              <CoffeeSteamSketch className={darkMode ? "text-zinc-700" : "text-brand-charcoal/30"} />
              <span className={`text-[10px] uppercase font-bold tracking-widest ${darkMode ? "text-zinc-600" : "text-brand-charcoal/40"}`}>My Workspace</span>
            </div>

            {/* Scattered Coffee Beans */}
            <div className="absolute top-20 left-12 rotate-12 opacity-60">
              <svg width="24" height="16" viewBox="0 0 24 16" fill="none" className={darkMode ? "text-zinc-800" : "text-amber-950/20"}>
                <ellipse cx="12" cy="8" rx="10" ry="6" fill="currentColor" />
                <path d="M2 8 C 8 4, 16 12, 22 8" stroke={darkMode ? "#111" : "#FAF8F5"} strokeWidth="1.5" />
              </svg>
            </div>
            <div className="absolute top-24 left-20 -rotate-45 opacity-55">
              <svg width="18" height="12" viewBox="0 0 24 16" fill="none" className={darkMode ? "text-zinc-800" : "text-amber-950/20"}>
                <ellipse cx="12" cy="8" rx="10" ry="6" fill="currentColor" />
                <path d="M2 8 C 8 4, 16 12, 22 8" stroke={darkMode ? "#111" : "#FAF8F5"} strokeWidth="1.5" />
              </svg>
            </div>
            <div className="absolute bottom-16 right-16 rotate-45 opacity-65">
              <svg width="22" height="14" viewBox="0 0 24 16" fill="none" className={darkMode ? "text-zinc-800" : "text-amber-950/20"}>
                <ellipse cx="12" cy="8" rx="10" ry="6" fill="currentColor" />
                <path d="M2 8 C 8 4, 16 12, 22 8" stroke={darkMode ? "#111" : "#FAF8F5"} strokeWidth="1.5" />
              </svg>
            </div>

            {/* A fresh Croissant sketch on a napkin on bottom right */}
            <div className="absolute bottom-12 right-12 pointer-events-auto flex flex-col items-center">
              <div className={`p-4 rounded-xl border border-dashed rotate-6 relative ${darkMode ? "bg-zinc-900/40 border-zinc-800" : "bg-white/40 border-brand-charcoal/10"}`}>
                <CroissantSketch className={darkMode ? "text-zinc-700" : "text-brand-charcoal/30"} />
              </div>
              <span className={`text-[10px] uppercase font-bold tracking-widest mt-2 ${darkMode ? "text-zinc-600" : "text-brand-charcoal/40"}`}>Freshly Baked</span>
            </div>

            {/* Cozy green Plant pot top right */}
            <div className="absolute top-10 right-8">
              <CozyPlantSketch className={darkMode ? "text-zinc-700" : "text-brand-charcoal/30"} />
            </div>
          </div>
        )}

        {/* BOOK CONTAINER */}
        <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
          
          {/* SEARCH OVERLAY SEARCH RESULTS LIST */}
          <AnimatePresence>
            {searchQuery && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className={`absolute inset-x-0 top-0 bottom-0 z-20 rounded-3xl p-6 overflow-y-auto border-2 sketch-border-thick shadow-2xl flex flex-col gap-6
                  ${darkMode 
                    ? "bg-zinc-900/98 border-zinc-800 text-zinc-100" 
                    : "bg-brand-cream/98 border-brand-charcoal text-brand-charcoal"
                  }`}
              >
                <div className="flex items-center justify-between border-b pb-3 border-dashed border-brand-charcoal/20">
                  <div>
                    <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
                      <Search className="w-5 h-5 text-brand-red" />
                      Search Results for &ldquo;{searchQuery}&rdquo;
                    </h2>
                    <p className="text-xs text-brand-sage mt-1 font-semibold">{filteredItems.length} items match your keyword</p>
                  </div>
                  <button 
                    onClick={() => { playClickSound(); setSearchQuery(""); }}
                    className="p-1.5 rounded-full hover:bg-brand-red/10 hover:text-brand-red text-brand-sage transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                    <UtensilsCrossed className="w-12 h-12 text-brand-sage mb-4 animate-bounce" />
                    <p className="font-serif text-lg font-bold">Nothing matches your craving!</p>
                    <p className="text-sm text-brand-sage mt-1">Try searching for &lsquo;espresso&rsquo;, &lsquo;croissant&rsquo; or &lsquo;vegan&rsquo;</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(groupedSearchResults || {}).map((cat) => {
                      const items = groupedSearchResults?.[cat] || [];
                      if (items.length === 0) return null;
                      return (
                        <div key={cat} className="space-y-3">
                          <h3 className="font-serif font-bold text-lg uppercase tracking-wider text-brand-red border-b border-brand-charcoal/10 pb-1 flex items-center justify-between">
                            <span>{cat === "coffee" ? "Coffee & Drinks" : cat === "bakeries" ? "Pastries" : cat}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-red/10 text-brand-red">{items.length}</span>
                          </h3>
                          <div className="space-y-3">
                            {items.map((item) => (
                              <div 
                                key={item.id} 
                                onClick={() => { playClickSound(); setSelectedItem(item); }}
                                className={`p-3.5 rounded-xl border sketch-border cursor-pointer transition-all hover:scale-[1.01] flex justify-between gap-4
                                  ${darkMode 
                                    ? "bg-zinc-800/50 hover:bg-zinc-800 border-zinc-700/60" 
                                    : "bg-white hover:bg-brand-cream border-brand-charcoal/10"
                                  }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="font-bold font-serif">{item.name}</h4>
                                    {item.tags?.slice(0, 2).map(tag => (
                                      <span key={tag} className="text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 bg-brand-sage/10 text-brand-sage rounded">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                  <p className="text-xs text-brand-sage line-clamp-2 leading-relaxed">{item.description}</p>
                                </div>
                                <div className="text-right flex flex-col justify-between items-end min-w-[70px]">
                                  <span className="font-bold text-brand-red">${item.price.toFixed(2)}</span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      addToCart(item);
                                    }}
                                    className="p-1 rounded-full bg-brand-red hover:bg-brand-red-dark text-white shadow-sm"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* DESKTOP DOUBLE-PAGE LAYOUT */}
          {!isMobile ? (
            <div className="w-full flex flex-col items-center">
              
              {/* BOOK BODY */}
              <div className="perspective-container relative w-full flex items-center justify-center min-h-[640px] py-6 select-none">
                
                {/* Left Flip button */}
                <button
                  onClick={turnPagePrev}
                  disabled={spreadIndex === 0}
                  className={`absolute left-0 z-30 p-4 rounded-full border-2 transition-all duration-300 transform -translate-x-6 cursor-pointer
                    ${spreadIndex === 0 
                      ? "opacity-0 scale-75 pointer-events-none" 
                      : darkMode 
                        ? "bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-200 hover:scale-110 shadow-lg" 
                        : "bg-white hover:bg-brand-cream border-brand-charcoal text-brand-charcoal hover:scale-110 shadow-lg"
                    }`}
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                </button>

                {/* Right Flip button */}
                <button
                  onClick={turnPageNext}
                  disabled={spreadIndex === 4}
                  className={`absolute right-0 z-30 p-4 rounded-full border-2 transition-all duration-300 transform translate-x-6 cursor-pointer
                    ${spreadIndex === 4 
                      ? "opacity-0 scale-75 pointer-events-none" 
                      : darkMode 
                        ? "bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-200 hover:scale-110 shadow-lg" 
                        : "bg-white hover:bg-brand-cream border-brand-charcoal text-brand-charcoal hover:scale-110 shadow-lg"
                    }`}
                >
                  <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                </button>

                {/* ANIME SPREADS */}
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={spreadIndex}
                    custom={direction}
                    variants={paperSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full max-w-4xl grid grid-cols-2 relative z-10"
                  >
                    {/* SPREAD RENDERER */}
                    {spreadIndex === 0 ? (
                      // CLOSE COVER (RENDERED SPREAD 0 - FRONT COVER CENTERED)
                      <div className="col-span-2 flex justify-center py-4 cursor-pointer" onClick={turnPageNext}>
                        <div 
                          className="w-full max-w-md h-[550px] bg-brand-red rounded-r-3xl flex flex-col justify-between p-8 text-white relative shadow-2xl transition-all duration-500 hover:rotate-1 hover:translate-x-1 group"
                          style={{
                            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                            boxShadow: "10px 10px 40px -10px rgba(0,0,0,0.4)"
                          }}
                        >
                          {/* Inner cover texture / binding lines on left */}
                          <div className="absolute left-0 top-0 bottom-0 w-4 bg-brand-red-dark/30 border-r border-white/10"></div>
                          
                          {/* Top Tagline */}
                          <div className="flex flex-col items-center text-center mt-6 z-10 select-none">
                            <CafeLogoIcon className="w-16 h-16 text-white mb-4 animate-pulse" />
                            <h2 className="font-serif text-4xl md:text-5xl font-black tracking-tight leading-tight select-none">Palette café</h2>
                            <span className="block w-20 h-0.5 bg-brand-yellow my-4"></span>
                            <p className="text-xs uppercase tracking-widest text-brand-yellow font-bold leading-relaxed max-w-xs">
                              A Place for Dreamers,<br />Doers, & Coffee Lovers
                            </p>
                          </div>

                          {/* Cover Illustration sketch */}
                          <div className="my-auto z-10 flex justify-center">
                            <CafeSceneSketch className="w-72 h-auto text-white transform group-hover:scale-102 transition-transform duration-500" />
                          </div>

                          {/* Footer touch click sign */}
                          <div className="text-center text-xs text-white/50 tracking-widest uppercase mb-4 animate-bounce z-10 font-bold">
                            Click to Slide Open brochure
                          </div>

                          {/* Hand-sketched border details */}
                          <div className="absolute inset-4 border border-dashed border-white/20 pointer-events-none rounded-xl"></div>
                        </div>
                      </div>
                    ) : (
                      // OPEN SPREADS
                      <>
                        {/* LEFT PAGE */}
                        <div 
                          className={`h-[580px] rounded-l-3xl p-8 relative flex flex-col justify-between border-r-2 border-dashed select-none
                            ${(spreadIndex === 1 || spreadIndex === 4) 
                              ? "bg-brand-red text-white paper-shadow-left border-white/10" 
                              : darkMode 
                                ? "bg-zinc-900 border-zinc-800 text-zinc-100 paper-shadow-left" 
                                : "bg-brand-cream text-brand-charcoal paper-shadow-left border-brand-charcoal/5 paper-texture"
                            }`}
                        >
                          {/* Spine Shadow overlap on right */}
                          <div className="absolute right-0 top-0 bottom-0 w-6 book-spine-shadow pointer-events-none"></div>

                          {/* Page content */}
                          <div className="flex-1 flex flex-col justify-between z-10">
                            {spreadIndex === 1 && (
                              // PAGE 1: WELCOME INNER COVER (Red)
                              <div className="space-y-6 flex flex-col h-full justify-between py-6">
                                <div className="space-y-4">
                                  <span className="text-xs font-bold tracking-widest uppercase text-brand-yellow">About Palette Café</span>
                                  <h3 className="font-serif text-3xl font-black leading-tight">Welcome Home</h3>
                                  <p className="text-sm text-brand-cream/80 leading-relaxed max-w-sm">
                                    We believe that every great dream starts with a blank canvas and a warm cup of coffee. Palette Café is designed as a cozy community workspace for creatives, writers, developers, and makers.
                                  </p>
                                </div>
                                <div className="mx-auto my-4 py-3 bg-brand-cream-dark/10 rounded-xl px-6 border border-white/10 max-w-sm">
                                  <p className="text-xs italic text-brand-yellow/90 text-center font-serif leading-relaxed">
                                    &ldquo;Artistic single-origin beans, hand-crafted specialty blends, freshly crushed organic avocado toasts, and rich French bakeries.&rdquo;
                                  </p>
                                </div>
                                <div className="flex justify-center">
                                  <CafeLogoIcon className="w-16 h-16 text-white" />
                                </div>
                              </div>
                            )}

                            {spreadIndex === 2 && (
                              // PAGE 3: COFFEE & DRINKS (Cream)
                              <div className="space-y-4 flex flex-col h-full justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between border-b pb-1 border-brand-charcoal/15">
                                    <h3 className="font-serif text-2xl font-black uppercase text-brand-red">Coffee & Specialty</h3>
                                    <span className="text-[10px] font-bold tracking-widest text-brand-sage uppercase">Artisanal Brews</span>
                                  </div>
                                  <p className="text-[10px] italic text-brand-sage">Freshly roasted single origin espresso blends</p>
                                </div>

                                <div className="flex-1 py-3 overflow-y-auto space-y-3 pr-2 scrollbar-none">
                                  {menuData.filter(i => i.category === 'coffee').map(item => (
                                    <div 
                                      key={item.id} 
                                      onClick={() => { playClickSound(); setSelectedItem(item); }}
                                      className="group/item flex items-start justify-between gap-3 cursor-pointer hover:bg-brand-red/5 p-1.5 rounded-lg transition-colors"
                                    >
                                      <div className="space-y-0.5 max-w-[75%]">
                                        <h4 className="font-bold text-sm font-serif group-hover/item:text-brand-red transition-colors flex items-center gap-1.5">
                                          <span>{item.name}</span>
                                          {item.tags?.includes('Signature') && <Sparkles className="w-3 h-3 text-brand-yellow fill-brand-yellow" />}
                                        </h4>
                                        <p className="text-[11px] text-brand-sage line-clamp-1">{item.description}</p>
                                      </div>
                                      <div className="text-right flex flex-col items-end min-w-[70px]">
                                        <span className="font-bold text-sm text-brand-red">${item.price.toFixed(2)}</span>
                                        <span className="text-[9px] text-brand-sage font-medium">{item.calories} Cal</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex justify-center border-t border-brand-charcoal/10 pt-2">
                                  <span className="text-[10px] font-mono tracking-widest text-brand-sage uppercase">Palette Menu • Page 3</span>
                                </div>
                              </div>
                            )}

                            {spreadIndex === 3 && (
                              // PAGE 5: DESSERTS (Cream)
                              <div className="space-y-4 flex flex-col h-full justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between border-b pb-1 border-brand-charcoal/15">
                                    <h3 className="font-serif text-2xl font-black uppercase text-brand-red">Desserts</h3>
                                    <span className="text-[10px] font-bold tracking-widest text-brand-sage uppercase">Sweet Plates</span>
                                  </div>
                                  <p className="text-[10px] italic text-brand-sage">House-crafted pastries & frozen treats</p>
                                </div>

                                <div className="flex-1 py-3 overflow-y-auto space-y-3.5 pr-2 scrollbar-none">
                                  {menuData.filter(i => i.category === 'desserts').map(item => (
                                    <div 
                                      key={item.id} 
                                      onClick={() => { playClickSound(); setSelectedItem(item); }}
                                      className="group/item flex items-start justify-between gap-3 cursor-pointer hover:bg-brand-red/5 p-1.5 rounded-lg transition-colors"
                                    >
                                      <div className="space-y-0.5 max-w-[75%]">
                                        <h4 className="font-bold text-sm font-serif group-hover/item:text-brand-red transition-colors flex items-center gap-1.5">
                                          <span>{item.name}</span>
                                          {item.tags?.includes('Signature') && <Sparkles className="w-3 h-3 text-brand-yellow fill-brand-yellow" />}
                                        </h4>
                                        <p className="text-[11px] text-brand-sage line-clamp-1">{item.description}</p>
                                      </div>
                                      <div className="text-right flex flex-col items-end min-w-[70px]">
                                        <span className="font-bold text-sm text-brand-red">${item.price.toFixed(2)}</span>
                                        <span className="text-[9px] text-brand-sage font-medium">{item.calories} Cal</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex justify-center border-t border-brand-charcoal/10 pt-2">
                                  <span className="text-[10px] font-mono tracking-widest text-brand-sage uppercase">Palette Menu • Page 5</span>
                                </div>
                              </div>
                            )}

                            {spreadIndex === 4 && (
                              // PAGE 7: CONTACT / OPENING HOURS (Red)
                              <div className="space-y-6 flex flex-col h-full justify-between py-6 text-white">
                                <div className="space-y-4">
                                  <span className="text-xs font-bold tracking-widest uppercase text-brand-yellow">Opening Details</span>
                                  <h3 className="font-serif text-3xl font-black leading-tight">Visit Us</h3>
                                  <div className="space-y-3.5 text-sm text-brand-cream/90">
                                    <div className="flex items-start gap-2.5">
                                      <MapPin className="w-4 h-4 text-brand-yellow flex-shrink-0 mt-0.5" />
                                      <span>128 Creative Boulevard,<br />Design & Coffee District</span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                      <Clock className="w-4 h-4 text-brand-yellow" />
                                      <span>Mon - Sun: 7:00 AM - 9:00 PM</span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                      <Phone className="w-4 h-4 text-brand-yellow" />
                                      <span>+1 (555) 725-3883</span>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="space-y-3 border-t border-white/10 pt-4">
                                  <p className="text-xs uppercase tracking-widest text-brand-yellow font-bold">Keep in Touch</p>
                                  <div className="flex gap-4">
                                    <a href="#" className="flex items-center gap-1.5 text-xs text-brand-cream hover:text-white hover:underline">
                                      <svg className="w-4 h-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                                      <span>@palette.cafe</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Page corners indicators */}
                          <div className="absolute bottom-4 left-4 text-[10px] font-bold text-black/10 select-none pointer-events-none">
                            {spreadIndex * 2 - 1}
                          </div>
                        </div>

                        {/* RIGHT PAGE */}
                        <div 
                          className={`h-[580px] rounded-r-3xl p-8 relative flex flex-col justify-between select-none
                            ${(spreadIndex === 4) 
                              ? "bg-brand-red text-white paper-shadow-right" 
                              : darkMode 
                                ? "bg-zinc-900 border-zinc-800 text-zinc-100 paper-shadow-right" 
                                : "bg-brand-cream text-brand-charcoal paper-shadow-right border-brand-charcoal/5 paper-texture"
                            }`}
                        >
                          {/* Spine Shadow overlap on left */}
                          <div className="absolute left-0 top-0 bottom-0 w-6 book-spine-shadow pointer-events-none"></div>

                          {/* Page content */}
                          <div className="flex-1 flex flex-col justify-between z-10">
                            {spreadIndex === 1 && (
                              // PAGE 2: BRUNCH (Cream)
                              <div className="space-y-4 flex flex-col h-full justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between border-b pb-1 border-brand-charcoal/15">
                                    <h3 className="font-serif text-2xl font-black uppercase text-brand-red">Brunch</h3>
                                    <span className="text-[10px] font-bold tracking-widest text-brand-sage uppercase">Served All Day</span>
                                  </div>
                                  <p className="text-[10px] italic text-brand-sage">Nourishing fuel to kickstart your productivity</p>
                                </div>

                                <div className="flex-1 py-3 overflow-y-auto space-y-3 pr-2 scrollbar-none">
                                  {menuData.filter(i => i.category === 'brunch').map(item => (
                                    <div 
                                      key={item.id} 
                                      onClick={() => { playClickSound(); setSelectedItem(item); }}
                                      className="group/item flex items-start justify-between gap-3 cursor-pointer hover:bg-brand-red/5 p-1.5 rounded-lg transition-colors"
                                    >
                                      <div className="space-y-0.5 max-w-[75%]">
                                        <h4 className="font-bold text-sm font-serif group-hover/item:text-brand-red transition-colors flex items-center gap-1.5">
                                          <span>{item.name}</span>
                                          {item.tags?.includes('Signature') && <Sparkles className="w-3 h-3 text-brand-yellow fill-brand-yellow" />}
                                        </h4>
                                        <p className="text-[11px] text-brand-sage line-clamp-1">{item.description}</p>
                                      </div>
                                      <div className="text-right flex flex-col items-end min-w-[70px]">
                                        <span className="font-bold text-sm text-brand-red">${item.price.toFixed(2)}</span>
                                        <span className="text-[9px] text-brand-sage font-medium">{item.calories} Cal</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex justify-center border-t border-brand-charcoal/10 pt-2">
                                  <span className="text-[10px] font-mono tracking-widest text-brand-sage uppercase">Palette Menu • Page 2</span>
                                </div>
                              </div>
                            )}

                            {spreadIndex === 2 && (
                              // PAGE 4: TEAS & INFUSIONS (Cream)
                              <div className="space-y-4 flex flex-col h-full justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between border-b pb-1 border-brand-charcoal/15">
                                    <h3 className="font-serif text-2xl font-black uppercase text-brand-red">Tea & Infusions</h3>
                                    <span className="text-[10px] font-bold tracking-widest text-brand-sage uppercase">Relaxing infusions</span>
                                  </div>
                                  <p className="text-[10px] italic text-brand-sage">Loose leaf organic blends & sweet milk teas</p>
                                </div>

                                <div className="flex-1 py-3 overflow-y-auto space-y-3 pr-2 scrollbar-none">
                                  {menuData.filter(i => i.category === 'tea').map(item => (
                                    <div 
                                      key={item.id} 
                                      onClick={() => { playClickSound(); setSelectedItem(item); }}
                                      className="group/item flex items-start justify-between gap-3 cursor-pointer hover:bg-brand-red/5 p-1.5 rounded-lg transition-colors"
                                    >
                                      <div className="space-y-0.5 max-w-[75%]">
                                        <h4 className="font-bold text-sm font-serif group-hover/item:text-brand-red transition-colors flex items-center gap-1.5">
                                          <span>{item.name}</span>
                                          {item.tags?.includes('Signature') && <Sparkles className="w-3 h-3 text-brand-yellow fill-brand-yellow" />}
                                        </h4>
                                        <p className="text-[11px] text-brand-sage line-clamp-1">{item.description}</p>
                                      </div>
                                      <div className="text-right flex flex-col items-end min-w-[70px]">
                                        <span className="font-bold text-sm text-brand-red">${item.price.toFixed(2)}</span>
                                        <span className="text-[9px] text-brand-sage font-medium">{item.calories} Cal</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex justify-center border-t border-brand-charcoal/10 pt-2">
                                  <span className="text-[10px] font-mono tracking-widest text-brand-sage uppercase">Palette Menu • Page 4</span>
                                </div>
                              </div>
                            )}

                            {spreadIndex === 3 && (
                              // PAGE 6: FRESH BAKERIES & PASTRIES (Cream)
                              <div className="space-y-4 flex flex-col h-full justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between border-b pb-1 border-brand-charcoal/15">
                                    <h3 className="font-serif text-2xl font-black uppercase text-brand-red">Fresh Pastries</h3>
                                    <span className="text-[10px] font-bold tracking-widest text-brand-sage uppercase">Oven baked daily</span>
                                  </div>
                                  <p className="text-[10px] italic text-brand-sage">All butter pastries freshly kneaded and glazed</p>
                                </div>

                                <div className="flex-1 py-3 overflow-y-auto space-y-3 pr-2 scrollbar-none">
                                  {menuData.filter(i => i.category === 'bakeries').map(item => (
                                    <div 
                                      key={item.id} 
                                      onClick={() => { playClickSound(); setSelectedItem(item); }}
                                      className="group/item flex items-start justify-between gap-3 cursor-pointer hover:bg-brand-red/5 p-1.5 rounded-lg transition-colors"
                                    >
                                      <div className="space-y-0.5 max-w-[75%]">
                                        <h4 className="font-bold text-sm font-serif group-hover/item:text-brand-red transition-colors flex items-center gap-1.5">
                                          <span>{item.name}</span>
                                          {item.tags?.includes('Signature') && <Sparkles className="w-3 h-3 text-brand-yellow fill-brand-yellow" />}
                                        </h4>
                                        <p className="text-[11px] text-brand-sage line-clamp-1">{item.description}</p>
                                      </div>
                                      <div className="text-right flex flex-col items-end min-w-[70px]">
                                        <span className="font-bold text-sm text-brand-red">${item.price.toFixed(2)}</span>
                                        <span className="text-[9px] text-brand-sage font-medium">{item.calories} Cal</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex justify-center border-t border-brand-charcoal/10 pt-2">
                                  <span className="text-[10px] font-mono tracking-widest text-brand-sage uppercase">Palette Menu • Page 6</span>
                                </div>
                              </div>
                            )}

                            {spreadIndex === 4 && (
                              // PAGE 8: BACK COVER (Red)
                              <div className="flex flex-col h-full justify-between items-center py-10 text-white relative">
                                <div className="absolute inset-4 border border-dashed border-white/20 pointer-events-none rounded-xl"></div>
                                <div className="mt-8 flex flex-col items-center">
                                  <CafeLogoIcon className="w-20 h-20 text-white animate-pulse" />
                                  <h2 className="font-serif text-3xl font-black mt-3">Palette café</h2>
                                  <span className="block w-12 h-0.5 bg-brand-yellow my-3"></span>
                                </div>
                                
                                <p className="font-serif italic text-lg text-brand-yellow font-bold">See you tomorrow!</p>

                                <div className="mb-4 text-[10px] tracking-wider uppercase text-white/40">
                                  Palette Cafe © 2026
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Page corners indicators */}
                          <div className="absolute bottom-4 right-4 text-[10px] font-bold text-black/10 select-none pointer-events-none">
                            {spreadIndex * 2}
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Spread Indicators Dots */}
              <div className="flex items-center gap-2 mt-4 select-none">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      playPageFlipSound();
                      setDirection(idx > spreadIndex ? 1 : -1);
                      setSpreadIndex(idx);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${spreadIndex === idx ? "bg-brand-red w-6" : darkMode ? "bg-zinc-800 hover:bg-zinc-700" : "bg-brand-charcoal/20 hover:bg-brand-charcoal/40"}`}
                    title={`Go to section ${idx}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            // MOBILE SINGLE-PAGE SCROLLABLE LAYOUT
            <div className="w-full flex flex-col items-center px-2">
              
              {/* Left / Right Flip buttons */}
              <div className="w-full flex items-center justify-between gap-4 mb-4 select-none">
                <button
                  onClick={turnPagePrev}
                  disabled={mobilePageIndex === 0}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${mobilePageIndex === 0 ? "opacity-30 pointer-events-none" : darkMode ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-white border-brand-charcoal/10 text-brand-charcoal"}`}
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>
                
                <span className="text-xs font-mono uppercase tracking-widest font-bold">
                  {mobilePageIndex === 0 ? "Front Cover" : mobilePageIndex === 8 ? "Back Cover" : `Page ${mobilePageIndex} of 7`}
                </span>

                <button
                  onClick={turnPageNext}
                  disabled={mobilePageIndex === 8}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${mobilePageIndex === 8 ? "opacity-30 pointer-events-none" : darkMode ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-white border-brand-charcoal/10 text-brand-charcoal"}`}
                >
                  <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>

              {/* ANIME CONTAINER */}
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={mobilePageIndex}
                  custom={direction}
                  variants={paperSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full max-w-sm"
                >
                  {/* MOBILE PAGES ROUTER */}
                  {mobilePageIndex === 0 && (
                    // COVER
                    <div 
                      onClick={turnPageNext}
                      className="w-full h-[480px] bg-brand-red rounded-3xl flex flex-col justify-between p-6 text-white relative shadow-2xl"
                    >
                      <div className="absolute inset-4 border border-dashed border-white/20 pointer-events-none rounded-2xl"></div>
                      <div className="flex flex-col items-center text-center mt-4">
                        <CafeLogoIcon className="w-14 h-14 text-white mb-3" />
                        <h2 className="font-serif text-3xl font-black">Palette café</h2>
                        <span className="block w-16 h-0.5 bg-brand-yellow my-3"></span>
                        <p className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold leading-relaxed max-w-xs">
                          A Place for Dreamers,<br />Doers, & Coffee Lovers
                        </p>
                      </div>

                      <div className="my-auto flex justify-center">
                        <CafeSceneSketch className="w-56 h-auto text-white" />
                      </div>

                      <div className="text-center text-[10px] text-white/50 tracking-widest uppercase mb-2 animate-bounce">
                        Tap Next arrow to open
                      </div>
                    </div>
                  )}

                  {mobilePageIndex === 1 && (
                    // WELCOME
                    <div className="w-full h-[480px] bg-brand-red rounded-3xl p-6 text-white relative shadow-xl flex flex-col justify-between">
                      <div className="absolute inset-4 border border-dashed border-white/10 pointer-events-none rounded-2xl"></div>
                      <div className="space-y-4 mt-2">
                        <span className="text-[10px] font-bold tracking-widest uppercase text-brand-yellow">Welcome</span>
                        <h3 className="font-serif text-2xl font-black">Cozy Workspace</h3>
                        <p className="text-xs text-brand-cream/80 leading-relaxed">
                          We believe that every great dream starts with a blank canvas and a warm cup of coffee. Palette Café is designed as a cozy community workspace for creatives, writers, developers, and makers.
                        </p>
                      </div>
                      <div className="py-2.5 bg-brand-cream-dark/10 rounded-xl px-4 border border-white/10">
                        <p className="text-[11px] italic text-brand-yellow/90 text-center font-serif leading-relaxed">
                          &ldquo;Artistic single-origin beans, hand-crafted specialty blends, freshly crushed organic avocado toasts, and rich French bakeries.&rdquo;
                        </p>
                      </div>
                      <div className="flex justify-center mb-2">
                        <CafeLogoIcon className="w-12 h-12 text-white" />
                      </div>
                    </div>
                  )}

                  {/* MENUS SPREAD INDEX 2 TO 6 */}
                  {[2, 3, 4, 5, 6].map((idx) => {
                    if (mobilePageIndex !== idx) return null;
                    const catMap: { [key: number]: { category: string; title: string; subtitle: string; pagenum: number } } = {
                      2: { category: "brunch", title: "Brunch", subtitle: "Served All Day", pagenum: 1 },
                      3: { category: "coffee", title: "Coffee & Drinks", subtitle: "Artisanal Brews", pagenum: 2 },
                      4: { category: "tea", title: "Tea & Infusions", subtitle: "Relaxing Infusions", pagenum: 3 },
                      5: { category: "desserts", title: "Desserts", subtitle: "Sweet Plates", pagenum: 4 },
                      6: { category: "bakeries", title: "Fresh Pastries", subtitle: "Oven Baked Daily", pagenum: 5 }
                    };
                    const pageMeta = catMap[idx];
                    const items = menuData.filter(i => i.category === pageMeta.category);

                    return (
                      <div 
                        key={idx}
                        className={`h-[480px] rounded-3xl p-6 relative flex flex-col justify-between shadow-xl
                          ${darkMode 
                            ? "bg-zinc-900 text-zinc-100" 
                            : "bg-brand-cream text-brand-charcoal paper-texture border border-brand-charcoal/5"
                          }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b pb-1 border-brand-charcoal/15">
                            <h3 className="font-serif text-xl font-bold uppercase text-brand-red">{pageMeta.title}</h3>
                            <span className="text-[9px] font-bold tracking-widest text-brand-sage uppercase">{pageMeta.subtitle}</span>
                          </div>
                          
                          <div className="h-[340px] overflow-y-auto space-y-3 pr-1 scrollbar-none">
                            {items.map(item => (
                              <div 
                                key={item.id} 
                                onClick={() => { playClickSound(); setSelectedItem(item); }}
                                className="flex items-start justify-between gap-3 cursor-pointer hover:bg-brand-red/5 p-1 rounded-lg"
                              >
                                <div className="space-y-0.5 max-w-[72%]">
                                  <h4 className="font-bold text-xs font-serif flex items-center gap-1">
                                    <span>{item.name}</span>
                                    {item.tags?.includes('Signature') && <Sparkles className="w-2.5 h-2.5 text-brand-yellow fill-brand-yellow" />}
                                  </h4>
                                  <p className="text-[10px] text-brand-sage line-clamp-1">{item.description}</p>
                                </div>
                                <div className="text-right flex flex-col items-end min-w-[65px]">
                                  <span className="font-bold text-xs text-brand-red">${item.price.toFixed(2)}</span>
                                  <span className="text-[8px] text-brand-sage">{item.calories} Cal</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-center border-t border-brand-charcoal/10 pt-1.5 text-[9px] font-mono tracking-wider text-brand-sage">
                          Page {pageMeta.pagenum}
                        </div>
                      </div>
                    );
                  })}

                  {mobilePageIndex === 7 && (
                    // CONTACT
                    <div className="w-full h-[480px] bg-brand-red rounded-3xl p-6 text-white relative shadow-xl flex flex-col justify-between">
                      <div className="absolute inset-4 border border-dashed border-white/10 pointer-events-none rounded-2xl"></div>
                      <div className="space-y-4 mt-2">
                        <span className="text-[10px] font-bold tracking-widest uppercase text-brand-yellow">Details</span>
                        <h3 className="font-serif text-2xl font-black">Visit Us</h3>
                        <div className="space-y-3 text-xs text-brand-cream/90">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-brand-yellow mt-0.5" />
                            <span>128 Creative Boulevard,<br />Design District</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-brand-yellow" />
                            <span>Mon - Sun: 7:00 AM - 9:00 PM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-brand-yellow" />
                            <span>+1 (555) 725-3883</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 border-t border-white/10 pt-4">
                        <p className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold">Socials</p>
                        <a href="#" className="flex items-center gap-1.5 text-xs text-brand-cream hover:underline">
                          <svg className="w-4 h-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                          <span>@palette.cafe</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {mobilePageIndex === 8 && (
                    // BACK COVER
                    <div className="w-full h-[480px] bg-brand-red rounded-3xl p-6 text-white relative shadow-xl flex flex-col justify-between items-center text-center">
                      <div className="absolute inset-4 border border-dashed border-white/15 pointer-events-none rounded-2xl"></div>
                      <div className="mt-8 flex flex-col items-center">
                        <CafeLogoIcon className="w-16 h-16 text-white mb-2" />
                        <h2 className="font-serif text-2xl font-black">Palette café</h2>
                        <span className="block w-10 h-0.5 bg-brand-yellow my-2"></span>
                      </div>
                      
                      <p className="font-serif italic text-base text-brand-yellow font-bold">See you tomorrow!</p>

                      <div className="mb-2 text-[9px] tracking-wider uppercase text-white/35">
                        Palette Cafe © 2026
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

        </div>
      </main>

      {/* FOOTER DESKTOP INFO BAR */}
      <footer className={`px-6 py-4 border-t border-dashed text-center text-xs font-semibold tracking-wider uppercase opacity-80 ${darkMode ? "border-zinc-800 text-zinc-400 bg-zinc-950/20" : "border-brand-charcoal/15 text-brand-charcoal-light bg-brand-cream/10"}`}>
        <p>Palette Café • Crafting coffee, inspiration, and connections. Tap any item to inspect options or order.</p>
      </footer>

      {/* SELECTED ITEM DRAWER / MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-2 sketch-border-thick relative
                ${darkMode 
                  ? "bg-zinc-900 border-zinc-800 text-zinc-100" 
                  : "bg-brand-cream border-brand-charcoal text-brand-charcoal"
                }`}
            >
              {/* Header image/illustration mock container */}
              <div className="relative h-44 bg-brand-red text-white flex flex-col justify-center items-center p-6 text-center select-none">
                <div className="absolute inset-4 border border-dashed border-white/20 pointer-events-none rounded-xl"></div>
                <CafeLogoIcon className="w-12 h-12 text-brand-yellow mb-2 animate-bounce" />
                <h3 className="font-serif text-2xl font-black">{selectedItem.name}</h3>
                <p className="text-xs uppercase tracking-widest text-brand-yellow font-semibold mt-1">{selectedItem.category}</p>
                <button
                  onClick={() => { playClickSound(); setSelectedItem(null); }}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content body */}
              <div className="p-6 space-y-5 select-none">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-black text-brand-red font-serif">${selectedItem.price.toFixed(2)}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-brand-sage/10 text-brand-sage">
                      {selectedItem.calories} Calories
                    </span>
                  </div>
                  <p className="text-sm text-brand-sage leading-relaxed mt-2">{selectedItem.description}</p>
                </div>

                {/* Dietary Tags */}
                {selectedItem.tags && selectedItem.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 py-1">
                    {selectedItem.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-brand-yellow/15 text-amber-600 dark:text-brand-yellow">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Options Selection (Specialties details) */}
                {selectedItem.category === 'coffee' ? (
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-wider text-brand-sage">Select Milk / Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Oat Milk", "Almond", "Whole Milk"].map(opt => (
                        <button
                          key={opt}
                          onClick={() => { playClickSound(); setItemSize(opt); }}
                          className={`py-1.5 px-2 text-xs font-semibold border rounded-lg transition-all ${itemSize === opt ? "bg-brand-red border-brand-red text-white" : darkMode ? "border-zinc-800 text-zinc-300" : "border-brand-charcoal/15 hover:bg-brand-cream text-brand-charcoal-light"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-wider text-brand-sage">Servings</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Standard", "Gluten Free Bread (+ $0.50)"].map(opt => (
                        <button
                          key={opt}
                          onClick={() => { playClickSound(); setItemSize(opt); }}
                          className={`py-1.5 px-2 text-xs font-semibold border rounded-lg transition-all ${itemSize === opt ? "bg-brand-red border-brand-red text-white" : darkMode ? "border-zinc-800 text-zinc-300" : "border-brand-charcoal/15 hover:bg-brand-cream text-brand-charcoal-light"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Special Request Notes */}
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-brand-sage">Special Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Extra hot, no sugar, warm up..."
                    value={itemNotes}
                    onChange={(e) => setItemNotes(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-brand-red
                      ${darkMode 
                        ? "bg-zinc-800 border-zinc-700 text-zinc-200 focus:border-brand-red" 
                        : "bg-white border-brand-charcoal/15 focus:border-brand-red"
                      }`}
                  />
                </div>

                {/* Action button */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      const finalPrice = itemSize.includes("+") ? selectedItem.price + 0.5 : selectedItem.price;
                      const finalItem = { ...selectedItem, price: finalPrice };
                      addToCart(finalItem, 1, itemNotes, itemSize);
                      setSelectedItem(null);
                      setItemNotes("");
                      setItemSize("Regular");
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm tracking-wider uppercase transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
                  >
                    <span>Add to Tray</span>
                    <span>•</span>
                    <span>${selectedItem.price.toFixed(2)}</span>
                  </button>
                  
                  <button
                    onClick={() => { playClickSound(); setSelectedItem(null); }}
                    className={`px-4 py-3 rounded-xl border font-bold text-sm transition-all uppercase tracking-wider ${darkMode ? "border-zinc-800 hover:bg-zinc-800 text-zinc-300" : "border-brand-charcoal/10 hover:bg-brand-cream text-brand-charcoal-light"}`}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BILL RECEIPT / CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className={`w-full max-w-md h-full flex flex-col relative
                ${darkMode 
                  ? "bg-zinc-900 text-zinc-100 border-l border-zinc-800" 
                  : "bg-[#F3EFE9] text-brand-charcoal border-l border-brand-charcoal/15"
                }`}
            >
              {/* Receipt Header */}
              <div className="p-6 flex items-center justify-between border-b border-dashed border-brand-charcoal/20 select-none">
                <div>
                  <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-brand-red" />
                    Barista Order Tray
                  </h3>
                  <p className="text-[10px] text-brand-sage mt-1 font-semibold uppercase tracking-widest">Palette café • Dining receipt</p>
                </div>
                <button
                  onClick={() => { playClickSound(); setCartOpen(false); }}
                  className="p-1.5 rounded-full hover:bg-brand-red/10 hover:text-brand-red text-brand-sage transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Receipt items scrollable */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 select-none">
                    <Coffee className="w-12 h-12 text-brand-sage/40 mb-4 animate-bounce" />
                    <p className="font-serif font-bold text-lg">Your tray is empty!</p>
                    <p className="text-xs text-brand-sage mt-1">Check out our menu items and tap any to add them to your table.</p>
                  </div>
                ) : (
                  // Receipt Paper slip look
                  <div className={`p-5 rounded-2xl shadow-inner flex flex-col gap-4 relative border border-brand-charcoal/5 ${darkMode ? "bg-zinc-850" : "bg-white"}`}>
                    
                    {/* Simulated tear-off zig zag border top */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-repeat-x pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, transparent, transparent 50%, #FAF8F5 50%, #FAF8F5 100%)", backgroundSize: "8px 8px" }}></div>

                    {cart.map((item, idx) => (
                      <div key={`${item.item.id}-${idx}`} className="flex justify-between gap-4 pb-3 border-b border-dashed border-brand-charcoal/10 last:border-b-0 last:pb-0">
                        <div className="space-y-1 max-w-[70%]">
                          <h4 className="font-bold font-serif text-sm flex items-center gap-1.5">
                            <span>{item.item.name}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-yellow/20 text-amber-700 dark:text-brand-yellow font-bold">
                              {item.size}
                            </span>
                          </h4>
                          {item.notes && <p className="text-[10px] text-brand-red italic font-semibold">Note: {item.notes}</p>}
                          
                          {/* Quantity control */}
                          <div className="flex items-center gap-2 mt-1.5 select-none">
                            <button
                              onClick={() => updateCartQuantity(item.item.id, item.size, -1)}
                              className={`p-1 rounded bg-brand-sage/10 text-brand-sage hover:bg-brand-red hover:text-white transition-colors`}
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="text-xs font-mono font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.item.id, item.size, 1)}
                              className={`p-1 rounded bg-brand-sage/10 text-brand-sage hover:bg-brand-red hover:text-white transition-colors`}
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right flex flex-col justify-between items-end">
                          <span className="font-bold text-brand-charcoal dark:text-zinc-100 font-mono text-sm">
                            ${(item.item.price * item.quantity).toFixed(2)}
                          </span>
                          <span className="text-[9px] text-brand-sage font-medium">${item.item.price.toFixed(2)} each</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Receipt Footer (Calculation & Pay button) */}
              {cart.length > 0 && (
                <div className={`p-6 space-y-4 border-t border-dashed border-brand-charcoal/20 select-none ${darkMode ? "bg-zinc-900/60" : "bg-white/60"}`}>
                  <div className="space-y-2 text-xs font-semibold">
                    <div className="flex justify-between text-brand-sage">
                      <span>Subtotal</span>
                      <span className="font-mono">${subTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-brand-sage">
                      <span>Sales Tax (8.0%)</span>
                      <span className="font-mono">${salesTax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold border-t border-brand-charcoal/10 pt-2 text-brand-charcoal dark:text-zinc-100 font-serif">
                      <span>Total Amount</span>
                      <span className="font-mono text-brand-red">${orderTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={submitOrder}
                    className="w-full py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm uppercase tracking-widest transition-all shadow-lg active:scale-98 flex items-center justify-center gap-2"
                  >
                    <Coffee className="w-4 h-4" />
                    <span>Send Order to Barista</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* COFFEE PREPARATION BARISTA REALTIME TRACKER */}
      <AnimatePresence>
        {orderStatus !== "idle" && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl border-2 sketch-border-thick relative
                ${darkMode 
                  ? "bg-zinc-900 border-zinc-800 text-zinc-100" 
                  : "bg-brand-cream border-brand-charcoal text-brand-charcoal"
                }`}
            >
              {/* Tracker Illustration */}
              <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-full ${darkMode ? "bg-zinc-800" : "bg-brand-red/10"} relative`}>
                  <Coffee className={`w-12 h-12 text-brand-red ${orderStatus === 'preparing' ? 'animate-bounce' : 'animate-pulse'}`} />
                  {orderStatus === "ready" && (
                    <span className="absolute -top-1 -right-1 bg-brand-yellow text-brand-charcoal p-0.5 rounded-full border-2 border-white">
                      <Check className="w-4 h-4 font-bold" />
                    </span>
                  )}
                </div>
              </div>

              {/* Status title */}
              <h3 className="font-serif text-xl font-bold uppercase tracking-wide">
                {orderStatus === "reviewing" && "Barista is reviewing..."}
                {orderStatus === "preparing" && "Brewing in progress..."}
                {orderStatus === "ready" && "Ready for Pickup!"}
              </h3>
              
              <p className="text-xs text-brand-sage mt-1 leading-relaxed max-w-xs mx-auto">
                {orderStatus === "reviewing" && "Checking ingredients and prepping our machine for your order."}
                {orderStatus === "preparing" && "Steaming milk, grinding espresso, and heating pastries to perfection."}
                {orderStatus === "ready" && "Your fresh artisan coffee and hot food are waiting for you at the pickup counter!"}
              </p>

              {/* Progress bar */}
              <div className="w-full bg-brand-charcoal/5 dark:bg-zinc-800 rounded-full h-3.5 my-6 overflow-hidden border border-brand-charcoal/10 relative">
                <motion.div 
                  className="bg-brand-red h-full rounded-full"
                  animate={{ width: `${orderProgress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-bold text-brand-charcoal dark:text-zinc-100">
                  {orderProgress}% Complete
                </span>
              </div>

              {/* Subtitle timer details */}
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-brand-sage uppercase tracking-wider my-4">
                <Clock className="w-3.5 h-3.5 text-brand-yellow" />
                {orderStatus !== "ready" ? (
                  <span>Est. Wait Time: ~2-3 Mins</span>
                ) : (
                  <span className="text-green-600 dark:text-green-400 font-bold">Pick up now</span>
                )}
              </div>

              {/* Close/Reset Order button */}
              <button
                onClick={resetOrder}
                disabled={orderStatus !== "ready"}
                className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all
                  ${orderStatus === "ready" 
                    ? "bg-brand-red hover:bg-brand-red-dark text-white shadow-md active:scale-98" 
                    : "bg-brand-charcoal/5 text-brand-sage cursor-not-allowed dark:bg-zinc-800/50"
                  }`}
              >
                {orderStatus === "ready" ? "Enjoy & Finish" : "Preparing..."}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
