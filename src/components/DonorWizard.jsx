import React, { useState } from 'react';
import { Gift, ArrowRight, Upload, Sparkles, Check, QrCode, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

const MOCK_DONATION_PHOTOS = [
  { id: 'books', name: 'Textbooks & Storybooks', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&auto=format&fit=crop&q=60', cat: 'Books', estCarbon: '12.4', value: '₹1,500' },
  { id: 'clothes', name: 'Winter Jackets Bundle', url: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=200&auto=format&fit=crop&q=60', cat: 'Clothing', estCarbon: '36.2', value: '₹2,800' },
  { id: 'laptop', name: 'Working Lenovo Laptop', url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&auto=format&fit=crop&q=60', cat: 'Electronics', estCarbon: '65.0', value: '₹12,000' },
  { id: 'utensils', name: 'Stainless Steel Utensils', url: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=200&auto=format&fit=crop&q=60', cat: 'Kitchen', estCarbon: '8.5', value: '₹800' }
];

export default function DonorWizard({
  wizardStep,
  setWizardStep,
  donorName,
  setDonorName,
  donorPhone,
  setDonorPhone,
  donorPlace,
  setDonorPlace,
  donorAddress,
  setDonorAddress,
  selectedMockPhoto,
  isAiClassifying,
  wizardCategory,
  setWizardCategory,
  wizardDesc,
  setWizardDesc,
  wizardQty,
  setWizardQty,
  wizardCond,
  setWizardCond,
  wizardSelectedNgo,
  setWizardSelectedNgo,
  calculateMatchScore,
  runImageClassification,
  submitWizardDonation,
  closeWizard,
  lastGeneratedDonation,
  INITIAL_NGOS
}) {
  return (
    <div className="max-w-3xl mx-auto w-full bg-white border border-brand-border p-8 rounded-[20px] shadow-premium flex flex-col gap-8">
      {/* Steps Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border pb-6">
        <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2">
          <Gift className="w-5 h-5 text-brand-primary" /> Donation Setup (Registration-Free)
        </h2>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5, 6].map(s => (
            <div
              key={s}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold transition-all ${
                wizardStep === s
                  ? 'bg-brand-primary text-white scale-110 shadow-sm'
                  : wizardStep > s
                  ? 'bg-brand-primary/10 text-brand-primary font-bold'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Donor Profile Contact */}
      {wizardStep === 1 && (
        <div className="flex flex-col gap-5 max-w-md mx-auto w-full fade-in">
          <div>
            <h3 className="text-sm font-extrabold text-brand-dark mb-1">Donor Contact Details</h3>
            <p className="text-[11px] text-brand-muted leading-relaxed">
              Provide your details to securely generate and recover your digital Donation Passport in the future.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-brand-muted uppercase">Full Name</label>
            <input
              type="text"
              className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
              value={donorName}
              onChange={e => setDonorName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-brand-muted uppercase">Mobile Number (OTP updates)</label>
            <input
              type="text"
              className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
              value={donorPhone}
              onChange={e => setDonorPhone(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">City / Region</label>
              <input
                type="text"
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                value={donorPlace}
                onChange={e => setDonorPlace(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">House Address</label>
              <input
                type="text"
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                value={donorAddress}
                onChange={e => setDonorAddress(e.target.value)}
              />
            </div>
          </div>
          <button
            onClick={() => setWizardStep(2)}
            className="w-full bg-brand-primary text-white text-xs font-bold py-3 rounded-xl hover:bg-green-600 transition flex items-center justify-center gap-2 mt-4 shadow-primary-glow animate-pulse"
          >
            Proceed to Upload Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Item Image Selection */}
      {wizardStep === 2 && !isAiClassifying && (
        <div className="flex flex-col gap-6 fade-in">
          <div>
            <h3 className="text-sm font-extrabold text-brand-dark mb-1">Select Item Photo</h3>
            <p className="text-[11px] text-brand-muted leading-relaxed">
              Select one of the mock items below to simulate Gemini computer vision classification.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {MOCK_DONATION_PHOTOS.map(p => (
              <button
                key={p.id}
                onClick={() => runImageClassification(p)}
                className="group border border-brand-border bg-white p-3 rounded-xl hover:border-brand-primary hover:scale-[1.02] hover:shadow-sm transition flex flex-col gap-2.5 text-center"
              >
                <div className="h-28 rounded-lg overflow-hidden w-full relative">
                  <img src={p.url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-200" />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-brand-dark leading-tight">{p.name}</h4>
                  <span className="text-[9px] text-brand-muted block mt-0.5">{p.cat}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="border border-dashed border-brand-border bg-brand-light/30 rounded-xl p-10 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-light text-brand-muted flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-brand-dark">Drag and drop file here</div>
              <p className="text-[9px] text-brand-muted mt-0.5">Supports high-res PNG, JPEG</p>
            </div>
            <button
              onClick={() => runImageClassification(MOCK_DONATION_PHOTOS[0])}
              className="bg-brand-primary text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-green-600 transition shadow-primary-glow flex items-center gap-2"
            >
              <Upload className="w-4 h-4" /> Upload Now (Select Books)
            </button>
          </div>
        </div>
      )}

      {/* Step 2 (Sub): AI Scanning Loader */}
      {wizardStep === 2 && isAiClassifying && (
        <div className="flex flex-col items-center justify-center gap-6 py-12 fade-in">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-brand-primary animate-spin"></div>
            <Sparkles className="w-6 h-6 text-brand-primary animate-pulse" />
          </div>
          <div className="text-center">
            <h3 className="text-sm font-bold text-brand-dark">AI Computer Vision Scanning...</h3>
            <p className="text-[10px] text-brand-muted mt-1 max-w-xs">
              Extracting semantic vectors, evaluating condition indices, and computing carbon reduction potential.
            </p>
          </div>
        </div>
      )}

      {/* Step 3: AI Details & NGO Recommendation */}
      {wizardStep === 3 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 fade-in">
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-sm font-extrabold text-brand-dark mb-1">AI Classification Result</h3>
              <p className="text-[11px] text-brand-muted leading-relaxed">
                Gemini embeddings successfully classified the items. You can refine description tags below.
              </p>
            </div>
            
            <div className="bg-brand-light border border-brand-border p-3.5 rounded-xl flex gap-3.5 items-center">
              {selectedMockPhoto && (
                <img src={selectedMockPhoto.url} alt="selected" className="w-14 h-14 object-cover rounded-lg border" />
              )}
              <div>
                <span className="text-[8px] font-bold text-brand-primary uppercase">Gemini Scanner v2</span>
                <h4 className="text-xs font-bold text-brand-dark">{selectedMockPhoto?.name}</h4>
                <span className="text-[9px] text-brand-muted block mt-0.5">Est Value: {selectedMockPhoto?.value}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-brand-muted uppercase">Description Tags</label>
              <textarea
                className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                rows="3"
                value={wizardDesc}
                onChange={e => setWizardDesc(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-brand-muted uppercase">Item Count</label>
                <input
                  type="number"
                  className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                  value={wizardQty}
                  onChange={e => setWizardQty(parseInt(e.target.value) || 1)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-brand-muted uppercase">Condition</label>
                <select
                  className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
                  value={wizardCond}
                  onChange={e => setWizardCond(e.target.value)}
                >
                  <option value="Like New">Like New (Mint)</option>
                  <option value="Good">Good (Reusable)</option>
                  <option value="Fair">Fair (Needs Clean)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="border border-brand-border rounded-xl p-5 flex flex-col gap-3.5">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-bold text-brand-dark uppercase tracking-wider">NGO Recommendations</h4>
                <span className="text-[8px] bg-brand-primary/10 text-brand-primary font-bold px-2 py-0.5 rounded">Vector Sorted</span>
              </div>
              
              <div className="flex flex-col gap-2.5">
                {INITIAL_NGOS.map(ngo => {
                  const score = calculateMatchScore(ngo);
                  const isSelected = wizardSelectedNgo === ngo.id;
                  return (
                    <button
                      key={ngo.id}
                      onClick={() => setWizardSelectedNgo(ngo.id)}
                      className={`w-full text-left p-3 border rounded-xl flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-brand-primary bg-brand-primary/5 shadow-sm'
                          : 'border-brand-border hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-brand-primary">
                          {ngo.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold text-brand-dark">{ngo.name}</h4>
                          <span className="text-[9px] text-brand-muted">{ngo.category}</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-extrabold text-brand-primary">{score}% Score</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => setWizardStep(4)}
              className="w-full bg-brand-primary text-white text-xs font-bold py-3 rounded-xl hover:bg-green-600 transition flex items-center justify-center gap-2 shadow-primary-glow"
            >
              Configure Pickup <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Schedule Pickup */}
      {wizardStep === 4 && (
        <div className="max-w-md mx-auto w-full flex flex-col gap-6 fade-in">
          <div>
            <h3 className="text-sm font-extrabold text-brand-dark mb-1">Doorstep Pickup Schedule</h3>
            <p className="text-[11px] text-brand-muted leading-relaxed">
              Confirm your collection coordinates and select a slot for doorstep pickup.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-brand-muted uppercase">Pincode / Place</label>
            <input
              type="text"
              className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
              value={donorPlace}
              onChange={e => setDonorPlace(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-brand-muted uppercase">Collection Address</label>
            <input
              type="text"
              className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary"
              value={donorAddress}
              onChange={e => setDonorAddress(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-brand-muted uppercase">Select Calendar Slot</label>
            <div className="grid grid-cols-3 gap-2.5 mt-1.5">
              {[
                { day: 'Mon Jun 16', time: 'Morning' },
                { day: 'Mon Jun 16', time: 'Afternoon' },
                { day: 'Tue Jun 17', time: 'Morning' }
              ].map((slot, sidx) => (
                <button
                  key={sidx}
                  onClick={() => {}}
                  className={`border p-3 rounded-xl text-center flex flex-col gap-0.5 transition ${
                    sidx === 0
                      ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-bold'
                      : 'border-brand-border hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className="text-[10px] block">{slot.day}</span>
                  <span className="text-[9px] opacity-75">{slot.time}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={submitWizardDonation}
            className="w-full bg-brand-primary text-white text-xs font-bold py-3 rounded-xl hover:bg-green-600 transition mt-4"
          >
            Confirm & Log Donation
          </button>
        </div>
      )}

      {/* Step 6: Certificate & Passport Created */}
      {wizardStep === 6 && lastGeneratedDonation && (
        <div className="max-w-md mx-auto w-full flex flex-col gap-6 items-center text-center py-4 fade-in">
          <div className="w-12 h-12 rounded-full bg-brand-success/15 text-brand-success flex items-center justify-center text-xl animate-bounce">
            🎉
          </div>
          <div>
            <h3 className="text-base font-extrabold text-brand-dark">Donation Logged Successfully!</h3>
            <p className="text-[11px] text-brand-muted mt-1">
              We have dispatched a confirmation SMS to **{donorPhone}**. Use your ID to track progress below.
            </p>
          </div>

          {/* Printable Circular Certificate */}
          <div className="w-full border-4 border-double border-brand-primary/30 p-6 rounded-[20px] bg-white shadow-lg flex flex-col gap-4 relative">
            <div className="absolute top-2 right-2 text-brand-primary/10">
              <Award className="w-12 h-12" />
            </div>
            
            <div className="text-[8px] font-extrabold tracking-widest text-brand-primary uppercase">
              Circular Economy Passport
            </div>
            
            <div>
              <h4 className="text-sm font-extrabold text-brand-dark">{donorName}</h4>
              <p className="text-[10px] text-brand-muted mt-0.5">
                Successfully matched **SC-{lastGeneratedDonation.id}** with {lastGeneratedDonation.recipient}.
              </p>
            </div>

            {/* QR Mock */}
            <div className="flex justify-center my-1.5">
              <div className="w-20 h-20 bg-white border border-slate-200 p-1.5 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                  <rect x="10" y="10" width="25" height="25" fill="#0F172A" />
                  <rect x="15" y="15" width="15" height="15" fill="#FFFDF7" />
                  <rect x="65" y="10" width="25" height="25" fill="#0F172A" />
                  <rect x="70" y="15" width="15" height="15" fill="#FFFDF7" />
                  <rect x="10" y="65" width="25" height="25" fill="#0F172A" />
                  <rect x="15" y="65" width="15" height="15" fill="#FFFDF7" />
                  <rect x="40" y="40" width="20" height="20" fill="#0F172A" />
                  <rect x="45" y="70" width="10" height="20" fill="#0F172A" />
                  <rect x="70" y="45" width="20" height="10" fill="#0F172A" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-brand-border pt-3.5 text-left text-[10px]">
              <div>
                <span className="text-[8px] text-brand-muted block uppercase">Tracking Passport ID</span>
                <strong className="text-brand-primary font-bold">{lastGeneratedDonation.id}</strong>
              </div>
              <div className="text-right">
                <span className="text-[8px] text-brand-muted block uppercase">Est. Carbon Saved</span>
                <strong className="text-brand-dark font-bold">{lastGeneratedDonation.carbon} kg CO₂</strong>
              </div>
            </div>
          </div>

          <button
            onClick={closeWizard}
            className="w-full bg-brand-primary text-white text-xs font-bold py-3 rounded-xl hover:bg-green-600 transition flex items-center justify-center gap-2 mt-2"
          >
            Open Logistics Tracker
          </button>
        </div>
      )}
    </div>
  );
}
