import React, { useState, useMemo } from 'react';
import { SimulationParams, SimulationDataPoint } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Award, Settings, IndianRupee, Users, Share2, HelpCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function GrowthSimulator() {
  const [params, setParams] = useState<SimulationParams>({
    onboardingType: 'standard',
    pricingModel: 'subscription',
    retentionTrigger: false,
    viralReferral: false,
    monthlyMarketingSpend: 25000,
  });

  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  // Math simulation over 12 months
  const simulationData = useMemo(() => {
    const data: SimulationDataPoint[] = [];
    let currentUsers = 0;
    
    const monthNames = [
      'Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026',
      'Jan 2027', 'Feb 2027', 'Mar 2027', 'Apr 2027', 'May 2027', 'Jun 2027'
    ];

    // Metrics based on params
    const onboardingRate = params.onboardingType === 'bharat' ? 0.85 : 0.35;
    const paidConversionRate = params.pricingModel === 'sachet' ? 0.20 : 0.04;
    const baseChurn = params.pricingModel === 'sachet' ? 0.06 : 0.24;
    const churnReduction = params.retentionTrigger ? 0.45 : 1.0;
    const monthlyChurn = baseChurn * churnReduction;
    
    // Viral Coefficient (K-factor)
    let kFactor = params.viralReferral ? 0.42 : 0.04;
    if (params.onboardingType === 'bharat' && params.viralReferral) {
      kFactor = 0.55; // Multiplier boost: frictionless viral signups
    }

    const trafficCostPerVisitor = 12; // ₹12 per visitor on standard ads
    const visitors = params.monthlyMarketingSpend / trafficCostPerVisitor;

    for (let month = 1; month <= 12; month++) {
      // 1. New visitors from ad spend
      const monthlyVisitors = visitors;
      
      // 2. Newly onboarded users
      const newRegistered = monthlyVisitors * onboardingRate;
      
      // 3. New paid/retained users
      const newPaid = newRegistered * paidConversionRate;

      // 4. Retain existing users
      const retained = currentUsers * (1 - monthlyChurn);
      
      // 5. Total baseline users before viral loops
      const baseUsers = retained + newPaid;

      // 6. Viral loop additions
      const viralUsers = baseUsers * kFactor;

      // 7. Final active users for the month
      const totalUsers = Math.round(baseUsers + viralUsers);
      
      // 8. Monthly Revenue
      // Sachet users spend avg ₹45/mo (daily ₹5 packs). Subscription users pay ₹399/mo.
      const arpu = params.pricingModel === 'sachet' ? 45 : 399;
      const revenue = Math.round(totalUsers * arpu);

      data.push({
        month,
        monthName: monthNames[month - 1],
        users: totalUsers,
        revenue,
        viralUsers: Math.round(viralUsers),
      });

      // Carry over to next month
      currentUsers = totalUsers;
    }

    return data;
  }, [params]);

  const finalMetrics = simulationData[simulationData.length - 1];
  const initialMetrics = simulationData[0];

  // Strategy diagnosis and recommendations
  const diagnosis = useMemo(() => {
    const isBharatOnboard = params.onboardingType === 'bharat';
    const isSachet = params.pricingModel === 'sachet';
    const hasRetention = params.retentionTrigger;
    const hasViral = params.viralReferral;

    if (isBharatOnboard && isSachet && hasRetention && hasViral) {
      return {
        status: 'excellent',
        title: 'Bharat-First Hypergrowth Unlocked!',
        desc: 'You have designed a masterclass growth loop. Zero-friction vernacular onboarding primes users, while sachet UPI pricing overcomes price-sensitivity. Combined with morning WhatsApp digests and direct sharing loops, you have achieved high volume, low-churn compound growth.',
        badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 backdrop-blur-md',
        icon: CheckCircle2,
      };
    } else if (!isBharatOnboard && !isSachet) {
      return {
        status: 'danger',
        title: 'Western SaaS Death Spiral in India',
        desc: 'WARNING: English password walls are causing 65%+ sign-up drop-offs, while a ₹399/mo subscription triggers credit card abandonment. High CAC combined with massive monthly churn (24%+) means you are bleeding money. Your platform cannot sustain organic growth.',
        badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20 backdrop-blur-md',
        icon: AlertTriangle,
      };
    } else if (isBharatOnboard && !isSachet) {
      return {
        status: 'warning',
        title: 'High Engagement, Zero Monetization',
        desc: 'Your localized voice onboarding works great, but the subscription model (₹399/mo) remains an impassable barrier for 95% of users. Transition to a pay-per-use UPI sachet (₹5 - ₹10) to instantly monetize high-intent micro-moments.',
        badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20 backdrop-blur-md',
        icon: AlertTriangle,
      };
    } else {
      return {
        status: 'info',
        title: 'Linear Growth: Missing Viral Loops',
        desc: 'You have decent conversions, but growth is strictly linear because you rely entirely on paid ads. Redesign your word-of-mouth loop. Integrate a single-tap WhatsApp greeting card referral to let users invite their neighbors and unlock free queries.',
        badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 backdrop-blur-md',
        icon: Award,
      };
    }
  }, [params]);

  // Max values for charting
  const maxUsers = Math.max(...simulationData.map(d => d.users), 100);
  const maxRevenue = Math.max(...simulationData.map(d => d.revenue), 1000);

  return (
    <div id="growth-simulator" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Controls Panel - Left */}
      <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-[32px] p-6 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
            <Settings className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-sans font-semibold text-lg text-slate-100">Growth Levers Sandbox</h3>
            <p className="font-sans text-xs text-slate-400">Calibrate your GTM strategies for Bharat</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Onboarding Type Control */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="font-sans text-xs font-medium tracking-wide text-slate-300 uppercase">
                1. Onboarding & Language
              </label>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${params.onboardingType === 'bharat' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {params.onboardingType === 'bharat' ? '85% Conversion' : '35% Conversion'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setParams(prev => ({ ...prev, onboardingType: 'standard' }))}
                className={`py-3 px-4 rounded-xl border text-xs font-medium text-left transition-all duration-200 ${
                  params.onboardingType === 'standard'
                    ? 'bg-white/10 border-white/20 text-slate-100 ring-2 ring-indigo-500/30'
                    : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
                }`}
              >
                <div className="font-semibold mb-1">Standard UX</div>
                <div className="text-[10px] opacity-75 leading-relaxed">English forms, email login, rigid inputs</div>
              </button>
              <button
                type="button"
                onClick={() => setParams(prev => ({ ...prev, onboardingType: 'bharat' }))}
                className={`py-3 px-4 rounded-xl border text-xs font-medium text-left transition-all duration-200 ${
                  params.onboardingType === 'bharat'
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-100 ring-2 ring-emerald-500/40'
                    : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
                }`}
              >
                <div className="font-semibold mb-1 text-emerald-400">Bharat-First UX</div>
                <div className="text-[10px] opacity-75 leading-relaxed">Vernacular voice-search, WhatsApp OTP, Guest mode</div>
              </button>
            </div>
          </div>

          {/* Pricing Model Control */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="font-sans text-xs font-medium tracking-wide text-slate-300 uppercase">
                2. Monetization Strategy
              </label>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${params.pricingModel === 'sachet' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'}`}>
                {params.pricingModel === 'sachet' ? '₹5 Sachet Model' : '₹399 Monthly SaaS'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setParams(prev => ({ ...prev, pricingModel: 'subscription' }))}
                className={`py-3 px-4 rounded-xl border text-xs font-medium text-left transition-all duration-200 ${
                  params.pricingModel === 'subscription'
                    ? 'bg-white/10 border-white/20 text-slate-100 ring-2 ring-indigo-500/30'
                    : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
                }`}
              >
                <div className="font-semibold mb-1">Standard SaaS</div>
                <div className="text-[10px] opacity-75 leading-relaxed">₹399/mo subscription. High recurring friction.</div>
              </button>
              <button
                type="button"
                onClick={() => setParams(prev => ({ ...prev, pricingModel: 'sachet' }))}
                className={`py-3 px-4 rounded-xl border text-xs font-medium text-left transition-all duration-200 ${
                  params.pricingModel === 'sachet'
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-100 ring-2 ring-emerald-500/40'
                    : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
                }`}
              >
                <div className="font-semibold mb-1 text-emerald-400">UPI "Sachet" Model</div>
                <div className="text-[10px] opacity-75 leading-relaxed">₹5-10 single-use pay-per-query. Frictionless UPI checkout.</div>
              </button>
            </div>
          </div>

          {/* Switches */}
          <div className="space-y-4 pt-2 border-t border-white/10">
            {/* Retention Toggle */}
            <div className="flex items-start justify-between gap-4 p-3 bg-white/5 border border-white/5 rounded-xl">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  Daily WhatsApp Habit-Loop
                </div>
                <div className="text-[10px] text-slate-400 leading-relaxed">
                  Triggers daily morning alerts & summaries on WhatsApp. Cut user churn rate by ~55%.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setParams(prev => ({ ...prev, retentionTrigger: !prev.retentionTrigger }))}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                  params.retentionTrigger ? 'bg-emerald-500' : 'bg-white/10'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-900 shadow-md ring-0 transition duration-200 ${
                  params.retentionTrigger ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Viral Referral Toggle */}
            <div className="flex items-start justify-between gap-4 p-3 bg-white/5 border border-white/5 rounded-xl">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  Vernacular WhatsApp Share Hook
                </div>
                <div className="text-[10px] text-slate-400 leading-relaxed">
                  Users can generate personalized Hindi status cards to unlock free tokens. Viral coefficient increases to 45%+.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setParams(prev => ({ ...prev, viralReferral: !prev.viralReferral }))}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                  params.viralReferral ? 'bg-emerald-500' : 'bg-white/10'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-900 shadow-md ring-0 transition duration-200 ${
                  params.viralReferral ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>

          {/* Ad Spend Slider */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex justify-between items-center">
              <label className="font-sans text-xs font-semibold text-slate-300 uppercase tracking-wide">
                Monthly Marketing Ad Spend
              </label>
              <span className="font-mono text-sm font-bold text-emerald-400">
                ₹{params.monthlyMarketingSpend.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="5000"
              max="100000"
              step="5000"
              value={params.monthlyMarketingSpend}
              onChange={(e) => setParams(prev => ({ ...prev, monthlyMarketingSpend: Number(e.target.value) }))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>₹5K</span>
              <span>₹50K</span>
              <span>₹100K</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simulator Results & Graphs - Right */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Users className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[10px] uppercase font-semibold">Active Users (Month 12)</span>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-slate-100 font-mono">
                {finalMetrics.users.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                <span>Month 1: {initialMetrics.users}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] uppercase font-semibold">Monthly Revenue</span>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-emerald-400 font-mono">
                ₹{finalMetrics.revenue.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                {params.pricingModel === 'sachet' ? 'Volume Led (₹45 ARPU)' : 'SaaS Led (₹399 ARPU)'}
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Share2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[10px] uppercase font-semibold">Organic / Viral Gain</span>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-indigo-400 font-mono">
                +{finalMetrics.viralUsers.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                <span>K-Factor: {params.viralReferral ? (params.onboardingType === 'bharat' ? '0.55' : '0.42') : '0.04'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Card */}
        <div className={`border p-4 rounded-xl flex gap-3.5 transition-all duration-300 ${diagnosis.badgeColor}`}>
          <div className="p-2 bg-slate-950/50 rounded-lg shrink-0 flex items-center justify-center h-fit mt-0.5">
            <diagnosis.icon className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold font-sans tracking-tight mb-1">{diagnosis.title}</h4>
            <p className="text-xs leading-relaxed text-slate-300 font-sans">{diagnosis.desc}</p>
          </div>
        </div>

        {/* Custom SVG Graph (Extremely reliable & robust in iframe) */}
        <div className="bg-white/5 border border-white/10 rounded-[32px] p-5 shadow-2xl backdrop-blur-2xl">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-semibold text-slate-200">12-Month User Adoption Curve</h4>
            </div>
            <div className="flex gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-gradient-to-r from-emerald-400 to-indigo-500 block" />
                <span className="text-slate-400">Monthly Active Users</span>
              </div>
            </div>
          </div>

          <div className="relative h-64 w-full">
            <svg viewBox="0 0 500 220" className="w-full h-full" preserveAspectRatio="none">
              {/* Grids */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="70" x2="480" y2="70" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="120" x2="480" y2="120" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="170" x2="480" y2="170" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* Left Y Axis line */}
              <line x1="40" y1="10" x2="40" y2="180" stroke="#334155" strokeWidth="1" />
              {/* Bottom X Axis line */}
              <line x1="40" y1="180" x2="480" y2="180" stroke="#334155" strokeWidth="1" />

              {/* Data path */}
              {(() => {
                const points = simulationData.map((d, idx) => {
                  const x = 40 + (idx / 11) * 440;
                  // Scale relative to max users
                  const y = 180 - (d.users / maxUsers) * 160;
                  return `${x},${y}`;
                });

                const areaPath = `M 40,180 L ${points.join(' L ')} L 480,180 Z`;
                const linePath = `M ${points.join(' L ')}`;

                return (
                  <>
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.00" />
                      </linearGradient>
                    </defs>
                    {/* Area fill */}
                    <path d={areaPath} fill="url(#chartGrad)" />
                    {/* Line path */}
                    <path d={linePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    
                    {/* Hotspots */}
                    {simulationData.map((d, idx) => {
                      const x = 40 + (idx / 11) * 440;
                      const y = 180 - (d.users / maxUsers) * 160;
                      return (
                        <g key={idx} className="cursor-pointer" onMouseEnter={() => setActiveTooltip(idx)} onMouseLeave={() => setActiveTooltip(null)}>
                          <circle
                            cx={x}
                            cy={y}
                            r={activeTooltip === idx ? "5" : "3.5"}
                            fill="#020617"
                            stroke="#10b981"
                            strokeWidth={activeTooltip === idx ? "3" : "2"}
                            className="transition-all duration-200"
                          />
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>

            {/* Tooltip Overlay */}
            <AnimatePresence>
              {activeTooltip !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bg-[#020617] border border-white/10 rounded-lg p-2.5 shadow-2xl text-left text-[11px] font-sans text-slate-300 pointer-events-none backdrop-blur-md"
                  style={{
                    left: `${Math.min(Math.max((activeTooltip / 11) * 100 - 15, 2), 70)}%`,
                    bottom: '75%',
                  }}
                >
                  <div className="font-semibold text-slate-100 font-sans mb-0.5">{simulationData[activeTooltip].monthName}</div>
                  <div className="flex flex-col gap-0.5 font-mono">
                    <span className="text-emerald-400">Users: {simulationData[activeTooltip].users.toLocaleString('en-IN')}</span>
                    <span className="text-emerald-300">Revenue: ₹{simulationData[activeTooltip].revenue.toLocaleString('en-IN')}</span>
                    <span className="text-indigo-400">Viral Invitees: +{simulationData[activeTooltip].viralUsers}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Month Labels */}
          <div className="flex justify-between px-3 md:px-5 mt-2 text-[9px] font-mono text-slate-500 uppercase tracking-wider">
            <span>Jul 26</span>
            <span>Sep 26</span>
            <span>Nov 26</span>
            <span>Jan 27</span>
            <span>Mar 27</span>
            <span>May 27</span>
            <span>Jun 27</span>
          </div>
        </div>
      </div>
    </div>
  );
}
