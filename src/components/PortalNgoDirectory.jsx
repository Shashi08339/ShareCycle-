import React from 'react';
import { Users, Award } from 'lucide-react';

const NGOS = [
  { id: 'ngo1', name: 'Bal Vikas Kendra', category: 'Children Education', loc: 'Guntur West', rating: 4.8, beneficiaries: 1400, histAcceptance: 96, needs: ['Books', 'Toys', 'Stationery'], successStory: 'Helped 12 children re-enroll in school this term.', photo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop&q=60' },
  { id: 'ngo2', name: 'Mahila Seva Sadan', category: 'Women Empowerment', loc: 'Guntur East', rating: 4.9, beneficiaries: 850, histAcceptance: 92, needs: ['Clothing', 'Sewing machines', 'Kitchen tools'], successStory: 'Graduated 14 women from the tailors course.', photo: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=500&auto=format&fit=crop&q=60' },
  { id: 'ngo3', name: 'Asha Foundation', category: 'Food & Shelter', loc: 'Vijayawada Highway', rating: 4.6, beneficiaries: 620, histAcceptance: 88, needs: ['Blankets', 'Utensils', 'Food kits'], successStory: 'Provided hot meals to 400 families during canal overflow.', photo: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=500&auto=format&fit=crop&q=60' }
];

export default function PortalNgoDirectory({ calculateMatchScore }) {
  return (
    <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
      <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-6">
        <h2 className="text-sm font-extrabold text-brand-dark flex items-center gap-2">
          <Users className="w-5 h-5 text-brand-primary" /> Verified NGO Registry
        </h2>
        <span className="text-[9px] bg-brand-primary/10 text-brand-primary font-bold px-2 py-0.5 rounded">
          Active Network
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {NGOS.map(ngo => {
          const score = calculateMatchScore ? calculateMatchScore(ngo) : 85;
          return (
            <div key={ngo.id} className="border border-brand-border rounded-xl overflow-hidden bg-white hover:shadow-md transition flex flex-col">
              <div className="h-36 overflow-hidden relative">
                <img src={ngo.photo} alt={ngo.name} className="w-full h-full object-cover filter saturate-[0.8]" />
                <span className="absolute top-2.5 left-2.5 bg-brand-primary text-white text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  {ngo.category}
                </span>
              </div>
              <div className="p-4 flex flex-col gap-2.5 flex-1 justify-between">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-xs font-bold text-brand-dark leading-tight">{ngo.name}</h4>
                  <span className="text-[9px] text-brand-primary font-bold shrink-0">{score}% Score</span>
                </div>
                <p className="text-[11px] text-brand-muted leading-relaxed">
                  Success: <span className="text-brand-dark italic">"{ngo.successStory}"</span>
                </p>
                <div className="flex flex-wrap gap-1">
                  {ngo.needs.map((n, idx) => (
                    <span key={idx} className="text-[8px] px-2 py-0.5 border border-brand-border rounded-full text-brand-muted">
                      {n}
                    </span>
                  ))}
                </div>
                <div className="border-t border-brand-border pt-3 mt-1.5 flex justify-between text-[10px] text-brand-muted">
                  <span>★ {ngo.rating} rating</span>
                  <span>{ngo.beneficiaries} Helped</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
