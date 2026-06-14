import React, { useState } from 'react';
import { Check, Users, Gift, Trash, ShieldAlert, Award, QrCode } from 'lucide-react';

export default function NgoDashboard({
  donations,
  saveDonations,
  ngoNeeds,
  setNgoNeeds,
  ngoInventory,
  setNgoInventory,
  ngoDisasters,
  setNgoDisasters,
  verifyDeliveryQR,
  triggerEvent,
  eventLogs
}) {
  const [newDisasterName, setNewDisasterName] = useState('');
  const [newDisasterTarget, setNewDisasterTarget] = useState('');

  // Story publishing states
  const [storyTitle, setStoryTitle] = useState('');
  const [storyText, setStoryText] = useState('');

  const handleToggleNeed = item => {
    const list = ngoNeeds.includes(item) ? ngoNeeds.filter(x => x !== item) : [...ngoNeeds, item];
    setNgoNeeds(list);
    triggerEvent('recommendation', `NGO updated urgent need list: [${list.join(', ')}]`, 'info');
  };

  const handleCreateDisaster = () => {
    if (!newDisasterName || !newDisasterTarget) return;
    const campaign = {
      id: Date.now(),
      name: newDisasterName,
      status: 'Active',
      target: newDisasterTarget
    };
    setNgoDisasters([...ngoDisasters, campaign]);
    setNewDisasterName('');
    setNewDisasterTarget('');
    triggerEvent('recommendation', `NGO launched relief campaign: ${newDisasterName}`, 'success');
  };

  const pendingDonations = donations.filter(
    d => d.recipient.includes('Vikas') && d.status === 'Matching'
  );
  const enRouteDonations = donations.filter(
    d => d.recipient.includes('Vikas') && d.status === 'En Route'
  );

  const updateDonationStatus = (id, status) => {
    const updated = donations.map(d => (d.id === id ? { ...d, status } : d));
    saveDonations(updated);
    triggerEvent('donation', `Donation ${id} status updated to ${status}.`, 'success');
  };

  const publishStory = () => {
    if (!storyTitle || !storyText) return;
    triggerEvent('analytics', `NGO published impact story: "${storyTitle}"`, 'success');
    alert('Impact story published to public challenges successfully!');
    setStoryTitle('');
    setStoryText('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT COLUMN: Operations & Ledgers */}
      <div className="lg:col-span-8 flex flex-col gap-8">
        
        {/* STATS DECK */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm">
            <span className="text-[9px] text-brand-muted uppercase font-bold block">Active Matches</span>
            <div className="text-2xl font-bold font-heading text-brand-primary mt-1">{pendingDonations.length} Pending</div>
          </div>
          <div className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm">
            <span className="text-[9px] text-brand-muted uppercase font-bold block">En Route Packages</span>
            <div className="text-2xl font-bold font-heading text-brand-secondary mt-1">{enRouteDonations.length} Active</div>
          </div>
          <div className="bg-white border border-brand-border p-5 rounded-[20px] shadow-sm">
            <span className="text-[9px] text-brand-muted uppercase font-bold block">Stored Inventory</span>
            <div className="text-2xl font-bold font-heading text-brand-dark mt-1">
              {ngoInventory.reduce((acc, i) => acc + i.qty, 0)} units
            </div>
          </div>
        </div>

        {/* PENDING APPROVALS */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-4">
            <h3 className="text-sm font-extrabold text-brand-dark">Pending Match Approvals</h3>
            <span className="px-2.5 py-0.5 text-[9px] bg-brand-warning/10 text-brand-warning font-extrabold rounded-full">
              Action Required
            </span>
          </div>

          <div className="flex flex-col gap-3.5">
            {pendingDonations.map(don => (
              <div key={don.id} className="border border-brand-border bg-brand-light/30 p-4 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-brand-dark">{don.items}</h4>
                  <p className="text-[10px] text-brand-muted mt-0.5">Donor: {don.name} · Phone: {don.phone}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => updateDonationStatus(don.id, 'En Route')}
                    className="bg-brand-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-green-600 transition"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateDonationStatus(don.id, 'Rejected')}
                    className="bg-brand-error/10 hover:bg-brand-error/15 text-brand-error text-[10px] font-bold px-3 py-1.5 rounded-lg transition"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
            {pendingDonations.length === 0 && (
              <p className="text-center py-6 text-brand-muted text-[11px]">No pending matches waiting for validation.</p>
            )}
          </div>
        </div>

        {/* INCOMING SHIPMENTS */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-4">
            <h3 className="text-sm font-extrabold text-brand-dark">Incoming Deliveries</h3>
            <span className="px-2.5 py-0.5 text-[9px] bg-brand-secondary/10 text-brand-secondary font-extrabold rounded-full">
              In Transit
            </span>
          </div>

          <div className="flex flex-col gap-3.5">
            {enRouteDonations.map(don => (
              <div key={don.id} className="border border-brand-border p-4 rounded-xl flex justify-between items-center bg-white text-xs">
                <div>
                  <h4 className="font-bold text-brand-dark">{don.items}</h4>
                  <p className="text-[10px] text-brand-muted mt-0.5">Reference ID: {don.id} · Driver: Suresh Kumar</p>
                </div>
                <button
                  onClick={() => verifyDeliveryQR(don.id)}
                  className="bg-white border border-brand-border hover:bg-brand-light text-brand-dark text-[10px] font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shrink-0 transition"
                >
                  <QrCode className="w-3.5 h-3.5 text-brand-primary" /> Verify QR
                </button>
              </div>
            ))}
            {enRouteDonations.length === 0 && (
              <p className="text-center py-6 text-brand-muted text-[11px]">No incoming shipments scheduled at the moment.</p>
            )}
          </div>
        </div>

        {/* INVENTORY TABLE */}
        <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-4 mb-4">
            Warehouse Inventory Ledger
          </h3>
          <div className="border border-brand-border rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-light border-b border-brand-border text-[9px] font-bold text-brand-muted uppercase">
                  <th className="p-3">Item Description</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Receipt Ledger</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {ngoInventory.map((inv, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-semibold text-brand-dark">{inv.item}</td>
                    <td className="p-3">{inv.qty} items</td>
                    <td className="p-3 text-brand-muted">{inv.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Controls & Publisher */}
      <div className="lg:col-span-4 flex flex-col gap-8">
        
        {/* NEEDS CONFIG */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5">
            Urgency Needs Coefficient
          </h3>
          <p className="text-[10px] text-brand-muted leading-relaxed">
            Toggle item categories below to request match score prioritization loops.
          </p>
          <div className="flex flex-col gap-2.5 text-xs mt-1">
            {['Books', 'Clothing', 'Laptops', 'Blankets', 'Utensils'].map(item => {
              const checked = ngoNeeds.includes(item);
              return (
                <button
                  key={item}
                  onClick={() => handleToggleNeed(item)}
                  className="w-full flex items-center gap-3 text-left py-1"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      checked ? 'bg-brand-primary border-brand-primary text-white' : 'border-brand-border bg-white'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-semibold text-brand-dark">{item} Needed</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CAMPAIGN LAUNCHER */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5">
            Emergency relief Drives
          </h3>
          <div className="flex flex-col gap-2.5">
            {ngoDisasters.map(d => (
              <div key={d.id} className="border border-brand-border p-3 rounded-xl text-xs bg-brand-light/40">
                <div className="flex justify-between items-center">
                  <strong className="text-brand-dark">{d.name}</strong>
                  <span className="px-2 py-0.5 text-[8px] font-extrabold bg-brand-success/15 text-brand-success rounded">
                    {d.status}
                  </span>
                </div>
                <div className="text-[9px] text-brand-muted mt-1">Target Threshold: {d.target}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-brand-border pt-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Drive Title</label>
              <input
                type="text"
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                placeholder="e.g. Winter Clothes drive"
                value={newDisasterName}
                onChange={e => setNewDisasterName(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Target Goal</label>
              <input
                type="text"
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                placeholder="e.g. 150 kits"
                value={newDisasterTarget}
                onChange={e => setNewDisasterTarget(e.target.value)}
              />
            </div>
            <button
              onClick={handleCreateDisaster}
              className="w-full bg-brand-primary text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition"
            >
              Deploy Campaign
            </button>
          </div>
        </div>

        {/* STORY WRITER */}
        <div className="bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
          <h3 className="text-sm font-extrabold text-brand-dark border-b border-brand-border pb-2.5">
            Publish Before/After Story
          </h3>
          <p className="text-[10px] text-brand-muted leading-relaxed">
            Share delivery outcomes or relief updates directly on the public acts of kindness feed.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Story Heading</label>
              <input
                type="text"
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                placeholder="e.g. Distribution Completed!"
                value={storyTitle}
                onChange={e => setStoryTitle(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Content Summary</label>
              <textarea
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                rows="3"
                placeholder="Write what happened with the items..."
                value={storyText}
                onChange={e => setStoryText(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Distribution Proof Photo</label>
              <button
                onClick={() => {
                  alert('Proof photo selected! Simulation successful.');
                  triggerEvent('donation', 'NGO loaded proof photo of distribution.', 'success');
                }}
                className="w-full bg-brand-light hover:bg-slate-100 border border-brand-border text-brand-dark text-[11px] font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition"
              >
                📸 Upload Now (Proof Photo)
              </button>
            </div>
            <button
              onClick={publishStory}
              className="w-full bg-brand-primary text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition shadow-primary-glow"
            >
              Post Story
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
