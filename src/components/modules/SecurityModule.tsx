import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { ShieldCheck, QrCode, Lock, FileText, Check, AlertCircle, KeyRound, Edit2, Save, Eye, EyeOff } from 'lucide-react';

export const SecurityModule: React.FC = () => {
  const { auditLogs, students, addAuditLog, rolePinCodes, updateRolePinCode } = useApp();
  const [rfidInput, setRfidInput] = useState('');
  const [scanResult, setScanResult] = useState<string | null>(null);

  // Editing PIN State
  const [editingRole, setEditingRole] = useState<UserRole | null>(null);
  const [newPinInput, setNewPinInput] = useState('');
  const [showPins, setShowPins] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  const handleSimulateScan = (e: React.FormEvent) => {
    e.preventDefault();
    const match = students.find((s) => s.rfidBadgeId.toLowerCase() === rfidInput.trim().toLowerCase());
    if (match) {
      setScanResult(`ACCÈS AUTORISÉ : ${match.firstName} ${match.lastName} (${match.className})`);
      addAuditLog(`Scan Badge RFID Valide: ${match.firstName} ${match.lastName}`);
    } else {
      setScanResult('ACCÈS REFUSÉ : Badge RFID non reconnu dans le système.');
      addAuditLog(`Alerte Sécurité: Tentative de scan badge inconnu (${rfidInput})`);
    }
    setRfidInput('');
  };

  const handleStartEditPin = (role: UserRole) => {
    setEditingRole(role);
    setNewPinInput(rolePinCodes[role]);
    setSaveSuccessMsg(null);
  };

  const handleSavePin = (role: UserRole) => {
    if (!newPinInput.trim()) return;
    updateRolePinCode(role, newPinInput.trim());
    setEditingRole(null);
    setSaveSuccessMsg(`Code PIN de sécurité pour [${role}] mis à jour avec succès !`);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const roleList: { role: UserRole; name: string; desc: string; defaultPin: string }[] = [
    { role: 'Admin', name: 'Direction & Proviseur', desc: 'Accès total administration, budgets & données', defaultPin: '1234' },
    { role: 'Enseignant', name: 'Corps Enseignant / Prof. Principal', desc: 'Saisie des devoirs, cahier de textes, notes & avis', defaultPin: '2025' },
    { role: 'Finance', name: 'Intendance & Service Financier', desc: 'Gestion scolarité, encaissement demi-pension', defaultPin: '8888' },
    { role: 'Bibliothecaire', name: 'Documentaliste CDI', desc: 'Gestion catalogue e-sidoc & prêts manuels', defaultPin: '5555' },
    { role: 'Parent', name: 'Portail Parent d\'Élève', desc: 'Consultation notes, justificatifs d\'absences', defaultPin: '0000' },
    { role: 'Etudiant', name: 'Portail Élève (Collège/Lycée)', desc: 'Consultation emplois du temps & devoirs', defaultPin: '0000' },
  ];

  return (
    <div id="security-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-indigo-600" />
            Sécurité, Badges Cantine &amp; Contrôle d'Accès Lycée
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Borne de pointage cantine / demi-pension par badge RFID, sécurité des accès du lycée &amp; registre des logs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* RFID Access Point Simulator */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <QrCode className="w-4 h-4 text-indigo-600" />
            Borne de Pointage Cantine / Portique Lycée (RFID)
          </h2>
          <p className="text-xs text-slate-500">
            Saisissez l'ID d'un badge RFID (ex: <code>RFID-8820-A</code>) pour simuler le passage d'un lycéen au self ou au portique.
          </p>

          <form onSubmit={handleSimulateScan} className="flex gap-2">
            <input
              type="text"
              value={rfidInput}
              onChange={(e) => setRfidInput(e.target.value)}
              placeholder="Code du Badge (ex: RFID-8820-A)"
              className="flex-1 p-2.5 text-xs font-mono border border-slate-300 rounded-xl bg-slate-50"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Scanner Badge
            </button>
          </form>

          {scanResult && (
            <div className={`p-3.5 rounded-xl border text-xs font-bold ${
              scanResult.includes('AUTORISÉ')
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-rose-50 border-rose-300 text-rose-800'
            }`}>
              {scanResult}
            </div>
          )}
        </div>

      {/* Codes de Sécurité & Clés d'Accès par Rôle (PIN) */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-indigo-600" />
              Codes de Sécurité (PIN) &amp; Contrôle des Rôles
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Chaque rôle possède un code de sécurité obligatoire pour basculer de session ou accéder aux informations confidentielles.
            </p>
          </div>
          <button
            onClick={() => setShowPins(!showPins)}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto"
          >
            {showPins ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showPins ? 'Masquer les PIN' : 'Afficher les PIN'}
          </button>
        </div>

        {saveSuccessMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2 animate-in fade-in">
            <Check className="w-4 h-4 text-emerald-600" /> {saveSuccessMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {roleList.map((r) => {
            const isEditing = editingRole === r.role;
            const currentPin = rolePinCodes[r.role];

            return (
              <div key={r.role} className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-2 relative">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900">{r.name}</span>
                  <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-mono font-bold rounded">
                    {r.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-tight">{r.desc}</p>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 font-medium">Code PIN:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        maxLength={10}
                        value={newPinInput}
                        onChange={(e) => setNewPinInput(e.target.value)}
                        className="w-20 px-2 py-0.5 text-xs font-mono font-bold bg-white border border-indigo-500 rounded focus:outline-none"
                      />
                    ) : (
                      <span className="text-xs font-mono font-extrabold text-slate-800 bg-white px-2 py-0.5 border border-slate-200 rounded">
                        {showPins ? currentPin : '••••'}
                      </span>
                    )}
                  </div>

                  {isEditing ? (
                    <button
                      onClick={() => handleSavePin(r.role)}
                      className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[11px] font-bold flex items-center gap-1 shadow-xs"
                    >
                      <Save className="w-3 h-3" /> Enregistrer
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartEditPin(r.role)}
                      className="px-2 py-1 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded text-[11px] font-semibold flex items-center gap-1"
                    >
                      <Edit2 className="w-3 h-3 text-slate-400" /> Modifier
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      </div>

      {/* Complete Audit Log */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900">Journal d'Audit Système Complet</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase">
              <tr>
                <th className="p-3">Horodatage</th>
                <th className="p-3">Utilisateur</th>
                <th className="p-3">Rôle</th>
                <th className="p-3">Action Enregistrée</th>
                <th className="p-3">Adresse IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="p-3 text-slate-400">{log.timestamp}</td>
                  <td className="p-3 font-bold text-slate-800">{log.user}</td>
                  <td className="p-3 text-indigo-600 font-semibold">{log.role}</td>
                  <td className="p-3 text-slate-900">{log.action}</td>
                  <td className="p-3 text-slate-400">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
