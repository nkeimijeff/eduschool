import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole, Language, Currency } from '../types';
import {
  Search,
  Bell,
  Globe,
  UserCheck,
  ChevronDown,
  Lock,
  ShieldCheck,
  X,
  KeyRound,
  CheckCircle2
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    rolePinCodes,
    verifyRolePin,
    addAuditLog,
    language,
    setLanguage,
    currency,
    setCurrency,
    globalSearchQuery,
    setGlobalSearchQuery,
    students,
    activeModule
  } = useApp();

  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [pinSuccess, setPinSuccess] = useState<string | null>(null);

  const lateStudentsCount = students.filter((s) => s.paymentStatus === 'Late' || s.unjustifiedAbsences > 3).length;

  const roles: { role: UserRole; label: string; desc: string; icon: string }[] = [
    { role: 'Admin', label: 'Direction & Proviseur', desc: 'Accès total administration lycée/collège', icon: '👑' },
    { role: 'Enseignant', label: 'Portail Enseignant / Prof. Principal', desc: 'Cahier de textes & Saisie des notes', icon: '👨‍🏫' },
    { role: 'Etudiant', label: 'Portail Élève (Collège/Lycée)', desc: 'Emploi du temps, devoirs & notes Bac/DNB', icon: '🎓' },
    { role: 'Parent', label: 'Portail Parent d\'Élève', desc: 'Suivi scolaire, absences & cantine', icon: '👨‍👩‍👧' },
    { role: 'Finance', label: 'Intendance & Service Financier', desc: 'Demi-pension, internat & scolarité', icon: '💳' },
    { role: 'Bibliothecaire', label: 'Professeur Documentaliste (CDI)', desc: 'Gestion du CDI & prêts d\'ouvrages', icon: '📚' }
  ];

  const handleRoleSelect = (targetRole: UserRole) => {
    setShowRoleMenu(false);
    if (targetRole === currentRole) return;
    setPendingRole(targetRole);
    setPinInput('');
    setPinError(null);
    setPinSuccess(null);
  };

  const handleVerifyPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingRole) return;

    if (verifyRolePin(pendingRole, pinInput)) {
      setPinError(null);
      setPinSuccess(`Code validé ! Authentification réussie.`);
      setTimeout(() => {
        setCurrentRole(pendingRole);
        addAuditLog(`Changement de rôle vers [${pendingRole}] avec validation du code de sécurité.`);
        setPendingRole(null);
        setPinSuccess(null);
      }, 500);
    } else {
      setPinError('Code de sécurité incorrect. Veuillez vérifier votre code PIN.');
    }
  };

  const getModuleName = () => {
    switch (activeModule) {
      case 'dashboard': return 'Tableau de bord Général';
      case 'academic': return 'Gestion des Élèves & Classes';
      case 'pedagogy': return 'Cahier de Textes, Notes & BAC';
      case 'staff': return 'Corps Enseignant & Vie Scolaire (CPE)';
      case 'finances': return 'Scolarité, Cantine & Internat';
      case 'infrastructure': return 'Salles, Labos & Internat';
      case 'communication': return 'Portail Pronote & Messagerie';
      case 'library': return 'CDI Numérique & Manuels';
      case 'research': return 'Orientation & Parcoursup';
      case 'studentLife': return 'Vie Lycéenne (MDL & CVL)';
      case 'security': return 'Sécurité & Badges Cantine';
      case 'aiPredictive': return 'Détection Décrochage IA';
      default: return 'Direction du Lycée';
    }
  };

  return (
    <header id="main-app-header" className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-30">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <span>Accueil</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 font-semibold">{getModuleName()}</span>
      </div>

      {/* Center Global Search (Pill style) */}
      <div className="flex-1 max-w-sm mx-4 hidden md:block">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="header-global-search"
            type="text"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder="Rechercher un dossier, étudiant..."
            className="w-full bg-slate-100 border-none rounded-full py-1.5 pl-9 pr-4 text-xs focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-800 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        
        {/* Currency Switcher */}
        <div className="hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-md p-0.5 text-[11px]">
          {(['EUR', 'USD', 'XOF'] as Currency[]).map((c) => (
            <button
              key={c}
              id={`currency-btn-${c}`}
              onClick={() => setCurrency(c)}
              className={`px-2 py-0.5 rounded transition-all font-semibold ${
                currency === c ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {c === 'EUR' ? '€' : c === 'USD' ? '$' : 'FCFA'}
            </button>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-md p-0.5 text-[11px]">
          <Globe className="w-3 h-3 text-slate-400 ml-1.5 mr-0.5" />
          {(['FR', 'EN', 'ES'] as Language[]).map((lang) => (
            <button
              key={lang}
              id={`language-btn-${lang}`}
              onClick={() => setLanguage(lang)}
              className={`px-1.5 py-0.5 rounded transition-all font-semibold ${
                language === lang ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="notification-bell-btn"
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {lateStudentsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {lateStudentsCount}
              </span>
            )}
          </button>
        </div>

        {/* Profile / Role Switcher */}
        <div className="relative border-l pl-3 sm:pl-4 border-slate-200">
          <button
            id="role-switcher-toggle"
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity text-left"
          >
            <div className="text-right hidden sm:block">
              <p className="text-[11px] font-bold text-slate-900 leading-tight">Session Active</p>
              <p className="text-[10px] text-indigo-600 font-semibold">{currentRole}</p>
            </div>
            <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              {currentRole[0]}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 text-slate-800">
              <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Changer de profil</span>
                <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> Protégé par PIN
                </span>
              </div>
              {roles.map((r) => (
                <button
                  key={r.role}
                  id={`role-option-${r.role}`}
                  onClick={() => handleRoleSelect(r.role)}
                  className={`w-full text-left px-3 py-2 text-xs hover:bg-slate-50 flex items-start gap-2.5 transition-colors ${
                    currentRole === r.role ? 'bg-indigo-50/80 text-indigo-900 font-bold border-l-2 border-indigo-600' : 'text-slate-700'
                  }`}
                >
                  <span className="text-base leading-none">{r.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="truncate">{r.label}</span>
                      <span className="text-[9px] font-mono text-slate-400">PIN: {rolePinCodes[r.role]}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-normal block truncate">{r.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Role Security PIN Protection Modal */}
      {pendingRole && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5 text-slate-900">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Code de Sécurité (PIN) Requis</h3>
                  <p className="text-[11px] text-slate-500">Changement vers : <strong className="text-indigo-600">{roles.find(r => r.role === pendingRole)?.label}</strong></p>
                </div>
              </div>
              <button
                onClick={() => setPendingRole(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleVerifyPinSubmit} className="mt-4 space-y-4">
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> Authentification par Code Confidentiel
                </p>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Entrez le code PIN associé au rôle <strong>{pendingRole}</strong> pour déverrouiller cet espace.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Code PIN de Sécurité
                </label>
                <input
                  type="password"
                  maxLength={10}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Saisissez le code (ex: 1234)"
                  autoFocus
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-center text-lg font-mono tracking-widest font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none"
                />
              </div>

              {/* Demo PIN helper notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-900 space-y-0.5">
                <p className="font-bold">💡 Code par défaut configuré pour ce rôle :</p>
                <p className="font-mono text-xs font-extrabold text-indigo-800">
                  Code PIN [{pendingRole}] = {rolePinCodes[pendingRole]}
                </p>
                <p className="text-[10px] text-amber-700">Vous pouvez modifier ces codes de sécurité dans le module "Sécurité & Badges".</p>
              </div>

              {pinError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold rounded-xl flex items-center gap-2 animate-shake">
                  <span>⚠️</span> {pinError}
                </div>
              )}

              {pinSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {pinSuccess}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPendingRole(null)}
                  className="flex-1 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" /> Valider le Code
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </header>
  );
};
