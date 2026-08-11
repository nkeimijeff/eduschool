import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  GraduationCap,
  TrendingUp,
  Wallet,
  AlertTriangle,
  BookOpen,
  Building2,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
  Bot
} from 'lucide-react';

export const DashboardModule: React.FC = () => {
  const {
    students,
    teachers,
    payments,
    grades,
    auditLogs,
    formatMoney,
    setActiveModule,
    currentRole
  } = useApp();

  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalPaymentsCollected = payments
    .filter((p) => p.status === 'Payé')
    .reduce((sum, p) => sum + p.amount, 0);

  const latePaymentsCount = payments.filter((p) => p.status === 'En retard').length;
  const atRiskStudents = students.filter((s) => s.gpa < 10 || s.unjustifiedAbsences >= 5);

  const avgGpa = students.length > 0
    ? (students.reduce((acc, s) => acc + s.gpa, 0) / students.length).toFixed(1)
    : '0';

  return (
    <div id="dashboard-module-container" className="space-y-5">
      
      {/* High Density Banner Header */}
      <div className="bg-slate-900 border border-slate-800 text-white rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Session {currentRole}
            </span>
            <span className="text-xs text-slate-400 font-mono">EduGlobe ERP v2.5</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight mt-1 text-white">
            Tableau de Bord du Lycée
          </h1>
          <p className="text-slate-400 text-xs mt-0.5 max-w-xl">
            Vue d'ensemble en temps réel des effectifs, notes du Bac, demi-pension, internat et vie scolaire.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="dash-quick-ai-btn"
            onClick={() => setActiveModule('aiPredictive')}
            className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5" />
            Lancer Audit IA Décrochage
          </button>
        </div>
      </div>

      {/* KPI Cards (High Density) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Students */}
        <div id="kpi-students-card" className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Effectif Élèves</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{totalStudents}</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              +12.4% <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Inscrits Seconde, 1ère & Terminale</p>
        </div>

        {/* Total Revenue */}
        <div id="kpi-revenue-card" className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Recettes Encaissées</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{formatMoney(totalPaymentsCollected)}</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">{latePaymentsCount} paiements en attente</p>
        </div>

        {/* Average GPA */}
        <div id="kpi-gpa-card" className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Moyenne Générale</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{avgGpa} / 20</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Sur l'ensemble des formations</p>
        </div>

        {/* At Risk Alert */}
        <div id="kpi-risk-card" className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Alertes Décrochage</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{atRiskStudents.length}</span>
            <span className="text-xs font-bold text-rose-600">Attention requise</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Élèves en difficulté académique/absences</p>
        </div>

      </div>

      {/* Main Grid: At Risk Students list + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* At Risk Students List */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
            <div>
              <h2 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                Étudiants Nécessitant un Suivi Pédagogique
              </h2>
              <p className="text-[10px] text-slate-500">Filtré par moyenne &lt; 10/20 ou absences excessives</p>
            </div>
            <button
              onClick={() => setActiveModule('academic')}
              className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Voir tous les étudiants &rarr;
            </button>
          </div>

          <div className="space-y-2">
            {atRiskStudents.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-4 text-center">Aucun étudiant à risque détecté pour le moment.</p>
            ) : (
              atRiskStudents.map((st) => (
                <div
                  key={st.id}
                  className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 hover:border-slate-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={st.photoUrl}
                      alt={st.firstName}
                      className="w-8 h-8 rounded-full object-cover border border-slate-300"
                    />
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        {st.firstName} {st.lastName}
                      </h3>
                      <p className="text-[10px] text-slate-500">
                        {st.className} • {st.major}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <span className="text-xs font-bold block text-slate-800">Moyenne: {st.gpa}/20</span>
                      <span className="text-[10px] text-rose-600 font-semibold">{st.unjustifiedAbsences} absences non justif.</span>
                    </div>

                    <button
                      onClick={() => setActiveModule('aiPredictive')}
                      className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-semibold rounded transition-colors"
                    >
                      Analyse IA
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Audit Logs Sidebar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
            <h2 className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-indigo-500" />
              Journal d'Audit Système
            </h2>
            <span className="text-[10px] font-mono text-slate-400">Temps réel</span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="text-xs p-2 rounded-md bg-slate-50 border border-slate-200/70 space-y-0.5">
                <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span className="font-semibold text-slate-600">{log.user}</span>
                  <span>{log.timestamp}</span>
                </div>
                <p className="text-slate-800 text-[11px]">{log.action}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
