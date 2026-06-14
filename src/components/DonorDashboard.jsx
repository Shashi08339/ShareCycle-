import React, { useState } from 'react';
import { Award, Shield, Check, Flame, ArrowRight, Sparkles, BookOpen, Share2, Printer, ChevronRight, ChevronLeft } from 'lucide-react';

export default function DonorDashboard({ donations, trackPhone }) {
  const [showWrapped, setShowWrapped] = useState(false);
  const [wrappedSlide, setWrappedSlide] = useState(0);

  const myDonations = donations.filter(d => d.phone === trackPhone || d.phone === '9876543210');
  const totalItems = myDonations.reduce((acc, d) => acc + (d.qty || 1), 0);
  const totalCarbon = myDonations.reduce((acc, d) => acc + (d.carbon || 15), 0);
  const totalXp = myDonations.length * 150 + 100;

  // Generate GitHub contribution grid blocks
  const contributionGrid = Array.from({ length: 140 }, (_, idx) => {
    // Randomly color cells in shades of green to mock donation streaks
    const seed = (idx * 7) % 11;
    if (seed === 1 || seed === 3) return 'bg-green-200';
    if (seed === 5) return 'bg-green-400';
    if (seed === 8) return 'bg-green-600';
    return 'bg-slate-100';
  });

  const wrappedSlides = [
    {
      title: 'Your Year in Giving',
      bg: 'from-green-600 to-emerald-800',
      value: `${myDonations.length} Contributions`,
      desc: 'You logged multiple acts of kindness. This ranks you inside the top 3% of local Guntur changemakers!'
    },
    {
      title: 'Planet Protector',
      bg: 'from-emerald-700 to-blue-800',
      value: `${totalCarbon} kg CO₂ Offset`,
      desc: 'You successfully diverted clothing and items from landfills. That is equivalent to planting 12 young trees!'
    },
    {
      title: 'Direct Social Impact',
      bg: 'from-blue-700 to-indigo-900',
      value: `${totalItems} Items Transferred`,
      desc: 'Your books and supplies reached schools and centers like Bal Vikas Kendra. You changed real lives!'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left panel: Activity metrics & Passport */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* PASSPORT SUMMARY */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col md:flex-row justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div>
              <span className="text-[9px] text-brand-primary uppercase font-bold tracking-widest block">Circular Passport</span>
              <h3 className="text-lg font-bold text-brand-dark mt-1 font-heading">Level 3 Sustainability Champion</h3>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold">
              <span className="px-2.5 py-1 bg-green-50 text-brand-primary rounded-full border border-green-100 flex items-center gap-1">
                🏆 Helper XP: {totalXp}
              </span>
              <span className="px-2.5 py-1 bg-blue-50 text-brand-secondary rounded-full border border-blue-100 flex items-center gap-1">
                🌿 Offset: {totalCarbon} kg
              </span>
            </div>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setShowWrapped(true)}
                className="bg-brand-primary text-white text-[11px] font-bold px-4 py-2 rounded-xl hover:bg-green-600 transition flex items-center gap-1.5 shadow-primary-glow"
              >
                🎁 View Impact Wrapped
              </button>
              <button
                onClick={() => window.print()}
                className="bg-white border border-brand-border text-brand-dark text-[11px] font-bold px-3 py-2 rounded-xl hover:bg-slate-50 transition flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print Passport
              </button>
            </div>
          </div>

          {/* APPLE STYLE CONCENTRIC RINGS */}
          <div className="flex justify-center items-center shrink-0">
            <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
              {/* Ring 1: XP */}
              <circle cx="60" cy="60" r="45" fill="none" stroke="#f1f5f9" strokeWidth="8" />
              <circle 
                cx="60" 
                cy="60" 
                r="45" 
                fill="none" 
                stroke="#16A34A" 
                strokeWidth="8" 
                strokeDasharray="282.7" 
                strokeDashoffset="70" 
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              {/* Ring 2: Carbon */}
              <circle cx="60" cy="60" r="33" fill="none" stroke="#f1f5f9" strokeWidth="8" />
              <circle 
                cx="60" 
                cy="60" 
                r="33" 
                fill="none" 
                stroke="#2563EB" 
                strokeWidth="8" 
                strokeDasharray="207.3" 
                strokeDashoffset="60" 
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              {/* Ring 3: Items */}
              <circle cx="60" cy="60" r="21" fill="none" stroke="#f1f5f9" strokeWidth="8" />
              <circle 
                cx="60" 
                cy="60" 
                r="21" 
                fill="none" 
                stroke="#F59E0B" 
                strokeWidth="8" 
                strokeDasharray="131.9" 
                strokeDashoffset="30" 
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
          </div>
        </div>

        {/* GITHUB CONTRIBUTION GRID */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <div>
            <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Contribution Ledger Streak</h4>
            <p className="text-[10px] text-brand-muted mt-0.5">Donations logged over the last 20 weeks.</p>
          </div>
          
          <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto py-1">
            {contributionGrid.map((bgClass, idx) => (
              <div key={idx} className={`w-3.5 h-3.5 rounded ${bgClass} transition hover:scale-115`} />
            ))}
          </div>

          <div className="flex justify-between items-center text-[9px] text-brand-muted border-t border-brand-border pt-3">
            <span>Donation Activity Index</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded bg-slate-100" />
              <div className="w-2.5 h-2.5 rounded bg-green-200" />
              <div className="w-2.5 h-2.5 rounded bg-green-400" />
              <div className="w-2.5 h-2.5 rounded bg-green-600" />
              <span>More</span>
            </div>
          </div>
        </div>

        {/* DONATIONS TABLE */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-4 mb-4">
            Passport Donation Log History
          </h3>
          <div className="border border-brand-border rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-light border-b border-brand-border text-[9px] font-bold text-brand-muted uppercase">
                  <th className="p-3">Reference ID</th>
                  <th className="p-3">Item Details</th>
                  <th className="p-3">Recipient NGO</th>
                  <th className="p-3">Offset</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {myDonations.map(don => (
                  <tr key={don.id} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-bold text-brand-primary">{don.id}</td>
                    <td className="p-3">{don.items}</td>
                    <td className="p-3">{don.recipient}</td>
                    <td className="p-3 text-brand-primary font-semibold">{don.carbon} kg</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 text-[8px] font-bold rounded-full ${
                        don.status === 'Delivered' ? 'bg-brand-success/10 text-brand-success' : 'bg-brand-accent/10 text-brand-accent'
                      }`}>
                        {don.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right panel: Badge achievements */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* UNLOCKED BADGES */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5">
            Unlocked Achievements
          </h3>
          <div className="flex flex-col gap-3">
            {[
              { title: 'Circular Changemaker', desc: 'Diverted 50+ kg of waste from Guntur landfills.', icon: '🌿', color: 'bg-green-50 text-green-700' },
              { title: 'Education Sponsor', desc: 'Donated library bundles to school networks.', icon: '📚', color: 'bg-blue-50 text-blue-700' },
              { title: 'Impact Hero', desc: 'Completed verified loop cycles with zero delay.', icon: '⚡', color: 'bg-amber-50 text-amber-700' }
            ].map((badge, idx) => (
              <div key={idx} className="flex gap-3.5 items-start p-3 border border-brand-border rounded-xl bg-brand-light/30">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 ${badge.color}`}>
                  {badge.icon}
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold text-brand-dark">{badge.title}</h4>
                  <p className="text-[9.5px] text-brand-muted mt-0.5 leading-snug">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* STREAK SUMMARY */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-3.5">
          <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Donation Streak</h4>
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center text-lg animate-pulse">
              🔥
            </div>
            <div>
              <div className="text-sm font-extrabold text-brand-dark">3 Week Donation Streak</div>
              <span className="text-[9.5px] text-brand-muted mt-0.5 block">Keep contributing to unlock Changemaker v2 badge!</span>
            </div>
          </div>
        </div>
      </div>

      {/* SPOTIFY WRAPPED MODAL POPUP */}
      {showWrapped && (
        <div className="fixed inset-0 bg-brand-dark/50 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div 
            className={`w-full max-w-sm rounded-[24px] bg-gradient-to-br ${wrappedSlides[wrappedSlide].bg} p-8 text-white relative shadow-2xl flex flex-col justify-between h-[450px] overflow-hidden scale-in`}
            onClick={e => e.stopPropagation()}
          >
            {/* Close */}
            <button 
              onClick={() => setShowWrapped(false)}
              className="absolute top-4 right-4 p-1 hover:bg-white/10 rounded-full transition text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Sparkles */}
            <div className="absolute -top-10 -left-10 text-white/5"><Sparkles className="w-32 h-32" /></div>

            {/* Header progress segments */}
            <div className="flex gap-1.5 shrink-0">
              {wrappedSlides.map((_, sidx) => (
                <div 
                  key={sidx} 
                  className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                    sidx === wrappedSlide ? 'bg-white' : sidx < wrappedSlide ? 'bg-white/60' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Content Body */}
            <div className="flex-1 flex flex-col justify-center items-center text-center gap-6 mt-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/90">
                ShareCycle X Wrapped
              </span>
              <h2 className="text-lg font-bold tracking-tight uppercase leading-snug">
                {wrappedSlides[wrappedSlide].title}
              </h2>
              <div className="text-4xl font-extrabold font-heading text-white tracking-tight py-2 border-y border-white/10 w-full animate-bounce">
                {wrappedSlides[wrappedSlide].value}
              </div>
              <p className="text-xs text-white/80 leading-relaxed max-w-xs">
                {wrappedSlides[wrappedSlide].desc}
              </p>
            </div>

            {/* Nav controls */}
            <div className="flex justify-between items-center pt-4 border-t border-white/10 shrink-0">
              <button 
                onClick={() => setWrappedSlide(prev => Math.max(0, prev - 1))}
                disabled={wrappedSlide === 0}
                className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-bold text-white/60">
                {wrappedSlide + 1} / {wrappedSlides.length}
              </span>
              <button 
                onClick={() => {
                  if (wrappedSlide === wrappedSlides.length - 1) {
                    setShowWrapped(false);
                  } else {
                    setWrappedSlide(prev => prev + 1);
                  }
                }}
                className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
