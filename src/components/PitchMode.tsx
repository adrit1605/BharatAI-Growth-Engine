import React, { useState, useEffect } from 'react';
import { GrowthPlaybook } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Presentation, Award, Users, Smartphone, ShieldCheck, Flame, Play, Volume2 } from 'lucide-react';

export default function PitchMode() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedPlaybook, setSelectedPlaybook] = useState<GrowthPlaybook | null>(null);

  // Load the active playbook from local storage or defaults on load/render
  useEffect(() => {
    const saved = localStorage.getItem('bharatai_saved_playbooks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) {
          setSelectedPlaybook(parsed[0]); // Default to first saved/seeded strategy
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [currentSlide]); // Refresh occasionally

  const slides = [
    {
      title: "Slide 1: The Crisis of Western SaaS in India",
      tagline: "Why default Silicon Valley playbooks trigger immediate abandonment in Bharat.",
      points: [
        {
          label: "Password & English Walls",
          desc: "Default registration (email, capitalization rules, English only) leads to a 60%+ first-click bounce rate among Tier 2/3 users."
        },
        {
          label: "Subscription Avoidance",
          desc: "Less than 5% of Indian users hold credit cards. Monthly recurring credit card mandates ($9.99/mo) completely kill checkout conversions."
        },
        {
          label: "The Storage Purge",
          desc: "Indian users frequently clear space or uninstall heavy applications because budget smartphones have critical memory constraints."
        }
      ],
      icon: Smartphone,
      color: "from-rose-500/20 to-transparent border-rose-500/20 text-rose-400"
    },
    {
      title: "Slide 2: Redesigning first 30 seconds: Micro-Onboarding",
      tagline: "Solving user drop-offs with zero-friction entry and vernacular voice.",
      points: [
        {
          label: "Zero-Click Guest Mode",
          desc: selectedPlaybook?.onboardingRedesign.frictionReduction || "Immediate value discovery without credentials. Prompt the user and show utility first."
        },
        {
          label: "Speech-First UI",
          desc: selectedPlaybook?.onboardingRedesign.actionableUXTactic || "A prominent mic button allows regional language voice search, bypassing rigid typing forms entirely."
        },
        {
          label: "Double-Tap WhatsApp Signups",
          desc: "Leverages the WhatsApp ecosystem or Truecaller one-tap login to bind user accounts seamlessly in under 5 seconds."
        }
      ],
      icon: Volume2,
      color: "from-blue-500/20 to-transparent border-blue-500/20 text-blue-400"
    },
    {
      title: "Slide 3: UPI Sachet Pricing: The FMCG Revolution",
      tagline: "Monetizing price-sensitive Bharat through shampoo sachet pricing logic.",
      points: [
        {
          label: "Pay-Per-Query (₹5 - ₹10)",
          desc: selectedPlaybook?.trustBuildingMechanism.upiSachetStrategy || "Micro-billing matches cash-on-hand availability. Users buy visual tokens as needed."
        },
        {
          label: "Seamless UPI 1-Tap Checkout",
          desc: "Integrates GPay, PhonePe, or Paytm. High-velocity, secure payment flows that users already execute daily."
        },
        {
          label: "Earn Trust, Then Scale",
          desc: selectedPlaybook?.trustBuildingMechanism.tactic || "Establishing peer testimonials and clear local transparency shields before introducing premium upgrades."
        }
      ],
      icon: ShieldCheck,
      color: "from-emerald-500/20 to-transparent border-emerald-500/20 text-emerald-400"
    },
    {
      title: "Slide 4: WhatsApp Habit loops & Referral multiplier",
      tagline: "Integrating AI directly into existing regional communication channels.",
      points: [
        {
          label: "WhatsApp Morning Briefs",
          desc: selectedPlaybook?.retentionAndHabitLoop.habitTrigger || "Lightweight daily action lists or warnings delivered on WhatsApp, bypassing the need to open a heavy app."
        },
        {
          label: "Organic Greeting Cards",
          desc: selectedPlaybook?.viralSpreadLoop.referralHook || "Users generate personalized status image cards with their crop/shop name and success metrics to post on their WhatsApp group."
        },
        {
          label: "Direct UPI Cashbacks",
          desc: "Word-of-mouth recommendations are rewarded with ₹20 direct cashbacks to their linked UPI ID, turning users into evangelists."
        }
      ],
      icon: Flame,
      color: "from-pink-500/20 to-transparent border-pink-500/20 text-pink-400"
    },
    {
      title: "Slide 5: Key Success Metrics (Key KPIs)",
      tagline: "Aligning digital metrics with ground realities to measure sustainable scale.",
      points: [
        {
          label: "Voice / Speech Usage Ratio",
          desc: "Ensuring over 75% of interaction is vernacular voice search, indicating high adoption in non-English audiences."
        },
        {
          label: "UPI Wallet Re-purchase Rate",
          desc: "Tracking the frequency at which users reload their ₹20 token sachet piggy-banks."
        },
        {
          label: "Organic-to-Paid Ratio (K-Factor)",
          desc: "Targeting a K-Factor > 0.45, proving that the product is spreading organically through community WhatsApp chains."
        }
      ],
      icon: Award,
      color: "from-amber-500/20 to-transparent border-amber-500/20 text-amber-400"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlideData = slides[currentSlide];
  const IconComponent = activeSlideData.icon;

  return (
    <div id="slides-pitch-mode" className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[480px]">
      
      {/* Background Graphic */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10" />

      {/* Presentation Header */}
      <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-6">
        <div className="flex items-center gap-2">
          <Presentation className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="font-sans font-semibold text-sm text-slate-100 uppercase tracking-wider">BharatAI Growth Pitch Deck</h3>
            <p className="font-sans text-[10px] text-slate-400">
              Active Strategy Model: <strong className="text-slate-300">{selectedPlaybook?.platformName || "Custom Playbook"}</strong>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500">
          Slide <span className="text-emerald-400">{currentSlide + 1}</span> of {slides.length}
        </div>
      </div>

      {/* Active Slide Body */}
      <div className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-6 text-left"
          >
            {/* Header / Intro */}
            <div className={`p-4 rounded-xl border flex gap-4 items-center bg-gradient-to-r ${activeSlideData.color}`}>
              <div className="p-3 bg-[#020617]/60 rounded-xl border border-white/10">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm md:text-base text-slate-100">{activeSlideData.title}</h4>
                <p className="font-sans text-xs text-slate-300 leading-normal mt-0.5">{activeSlideData.tagline}</p>
              </div>
            </div>

            {/* Slide bullet points */}
            <div className="space-y-4 pt-2">
              {activeSlideData.points.map((pt, pIdx) => (
                <div key={pIdx} className="flex gap-4 items-start pl-3 border-l-2 border-white/10 hover:border-emerald-500/40 transition-colors py-0.5">
                  <div className="font-mono text-xs font-bold text-slate-500 mt-0.5">0{pIdx + 1}</div>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-slate-200 uppercase tracking-wider">{pt.label}</h5>
                    <p className="font-sans text-xs md:text-sm text-slate-400 mt-1 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation Footer */}
      <div className="flex justify-between items-center pt-6 border-t border-white/10 mt-6">
        <div className="flex gap-1">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-emerald-500' : 'w-2 bg-white/10'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className="p-2 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-400 hover:text-slate-200 rounded-xl transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            className="py-2 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1 transition-all"
          >
            <span>Next Slide</span> <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
