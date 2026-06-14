import React from 'react';
import { Flame, ShieldAlert, AlertTriangle, Play, HelpCircle, Activity } from 'lucide-react';
import LogisticsMap from './LogisticsMap';

export default function AdminDashboard({
  weights,
  setWeights,
  disasterMode,
  setDisasterMode,
  pendingNgos,
  setPendingNgos,
  fraudAlerts,
  setFraudAlerts,
  routeAlgorithm,
  setRouteAlgorithm,
  routingStats,
  setRoutingStats,
  triggerEvent,
  eventLogs,
  donations,
  SERVICE_COLORS
}) {
  
  const handleToggleDisasterMode = () => {
    const next = !disasterMode;
    setDisasterMode(next);
    triggerEvent('gateway', `Disaster relief mode toggled: ${next ? 'ON' : 'OFF'}. Weight coefficients updated.`, 'success');
  };

  const handleApproveNgo = id => {
    setPendingNgos(pendingNgos.filter(n => n.id !== id));
    triggerEvent('auth', `NGO credentials verified and added to circular register.`, 'success');
    alert('NGO verified successfully.');
  };

  const handleResolveAlert = id => {
    setFraudAlerts(fraudAlerts.filter(a => a.id !== id));
    triggerEvent('auth', `Audited fraud alerts index. Resolved flag.`, 'success');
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
      {/* LEFT COLUMN: Operations & Verification */}
      <div className="lg:col-span-8 flex flex-col gap-8">
        
        {/* Disaster Mode switch */}
        <div className="bg-brand-error/5 border border-brand-error/25 p-5 rounded-[20px] shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 rounded-xl bg-brand-error/10 text-brand-error flex items-center justify-center">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-brand-dark">Global Emergency Disaster Mode</h3>
              <p className="text-[10.5px] text-brand-muted mt-0.5">
                Automatically applies w1-w5 match scores shift toward relief drives (+40 boost).
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-bold text-brand-dark">{disasterMode ? 'ACTIVE' : 'INACTIVE'}</span>
            <button
              onClick={handleToggleDisasterMode}
              className={`w-11 h-6 rounded-full transition-all relative ${disasterMode ? 'bg-brand-error' : 'bg-slate-300'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${disasterMode ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        </div>

        {/* LOGISTICS MAP */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-extrabold text-brand-dark">Municipal Logistics Pathfinder</h3>
            <select
              className="bg-brand-light border border-brand-border text-[11px] font-extrabold px-3 py-1.5 rounded-lg outline-none cursor-pointer"
              value={routeAlgorithm}
              onChange={e => {
                setRouteAlgorithm(e.target.value);
                triggerEvent('logistics', `Switched routing model: ${e.target.value.toUpperCase()}`, 'info');
              }}
            >
              <option value="astar">A* Pathfinder Optimizer</option>
              <option value="dijkstra">Dijkstra standard loop</option>
              <option value="genetic">Genetic VRP clustering</option>
            </select>
          </div>
          
          <LogisticsMap routeAlgorithm={routeAlgorithm} setRoutingStats={setRoutingStats} activePickup={donations[0]} />

          {/* Logistics metrics */}
          {routingStats && (
            <div className="grid grid-cols-3 gap-4 border-t border-brand-border pt-4 mt-1 text-[10px] text-brand-muted">
              <div>
                <span className="block font-bold text-brand-dark uppercase text-[8px]">Optimize Index</span>
                <span className="text-brand-primary font-semibold block mt-0.5">{routingStats.savings}</span>
              </div>
              <div>
                <span className="block font-bold text-brand-dark uppercase text-[8px]">Scheduled Time</span>
                <span className="block mt-0.5">{routingStats.time}</span>
              </div>
              <div>
                <span className="block font-bold text-brand-dark uppercase text-[8px]">Distance Loop</span>
                <span className="block mt-0.5">{routingStats.distance}</span>
              </div>
            </div>
          )}
        </div>

        {/* NGO VERIFICATIONS */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-4">
            <h3 className="text-sm font-extrabold text-brand-dark">NGO Verification desk</h3>
            <span className="px-2.5 py-0.5 text-[9px] bg-brand-warning/10 text-brand-warning font-extrabold rounded-full">
              {pendingNgos.length} Pending Approval
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {pendingNgos.map(ngo => (
              <div key={ngo.id} className="border border-brand-border p-4 rounded-xl flex justify-between items-center bg-brand-light/20 text-xs">
                <div>
                  <h4 className="font-bold text-brand-dark">{ngo.name}</h4>
                  <p className="text-[10px] text-brand-muted mt-0.5">{ngo.category} · Coordinates: {ngo.loc}</p>
                </div>
                <button
                  onClick={() => handleApproveNgo(ngo.id)}
                  className="bg-brand-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-green-600 transition shrink-0"
                >
                  Verify NGO
                </button>
              </div>
            ))}
            {pendingNgos.length === 0 && (
              <p className="text-center py-6 text-brand-muted text-[11px]">No pending NGO verifications.</p>
            )}
          </div>
        </div>

        {/* FRAUD FLAGS */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-4">
            <h3 className="text-sm font-extrabold text-brand-dark">Spam & Duplication Audit</h3>
            <span className="px-2.5 py-0.5 text-[9px] bg-brand-error/10 text-brand-error font-extrabold rounded-full">
              {fraudAlerts.length} Flagged
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {fraudAlerts.map(alert => (
              <div key={alert.id} className="border border-brand-error/20 p-4 rounded-xl flex justify-between items-center bg-brand-error/5 text-xs">
                <div>
                  <h4 className="font-bold text-brand-dark flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-brand-error" /> {alert.type}
                  </h4>
                  <p className="text-[10px] text-brand-muted mt-1 leading-relaxed">{alert.msg}</p>
                </div>
                <button
                  onClick={() => handleResolveAlert(alert.id)}
                  className="bg-white border border-brand-border hover:bg-slate-50 text-brand-dark text-[10px] font-bold px-3.5 py-1.5 rounded-lg transition shrink-0"
                >
                  Dismiss
                </button>
              </div>
            ))}
            {fraudAlerts.length === 0 && (
              <p className="text-center py-6 text-brand-muted text-[11px]">No active security duplicate alerts flagged.</p>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: AI Tuner & Broker Logs */}
      <div className="lg:col-span-4 flex flex-col gap-8">
        
        {/* WEIGHT TUNERS */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-5">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5 flex items-center gap-2">
            AI Algorithm Weight Tuners
          </h3>
          <div className="flex flex-col gap-4">
            {Object.keys(weights).map(k => (
              <div key={k} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[10px] font-bold text-brand-dark capitalize">
                  <span>{k} proximity weight</span>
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

        {/* METRICS TELEMETRY */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5">
            AI Scoring Telemetry
          </h3>
          <div className="flex flex-col gap-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-brand-dark mb-1">
                <span>Vector search SLA</span>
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

        {/* REAL-TIME EVENT BROKER LOGS */}
        <div className="bg-brand-dark border border-slate-800 p-5 rounded-[20px] shadow-premium-hover flex flex-col gap-3.5 h-[360px] overflow-hidden text-slate-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 shrink-0">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-brand-primary animate-pulse" /> Event Broker Logs
            </span>
            <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded font-mono">Kafka / WebSockets</span>
          </div>

          <div className="flex-1 overflow-y-auto font-mono text-[9.5px] leading-relaxed flex flex-col gap-2 pr-1">
            {eventLogs.slice(-25).map((log, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <span className="text-slate-500 shrink-0">[{log.time}]</span>
                <span 
                  className="font-bold shrink-0 uppercase"
                  style={{ color: SERVICE_COLORS[log.service] || '#64748B' }}
                >
                  {log.service}:
                </span>
                <span className="text-slate-200 break-all">{log.msg}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
