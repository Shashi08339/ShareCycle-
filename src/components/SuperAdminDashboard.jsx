import React, { useState } from 'react';
import { Plus, Check, ShieldAlert, Award, Activity, Trash, Settings } from 'lucide-react';

export default function SuperAdminDashboard({
  weights,
  setWeights,
  disasterMode,
  setDisasterMode,
  pendingNgos,
  setPendingNgos,
  triggerEvent,
  eventLogs,
  donations,
  SERVICE_COLORS
}) {
  const [ngos, setNgos] = useState([
    { id: 'ngo1', name: 'Bal Vikas Kendra', category: 'Children Education', status: 'Verified', rating: 4.8 },
    { id: 'ngo2', name: 'Mahila Seva Sadan', category: 'Women Empowerment', status: 'Verified', rating: 4.9 },
    { id: 'ngo3', name: 'Asha Foundation', category: 'Food & Shelter', status: 'Verified', rating: 4.6 }
  ]);

  const [newNgoName, setNewNgoName] = useState('');
  const [newNgoCat, setNewNgoCat] = useState('Children Education');

  const handleCreateNgo = () => {
    if (!newNgoName) return;
    const newNgo = {
      id: `ngo-${Date.now()}`,
      name: newNgoName,
      category: newNgoCat,
      status: 'Verified',
      rating: 5.0
    };
    setNgos([...ngos, newNgo]);
    setNewNgoName('');
    triggerEvent('auth', `Created new NGO: ${newNgo.name}`, 'success');
  };

  const handleToggleNgoStatus = id => {
    const updated = ngos.map(n => {
      if (n.id === id) {
        const nextStatus = n.status === 'Verified' ? 'Suspended' : 'Verified';
        triggerEvent('auth', `NGO ${n.name} status set to ${nextStatus}`, 'info');
        return { ...n, status: nextStatus };
      }
      return n;
    });
    setNgos(updated);
  };

  const handleRemoveNgo = id => {
    const target = ngos.find(n => n.id === id);
    setNgos(ngos.filter(n => n.id !== id));
    if (target) triggerEvent('auth', `Deleted NGO: ${target.name}`, 'success');
  };

  const updateWeight = (key, value) => {
    const val = parseInt(value) || 0;
    setWeights(prev => ({
      ...prev,
      [key]: val
    }));
    triggerEvent('ai-matching', `Tuned coefficient weights: ${key}=${val}%`, 'info');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left panel: NGO registry management */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm">
            <span className="text-[9px] text-brand-muted uppercase font-bold block">Active Registry</span>
            <div className="text-2xl font-bold font-heading text-brand-primary mt-1">
              {ngos.filter(n => n.status === 'Verified').length} Verified
            </div>
          </div>
          <div className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm">
            <span className="text-[9px] text-brand-muted uppercase font-bold block">Suspended Organizations</span>
            <div className="text-2xl font-bold font-heading text-brand-error mt-1">
              {ngos.filter(n => n.status === 'Suspended').length} Suspended
            </div>
          </div>
          <div className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm">
            <span className="text-[9px] text-brand-muted uppercase font-bold block">Total Database Entries</span>
            <div className="text-2xl font-bold font-heading text-brand-dark mt-1">{ngos.length} NGOs</div>
          </div>
        </div>

        {/* NGO REGISTRY CRUD */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-4 mb-4">
            Manage NGO Organization Directory
          </h3>

          <div className="flex flex-col gap-3.5">
            {ngos.map(ngo => (
              <div key={ngo.id} className="border border-brand-border p-4 rounded-xl flex justify-between items-center bg-brand-light/30 text-xs">
                <div>
                  <h4 className="font-bold text-brand-dark">{ngo.name}</h4>
                  <p className="text-[10px] text-brand-muted mt-0.5">{ngo.category} · Rating: ★ {ngo.rating}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => handleToggleNgoStatus(ngo.id)}
                    className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition ${
                      ngo.status === 'Verified' 
                        ? 'bg-brand-warning/10 text-brand-warning hover:bg-brand-warning/15' 
                        : 'bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/15'
                    }`}
                  >
                    {ngo.status === 'Verified' ? 'Suspend' : 'Reactivate'}
                  </button>
                  <button
                    onClick={() => handleRemoveNgo(ngo.id)}
                    className="bg-brand-error/10 hover:bg-brand-error/15 text-brand-error text-[10px] font-bold px-3 py-1.5 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add NGO form */}
          <div className="border-t border-brand-border pt-6 mt-6 flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1 flex flex-col gap-1 w-full">
              <label className="text-[9px] font-bold text-brand-muted uppercase">NGO Name</label>
              <input
                type="text"
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                placeholder="e.g. Amaravati Literacy Hub"
                value={newNgoName}
                onChange={e => setNewNgoName(e.target.value)}
              />
            </div>
            <div className="w-full sm:w-48 flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Category</label>
              <select
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                value={newNgoCat}
                onChange={e => setNewNgoCat(e.target.value)}
              >
                <option value="Children Education">Education</option>
                <option value="Women Empowerment">Empowerment</option>
                <option value="Food & Shelter">Food & Shelter</option>
              </select>
            </div>
            <button
              onClick={handleCreateNgo}
              className="bg-brand-primary text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-green-600 transition flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-center"
            >
              <Plus className="w-4 h-4" /> Add NGO
            </button>
          </div>
        </div>

        {/* ALGORITHM WEIGHTS */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-5">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5 flex items-center gap-2">
            <Settings className="w-4 h-4 text-brand-primary" /> AI Match Scoring Weights Parameters
          </h3>
          <div className="flex flex-col gap-4">
            {Object.keys(weights).map(k => (
              <div key={k} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[10px] font-bold text-brand-dark capitalize">
                  <span>{k} Proximity Weight</span>
                  <span className="text-brand-primary">{weights[k]}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  className="w-full accent-brand-primary"
                  value={weights[k]}
                  onChange={e => updateWeight(k, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel: Telemetry and broker logs */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* DISASTER OVERRIDE */}
        <div className="bg-brand-error/5 border border-brand-error/25 p-5 rounded-[20px] shadow-sm flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <Flame className="w-5 h-5 text-brand-error animate-pulse" />
            <div>
              <h3 className="text-xs font-extrabold text-brand-dark">Global Disaster Bypass</h3>
              <span className="text-[9px] text-brand-muted block mt-0.5">+40 Urgent relief boost</span>
            </div>
          </div>
          <button
            onClick={() => {
              setDisasterMode(!disasterMode);
              triggerEvent('gateway', `Super Admin toggled Disaster bypass: ${!disasterMode ? 'ON' : 'OFF'}`, 'success');
            }}
            className={`w-9 h-5 rounded-full transition relative ${disasterMode ? 'bg-brand-error' : 'bg-slate-300'}`}
          >
            <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-[3px] transition-all ${disasterMode ? 'left-5' : 'left-[3px]'}`} />
          </button>
        </div>

        {/* METRICS */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5">
            System Telemetry SLA
          </h3>
          <div className="flex flex-col gap-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-brand-dark mb-1">
                <span>Vector Embeddings speed</span>
                <span className="text-brand-primary font-bold">1.2ms</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-brand-primary" style={{ width: '45%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-semibold text-brand-dark mb-1">
                <span>Tag accuracy rating</span>
                <span className="text-brand-primary font-bold">99.4%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-brand-primary" style={{ width: '99%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* BROKER LOGS */}
        <div className="bg-brand-dark border border-slate-800 p-5 rounded-[20px] shadow-premium-hover flex flex-col gap-3.5 h-[340px] overflow-hidden text-slate-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 shrink-0">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-brand-primary animate-pulse" /> Telemetry broker streams
            </span>
          </div>

          <div className="flex-1 overflow-y-auto font-mono text-[9px] leading-relaxed flex flex-col gap-2 pr-1">
            {eventLogs.slice(-20).map((log, idx) => (
              <div key={idx} className="flex gap-1.5 items-start">
                <span className="text-slate-500 shrink-0">[{log.time}]</span>
                <span 
                  className="font-bold shrink-0 uppercase"
                  style={{ color: SERVICE_COLORS[log.service] || '#64748B' }}
                >
                  {log.service}:
                </span>
                <span className="text-slate-200">{log.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
