import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Recycle, Users, Shield, Lock, ChevronRight, X, Search, Sparkles, Truck, Menu, LogOut, Bell
} from 'lucide-react';

// Modular Workspace Components
import CommandPalette from './components/CommandPalette';
import AIAssistant from './components/AIAssistant';
import LandingPage from './components/LandingPage';
import DonorWizard from './components/DonorWizard';
import NgoDashboard from './components/NgoDashboard';
import AdminDashboard from './components/AdminDashboard';
import VolunteerPortal from './components/VolunteerPortal';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import DonorDashboard from './components/DonorDashboard';
import PortalNgoDirectory from './components/PortalNgoDirectory';
import PortalSettings from './components/PortalSettings';

// ── MOCK DATA & CONFIGS ──
const INITIAL_NGOS = [
  { id: 'ngo1', name: 'Bal Vikas Kendra', category: 'Children Education', loc: 'Guntur West', rating: 4.8, beneficiaries: 1400, needs: ['Books', 'Toys', 'Stationery'], successStory: 'Helped 12 children re-enroll in school this term.', photo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop&q=60' },
  { id: 'ngo2', name: 'Mahila Seva Sadan', category: 'Women Empowerment', loc: 'Guntur East', rating: 4.9, beneficiaries: 850, needs: ['Clothing', 'Sewing machines', 'Kitchen tools'], successStory: 'Graduated 14 women from the tailors course.', photo: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=500&auto=format&fit=crop&q=60' },
  { id: 'ngo3', name: 'Asha Foundation', category: 'Food & Shelter', loc: 'Vijayawada Highway', rating: 4.6, beneficiaries: 620, needs: ['Blankets', 'Utensils', 'Food kits'], successStory: 'Provided hot meals to 400 families during canal overflow.', photo: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=500&auto=format&fit=crop&q=60' }
];

const INITIAL_DONATIONS = [
  { id: 'SC-8821', name: 'Rahul Kumar', phone: '9876543210', items: 'Clothing (12 shirts)', recipient: 'Bal Vikas Kendra', status: 'En Route', date: 'Jun 13, 2026', type: 'Clothing', qty: 12, carbon: 30, story: 'Assigned to Guntur education camp distribution.', qrVerified: false },
  { id: 'SC-8790', name: 'Rahul Kumar', phone: '9876543210', items: 'Storybooks Bundle (34)', recipient: 'Bal Vikas Kendra', status: 'Delivered', date: 'Jun 10, 2026', type: 'Books', qty: 34, carbon: 15, story: 'Placed in the camp reading corner. Ramesh returned to school.', qrVerified: true },
  { id: 'SC-8755', name: 'Rahul Kumar', phone: '9876543210', items: 'Laptops & Chargers (3)', recipient: 'Mahila Seva Sadan', status: 'Delivered', date: 'Jun 05, 2026', type: 'Electronics', qty: 3, carbon: 65, story: 'Utilized in the coding skills center.', qrVerified: true }
];

const COMMUNITY_FEED = [
  { id: 1, name: 'Ananya Rao', action: 'donated 34 storybooks', target: 'Bal Vikas Kendra', time: '2 hours ago', text: 'Hope these books spark a love for science in these kids!' },
  { id: 2, name: 'Ravi Teja', action: 'donated a working laptop', target: 'Mahila Seva Sadan', time: '5 hours ago', text: 'My old office laptop, wiped and loaded with digital literacy courses.' },
  { id: 3, name: 'Asha Foundation', action: 'received 12 winter blankets', target: 'from Rahul Kumar', time: '1 day ago', text: 'Warm blankets sorted and distributed to shelter residents.' }
];

const SERVICE_EVENTS = [
  { service: 'gateway', msg: 'WebSocket authentication active for Amaravati node.', type: 'info' },
  { service: 'auth', msg: 'RBAC verification passed for active roles.', type: 'success' },
  { service: 'donation', msg: 'Committed passport schema entry to storage.', type: 'success' },
  { service: 'ai-matching', msg: 'Cosine similarity matrix updated. Score computed.', type: 'info' },
  { service: 'logistics', msg: 'Pathfinder: Optimized loop on Guntur loops.', type: 'info' },
  { service: 'notification', msg: 'SMS dispatcher: SMS confirmation triggered.', type: 'success' },
  { service: 'analytics', msg: 'Aggregated carbon offset credits.', type: 'info' }
];

const SERVICE_COLORS = {
  gateway: '#3b82f6',
  auth: '#ef4444',
  user: '#a855f7',
  donation: '#10b981',
  'ai-matching': '#10b981',
  logistics: '#f59e0b',
  notification: '#06b6d4',
  analytics: '#a855f7'
};

const USERS = [
  { id: 1, name: 'Priya Sharma', email: 'ngo@sharecycle.in', pass: 'ngo123', role: 'ngo', avatar: 'PS', color: '#16A34A' },
  { id: 2, name: 'Admin Priya', email: 'admin@sharecycle.in', pass: 'admin123', role: 'admin', avatar: 'AP', color: '#2563EB' },
  { id: 3, name: 'Suresh Kumar', email: 'volunteer@sharecycle.in', pass: 'volunteer123', role: 'volunteer', avatar: 'SK', color: '#F59E0B' },
  { id: 4, name: 'Super Admin', email: 'super@sharecycle.in', pass: 'super123', role: 'superadmin', avatar: 'SA', color: '#EF4444' },
  { id: 5, name: 'Rahul Kumar', email: 'donor@sharecycle.in', pass: 'donor123', role: 'donor', avatar: 'RK', color: '#16A34A' }
];

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('landing'); // landing, donate, ngos, dashboard, settings
  const [theme, setTheme] = useState('light'); // light, dark, amoled, contrast
  const [portalActive, setPortalActive] = useState(false);
  const [disasterMode, setDisasterMode] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('ngo@sharecycle.in');
  const [loginPassword, setLoginPassword] = useState('ngo123');

  // Propagate theme classes to the root html element
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark', 'amoled', 'contrast');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'amoled') {
      root.classList.add('dark', 'amoled');
    } else if (theme === 'contrast') {
      root.classList.add('contrast');
    }
  }, [theme]);

  // Command Palette & AI Assistant states
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

  // Weights state
  const [weights, setWeights] = useState({
    location: 25,
    itemMatch: 25,
    urgency: 20,
    historical: 15,
    priority: 15
  });

  // Logs state
  const [eventLogs, setEventLogs] = useState([
    { time: new Date(Date.now() - 20000).toLocaleTimeString(), service: 'gateway', msg: 'ShareCycle X messaging gateway online.', type: 'success' },
    { time: new Date(Date.now() - 10000).toLocaleTimeString(), service: 'ai-matching', msg: 'Preloaded vector schemas for verification matches.', type: 'info' }
  ]);

  // Donations state
  const [donations, setDonations] = useState(() => {
    const local = localStorage.getItem('sc_x_donations');
    return local ? JSON.parse(local) : INITIAL_DONATIONS;
  });

  const saveDonations = nextDons => {
    setDonations(nextDons);
    localStorage.setItem('sc_x_donations', JSON.stringify(nextDons));
  };

  const [feed, setFeed] = useState(COMMUNITY_FEED);
  const [activePickup, setActivePickup] = useState(null);

  // Donor Donation Flow Wizard
  const [wizardStep, setWizardStep] = useState(1);
  const [donorName, setDonorName] = useState('Rahul Kumar');
  const [donorPhone, setDonorPhone] = useState('9876543210');
  const [donorPlace, setDonorPlace] = useState('Guntur');
  const [donorAddress, setDonorAddress] = useState('14 Brodipet, Guntur, AP');
  const [selectedMockPhoto, setSelectedMockPhoto] = useState(null);
  const [isAiClassifying, setIsAiClassifying] = useState(false);
  const [wizardCategory, setWizardCategory] = useState('Clothing');
  const [wizardDesc, setWizardDesc] = useState('');
  const [wizardQty, setWizardQty] = useState(1);
  const [wizardCond, setWizardCond] = useState('Good');
  const [wizardSelectedNgo, setWizardSelectedNgo] = useState('ngo1');
  const [lastGeneratedDonation, setLastGeneratedDonation] = useState(null);

  // Public Tracking & Passport states
  const [trackDonationId, setTrackDonationId] = useState('');
  const [trackPhone, setTrackPhone] = useState('9876543210');
  const [trackedDonation, setTrackedDonation] = useState(null);
  const [passportLoaded, setPassportLoaded] = useState(false);
  const [passportDonations, setPassportDonations] = useState([]);

  // Map & Routing state
  const [routeAlgorithm, setRouteAlgorithm] = useState('astar');
  const [routingStats, setRoutingStats] = useState({ distance: '—', time: '—', savings: '—', status: 'Idle' });

  // NGO Dashboard states
  const [ngoNeeds, setNgoNeeds] = useState(['Books', 'Toys', 'Stationery']);
  const [ngoInventory, setNgoInventory] = useState([
    { item: 'Mathematics Storybooks', qty: 34, date: 'Jun 10, 2026' },
    { item: 'Lenovo Laptops', qty: 3, date: 'Jun 05, 2026' }
  ]);
  const [ngoDisasters, setNgoDisasters] = useState([
    { id: 1, name: 'Guntur Canal Overflow Relief', status: 'Active', target: '200 blanket packages' }
  ]);

  // Admin Dashboard states
  const [pendingNgos, setPendingNgos] = useState([
    { id: 'vj1', name: 'Vidya Jyoti Adult Literacy', category: 'Education', loc: 'Nellore' }
  ]);
  const [fraudAlerts, setFraudAlerts] = useState([
    { id: 1, type: 'Potential Duplicate', msg: 'Donation SC-8821 duplicate coordinates flags triggered.', resolved: false }
  ]);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Simulated WebSocket events loop
  useEffect(() => {
    const timer = setInterval(() => {
      const randomEv = SERVICE_EVENTS[Math.floor(Math.random() * SERVICE_EVENTS.length)];
      setEventLogs(prev => [
        ...prev.slice(-30),
        {
          time: new Date().toLocaleTimeString(),
          ...randomEv
        }
      ]);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Keyboard shortcut Ctrl+K listener for Command Palette
  useEffect(() => {
    const handleKeyDown = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerEvent = (service, msg, type = 'info') => {
    setEventLogs(prev => [
      ...prev.slice(-30),
      {
        time: new Date().toLocaleTimeString(),
        service,
        msg,
        type
      }
    ]);
  };

  const handleLogin = (email, pass, role) => {
    const u = USERS.find(x => x.email === email && x.pass === pass && x.role === role);
    if (u) {
      setUser(u);
      setPortalActive(true);
      setPage('dashboard');
      setShowLoginModal(false);
      triggerEvent('auth', `Logged in user: ${u.name}`, 'success');
    } else {
      alert('Invalid credentials.');
    }
  };

  const handleLogout = () => {
    triggerEvent('auth', `Logged out active session.`, 'info');
    setUser(null);
    setPortalActive(false);
    setPage('landing');
  };

  const handleQuickLogin = role => {
    const u = USERS.find(x => x.role === role);
    if (u) {
      setUser(u);
      setPortalActive(true);
      setPage('dashboard');
      setShowLoginModal(false);
      triggerEvent('auth', `Quick login authorized for ${u.name}`, 'success');
    }
  };

  // Math Matching Score calculation
  const calculateMatchScore = ngo => {
    let locScore = 75; // simulated location match
    if (ngo.loc.includes('West')) locScore = 95;

    let itemMatchScore = 55;
    const needsMatch = ngo.needs?.some(need => 
      wizardDesc.toLowerCase().includes(need.toLowerCase()) || 
      wizardCategory.toLowerCase().includes(need.toLowerCase())
    );
    if (needsMatch) itemMatchScore = 98;

    const w1 = weights.location / 100;
    const w2 = weights.itemMatch / 100;
    const w3 = weights.urgency / 100;
    const w4 = weights.historical / 100;
    const w5 = weights.priority / 100;

    let score = (w1 * locScore + w2 * itemMatchScore + w3 * 90 + w4 * 92 + w5 * 88);
    if (disasterMode && ngo.category.includes('Food')) score += 40;

    return Math.min(100, Math.round(score));
  };

  const runImageClassification = photoObj => {
    setSelectedMockPhoto(photoObj);
    setIsAiClassifying(true);
    triggerEvent('ai-matching', `Running computer vision on simulated file ${photoObj.name}`, 'info');

    setTimeout(() => {
      setIsAiClassifying(false);
      setWizardCategory(photoObj.cat);
      setWizardDesc(`AI Scan Complete: Verified ${photoObj.name} in good condition.`);
      setWizardStep(3);
      triggerEvent('ai-matching', `Classified category: ${photoObj.cat} (Savings: ${photoObj.estCarbon}kg CO₂)`, 'success');
    }, 1500);
  };

  const submitWizardDonation = () => {
    const carbonEst = selectedMockPhoto ? parseFloat(selectedMockPhoto.estCarbon) : 15.0;
    const selectedNgoObj = INITIAL_NGOS.find(n => n.id === wizardSelectedNgo) || INITIAL_NGOS[0];

    const newDon = {
      id: `SC-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      name: donorName,
      phone: donorPhone,
      items: selectedMockPhoto ? selectedMockPhoto.name : `${wizardCategory} (${wizardQty} units)`,
      recipient: selectedNgoObj.name,
      status: 'Matching',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      type: wizardCategory,
      qty: wizardQty,
      carbon: carbonEst,
      qrVerified: false
    };

    const updated = [newDon, ...donations];
    saveDonations(updated);
    setLastGeneratedDonation(newDon);
    setActivePickup(newDon);

    // Add to activity feed
    const newFeedItem = {
      id: Date.now(),
      name: donorName,
      action: `donated ${newDon.items}`,
      target: selectedNgoObj.name,
      time: 'Just now',
      text: `Glad to contribute! Circular matching score of ${calculateMatchScore(selectedNgoObj)}% computed by ShareCycle X.`
    };
    setFeed([newFeedItem, ...feed]);

    triggerEvent('donation', `Passport transaction SC-${newDon.id} committed.`, 'success');

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setWizardStep(6);
  };

  const handleTrackSearch = () => {
    const found = donations.find(d => d.id === trackDonationId && d.phone === trackPhone);
    if (found) {
      setTrackedDonation(found);
      setPassportLoaded(false);
      triggerEvent('gateway', `Resolved tracking loop for ID ${trackDonationId}`, 'success');
    } else {
      alert('No donation found with matching credentials. Try SC-8821 / 9876543210');
    }
  };

  const handleLoadPassport = phoneNum => {
    const list = donations.filter(d => d.phone === phoneNum);
    setPassportDonations(list);
    setPassportLoaded(true);
    setTrackedDonation(null);
    triggerEvent('user', `Retrieved passport catalog for phone index ${phoneNum}`, 'success');
  };

  const verifyDeliveryQR = donId => {
    const updated = donations.map(d => d.id === donId ? { ...d, status: 'Delivered', qrVerified: true } : d);
    saveDonations(updated);
    if (trackedDonation && trackedDonation.id === donId) {
      setTrackedDonation({ ...trackedDonation, status: 'Delivered', qrVerified: true });
    }
    alert(`QR code verification successful! Shipment status changed to Delivered.`);
    triggerEvent('donation', `Verified QR delivery ledger for transaction ${donId}`, 'success');
  };

  const closeWizard = () => {
    setWizardStep(1);
    setPage('landing');
    setTimeout(() => {
      const sec = document.getElementById('tracking-passport-section');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div className="min-h-screen bg-brand-light text-brand-dark flex flex-col font-sans selection:bg-brand-primary selection:text-white">
      
      {/* EMERGENCY DISASTER TOP BANNER */}
      {disasterMode && (
        <div className="bg-brand-error text-white text-[10px] font-bold tracking-widest py-2.5 px-6 uppercase flex items-center justify-center gap-2 animate-pulse sticky top-0 z-50 shadow-sm shrink-0">
          <Sparkles className="w-4 h-4" /> Global Disaster mode active: Vijayawada flood relief boost activated.
        </div>
      )}

      {portalActive && user ? (
        /* ── WORKSPACE DASHBOARD SHELL ── */
        <div className="flex-1 flex h-screen overflow-hidden">
          
          {/* SIDEBAR NAVIGATION */}
          <aside className={`bg-brand-dark border-r border-slate-800 text-slate-300 flex flex-col h-full shrink-0 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
            <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800 shrink-0">
              <div className="bg-brand-primary w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-primary-glow">
                <Recycle className="w-4 h-4" />
              </div>
              {!sidebarCollapsed && (
                <span className="font-bold text-sm tracking-tight text-white font-heading">
                  SHARECYCLE<span className="text-brand-primary">X</span>
                </span>
              )}
            </div>

            {/* Sidebar Menu Items */}
            <div className="flex-1 py-6 px-3.5 flex flex-col gap-1.5 overflow-y-auto">
              <div className={`text-slate-500 font-bold text-[9px] uppercase px-3.5 mb-2 ${sidebarCollapsed ? 'opacity-0 h-0 overflow-hidden' : ''}`}>
                Workspace Deck
              </div>

              <button 
                onClick={() => setPage('dashboard')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                  page === 'dashboard' ? 'bg-white/10 text-white border border-white/5' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Recycle className="w-4 h-4 text-brand-primary" />
                {!sidebarCollapsed && <span>Control deck</span>}
              </button>

              <button 
                onClick={() => setPage('ngos')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                  page === 'ngos' ? 'bg-white/10 text-white border border-white/5' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                {!sidebarCollapsed && <span>NGO Directory</span>}
              </button>

              {user.role === 'admin' && (
                <button 
                  onClick={() => setPage('volunteer')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                    page === 'volunteer' ? 'bg-white/10 text-white border border-white/5' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Truck className="w-4 h-4 text-brand-secondary" />
                  {!sidebarCollapsed && <span>Volunteer view</span>}
                </button>
              )}

              <div className={`text-slate-500 font-bold text-[9px] uppercase px-3.5 mt-6 mb-2 ${sidebarCollapsed ? 'opacity-0 h-0 overflow-hidden' : ''}`}>
                Preferences
              </div>

              <button 
                onClick={() => setPage('settings')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                  page === 'settings' ? 'bg-white/10 text-white border border-white/5' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Lock className="w-4 h-4" />
                {!sidebarCollapsed && <span>Profile security</span>}
              </button>
            </div>

            {/* Sidebar Collapse Toggle */}
            <div className="p-4 border-t border-slate-800 shrink-0">
              <button 
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all text-xs"
              >
                <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${sidebarCollapsed ? '' : 'rotate-180'}`} />
                {!sidebarCollapsed && <span>Collapse</span>}
              </button>
            </div>
          </aside>

          {/* MAIN CONTAINER PANELS */}
          <div className="flex-1 flex flex-col min-w-0 bg-brand-light overflow-hidden">
            <header className="h-16 border-b border-brand-border bg-white flex items-center justify-between px-8 shrink-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-extrabold text-brand-dark uppercase tracking-tight">
                  {page} workspace
                </h1>
                <span className="px-2 py-0.5 text-[8px] bg-slate-100 text-slate-600 font-bold rounded uppercase">
                  {user.role}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <select
                  value={theme}
                  onChange={e => setTheme(e.target.value)}
                  className="bg-brand-light border border-brand-border text-xs font-bold px-2.5 py-1.5 rounded-lg outline-none cursor-pointer text-brand-dark"
                >
                  <option value="light">☀️ Light</option>
                  <option value="dark">🌙 Dark</option>
                  <option value="amoled">🕶️ AMOLED</option>
                  <option value="contrast">♿ Contrast</option>
                </select>

                <button 
                  onClick={() => setIsCommandPaletteOpen(true)}
                  className="text-xs font-semibold text-brand-muted hover:text-brand-dark transition flex items-center gap-2 bg-brand-light px-3 py-1.5 rounded-lg border border-brand-border"
                >
                  <Search className="w-3.5 h-3.5" /> Search everywhere <kbd className="text-[9px] bg-white border px-1 rounded shadow-sm">Ctrl K</kbd>
                </button>
                <button 
                  onClick={() => {
                    setPortalActive(false);
                    setPage('landing');
                  }}
                  className="text-xs font-bold hover:text-brand-primary text-brand-muted transition"
                >
                  Exit Portal
                </button>
                <div className="w-[1px] h-5 bg-brand-border" />
                <div className="flex items-center gap-2 bg-brand-light border border-brand-border pl-1.5 pr-3 py-1 rounded-full">
                  <div 
                    className="w-7 h-7 rounded-full text-white font-bold text-[10px] flex items-center justify-center shadow-sm"
                    style={{ background: user.color }}
                  >
                    {user.avatar}
                  </div>
                  <span className="text-xs font-bold text-brand-dark">{user.name.split(' ')[0]}</span>
                  <button onClick={handleLogout} className="p-1 hover:bg-slate-200 rounded-full transition ml-1" title="Sign out">
                    <LogOut className="w-3.5 h-3.5 text-brand-muted hover:text-brand-error" />
                  </button>
                </div>
              </div>
            </header>

            {/* ROUTED CONTENT BODY */}
            <main className="flex-1 overflow-y-auto p-8 max-w-7xl w-full mx-auto">
              {page === 'dashboard' && user.role === 'ngo' && (
                <NgoDashboard
                  donations={donations}
                  saveDonations={saveDonations}
                  ngoNeeds={ngoNeeds}
                  setNgoNeeds={setNgoNeeds}
                  ngoInventory={ngoInventory}
                  setNgoInventory={setNgoInventory}
                  ngoDisasters={ngoDisasters}
                  setNgoDisasters={setNgoDisasters}
                  verifyDeliveryQR={verifyDeliveryQR}
                  triggerEvent={triggerEvent}
                  eventLogs={eventLogs}
                />
              )}

              {page === 'dashboard' && user.role === 'admin' && (
                <AdminDashboard
                  weights={weights}
                  setWeights={setWeights}
                  disasterMode={disasterMode}
                  setDisasterMode={setDisasterMode}
                  pendingNgos={pendingNgos}
                  setPendingNgos={setPendingNgos}
                  fraudAlerts={fraudAlerts}
                  setFraudAlerts={setFraudAlerts}
                  routeAlgorithm={routeAlgorithm}
                  setRouteAlgorithm={setRouteAlgorithm}
                  routingStats={routingStats}
                  setRoutingStats={setRoutingStats}
                  triggerEvent={triggerEvent}
                  eventLogs={eventLogs}
                  donations={donations}
                  SERVICE_COLORS={SERVICE_COLORS}
                />
              )}

              {page === 'dashboard' && user.role === 'volunteer' && (
                <VolunteerPortal
                  donations={donations}
                  saveDonations={saveDonations}
                  triggerEvent={triggerEvent}
                />
              )}

              {page === 'dashboard' && user.role === 'superadmin' && (
                <SuperAdminDashboard
                  weights={weights}
                  setWeights={setWeights}
                  disasterMode={disasterMode}
                  setDisasterMode={setDisasterMode}
                  pendingNgos={pendingNgos}
                  setPendingNgos={setPendingNgos}
                  triggerEvent={triggerEvent}
                  eventLogs={eventLogs}
                  donations={donations}
                  SERVICE_COLORS={SERVICE_COLORS}
                />
              )}

              {page === 'dashboard' && user.role === 'donor' && (
                <DonorDashboard
                  donations={donations}
                  trackPhone={trackPhone}
                />
              )}

              {page === 'ngos' && (
                <PortalNgoDirectory calculateMatchScore={calculateMatchScore} />
              )}

              {page === 'settings' && (
                <PortalSettings user={user} />
              )}
            </main>
          </div>
        </div>
      ) : (
        /* ── PUBLIC FACING PORTAL (LANDING / DONOR WIZARD) ── */
        <div className="flex-grow flex flex-col">
          {/* TOP NAV BAR */}
          <nav className="h-16 px-6 sm:px-16 border-b border-brand-border flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur z-40 shrink-0">
            <button 
              onClick={() => {
                setPage('landing');
                setTrackedDonation(null);
                setPassportLoaded(false);
              }}
              className="flex items-center gap-2"
            >
              <div className="bg-brand-primary w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-primary-glow">
                <Recycle className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-sm tracking-tight text-brand-dark font-heading">
                SHARECYCLE<span className="text-brand-primary">X</span>
              </span>
            </button>

            <div className="hidden md:flex items-center gap-8 text-xs font-bold text-brand-muted">
              <button 
                onClick={() => {
                  setPage('landing');
                  setTrackedDonation(null);
                  setPassportLoaded(false);
                }}
                className="hover:text-brand-dark transition"
              >
                Home
              </button>
              <button 
                onClick={() => setPage('ngos')}
                className="hover:text-brand-dark transition"
              >
                NGO Registry
              </button>
              <button 
                onClick={() => {
                  setPage('landing');
                  setTimeout(() => {
                    const sec = document.getElementById('tracking-passport-section');
                    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="hover:text-brand-dark transition"
              >
                Donation Passport
              </button>
              <button 
                onClick={() => setIsCommandPaletteOpen(true)}
                className="text-xs font-semibold text-brand-muted hover:text-brand-dark transition flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" /> <kbd className="text-[9px] bg-slate-100 border px-1 rounded shadow-sm">Ctrl K</kbd>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={theme}
                onChange={e => setTheme(e.target.value)}
                className="bg-brand-light border border-brand-border text-xs font-bold px-2 py-1.5 rounded-lg outline-none cursor-pointer text-brand-dark"
              >
                <option value="light">☀️ Light</option>
                <option value="dark">🌙 Dark</option>
                <option value="amoled">🕶️ AMOLED</option>
                <option value="contrast">♿ Contrast</option>
              </select>

              <button 
                onClick={() => setShowLoginModal(true)}
                className="px-4 py-2 rounded-lg border border-brand-border text-brand-dark text-xs font-bold hover:bg-slate-50 transition"
              >
                Sign In
              </button>
              <button 
                onClick={() => {
                  setWizardStep(1);
                  setPage('donate');
                }}
                className="px-4 py-2 rounded-lg bg-brand-primary text-white text-xs font-bold hover:bg-green-600 transition shadow-primary-glow"
              >
                Donate Now
              </button>
            </div>
          </nav>

          {/* ROUTED PUBLIC PAGES */}
          <main className="flex-1">
            {page === 'landing' && (
              <LandingPage
                setPage={setPage}
                donations={donations}
                trackDonationId={trackDonationId}
                setTrackDonationId={setTrackDonationId}
                trackPhone={trackPhone}
                setTrackPhone={setTrackPhone}
                trackedDonation={trackedDonation}
                handleTrackSearch={handleTrackSearch}
                handleLoadPassport={handleLoadPassport}
                passportLoaded={passportLoaded}
                passportDonations={passportDonations}
                verifyDeliveryQR={verifyDeliveryQR}
                feed={feed}
                onOpenAssistant={() => setIsAIAssistantOpen(true)}
              />
            )}

            {page === 'donate' && (
              <div className="py-12 px-6">
                <DonorWizard
                  wizardStep={wizardStep}
                  setWizardStep={setWizardStep}
                  donorName={donorName}
                  setDonorName={setDonorName}
                  donorPhone={donorPhone}
                  setDonorPhone={setDonorPhone}
                  donorPlace={donorPlace}
                  setDonorPlace={setDonorPlace}
                  donorAddress={donorAddress}
                  setDonorAddress={setDonorAddress}
                  selectedMockPhoto={selectedMockPhoto}
                  isAiClassifying={isAiClassifying}
                  wizardCategory={wizardCategory}
                  setWizardCategory={setWizardCategory}
                  wizardDesc={wizardDesc}
                  setWizardDesc={setWizardDesc}
                  wizardQty={wizardQty}
                  setWizardQty={setWizardQty}
                  wizardCond={wizardCond}
                  setWizardCond={setWizardCond}
                  wizardSelectedNgo={wizardSelectedNgo}
                  setWizardSelectedNgo={setWizardSelectedNgo}
                  calculateMatchScore={calculateMatchScore}
                  runImageClassification={runImageClassification}
                  submitWizardDonation={submitWizardDonation}
                  closeWizard={closeWizard}
                  lastGeneratedDonation={lastGeneratedDonation}
                  INITIAL_NGOS={INITIAL_NGOS}
                />
              </div>
            )}

            {page === 'ngos' && (
              <div className="py-12 px-6 max-w-6xl mx-auto w-full">
                <PortalNgoDirectory calculateMatchScore={calculateMatchScore} />
              </div>
            )}
          </main>

          {/* PUBLIC FOOTER */}
          <footer className="bg-brand-dark text-slate-400 py-12 px-6 sm:px-16 border-t border-slate-800 shrink-0">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-800 pb-8">
              <div className="flex items-center gap-2">
                <div className="bg-brand-primary w-8 h-8 rounded-lg flex items-center justify-center text-white">
                  <Recycle className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-sm tracking-tight text-white font-heading">
                  SHARECYCLE<span className="text-brand-primary">X</span>
                </span>
              </div>
              <div className="flex gap-6 text-[11px] font-bold">
                <a href="#" className="hover:text-white transition">About</a>
                <a href="#" className="hover:text-white transition">Verified NGOs</a>
                <a href="#" className="hover:text-white transition">Terms & Privacy</a>
              </div>
            </div>
            <div className="max-w-6xl mx-auto text-center md:text-left pt-6 text-[10px] text-slate-500 flex flex-col md:flex-row justify-between items-center gap-3">
              <span>© 2026 ShareCycle Platforms. Startup Circular Operating System.</span>
              <span>SSL Secured · W3C Compliant</span>
            </div>
          </footer>

          {/* FLOATING ACTION BUTTON FOR DONATIONS */}
          {page !== 'donate' && (
            <div className="fixed bottom-20 right-6 z-40">
              <button
                onClick={() => {
                  setWizardStep(1);
                  setPage('donate');
                }}
                className="bg-brand-primary text-white text-xs font-bold px-5 py-3 rounded-full hover:bg-green-600 hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 shadow-primary-glow flex items-center gap-2 animate-bounce"
              >
                🎁 Donate Now
              </button>
            </div>
          )}
        </div>
      )}

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className="bg-white p-6 rounded-[20px] border border-brand-border shadow-premium max-w-sm w-full relative scale-in"
            onClick={e => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 text-slate-400 hover:text-brand-dark" 
              onClick={() => setShowLoginModal(false)}
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-base font-extrabold text-brand-dark mb-4">Portal Login Gateway</h2>
            
            <div className="flex gap-2.5 mb-5">
              <button 
                onClick={() => handleQuickLogin('ngo')} 
                className="bg-brand-light hover:bg-slate-100 text-brand-dark text-[10px] font-bold py-2 rounded-xl flex-1 border border-brand-border"
              >
                NGO Manager
              </button>
              <button 
                onClick={() => handleQuickLogin('admin')} 
                className="bg-brand-light hover:bg-slate-100 text-brand-dark text-[10px] font-bold py-2 rounded-xl flex-1 border border-brand-border"
              >
                System Admin
              </button>
            </div>

            <div className="flex flex-col gap-1 mb-3">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Email Address</label>
              <input 
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary" 
                type="text" 
                value={loginEmail} 
                onChange={e => setLoginEmail(e.target.value)} 
              />
            </div>
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Password</label>
              <input 
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary" 
                type="password" 
                value={loginPassword} 
                onChange={e => setLoginPassword(e.target.value)} 
              />
            </div>
            <button 
              className="w-full bg-brand-primary text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition shadow-primary-glow" 
              onClick={() => {
                const role = loginEmail.includes('admin') ? 'admin' : 'ngo';
                handleLogin(loginEmail, loginPassword, role);
              }}
            >
              Authenticate & Sign In
            </button>
          </div>
        </div>
      )}

      {/* GLOBAL COMMAND PALETTE */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        setPage={setPage}
        disasterMode={disasterMode}
        setDisasterMode={setDisasterMode}
        handleQuickLogin={handleQuickLogin}
        triggerEvent={triggerEvent}
        onOpenAssistant={() => setIsAIAssistantOpen(true)}
      />

      {/* FLOATING AI ASSISTANT WIDGET */}
      <AIAssistant
        isOpen={isAIAssistantOpen}
        onToggle={() => setIsAIAssistantOpen(prev => !prev)}
        triggerEvent={triggerEvent}
      />
    </div>
  );
}
