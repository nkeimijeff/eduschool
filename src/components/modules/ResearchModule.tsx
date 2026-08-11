import React from 'react';
import { useApp } from '../../context/AppContext';
import { FlaskConical, Award, FileText, Plus } from 'lucide-react';

export const ResearchModule: React.FC = () => {
  const { researchProjects, formatMoney } = useApp();

  return (
    <div id="research-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FlaskConical className="w-6 h-6 text-indigo-600" />
            Orientation Post-Bac &amp; Accompagnement Parcoursup
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Préparation aux filières sélectives (CPGE, BTS, BUT, Écoles d'Ingénieurs), ateliers d'éloquence Grand Oral &amp; salons d'orientation.
          </p>
        </div>
      </div>

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {researchProjects.map((rp) => (
          <div key={rp.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b pb-3 border-slate-100">
              <div>
                <span className="font-mono text-[10px] font-bold text-indigo-600 block">{rp.code}</span>
                <h3 className="font-bold text-sm text-slate-900">{rp.title}</h3>
              </div>
              <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded border border-emerald-200">
                {rp.status}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-700">
              <p>Professeur / Référent Orientation: <strong>{rp.leadInvestigator}</strong> ({rp.department})</p>
              <p>Dispositif &amp; Partenaires: <strong>{rp.grantProvider}</strong></p>
              <p className="text-sm font-extrabold text-slate-900">Financement Projet: {formatMoney(rp.budget)}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-between text-xs text-slate-500 font-medium">
              <span>Fiches Avenir validées</span>
              <span><strong>{rp.studentAssistantsCount}</strong> élèves accompagnés</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
