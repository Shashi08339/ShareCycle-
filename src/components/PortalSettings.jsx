import React from 'react';
import { Lock } from 'lucide-react';

export default function PortalSettings({ user }) {
  return (
    <div className="max-w-md mx-auto w-full bg-white border border-brand-border p-6 rounded-[20px] shadow-sm flex flex-col gap-5">
      <h3 className="text-sm font-extrabold text-brand-dark flex items-center gap-2">
        <Lock className="w-5 h-5 text-brand-primary" /> Profile Security Configuration
      </h3>

      <div className="flex items-center gap-3.5 border-b border-brand-border pb-4">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-xs"
          style={{ background: user?.color || '#FF6B6B' }}
        >
          {user?.avatar || 'US'}
        </div>
        <div>
          <div className="text-xs font-bold text-brand-dark">{user?.name}</div>
          <span className="text-[9px] text-brand-muted block uppercase mt-0.5">
            Role: {user?.role} · active session
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[9px] font-bold text-brand-muted uppercase">Account Full Name</label>
        <input 
          type="text" 
          className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-primary" 
          defaultValue={user?.name} 
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-[9px] font-bold text-brand-muted uppercase">System Email address</label>
        <input 
          type="text" 
          className="w-full bg-brand-light border border-brand-border rounded-xl px-3 py-2 text-xs text-brand-dark outline-none opacity-60 cursor-not-allowed" 
          defaultValue={user?.email} 
          disabled 
        />
      </div>

      <button 
        onClick={() => alert('Profile credentials updated.')}
        className="w-full bg-brand-primary text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition mt-2"
      >
        Update Settings
      </button>
    </div>
  );
}
