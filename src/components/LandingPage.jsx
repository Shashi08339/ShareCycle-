import React, { useState } from 'react';
import { Sparkles, Recycle, ArrowRight, Heart, Gift, Truck, Leaf, Users, Shield, Search, Award, ThumbsUp, Check, Play, Smartphone, QrCode } from 'lucide-react';
import LogisticsMap from './LogisticsMap';

export default function LandingPage({
  setPage,
  donations,
  trackDonationId,
  setTrackDonationId,
  trackPhone,
  setTrackPhone,
  trackedDonation,
  handleTrackSearch,
  handleLoadPassport,
  passportLoaded,
  passportDonations,
  verifyDeliveryQR,
  feed,
  onOpenAssistant
}) {
  const [activeTab, setActiveTab] = useState('drives'); // drives, leaderboard, feed

  // Mock Leaderboard Data
  const ngoLeaderboard = [
    { rank: 1, name: 'Bal Vikas Kendra', points: 4850, category: 'Children Education', match: 98 },
    { rank: 2, name: 'Asha Foundation', points: 3900, category: 'Food & Shelter', match: 94 },
    { rank: 3, name: 'Mahila Seva Sadan', points: 3120, category: 'Women Empowerment', match: 92 }
  ];

  const volunteerLeaderboard = [
    { rank: 1, name: 'Suresh Kumar', deliveries: 84, rating: 4.9 },
    { rank: 2, name: 'Ananya Rao', deliveries: 67, rating: 4.8 },
    { rank: 3, name: 'Ramesh Naidu', deliveries: 59, rating: 4.7 }
  ];

  // Tracking Timeline Stages
  const stages = [
    { key: 'Matching', label: 'Donation Created' },
    { key: 'Verified', label: 'Admin Verified' },
    { key: 'NGO Accepted', label: 'NGO Accepted' },
    { key: 'Scheduled', label: 'Pickup Scheduled' },
    { key: 'Assigned', label: 'Volunteer Assigned' },
    { key: 'En Route', label: 'Item Collected' },
    { key: 'Delivered', label: 'Delivered' },
    { key: 'Distributed', label: 'Distributed' },
    { key: 'Completed', label: 'Completed' }
  ];

  const getStageIndex = status => {
    if (status === 'Matching') return 0;
    if (status === 'Verified') return 1;
    if (status === 'NGO Accepted') return 2;
    if (status === 'Scheduled') return 3;
    if (status === 'Assigned') return 4;
    if (status === 'En Route') return 5;
    if (status === 'Delivered') return 6;
    if (status === 'Distributed') return 7;
    if (status === 'Completed') return 8;
    return 0;
  };

  return (
    <div className="flex flex-col relative z-10">
      {/* HERO SECTION */}
      <section className="aurora-container relative min-h-[90vh] flex items-center justify-center py-20 px-6 sm:px-16 overflow-hidden">
        <div className="aurora-bg" />
        
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-white">
          <div className="lg:col-span-7 flex flex-col gap-6 items-start text-left float-slow">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-brand-success text-xs font-bold font-heading">
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} /> Direct circular matching network
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1] font-heading">
              Donating items should <br />
              <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-blue-500 bg-clip-text text-transparent">
                change lives.
              </span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
              Redirect clothing, educational sets, and household items straight to local shelters. Track pickup logs transparently with zero login barriers.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <button 
                onClick={() => setPage('donate')}
                className="px-8 py-3.5 bg-brand-primary text-white rounded-full text-xs font-extrabold hover:bg-green-600 hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 shadow-primary-glow flex items-center gap-2"
              >
                Donate Now <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setPage('ngos')}
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full text-xs font-extrabold transition duration-200"
              >
                Explore verified NGOs
              </button>
            </div>

            {/* Live Counters */}
            <div className="grid grid-cols-3 gap-8 pt-8 mt-6 border-t border-white/10 w-full max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-white">12,400+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Lives Impacted</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-brand-success">98.4%</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Acceptance Index</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-brand-accent">8.6 Tons</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Carbon Saved</div>
              </div>
            </div>
          </div>

          {/* Interactive Floating Card & Animated Globe */}
          <div className="lg:col-span-5 flex flex-col gap-6 items-center">
            {/* Animated Orbital Globe */}
            <div className="w-full max-w-sm h-48 relative flex items-center justify-center overflow-hidden bg-white/5 border border-white/10 rounded-[20px] shadow-premium">
              <svg className="w-40 h-40 animate-spin" style={{ animationDuration: '60s' }} viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(22,163,74,0.15)" strokeWidth="1" strokeDasharray="5, 5" className="animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
                <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(37,99,235,0.15)" strokeWidth="1.5" strokeDasharray="3, 8" className="animate-spin" style={{ animationDuration: '10s' }} />
                
                {/* Node Pins */}
                <circle cx="20" cy="30" r="2" fill="#16A34A" className="animate-ping" />
                <circle cx="20" cy="30" r="1.5" fill="#16A34A" />
                <circle cx="80" cy="40" r="2" fill="#2563EB" className="animate-ping" />
                <circle cx="80" cy="40" r="1.5" fill="#2563EB" />
                <circle cx="45" cy="80" r="2" fill="#F59E0B" className="animate-ping" />
                <circle cx="45" cy="80" r="1.5" fill="#F59E0B" />
              </svg>
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-brand-dark/80 to-transparent">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Network Operations</span>
                <h4 className="text-[10px] font-extrabold text-white mt-0.5">Amaravati-Guntur Circular Loop Active</h4>
              </div>
            </div>

            <div className="w-full max-w-sm glass-panel-dark p-6 rounded-[20px] shadow-premium flex flex-col gap-5 border border-white/10 transform hover:scale-[1.02] transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-brand-success uppercase tracking-widest">Real-time Matching</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-success"></span>
                </span>
              </div>
              
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-lg">📚</div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Textbooks Bundle</h4>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Matched to Bal Vikas Kendra</span>
                  </div>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-success" style={{ width: '92%' }}></div>
                </div>
                <div className="flex justify-between items-center text-[9px] text-slate-300">
                  <span>Score: 92% Proximity match</span>
                  <span className="text-brand-success">Verified</span>
                </div>
              </div>

              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-full bg-brand-primary/20 text-brand-primary flex items-center justify-center text-xs">✓</div>
                <div>
                  <h4 className="text-[11px] font-bold text-white leading-tight">Registration Free</h4>
                  <span className="text-[9px] text-slate-400">Track orders directly using your phone number</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING SECTION */}
      <section id="tracking-passport-section" className="py-20 px-6 sm:px-16 bg-white border-b border-brand-border">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-5 sticky top-28">
            <span className="text-[10px] font-extrabold text-brand-primary uppercase tracking-widest font-heading">Operations Portal</span>
            <h2 className="text-3xl font-bold text-brand-dark leading-tight">Track a Donation</h2>
            <p className="text-brand-muted text-xs leading-relaxed">
              Verify your doorstep collection schedule, driver route maps, and digital circular economy passports without logging in.
            </p>

            {/* Tracking Search Input */}
            <div className="bg-brand-light border border-brand-border p-5 rounded-[20px] flex flex-col gap-4 mt-2">
              <h3 className="text-xs font-extrabold text-brand-dark">Search Verification Logs</h3>
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-brand-muted uppercase">Donation ID</label>
                <input
                  type="text"
                  className="w-full bg-white border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                  placeholder="e.g. SC-8821"
                  value={trackDonationId}
                  onChange={e => setTrackDonationId(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-brand-muted uppercase">Phone Number</label>
                <input
                  type="text"
                  className="w-full bg-white border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                  placeholder="e.g. 9876543210"
                  value={trackPhone}
                  onChange={e => setTrackPhone(e.target.value)}
                />
              </div>
              <div className="flex gap-2.5 mt-1.5">
                <button
                  onClick={handleTrackSearch}
                  className="flex-1 bg-brand-primary text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition"
                >
                  Track Item
                </button>
                <button
                  onClick={() => handleLoadPassport(trackPhone)}
                  className="bg-white border border-brand-border text-brand-dark text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-slate-50 transition"
                >
                  Passport
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* If tracking active donation */}
            {trackedDonation ? (
              <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-premium flex flex-col gap-6 scale-in">
                <div className="flex justify-between items-center border-b border-brand-border pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-brand-dark">Donation ID: {trackedDonation.id}</h3>
                    <p className="text-[10px] text-brand-muted mt-0.5">Assigned Recipient: {trackedDonation.recipient}</p>
                  </div>
                  <span className={`px-3 py-1 text-[9px] font-extrabold rounded-full ${
                    trackedDonation.status === 'Delivered' ? 'bg-brand-success/15 text-brand-success' : 'bg-brand-accent/15 text-brand-accent'
                  }`}>
                    {trackedDonation.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <div className="flex flex-col gap-4">
                    <LogisticsMap routeAlgorithm="astar" activePickup={trackedDonation} />
                    <div className="mt-1">
                      {!trackedDonation.qrVerified ? (
                        <button
                          onClick={() => verifyDeliveryQR(trackedDonation.id)}
                          className="w-full bg-brand-secondary/10 hover:bg-brand-secondary/15 text-brand-secondary text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 border border-brand-secondary/20 transition"
                        >
                          <QrCode className="w-4 h-4" /> Verify QR Code Delivery
                        </button>
                      ) : (
                        <div className="w-full bg-brand-success/10 text-brand-success text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 border border-brand-success/20">
                          <Check className="w-4 h-4" /> Verified QR Delivery Complete
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="bg-brand-light border border-brand-border p-4 rounded-xl text-xs flex flex-col gap-2">
                      <strong className="text-brand-dark font-extrabold">Delivery Routing Logistics</strong>
                      <div>Driver Partner: Suresh Kumar</div>
                      <div>Vehicle Class: Electric MiniTruck</div>
                      <div>Emission Offset: <span className="text-brand-primary font-bold">{trackedDonation.carbon} kg CO₂</span></div>
                    </div>

                    {/* Timeline Tracker */}
                    <div className="bg-brand-light border border-brand-border p-4 rounded-xl flex flex-col gap-4">
                      <h4 className="text-[10px] font-bold text-brand-dark uppercase tracking-wider">Dynamic Shipping Stage</h4>
                      <div className="flex flex-col gap-3 relative pl-4 border-l border-brand-border">
                        {stages.slice(0, getStageIndex(trackedDonation.status) + 1).map((st, sidx) => (
                          <div key={st.key} className="flex items-center gap-2.5 relative">
                            <div className="w-2 h-2 rounded-full bg-brand-primary absolute -left-[21px] ring-4 ring-brand-primary/20" />
                            <span className="text-[11px] font-semibold text-brand-dark">{st.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : passportLoaded ? (
              <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-premium flex flex-col gap-6 scale-in">
                <div className="flex justify-between items-center border-b border-brand-border pb-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-brand-dark flex items-center gap-1.5">
                      <Award className="w-5 h-5 text-brand-accent" /> Donation Passport Ledger
                    </h3>
                    <p className="text-[10px] text-brand-muted mt-0.5">Phone ID: {trackPhone}</p>
                  </div>
                  <span className="px-2.5 py-0.5 text-[9px] bg-brand-primary/10 text-brand-primary font-extrabold rounded-full uppercase tracking-wider">
                    Level 3 Donor
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="border border-brand-border p-3.5 rounded-xl text-center">
                    <span className="text-[9px] text-brand-muted uppercase font-bold block">Eco Score</span>
                    <strong className="text-xl text-brand-primary font-heading mt-1 block">
                      {passportDonations.length * 35 + 40}
                    </strong>
                  </div>
                  <div className="border border-brand-border p-3.5 rounded-xl text-center">
                    <span className="text-[9px] text-brand-muted uppercase font-bold block">Carbon Reduction</span>
                    <strong className="text-xl text-brand-accent font-heading mt-1 block">
                      {passportDonations.reduce((acc, d) => acc + (d.carbon || 15), 0)} kg
                    </strong>
                  </div>
                  <div className="border border-brand-border p-3.5 rounded-xl text-center">
                    <span className="text-[9px] text-brand-muted uppercase font-bold block">Total Items</span>
                    <strong className="text-xl text-brand-secondary font-heading mt-1 block">
                      {passportDonations.reduce((acc, d) => acc + (d.qty || 1), 0)} units
                    </strong>
                  </div>
                </div>

                {/* Passport Donations List */}
                <div className="border border-brand-border rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-brand-light border-b border-brand-border text-[10px] text-brand-muted uppercase font-bold">
                        <th className="p-3">Reference</th>
                        <th className="p-3">Item details</th>
                        <th className="p-3">Recipient NGO</th>
                        <th className="p-3">Offset</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {passportDonations.map(don => (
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
                      {passportDonations.length === 0 && (
                        <tr>
                          <td colSpan="5" className="p-6 text-center text-brand-muted">
                            No donation histories linked to this mobile number.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-brand-border rounded-[20px] p-16 text-center text-brand-muted flex flex-col items-center justify-center gap-4 bg-brand-light/30">
                <Search className="w-8 h-8 text-slate-300" />
                <div>
                  <h4 className="text-xs font-bold text-brand-dark">Search Donation Status or Load Passport</h4>
                  <p className="text-[10px] mt-1">Try searching active record with ID **SC-8821** and Phone **9876543210**.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* DRIVES, LEADERBOARD, FEED TAB CONTAINER */}
      <section className="py-20 px-6 sm:px-16 bg-brand-light/50">
        <div className="max-w-6xl mx-auto w-full flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-brand-border pb-4">
            <h2 className="text-2xl font-bold text-brand-dark">Community Impact center</h2>
            
            {/* Tabs */}
            <div className="bg-brand-light border border-brand-border p-1 rounded-xl flex gap-1">
              {[
                { id: 'drives', label: 'Urgent Drives' },
                { id: 'leaderboard', label: 'Leaderboard' },
                { id: 'feed', label: 'Activity Feed' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-4 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                    activeTab === t.id ? 'bg-white text-brand-dark shadow-sm border border-slate-200/40' : 'text-brand-muted hover:text-brand-dark'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Drives Tab */}
          {activeTab === 'drives' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-in">
              {[
                { title: 'Monsoon Blanket Drive 2026', host: 'Asha Foundation', target: '200 blanket packages', progress: 75, tag: 'Disaster Relief' },
                { title: 'School Book Bundle Drive', host: 'Bal Vikas Kendra', target: '500 education kits', progress: 40, tag: 'Education' },
                { title: 'Vocational Sewing Machine Drive', host: 'Mahila Seva Sadan', target: '18 machinery pledges', progress: 90, tag: 'Empowerment' }
              ].map((ch, idx) => (
                <div key={idx} className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm hover:border-brand-primary/30 transition flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[8px] font-extrabold uppercase px-2 py-0.5 rounded bg-brand-error/10 text-brand-error tracking-wider">{ch.tag}</span>
                      <span className="text-[10px] text-brand-muted">Target: {ch.target}</span>
                    </div>
                    <h4 className="text-sm font-bold text-brand-dark leading-snug mb-2">{ch.title}</h4>
                    <p className="text-[11px] text-brand-muted mb-4">Urgent campaign coordinated with local drivers and municipal teams.</p>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-brand-dark mb-1.5">
                      <span>Completed</span>
                      <span>{ch.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-primary" style={{ width: `${ch.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 fade-in">
              {/* NGO Leaderboard */}
              <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm">
                <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-3 mb-4">Verified NGO Rankings</h3>
                <div className="flex flex-col gap-3">
                  {ngoLeaderboard.map(ngo => (
                    <div key={ngo.rank} className="flex items-center justify-between p-3 border border-brand-border rounded-xl bg-brand-light/30">
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-xs">{ngo.rank}</span>
                        <div>
                          <h4 className="text-xs font-bold text-brand-dark">{ngo.name}</h4>
                          <span className="text-[9px] text-brand-muted">{ngo.category}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-brand-primary block">{ngo.points} pts</span>
                        <span className="text-[9px] text-brand-muted">{ngo.match}% Acceptance</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Volunteer Leaderboard */}
              <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm">
                <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-3 mb-4">Top Logistics Couriers</h3>
                <div className="flex flex-col gap-3">
                  {volunteerLeaderboard.map(vol => (
                    <div key={vol.rank} className="flex items-center justify-between p-3 border border-brand-border rounded-xl bg-brand-light/30">
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-brand-secondary/10 text-brand-secondary flex items-center justify-center font-bold text-xs">{vol.rank}</span>
                        <h4 className="text-xs font-bold text-brand-dark">{vol.name}</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-brand-dark block">{vol.deliveries} Pickups</span>
                        <span className="text-[9px] text-brand-muted">★ {vol.rating} Score</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Feed Tab */}
          {activeTab === 'feed' && (
            <div className="flex flex-col gap-4 max-w-2xl mx-auto w-full fade-in">
              {feed.map(post => (
                <div key={post.id} className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm flex flex-col gap-3">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-xs shrink-0">
                      {post.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-brand-dark">
                        {post.name} <span className="font-normal text-brand-muted">{post.action}</span> to <span className="font-semibold text-brand-primary">{post.target}</span>
                      </div>
                      <span className="text-[9px] text-brand-muted">{post.time}</span>
                    </div>
                  </div>
                  <p className="text-xs text-brand-dark bg-brand-light/40 p-3.5 rounded-xl italic">
                    “{post.text}”
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
