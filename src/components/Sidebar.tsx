import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Users,
  Wallet,
  Building2,
  MessageSquare,
  Library,
  FlaskConical,
  Sparkles,
  ShieldCheck,
  Bot
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeModule, setActiveModule, currentRole, t } = useApp();

  const mainItems = [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard, roles: ['Admin', 'Enseignant', 'Finance'] },
    { id: 'academic', label: t('academic'), icon: GraduationCap, roles: ['Admin', 'Enseignant', 'Etudiant', 'Parent'] },
    { id: 'pedagogy', label: t('pedagogy'), icon: BookOpen, roles: ['Admin', 'Enseignant', 'Etudiant', 'Parent'] },
    { id: 'staff', label: t('staff'), icon: Users, roles: ['Admin', 'Enseignant', 'Finance'] },
    { id: 'finances', label: t('finances'), icon: Wallet, roles: ['Admin', 'Finance', 'Etudiant', 'Parent'] }
  ];

  const infraItems = [
    { id: 'infrastructure', label: t('infrastructure'), icon: Building2, roles: ['Admin', 'Etudiant', 'Enseignant'] },
    { id: 'communication', label: t('communication'), icon: MessageSquare, roles: ['Admin', 'Enseignant', 'Etudiant', 'Parent'] },
    { id: 'library', label: t('library'), icon: Library, roles: ['Admin', 'Bibliothecaire', 'Etudiant', 'Enseignant'] },
    { id: 'research', label: t('research'), icon: FlaskConical, roles: ['Admin', 'Enseignant', 'Etudiant'] },
    { id: 'studentLife', label: t('studentLife'), icon: Sparkles, roles: ['Admin', 'Etudiant'] }
  ];

  const systemItems = [
    { id: 'security', label: t('security'), icon: ShieldCheck, roles: ['Admin'] },
    { id: 'aiPredictive', label: t('aiPredictive'), icon: Bot, roles: ['Admin', 'Enseignant'] }
  ];

  const renderNavGroup = (title: string, items: typeof mainItems) => (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-slate-500 px-3 mb-1 mt-3 tracking-widest">
        {title}
      </div>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeModule === item.id;
        const isAllowedRole = item.roles.includes(currentRole);

        return (
          <button
            key={item.id}
            id={`sidebar-item-${item.id}`}
            onClick={() => setActiveModule(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              isActive
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : isAllowedRole
                ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-800/40 opacity-75'
            }`}
          >
            <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
            <span className="truncate text-left">{item.label}</span>
            {!isAllowedRole && (
              <span className="ml-auto text-[9px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded border border-slate-700">
                Vue
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <aside id="main-sidebar" className="w-64 bg-slate-900 text-slate-300 flex flex-col flex-shrink-0 border-r border-slate-800">
      
      {/* Brand Header */}
      <div className="p-4 sm:p-5 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-sm">
          E
        </div>
        <div>
          <span className="font-bold text-white tracking-tight uppercase text-xs block">
            EduGlobe ERP v2.5
          </span>
          <span className="text-[10px] text-slate-500 font-mono">Enterprise Edition</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-3 space-y-2">
        {renderNavGroup('Principal', mainItems)}
        {renderNavGroup('Infrastructure & Campus', infraItems)}
        {renderNavGroup('Système & Sécurité', systemItems)}
      </nav>

      {/* Footer Status */}
      <div className="p-3.5 border-t border-slate-800 text-[10px] flex items-center justify-between text-slate-400">
        <span className="opacity-70 font-mono">Serveur: OK</span>
        <span className="text-emerald-400 font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Online
        </span>
      </div>
    </aside>
  );
};
