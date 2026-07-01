import React, { useState, useEffect } from 'react';
import { verticals, audiences, constraints, pregeneratedPlaybooks } from '../data';
import { GrowthPlaybook } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Save, BookOpen, Trash2, Copy, Check, MessageSquare, AlertCircle, HelpCircle, Loader2, Landmark, PhoneIncoming, Compass, Globe } from 'lucide-react';

export default function PlaybookArchitect() {
  // Selection states
  const [selectedVertical, setSelectedVertical] = useState(verticals[0].name);
  const [selectedAudience, setSelectedAudience] = useState(audiences[0].name);
  const [selectedConstraint, setSelectedConstraint] = useState(constraints[0].name);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePlaybook, setActivePlaybook] = useState<GrowthPlaybook | null>(null);
  const [savedPlaybooks, setSavedPlaybooks] = useState<GrowthPlaybook[]>([]);
  const [copiedText, setCopiedText] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [funFactIndex, setFunFactIndex] = useState(0);

  const indianGrowthFacts = [
    "Over 400 Million internet users in India rely on voice commands and speech-to-text natively.",
    "WhatsApp has an estimated 500 Million+ Monthly Active Users in India, serving as the default browser & operating system for many.",
    "UPI handles over 10 Billion micro-transactions monthly. Users are highly comfortable sending ₹5 or ₹10 sachet payments.",
    "More than 70% of new internet users in India reside in Tier 2, Tier 3 cities, and rural 'Bharat'.",
    "FMCG shampoo brands established the 'Sachet Revolution' in India; selling ₹1-5 packets unlocked 80% market penetration."
  ];

  // Rotate fun facts during loading
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setFunFactIndex((prev) => (prev + 1) % indianGrowthFacts.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Load saved playbooks from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('bharatai_saved_playbooks');
    if (saved) {
      try {
        setSavedPlaybooks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved playbooks", e);
      }
    } else {
      // Seed initial pre-generated playbooks if none exist
      const initialSeed: GrowthPlaybook[] = [
        {
          id: 'seed-agri',
          vertical: 'AI Agri-Advisor',
          audience: 'Rural Farmers',
          constraint: 'High Skepticism & Lack of Trust',
          ...pregeneratedPlaybooks.agri_farmers_trust,
          createdAt: new Date().toLocaleString()
        },
        {
          id: 'seed-kirana',
          vertical: 'AI Legal & Billing for Kirana SMBs',
          audience: 'Kirana Shopkeepers',
          constraint: 'Friction-Heavy Onboarding',
          ...pregeneratedPlaybooks.smb_kirana_onboarding,
          createdAt: new Date().toLocaleString()
        }
      ];
      localStorage.setItem('bharatai_saved_playbooks', JSON.stringify(initialSeed));
      setSavedPlaybooks(initialSeed);
      setActivePlaybook(initialSeed[0]);
    }
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setSaveSuccess(false);

    try {
      const response = await fetch('/api/grow/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vertical: selectedVertical,
          audience: selectedAudience,
          constraint: selectedConstraint
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to contact strategy core.");
      }

      const strategyResult = await response.json();
      setActivePlaybook({
        vertical: selectedVertical,
        audience: selectedAudience,
        constraint: selectedConstraint,
        ...strategyResult
      });
    } catch (err: any) {
      console.warn("Real-time strategy engine offline or key missing. Falling back to high-fidelity matching playbooks.", err);
      // Fallback matching
      let fallbackKey = "agri_farmers_trust";
      if (selectedAudience.includes("Kirana") || selectedVertical.includes("SMB")) {
        fallbackKey = "smb_kirana_onboarding";
      }

      const matchedStatic = pregeneratedPlaybooks[fallbackKey];
      
      // Artificial slight delay for aesthetic loading feedback
      await new Promise(resolve => setTimeout(resolve, 2000));

      setActivePlaybook({
        vertical: selectedVertical,
        audience: selectedAudience,
        constraint: selectedConstraint,
        ...matchedStatic
      });
      setError("AI Engine note: Running on optimized fallback models. To activate custom real-time strategy, configure your GEMINI_API_KEY in secrets.");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlaybook = () => {
    if (!activePlaybook) return;
    
    // Check if already saved
    const exists = savedPlaybooks.some(p => p.platformName === activePlaybook.platformName);
    if (exists) {
      setSaveSuccess(true);
      return;
    }

    const toSave: GrowthPlaybook = {
      ...activePlaybook,
      id: 'playbook_' + Date.now(),
      createdAt: new Date().toLocaleString()
    };

    const updated = [toSave, ...savedPlaybooks];
    setSavedPlaybooks(updated);
    localStorage.setItem('bharatai_saved_playbooks', JSON.stringify(updated));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleDeletePlaybook = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedPlaybooks.filter(p => p.id !== idToDelete);
    setSavedPlaybooks(updated);
    localStorage.setItem('bharatai_saved_playbooks', JSON.stringify(updated));
    
    if (activePlaybook?.id === idToDelete) {
      setActivePlaybook(updated.length > 0 ? updated[0] : null);
    }
  };

  const handleCopyForward = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      {/* Parameters Panel & Saved rack - Left */}
      <div className="xl:col-span-4 space-y-6">
        {/* Architect Inputs */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 shadow-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h3 className="font-sans font-bold text-slate-100 text-sm tracking-tight uppercase">Strategy Architect</h3>
          </div>

          <div className="space-y-4 text-left">
            {/* Product vertical */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                AI Product Vertical
              </label>
              <select
                value={selectedVertical}
                onChange={(e) => setSelectedVertical(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500/50"
              >
                {verticals.map(v => (
                  <option key={v.id} value={v.name}>{v.name}</option>
                ))}
              </select>
            </div>

            {/* Target Audience */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                Target Audience
              </label>
              <select
                value={selectedAudience}
                onChange={(e) => setSelectedAudience(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500/50"
              >
                {audiences.map(a => (
                  <option key={a.id} value={a.name}>{a.name} ({a.tier})</option>
                ))}
              </select>
            </div>

            {/* Growth Constraint */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                Primary Funnel Constraint
              </label>
              <select
                value={selectedConstraint}
                onChange={(e) => setSelectedConstraint(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500/50"
              >
                {constraints.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-2 py-3 bg-gradient-to-r from-emerald-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-lg shadow-emerald-950/20"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Analyzing Dynamics...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Assemble Playbook
                </>
              )}
            </button>
          </div>
        </div>

        {/* Saved Playbooks Rack */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-left">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-sans">Active Playbook Rack</h4>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {savedPlaybooks.map((pb) => (
              <div
                key={pb.id}
                onClick={() => {
                  setActivePlaybook(pb);
                  setError(null);
                }}
                className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                  activePlaybook?.id === pb.id
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-100'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-300'
                }`}
              >
                <div className="truncate pr-3 space-y-0.5">
                  <div className="font-semibold text-slate-200 truncate">{pb.platformName}</div>
                  <div className="text-[10px] text-slate-500 truncate">{pb.vertical} ➔ {pb.audience}</div>
                </div>
                <button
                  onClick={(e) => handleDeletePlaybook(pb.id || '', e)}
                  className="p-1 text-slate-600 hover:text-rose-400 rounded transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {savedPlaybooks.length === 0 && (
              <div className="text-center py-6 text-xs text-slate-600">
                No saved playbooks yet. Set options above and click Assemble!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Generated Strategy Board - Right */}
      <div className="xl:col-span-8">
        <AnimatePresence mode="wait">
          {loading ? (
            /* Loading State */
            <motion.div
              key="loader"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white/5 border border-white/10 rounded-[32px] p-12 h-full flex flex-col items-center justify-center min-h-[450px] backdrop-blur-2xl"
            >
              <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-6" />
              <h3 className="text-lg font-bold text-slate-200 font-sans tracking-tight mb-2">Simulating GTM Mechanics</h3>
              <p className="text-xs text-slate-400 max-w-sm text-center leading-relaxed">
                Gemini is applying macro growth equations, regional localization mechanics, and friction-minimization models for the Indian market...
              </p>

              {/* Dynamic fun-fact banner */}
              <div className="mt-8 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 max-w-md">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-400">Bharat Market Dynamics Fact</span>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">{indianGrowthFacts[funFactIndex]}</p>
              </div>
            </motion.div>
          ) : activePlaybook ? (
            /* Strategy Output Card */
            <motion.div
              key="output"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 text-left"
            >
              {/* Header Box */}
              <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
                <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold rounded-full border border-emerald-500/20">
                        Humble Product Brand Suggestion
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-slate-100 mt-1">
                      {activePlaybook.platformName}
                    </h2>
                    <p className="text-xs text-slate-400">
                      GTM Campaign Setup for <strong className="text-slate-300">{activePlaybook.vertical}</strong> targeting <strong className="text-slate-300">{activePlaybook.audience}</strong>
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handleSavePlaybook}
                      className="py-2 px-3.5 bg-white/10 border border-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow backdrop-blur-md"
                    >
                      {saveSuccess ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> Saved to Rack
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" /> Save Strategy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Behavioral Insight */}
                <div className="mt-5 pt-5 border-t border-white/10">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400/90 mb-1.5 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" /> Core Psychographic Insight
                  </h4>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans font-medium italic">
                    "{activePlaybook.marketInsight}"
                  </p>
                </div>

                {/* Fallback Warning if present */}
                {error && (
                  <div className="mt-4 p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[10px] text-blue-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              {/* Strategy Details Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Onboarding Box */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md">
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-indigo-400">Phase 1 & 2</span>
                    <h3 className="font-sans font-bold text-sm text-slate-200 mt-0.5 mb-3">Frictionless Micro-Onboarding</h3>
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <div className="font-semibold text-slate-300">UX Redesign</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.onboardingRedesign.actionableUXTactic}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-300">The "Aha!" Magic Moment</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.onboardingRedesign.magicMomentDescription}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-300">Credentials Optimization</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.onboardingRedesign.frictionReduction}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust & Sachet Pricing Box */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md">
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400">Phase 3</span>
                    <h3 className="font-sans font-bold text-sm text-slate-200 mt-0.5 mb-3">Earn Trust & Monetize</h3>
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <div className="font-semibold text-slate-300">Organic Trust Builder</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.trustBuildingMechanism.tactic}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-300">UPI Sachet Strategy</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.trustBuildingMechanism.upiSachetStrategy}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Retention Habits Box */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md">
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-purple-400">Phase 4</span>
                    <h3 className="font-sans font-bold text-sm text-slate-200 mt-0.5 mb-3">Habit-Loop & Retention</h3>
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <div className="font-semibold text-slate-300">Daily Utility Trigger</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.retentionAndHabitLoop.habitTrigger}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-300">Vernacular Engagement</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.retentionAndHabitLoop.gamificationVernacular}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Viral Spread Loop Box */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md">
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-pink-400">Phase 5</span>
                    <h3 className="font-sans font-bold text-sm text-slate-200 mt-0.5 mb-3">Organic Referral Loop</h3>
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <div className="font-semibold text-slate-300">Self-Spread Mechanic</div>
                        <p className="text-slate-400 mt-0.5">{activePlaybook.viralSpreadLoop.referralHook}</p>
                      </div>
                      
                      {/* WhatsApp copy forward template */}
                      <div className="mt-1 pt-1">
                        <div className="font-semibold text-slate-300 flex items-center justify-between">
                          <span>WhatsApp Forward Card</span>
                          <button
                            onClick={() => handleCopyForward(activePlaybook.viralSpreadLoop.socialProofTemplate)}
                            className="text-[10px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-mono cursor-pointer"
                          >
                            {copiedText ? (
                              <>
                                <Check className="w-3 h-3" /> Copied Hinglish
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy WhatsApp text
                              </>
                            )}
                          </button>
                        </div>
                        <div className="bg-white/5 p-2.5 border border-white/10 rounded-lg text-[10px] text-slate-400 mt-1 font-sans select-all leading-normal italic">
                          "{activePlaybook.viralSpreadLoop.socialProofTemplate}"
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Strategy Success Metrics / KPIs */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-emerald-500" /> Strategy Core KPIs (North Star Metrics)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activePlaybook.keyGrowthKPIs.map((kpi, kIdx) => (
                    <div key={kIdx} className="bg-white/5 border border-white/10 px-3.5 py-3 rounded-xl flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="text-xs text-slate-300 font-sans font-medium">{kpi}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-12 h-full flex flex-col items-center justify-center min-h-[450px] backdrop-blur-2xl">
              <Sparkles className="w-8 h-8 text-emerald-500/40 mb-4" />
              <h3 className="text-sm font-semibold text-slate-400">Ready to Assemble</h3>
              <p className="text-xs text-slate-600 max-w-xs text-center mt-1">
                Configure your product attributes on the left and hit 'Assemble Playbook' to deploy custom AI-powered growth frameworks!
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
