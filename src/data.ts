export const verticals = [
  { id: 'agri', name: 'AI Agri-Advisor', description: 'Helping farmers optimize crop yields, detect diseases, and navigate local market prices.' },
  { id: 'smb', name: 'AI Legal & Billing for Kirana SMBs', description: 'Assisting small retail shops with vernacular invoicing, GST filings, and micro-contracts.' },
  { id: 'edu', name: 'AI Vernacular Education Tutor', description: 'Providing 1-on-1 exam prep and language tutoring in regional dialects.' },
  { id: 'health', name: 'AI Personal Health Assistant', description: 'Translating symptoms, local medicine availability, and diet plans in regional languages.' },
  { id: 'creator', name: 'AI Regional Content Studio', description: 'Empowering tier 2/3 creators with instant dubbing and regional social media templates.' }
];

export const audiences = [
  { id: 'farmers', name: 'Rural Farmers', tier: 'Tier-3 & Rural', techSavviness: 'Low', description: 'Mobile-first, heavily dependent on crop seasonality, shared family devices, highly vernacular.' },
  { id: 'kirana', name: 'Kirana Shopkeepers', tier: 'Tier-2 & Tier-3', techSavviness: 'Medium', description: 'UPI & WhatsApp active daily, extremely price-sensitive, values speed and immediate commercial ROI.' },
  { id: 'students', name: 'Vernacular College Students', tier: 'Tier-1 & Tier-2', techSavviness: 'High', description: 'Extremely active on Reels/YouTube, aspirational, highly peer-influenced, limited budget.' },
  { id: 'gigworkers', name: 'Micro-Entrepreneurs & Gig Workers', tier: 'Urban & Semi-Urban', techSavviness: 'High', description: 'Delivery partners, cab drivers, home service providers. High mobile uptime, UPI-dependent.' }
];

export const constraints = [
  { id: 'trust', name: 'High Skepticism & Lack of Trust', challenge: 'Skepticism of AI accuracy, fear of digital scams, and reluctance to share private data.' },
  { id: 'onboarding', name: 'Friction-Heavy Onboarding', challenge: 'Complex logins, English-only interfaces, and rigid forms leading to immediate churn.' },
  { id: 'retention', name: 'High User Churn / No Habit Loop', challenge: 'Platform feels like a single-use utility rather than a daily habit; uninstalled due to space issues.' },
  { id: 'viral', name: 'High CAC & Low Referral Rates', challenge: 'Marketing spend is unsustainably high; word-of-mouth is zero because sharing flows are clumsy.' }
];

export const journeyStages = [
  {
    id: 'awareness',
    title: '1. Awareness & Hook',
    focus: 'Earning immediate interest through community circles.',
    westernWay: {
      title: 'Western SaaS Funnel',
      points: [
        'Google & Meta performance ads targeting high intent keywords.',
        'Sleek landing page loaded with technical jargon, system specs, and English copy.',
        'High reliance on individual search discovery and solo decision-making.'
      ],
      drawback: 'High acquisition cost (CAC). Relies on high-end search intent, completely bypassing regional trust structures.'
    },
    bharatFirst: {
      title: 'Bharat-Optimized Funnel',
      points: [
        'WhatsApp-forwarded voice messages or regional YouTube videos demonstrating instant utility.',
        'Highly localized Hinglish/vernacular landing cards with clear, non-technical value statements.',
        'Direct recommendation from trusted community leaders, local merchants, or peer networks.'
      ],
      advantage: 'Organic trust build-up and viral word-of-mouth (WOM). Slashes CAC by anchoring on community familiarity.'
    }
  },
  {
    id: 'onboarding',
    title: '2. Micro-Onboarding & Aha!',
    focus: 'Creating immediate value within 30 seconds.',
    westernWay: {
      title: 'Western SaaS Funnel',
      points: [
        'Mandatory email verification, uppercase/lowercase letter passwords, and 2FA logins.',
        'Empty-state main dashboard requiring complex setup and initial data ingestion.',
        'A long, text-heavy manual overlay or interactive guide that users just skip.'
      ],
      drawback: '50%+ drop-off on first click. Users feel intimidated by complexity, language barriers, and registration walls.'
    },
    bharatFirst: {
      title: 'Bharat-Optimized Funnel',
      points: [
        'Guest-mode access with immediate prompt trials before any signup is required.',
        'Single-click mobile login via WhatsApp OTP or Truecaller double-tap verification.',
        'Sticky floating Voice input mic widget enabling regional speech-to-text natively.'
      ],
      advantage: 'Frictionless onboarding. Users experience the immediate "Aha!" moment before giving personal details.'
    }
  },
  {
    id: 'trust',
    title: '3. Trust & Monetization',
    focus: 'Earning transactional trust through sachet pricing.',
    westernWay: {
      title: 'Western SaaS Funnel',
      points: [
        'Locked premium tiers requiring automated monthly credit-card subscriptions.',
        'Complex pricing tiers (Basic, Pro, Enterprise) with complicated feature-limit tables.',
        'Hidden renewal policies and strict data logging terms in fine print.'
      ],
      drawback: 'Massive payment abandonment. Indian users are highly subscription-averse and credit cards have < 5% penetration.'
    },
    bharatFirst: {
      title: 'Bharat-Optimized Funnel',
      points: [
        'Pay-per-query UPI "Sachets" costing ₹5 or ₹10 (inspired by FMCG shampoo sachets).',
        'Immediate, transparent balance display inside a digital piggy-bank wallet interface.',
        'Prominent local-language data privacy seals: "Safe, Private, No Ads, Direct Assistance".'
      ],
      advantage: 'Massive conversion. Monetizes the highly price-sensitive middle-to-bottom funnel with familiar daily UPI micro-payments.'
    }
  },
  {
    id: 'retention',
    title: '4. Habit Loop & Retention',
    focus: 'Becoming a vital daily or seasonal utility.',
    westernWay: {
      title: 'Western SaaS Funnel',
      points: [
        'Intrusive push notifications trying to pull users back into a heavy app.',
        'Weekly English email newsletters with tech updates that end up in the Spam folder.',
        'High-density dashboards that require continuous high-bandwidth internet connections.'
      ],
      drawback: '80%+ uninstall rate within 7 days. Users frequently clear app storage to free up memory on low-end devices.'
    },
    bharatFirst: {
      title: 'Bharat-Optimized Funnel',
      points: [
        'Lightweight, offline-resilient web client (Progressive Web App) taking < 5MB.',
        'Morning daily brief or action-alerts delivered directly on WhatsApp (low data usage).',
        'Simple, gamified milestones (e.g. daily streak badges representing progress or yield).'
      ],
      advantage: 'Sustained engagement. Integrates AI outputs directly into existing daily communication channels (WhatsApp).'
    }
  },
  {
    id: 'referral',
    title: '5. Viral Self-Spread Loop',
    focus: 'Unlocking organic sharing across local networks.',
    westernWay: {
      title: 'Western SaaS Funnel',
      points: [
        'In-app referral codes to copy-paste, requiring friends to type it in on signup.',
        'Complex multi-tier affiliate panels aimed at digital growth marketers.',
        'Uninspired generic share cards with tech branding.'
      ],
      drawback: 'Near-zero sharing outside tech-savvy elite. The referral loop remains a sterile, unused feature.'
    },
    bharatFirst: {
      title: 'Bharat-Optimized Funnel',
      points: [
        'Single-click "Share to WhatsApp Group" widget with pre-filled regional Hinglish copy.',
        'Custom-generated, highly aesthetic greeting cards (including the user\'s name and avatar) showing direct results.',
        'Direct UPI cashback incentive: "Refer a business neighbor, get ₹20 directly in your UPI wallet".'
      ],
      advantage: 'Explosive viral spread. Taps into the immense peer-to-peer recommendation and family forward culture of India.'
    }
  }
];

export const pregeneratedPlaybooks: Record<string, any> = {
  "agri_farmers_trust": {
    "platformName": "Krishi Sathi (कृषि साथी)",
    "marketInsight": "Farmers rely on decades of family farming wisdom and local dealer advice. They are highly skeptical of a cold digital screen, fearing crop loss if AI advice goes wrong. They associate English text with government audits, causing deep initial anxiety.",
    "onboardingRedesign": {
      "actionableUXTactic": "Show a large visual mic button reading 'Click to Speak'. Allow the farmer to speak in their local dialect (e.g., Hindi, Marathi, Telugu) describing their crop symptom instead of typing. Provide instant audio responses.",
      "magicMomentDescription": "A farmer uploads a photo of a damaged cotton leaf and speaks 'What disease is this?' The AI instantly highlights the exact pest in Marathi and suggests a safe, locally available biological remedy in 10 seconds.",
      "frictionReduction": "Remove all signup steps on first open. Use a 'Guest Mode' linked to device ID. Ask for a WhatsApp mobile number only when they want to save their seasonal farm log."
    },
    "trustBuildingMechanism": {
      "tactic": "Introduce 'Krishi Mitras' (community champion farmers) pictured directly on the interface, along with voice testimonials in local languages. Emphasize that all diagnostic data is secure, private, and offline-compatible.",
      "upiSachetStrategy": "Farming is a seasonal, cash-flow dependent business. Replace high-cost monthly retainers with a ₹5 pay-per-diagnosis UPI sachet or an seasonal pack of ₹99, allowing farmers to pay only when they actually consult the advisor."
    },
    "retentionAndHabitLoop": {
      "habitTrigger": "Deliver a lightweight, visual 3-day weather forecast and localized mandhi price update directly as a morning WhatsApp message, keeping Krishi Sathi at the top of their daily utility.",
      "gamificationVernacular": "Introduce 'Progressive Farmer' community badges. Create shareable digital greeting cards (e.g. 'Ramesh has successfully protected his Soybean crop today!') styled elegantly for WhatsApp status updates."
    },
    "viralSpreadLoop": {
      "referralHook": "Include a single-tap WhatsApp share button. If a farmer shares the tool with a neighbor, both get 5 free soil diagnostics. Taps directly into the high density of rural village tea-stall conversations.",
      "socialProofTemplate": "राम राम भाई! 🌾 मैंने अपने खेत की कपास की बीमारी को 'Krishi Sathi' AI पर फोटो दिखाकर ठीक किया है। बोलकर सवाल पूछो और तुरंत जवाब पाओ! आप भी अपने खेत के लिए इस्तेमाल करें: [LINK]"
    },
    "keyGrowthKPIs": [
      "Voice Query-to-Text Query Ratio (> 85%)",
      "WhatsApp Referral Share-to-Install Conversion Rate",
      "UPI Sachet Micro-Transaction Volume (₹5 checks)"
    ]
  },
  "smb_kirana_onboarding": {
    "platformName": "Vyapaar Mitra (व्यापार मित्र)",
    "marketInsight": "Kirana shop owners work 14-hour days, dealing with rapid customer checkouts. They have zero patience for complex desktop-style accounting dashboards. They associate bookkeeping tools with time-consuming data-entry chores and fear GST audit exposure.",
    "onboardingRedesign": {
      "actionableUXTactic": "Implement a split-second voice invoice generator. The merchant presses a button and says: 'Ramesh bhai, 5kg sugar, 1 packet oil, total ₹350'. The AI instantly parses it and creates a neat WhatsApp invoice.",
      "magicMomentDescription": "The merchant dictating a complex customer tab and seeing a complete receipt created automatically with perfect itemized pricing in less than 5 seconds.",
      "frictionReduction": "Integrate double-tap login via Truecaller SDK (dominant in India) which verifies the mobile number with one tap, bypassing the manual OTP screen entirely."
    },
    "trustBuildingMechanism": {
      "tactic": "Frame the AI not as a tax auditor, but as a virtual 'Chota Munim' (local accounting assistant). Provide a direct guarantee: 'No data is shared with government servers without your explicit single-tap approval.'",
      "upiSachetStrategy": "A ₹2 sachet billing tier. Charge the merchant ₹2 only when they successfully generate a vendor dispute letter or a ledger settlement report, directly linking the cost to a high-value commercial recovery."
    },
    "retentionAndHabitLoop": {
      "habitTrigger": "Send an automated 'Daily Khata Settlement Summary' via a friendly WhatsApp digest at 10 PM when they shut their shop, helping them close books in 1 minute instead of 30.",
      "gamificationVernacular": "Add a visual 'Udhaar Reminder' ledger. When the AI assists in recovering pending dues from customers with automated polite Hinglish voice notes, the shopkeeper gets a 'Recovered Master' coin badge."
    },
    "viralSpreadLoop": {
      "referralHook": "A peer shopkeeper referral system: 'Refer another Kirana brother to Vyapaar Mitra. When they complete 5 invoices, you get ₹50 directly in your GPay.'",
      "socialProofTemplate": "भाईसाहब, अब बहीखाता लिखने का झंझट ख़त्म! 'Vyapaar Mitra' AI पर बस बोलकर बिल बनाओ और सीधे ग्राहक को WhatsApp पर भेजें। दुकान का सारा हिसाब उँगलियों पर! आप भी यहाँ से डाउनलोड करें: [LINK]"
    },
    "keyGrowthKPIs": [
      "Truecaller One-Tap Signup Conversion Rate (> 92%)",
      "Average Invoice Generation Speed (under 8 seconds)",
      "WhatsApp Daily Active Retention Rate (DARR)"
    ]
  }
};
