import React, { useState } from 'react';
import { journeyStages } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Check, Globe, HelpCircle, Eye, RefreshCw, Smartphone, CheckCircle, Flame, ArrowRight, Mic, Lock, Smartphone as PhoneIcon, MessageSquare } from 'lucide-react';

export default function JourneyRedesigner() {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'western' | 'bharat'>('bharat');
  
  // Interactive mini-mockup states
  const [stepFinished, setStepFinished] = useState(false);
  const [voiceRecording, setVoiceRecording] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('Hindi');
  const [passwordError, setPasswordError] = useState('');
  const [emailText, setEmailText] = useState('');
  const [passText, setPassText] = useState('');
  
  const currentStage = journeyStages[selectedStageIdx];

  const handleWesternSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailText.includes('@')) {
      setPasswordError('Please enter a valid business email domain.');
    } else if (passText.length < 8) {
      setPasswordError('Password must contain upper, lower, numeric, and special characters.');
    } else {
      setPasswordError('');
      setStepFinished(true);
    }
  };

  const handleResetMockup = () => {
    setStepFinished(false);
    setVoiceRecording(false);
    setPasswordError('');
    setEmailText('');
    setPassText('');
  };

  return (
    <div id="journey-redesigner" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Playbook Stage Selector & Comparison - Left */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* Navigation Rail */}
        <div className="flex flex-wrap gap-2 pb-1 border-b border-white/10">
          {journeyStages.map((stage, idx) => (
            <button
              key={stage.id}
              onClick={() => {
                setSelectedStageIdx(idx);
                handleResetMockup();
              }}
              className={`px-3 py-2 text-xs font-semibold rounded-xl transition-all duration-200 uppercase tracking-wider ${
                selectedStageIdx === idx
                  ? 'bg-white/10 text-emerald-400 border border-white/20 shadow backdrop-blur-md'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {stage.title.split('. ')[1]}
            </button>
          ))}
        </div>Channels

        {/* Selected Stage Detail Card */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 shadow-2xl">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-emerald-400/80 tracking-widest">
                Funnel Redesign Phase {selectedStageIdx + 1}
              </span>
              <h3 className="font-sans font-bold text-xl text-slate-100 mt-1">{currentStage.title}</h3>
              <p className="font-sans text-xs text-slate-400 mt-1 leading-relaxed">{currentStage.focus}</p>
            </div>
          </div>

          {/* Toggle between Western and Bharat-First view */}
          <div className="grid grid-cols-2 p-1 bg-white/5 rounded-xl mb-6 border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('western')}
              className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                activeTab === 'western'
                  ? 'bg-white/10 text-rose-400 border border-white/10 shadow-md'
                  : 'text-slate-500 hover:text-slate-400'
              }`}
            >
              <X className="w-3.5 h-3.5" /> Western Legacy Way
            </button>
            <button
              onClick={() => setActiveTab('bharat')}
              className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                activeTab === 'bharat'
                  ? 'bg-white/10 text-emerald-400 border border-white/10 shadow-md'
                  : 'text-slate-500 hover:text-slate-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Bharat-First Redesign
            </button>
          </div>

          {/* Display Strategy List */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              {activeTab === 'western' ? 'Friction Points & Failure Modes:' : 'Growth Multipliers & Redesign Tactics:'}
            </h4>
            <div className="space-y-3">
              {(activeTab === 'western' ? currentStage.westernWay.points : currentStage.bharatFirst.points).map((point, pIdx) => (
                <div
                  key={pIdx}
                  className={`flex gap-3 p-3.5 rounded-xl border transition-all duration-300 ${
                    activeTab === 'western'
                      ? 'bg-rose-950/20 border-rose-900/30 text-rose-300'
                      : 'bg-emerald-950/20 border-emerald-900/30 text-emerald-300'
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    {activeTab === 'western' ? (
                      <div className="p-1 bg-rose-500/10 text-rose-400 rounded-md">
                        <X className="w-3.5 h-3.5" />
                      </div>
                    ) : (
                      <div className="p-1 bg-emerald-500/10 text-emerald-400 rounded-md">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs md:text-sm font-sans leading-relaxed">{point}</p>
                </div>
              ))}
            </div>

            {/* Tactical Takeaway */}
            <div className={`mt-6 p-4 rounded-xl border border-dashed ${
              activeTab === 'western' 
                ? 'bg-rose-950/20 border-rose-500/30 text-rose-400' 
                : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
            }`}>
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
                {activeTab === 'western' ? 'Resulting Drawback' : 'Redesign Advantage'}
              </div>
              <p className="text-xs leading-relaxed font-sans text-slate-300">
                {activeTab === 'western' ? currentStage.westernWay.drawback : currentStage.bharatFirst.advantage}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Mobile Screen Sandbox Preview - Right */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center">
        <div className="w-full max-w-[280px] aspect-[9/18.5] bg-[#020617] border-[6px] border-slate-800 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col justify-between">
          
          {/* Mobile Camera Notch & Status Bar */}
          <div className="absolute top-0 inset-x-0 h-6 bg-[#020617] flex justify-between px-6 items-center z-20">
            <div className="w-12 h-3 bg-slate-800 rounded-full absolute left-1/2 -translate-x-1/2 top-1.5" />
            <span className="text-[9px] font-mono text-slate-500">10:15</span>
            <div className="flex gap-1 items-center">
              <span className="text-[9px] font-mono text-emerald-500">5G ●</span>
            </div>
          </div>

          {/* Mobile Screen Header */}
          <div className="pt-8 px-4 pb-2 border-b border-slate-900 bg-slate-900/40 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-tight text-slate-300 font-sans">
              {activeTab === 'western' ? 'Western AI app' : 'BharatAI Seva'}
            </span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            </div>
          </div>

          {/* Interactive Screen Body */}
          <div className="flex-1 p-4 flex flex-col justify-center relative bg-[#020617]">
            {stepFinished ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4"
              >
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">"Aha!" Unlocked</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed mt-1">
                    {activeTab === 'western' 
                      ? 'Confirm verification email sent to inbox to access dashboard.' 
                      : 'Immediate Guest access active! Zero setup required.'}
                  </p>
                </div>
                <button
                  onClick={handleResetMockup}
                  className="py-1 px-3 border border-white/10 bg-white/5 hover:bg-white/10 text-[9px] rounded-lg text-slate-300 transition-all"
                >
                  Test Again
                </button>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                {activeTab === 'western' ? (
                  /* Western Legacy Signup Screen */
                  <motion.form
                    key="western-mock"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleWesternSubmit}
                    className="space-y-3 text-left"
                  >
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400">Business Email</label>
                      <input
                        type="text"
                        placeholder="john@company.com"
                        value={emailText}
                        onChange={(e) => setEmailText(e.target.value)}
                        className="w-full text-xs py-1.5 px-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-slate-700"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400">Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={passText}
                        onChange={(e) => setPassText(e.target.value)}
                        className="w-full text-xs py-1.5 px-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-slate-700"
                      />
                    </div>
                    {passwordError && (
                      <div className="text-[8px] text-rose-500 bg-rose-950/20 p-1.5 rounded-md leading-normal border border-rose-900/20">
                        {passwordError}
                      </div>
                    )}
                    <button
                      type="submit"
                      className="w-full py-2 bg-slate-200 text-slate-900 font-bold rounded-lg text-[10px] uppercase tracking-wider hover:bg-slate-300 transition-all"
                    >
                      Create Account
                    </button>
                  </motion.form>
                ) : (
                  /* Bharat-First Onboarding & Voice Assistant */
                  <motion.div
                    key="bharat-mock"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 text-center"
                  >
                    {/* Language Selector Indicator */}
                    <div className="flex gap-1.5 justify-center mb-1">
                      {['Hindi', 'Marathi', 'Telegu'].map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setSelectedLanguage(lang)}
                          className={`px-2 py-0.5 text-[8px] rounded-full font-medium transition-all ${
                            selectedLanguage === lang
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-white/5 text-slate-400 border border-transparent'
                          }`}
                        >
                          {lang === 'Hindi' ? 'हिंदी' : lang === 'Marathi' ? 'मराठी' : 'తెలుగు'}
                        </button>
                      ))}
                    </div>

                    {voiceRecording ? (
                      <div className="space-y-4">
                        <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                          {/* Animated concentric rings */}
                          <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping scale-110" />
                          <div className="absolute inset-2 bg-emerald-500/20 rounded-full animate-pulse" />
                          <button
                            type="button"
                            onClick={() => {
                              setVoiceRecording(false);
                              setStepFinished(true);
                            }}
                            className="w-12 h-12 bg-emerald-500 text-slate-900 rounded-full flex items-center justify-center relative z-10 hover:bg-emerald-400"
                          >
                            <Mic className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] font-medium text-slate-300">"मेरी कपास की फसल..."</p>
                          <span className="text-[8px] text-emerald-400 font-mono animate-pulse uppercase">AI Processing Local Dialect</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="text-left bg-white/5 p-2.5 rounded-xl border border-white/5">
                          <p className="text-[10px] text-slate-300 leading-normal font-sans">
                            नमस्ते! मैं आपका डिजिटल सहायक हूँ। यहाँ क्लिक करके अपनी भाषा में बात करें।
                          </p>
                        </div>

                        {/* Interactive Voice Mic */}
                        <button
                          type="button"
                          onClick={() => setVoiceRecording(true)}
                          className="w-12 h-12 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto transition-all duration-300 animate-bounce shadow-lg shadow-emerald-500/5"
                        >
                          <Mic className="w-5 h-5" />
                        </button>
                        <div className="text-[9px] text-slate-500 font-medium">टैप करें और बोलें</div>

                        {/* WhatsApp One-Click Entry alternative */}
                        <div className="relative flex py-1 items-center justify-center">
                          <div className="flex-grow border-t border-slate-900" />
                          <span className="flex-shrink mx-2 text-[8px] text-slate-600 uppercase font-mono">OR USE</span>
                          <div className="flex-grow border-t border-slate-900" />
                        </div>

                        <button
                          type="button"
                          onClick={() => setStepFinished(true)}
                          className="w-full py-2 bg-emerald-500 text-slate-900 font-bold rounded-lg text-[9px] flex items-center justify-center gap-1.5 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-emerald-400"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Continue on WhatsApp
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          {/* Mobile Footer / Home bar */}
          <div className="py-2.5 bg-[#020617] flex items-center justify-center z-20">
            <div className="w-24 h-1 bg-slate-700 rounded-full" />
          </div>
        </div>
        <p className="text-[11px] text-slate-500 font-sans mt-3 italic text-center">
          {activeTab === 'western' 
            ? '❌ Heavy forms & language gates trigger immediate abandonment.' 
            : '✅ Guest trials, voice searches, or WhatsApp login double adoption!'}
        </p>
      </div>
    </div>
  );
}
