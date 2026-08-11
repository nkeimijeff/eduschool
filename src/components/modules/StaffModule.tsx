import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Teacher } from '../../types';
import {
  Users,
  Plus,
  DollarSign,
  Briefcase,
  Calendar,
  Award,
  FileText,
  CheckCircle2,
  X
} from 'lucide-react';

export const StaffModule: React.FC = () => {
  const { teachers, addTeacher, formatMoney } = useApp();
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [showPaySlipModal, setShowPaySlipModal] = useState<Teacher | null>(null);

  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: 'Mathématiques & NSI',
    specialty: 'Professeur Certifié / Agrégé',
    contractType: 'Titulaire CAPES/Agrégation' as Teacher['contractType'],
    monthlySalary: 3200,
    subjects: ['Spécialité Mathématiques', 'Option Maths Expertes'],
    totalHoursPerWeek: 18,
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250'
  });

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName) return;

    addTeacher({
      ...form,
      availability: ['Lundi Matin', 'Mercredi'],
      leaveBalanceDays: 25,
      performanceScore: 90
    });

    setShowAddModal(false);
  };

  return (
    <div id="staff-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600" />
            Corps Enseignant &amp; Personnel Vie Scolaire (CPE)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Dossiers des enseignants titulaires/contractuels, professeurs principaux, conseillers d'éducation (CPE) &amp; plannings d'enseignement.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-sm transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          Nouveau Dossier Enseignant
        </button>
      </div>

      {/* Teachers Directory */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {teachers.map((tch) => (
          <div key={tch.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img src={tch.photoUrl} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-indigo-100" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{tch.firstName} {tch.lastName}</h3>
                  <span className="text-[10px] font-mono text-slate-400 block">{tch.employeeId} • {tch.contractType}</span>
                  <span className="text-xs font-medium text-indigo-600">{tch.department}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-400">Spécialité:</span>
                  <span className="font-semibold text-slate-800">{tch.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Volume Horaire:</span>
                  <span className="font-bold text-indigo-700">{tch.totalHoursPerWeek}h / sem.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Salaire Mensuel:</span>
                  <span className="font-extrabold text-slate-900">{formatMoney(tch.monthlySalary)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Score Performance:</span>
                  <span className="font-bold text-emerald-600">{tch.performanceScore} / 100</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Matières Enseignées</span>
                <div className="flex flex-wrap gap-1">
                  {tch.subjects.map((sub, idx) => (
                    <span key={idx} className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200 font-medium">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <button
                onClick={() => setShowPaySlipModal(tch)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
              >
                <FileText className="w-3.5 h-3.5" /> Fiche de Paie
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PAYSLIP MODAL */}
      {showPaySlipModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                Bulletin de Paie Mensuel (Généré par ERP)
              </h2>
              <button onClick={() => setShowPaySlipModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
              <div className="flex justify-between border-b pb-2 border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 block">{showPaySlipModal.firstName} {showPaySlipModal.lastName}</span>
                  <span className="text-[11px] text-slate-500">{showPaySlipModal.department} ({showPaySlipModal.contractType})</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-slate-400 block">{showPaySlipModal.employeeId}</span>
                  <span className="font-bold text-indigo-600">Janvier 2026</span>
                </div>
              </div>

              <div className="space-y-1.5 text-slate-700">
                <div className="flex justify-between">
                  <span>Salaire de Base Brut:</span>
                  <span className="font-semibold">{formatMoney(showPaySlipModal.monthlySalary)}</span>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Prime d'Enseignement &amp; Recherche (+10%):</span>
                  <span className="font-semibold">{formatMoney(showPaySlipModal.monthlySalary * 0.1)}</span>
                </div>
                <div className="flex justify-between text-rose-600">
                  <span>Cotisations Sociales &amp; Retraite (-22%):</span>
                  <span className="font-semibold">-{formatMoney(showPaySlipModal.monthlySalary * 0.22)}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-300 flex justify-between items-center text-sm font-extrabold text-slate-900">
                <span>Net à Payeur Avant Impôt:</span>
                <span className="text-indigo-700 text-base">{formatMoney(showPaySlipModal.monthlySalary * 0.88)}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-900 text-white font-semibold rounded-xl text-xs"
              >
                Imprimer Reçu de Paie
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD TEACHER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Créer un Dossier Enseignant</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTeacher} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Prénom *</label>
                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Nom *</label>
                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Département</label>
                <input
                  type="text"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Contrat</label>
                  <select
                    value={form.contractType}
                    onChange={(e) => setForm({ ...form, contractType: e.target.value as any })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  >
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Vacataire">Vacataire</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Salaire Mensuel (€)</label>
                  <input
                    type="number"
                    value={form.monthlySalary}
                    onChange={(e) => setForm({ ...form, monthlySalary: Number(e.target.value) })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Créer Dossier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
