import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Calendar, Briefcase, Plus, Trophy } from 'lucide-react';

export const StudentLifeModule: React.FC = () => {
  const { clubs, formatMoney } = useApp();

  return (
    <div id="student-life-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            Vie Lycéenne (MDL &amp; CVL) &amp; Stages de Seconde
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Maison des Lycéens (MDL), Conseil de Vie Lycéenne (CVL), Association Sportive UNSS &amp; suivi des stages de découverte de Seconde.
          </p>
        </div>
      </div>

      {/* Clubs & Associations */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Clubs Lycéens &amp; Maison des Lycéens (MDL)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {clubs.map((c) => (
            <div key={c.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">
                    {c.category}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900 mt-1">{c.name}</h3>
                </div>
                <span className="text-xs font-bold text-emerald-600">{c.membersCount} adhérents</span>
              </div>

              <p className="text-xs text-slate-600">{c.description}</p>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 text-xs text-slate-700 space-y-1">
                <p>Élève Responsable / Délégué: <strong>{c.presidentName}</strong></p>
                <p>Prochain Événement: <strong>{c.nextEvent}</strong></p>
                <p>Budget Annuel MDL: <strong>{formatMoney(c.annualBudget)}</strong></p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Internships & Partnerships */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-indigo-600" /> Conventions &amp; Stages de Découverte (Classe de Seconde)
        </h2>

        <div className="space-y-2 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
            <div>
              <span className="font-bold text-slate-900 block">Stage de Découverte (2 semaines Juin) - Cabinet d'Architecture</span>
              <span className="text-slate-500">Atelier Architech • Convention signée par le Proviseur</span>
            </div>
            <span className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[11px]">
              Générer Convention PDF
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
            <div>
              <span className="font-bold text-slate-900 block">Stage de Découverte - Laboratoire de Recherche en Chimie</span>
              <span className="text-slate-500">Institut CNRS Sciences • Convention en attente de visa</span>
            </div>
            <span className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[11px]">
              Générer Convention PDF
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
