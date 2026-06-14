import React, { useState } from 'react';
import { Truck, Check, MapPin, Award } from 'lucide-react';
import LogisticsMap from './LogisticsMap';

export default function VolunteerPortal({
  donations,
  saveDonations,
  triggerEvent
}) {
  const [available, setAvailable] = useState(true);

  const myTasks = donations.filter(
    d => d.status === 'En Route' || d.status === 'Matching'
  );

  const updateStatus = (id, nextStatus) => {
    const updated = donations.map(d => d.id === id ? { ...d, status: nextStatus } : d);
    saveDonations(updated);
    triggerEvent('logistics', `Driver Suresh marked SC-${id} as: ${nextStatus.toUpperCase()}`, 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left panel: Task checklists */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-4">
            <h3 className="text-sm font-extrabold text-brand-dark flex items-center gap-2">
              <Truck className="w-5 h-5 text-brand-primary" /> Active Pickup Assignments
            </h3>
            <span className="px-2.5 py-0.5 text-[9px] bg-brand-primary/10 text-brand-primary font-extrabold rounded-full">
              {myTasks.length} Assigned
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {myTasks.map(task => (
              <div key={task.id} className="border border-brand-border p-5 rounded-xl bg-brand-light/20 flex flex-col gap-4 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-extrabold text-brand-dark text-[13px]">{task.items}</h4>
                    <span className="text-[9px] text-brand-muted block mt-0.5">Reference Tracking: {task.id}</span>
                  </div>
                  <span className={`px-2 py-0.5 text-[8px] font-bold rounded ${
                    task.status === 'En Route' ? 'bg-brand-secondary/10 text-brand-secondary' : 'bg-brand-warning/10 text-brand-warning'
                  }`}>
                    {task.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[11px] text-brand-muted">
                  <div>
                    <strong className="text-brand-dark block text-[9px] uppercase">Donor Address</strong>
                    <span className="block mt-0.5">Brodipet, Guntur</span>
                  </div>
                  <div>
                    <strong className="text-brand-dark block text-[9px] uppercase">Destination NGO</strong>
                    <span className="block mt-0.5">{task.recipient}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 border-t border-brand-border pt-4 mt-1">
                  {task.status === 'Matching' ? (
                    <button
                      onClick={() => updateStatus(task.id, 'En Route')}
                      className="bg-brand-primary text-white text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-green-600 transition"
                    >
                      Accept Assignment & Start Drive
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => updateStatus(task.id, 'Collected')}
                        className="bg-white border border-brand-border text-brand-dark text-[10px] font-bold px-3.5 py-2 rounded-lg hover:bg-slate-50 transition"
                      >
                        Mark Collected
                      </button>
                      <button
                        onClick={() => updateStatus(task.id, 'Delivered')}
                        className="bg-brand-primary text-white text-[10px] font-bold px-3.5 py-2 rounded-lg hover:bg-green-600 transition"
                      >
                        Mark Delivered
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
            {myTasks.length === 0 && (
              <p className="text-center py-8 text-brand-muted">No pending shipments scheduled.</p>
            )}
          </div>
        </div>

        {/* Map Navigator */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark flex items-center gap-2">
            <MapPin className="w-5 h-5 text-brand-primary" /> Active Waypoint Navigation
          </h3>
          <LogisticsMap routeAlgorithm="astar" />
        </div>
      </div>

      {/* Right panel: Driver Info */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-sm">
              SK
            </div>
            <div>
              <h3 className="text-xs font-extrabold text-brand-dark">Suresh Kumar</h3>
              <span className="text-[9px] text-brand-muted block mt-0.5">Premium Driver Partner</span>
            </div>
          </div>

          <div className="border-t border-brand-border pt-4 flex justify-between items-center text-xs">
            <span className="font-semibold text-brand-dark">Availability Toggle</span>
            <button
              onClick={() => setAvailable(!available)}
              className={`w-10 h-5 rounded-full transition-all relative ${available ? 'bg-brand-primary' : 'bg-slate-300'}`}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-[3px] transition-all ${available ? 'left-[21px]' : 'left-[3px]'}`} />
            </button>
          </div>

          <div className="border-t border-brand-border pt-4 flex flex-col gap-3 text-xs text-brand-dark">
            <div className="flex justify-between">
              <span className="text-brand-muted">Driver rating</span>
              <strong>★ 4.9</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-muted">Completed pickups</span>
              <strong>84 deliveries</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
