/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import JourneyRedesigner from './components/JourneyRedesigner';
import GrowthSimulator from './components/GrowthSimulator';
import PlaybookArchitect from './components/PlaybookArchitect';
import PitchMode from './components/PitchMode';
import { motion } from 'motion/react';
import { Sparkles, Compass, TrendingUp, Presentation, AlertCircle, Smartphone, Landmark, Heart, ShieldCheck, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'journey' | 'simulator' | 'architect' | 'pitch'>('journey');

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-emerald-500/20 selection:text-emerald-300 relative overflow-hidden">
      
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        
        {/* Header Section */}
        <header className="mb-10 text-left border-b border-white/10 pb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shrink-0">
                <span className="font-black text-white text-lg">B</span>
              </div>
              <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-black tracking-tight bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent">
                  BharatAI Growth Engine
                </h1>
                <p className="text-xs md:text-sm text-slate-400 max-w-2xl leading-relaxed">
                  A high-fidelity growth sandbox & strategy compiler designed for MBAs, PMs, and growth thinkers. 
                  Redesign the digital journey to onboard, monetize, and organically scale AI platforms for the 500 Million+ users of Bharat.
                </p>
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="flex gap-4 self-start md:self-center">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-lg">
                <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] uppercase font-mono text-slate-500">Language preference</div>
                  <div className="text-xs font-bold text-slate-300">80% Voice/Vernacular</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-lg">
                <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] uppercase font-mono text-slate-500">Monetization</div>
                  <div className="text-xs font-bold text-slate-300">UPI Sachet (₹5 - ₹10)</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Interactive Workspace Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 p-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl mb-8 shadow-2xl">
          <button
            onClick={() => setActiveTab('journey')}
            className={`py-3 text-xs md:text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'journey'
                ? 'bg-white/10 text-emerald-400 border border-white/20 shadow backdrop-blur-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Journey Redesigner</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`py-3 text-xs md:text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'simulator'
                ? 'bg-white/10 text-emerald-400 border border-white/20 shadow backdrop-blur-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Growth Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab('architect')}
            className={`py-3 text-xs md:text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'architect'
                ? 'bg-white/10 text-emerald-400 border border-white/20 shadow backdrop-blur-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Strategy Architect</span>
          </button>

          <button
            onClick={() => setActiveTab('pitch')}
            className={`py-3 text-xs md:text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'pitch'
                ? 'bg-white/10 text-emerald-400 border border-white/20 shadow backdrop-blur-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Presentation className="w-4 h-4" />
            <span>Pitch Slide Deck</span>
          </button>
        </div>

        {/* Tab Panel Content Display with animated fades */}
        <main className="mb-16">
          {activeTab === 'journey' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-left mb-4">
                <h2 className="text-xl font-bold font-sans tracking-tight text-slate-100">Redesigning the Funnel (First Click to Loyal User)</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Click through the funnel stages on the left. Interact with the mobile preview sandbox on the right to compare Western patterns with Bharat-First conversions.
                </p>
              </div>
              <JourneyRedesigner />
            </motion.div>
          )}

          {activeTab === 'simulator' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-left mb-4">
                <h2 className="text-xl font-bold font-sans tracking-tight text-slate-100">Growth sandbox & conversion modeler</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Adjust sliders and toggles to dynamically model compound customer acquisition (CAC), sachet ARPU cash-flow, and viral K-factor expansion in India.
                </p>
              </div>
              <GrowthSimulator />
            </motion.div>
          )}

          {activeTab === 'architect' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-left mb-4">
                <h2 className="text-xl font-bold font-sans tracking-tight text-slate-100">AI-Powered Strategy Compiler</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Formulate bespoke growth plans using our server-side Gemini strategist core. Generates specific UX modifications, UPI micro-billing, and ready-to-use localized copy.
                </p>
              </div>
              <PlaybookArchitect />
            </motion.div>
          )}

          {activeTab === 'pitch' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-left mb-4">
                <h2 className="text-xl font-bold font-sans tracking-tight text-slate-100">Hackathon Pitch Presenter</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Present your final growth strategy directly to judges! Pulls your custom-compiled brand suggestions and UPI sachet playbooks into dynamic presentation slides.
                </p>
              </div>
              <PitchMode />
            </motion.div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-8 pb-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500/80" />
            <span>Crafted for MBAs, Product Managers, and Growth Marketers scaling AI in India.</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="text-slate-400 font-semibold flex items-center gap-0.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" /> Gemini 3.5 Flash
            </span>
          </div>
        </footer>

      </div>
    </div>
  );
}
