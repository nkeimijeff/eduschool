import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentInvoice, ExpenseRecord } from '../../types';
import {
  Wallet,
  CreditCard,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  DollarSign,
  Smartphone,
  Printer,
  X
} from 'lucide-react';

export const FinanceModule: React.FC = () => {
  const {
    payments,
    expenses,
    markPaymentPaid,
    addPaymentInvoice,
    addExpense,
    students,
    formatMoney
  } = useApp();

  const [activeTab, setActiveTab] = useState<'invoices' | 'expenses' | 'ledger'>('invoices');
  const [showPayModal, setShowPayModal] = useState<PaymentInvoice | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<PaymentInvoice['paymentMethod']>('Carte BAncaire');

  // New Invoice Modal
  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  const [invoiceForm, setInvoiceForm] = useState({
    studentId: students[0]?.id || '',
    type: 'Restauration Scolaire (Cantine)' as PaymentInvoice['type'],
    amount: 320,
    dueDate: '2025-03-31'
  });

  const totalCollected = payments
    .filter((p) => p.status === 'Payé')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPending = payments
    .filter((p) => p.status !== 'Payé')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalExpensesAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netBalance = totalCollected - totalExpensesAmount;

  const handlePay = () => {
    if (showPayModal) {
      markPaymentPaid(showPayModal.id, selectedMethod);
      setShowPayModal(null);
    }
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find((s) => s.id === invoiceForm.studentId);
    if (!student) return;

    addPaymentInvoice({
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      className: student.className,
      type: invoiceForm.type,
      amount: Number(invoiceForm.amount),
      dueDate: invoiceForm.dueDate,
      status: 'En attente'
    });

    setShowInvoiceModal(false);
  };

  return (
    <div id="finance-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Wallet className="w-6 h-6 text-indigo-600" />
            Intendance, Cantine &amp; Internat du Lycée
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Encaissement de la demi-pension, frais d'internat, cotisations MDL, bourses régionales et dépenses d'établissement.
          </p>
        </div>

        <button
          onClick={() => setShowInvoiceModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-sm transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          Émettre une Facture
        </button>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Recettes Encaissées</span>
          <span className="text-xl font-extrabold text-emerald-600 mt-1 block">{formatMoney(totalCollected)}</span>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Créances / En Attente</span>
          <span className="text-xl font-extrabold text-amber-600 mt-1 block">{formatMoney(totalPending)}</span>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Dépenses Cumulées</span>
          <span className="text-xl font-extrabold text-rose-600 mt-1 block">{formatMoney(totalExpensesAmount)}</span>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Solde Net Établissement</span>
          <span className={`text-xl font-extrabold mt-1 block ${netBalance >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
            {formatMoney(netBalance)}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-medium text-slate-500">
        <button
          onClick={() => setActiveTab('invoices')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'invoices' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Factures &amp; Frais de Scolarité ({payments.length})
        </button>
        <button
          onClick={() => setActiveTab('expenses')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'expenses' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Registre des Dépenses ({expenses.length})
        </button>
      </div>

      {/* TAB 1: INVOICES & ONLINE PAYMENT */}
      {activeTab === 'invoices' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">N° Facture</th>
                  <th className="p-3.5">Étudiant &amp; Classe</th>
                  <th className="p-3.5">Type de Frais</th>
                  <th className="p-3.5">Montant</th>
                  <th className="p-3.5">Date Échéance</th>
                  <th className="p-3.5">Statut</th>
                  <th className="p-3.5 text-right">Action / Reçu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-slate-800">{p.invoiceNumber}</td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-900 block">{p.studentName}</span>
                      <span className="text-[10px] text-slate-500">{p.className}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                        {p.type}
                      </span>
                    </td>
                    <td className="p-3.5 font-extrabold text-slate-900">{formatMoney(p.amount)}</td>
                    <td className="p-3.5 text-slate-500 font-mono text-[11px]">{p.dueDate}</td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.status === 'Payé'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      {p.status === 'Payé' ? (
                        <button
                          onClick={() => window.print()}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 ml-auto"
                        >
                          <Printer className="w-3.5 h-3.5" /> Reçu
                        </button>
                      ) : (
                        <button
                          onClick={() => setShowPayModal(p)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-xs"
                        >
                          Payer en Ligne / Guichet
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: EXPENSES */}
      {activeTab === 'expenses' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Description Dépense</th>
                  <th className="p-3.5">Catégorie</th>
                  <th className="p-3.5">Montant</th>
                  <th className="p-3.5">Approuvé Par</th>
                  <th className="p-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.map((exp) => (
                  <tr key={exp.id}>
                    <td className="p-3.5 font-semibold text-slate-900">{exp.description}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-semibold text-[10px] border border-rose-200">
                        {exp.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-rose-600">{formatMoney(exp.amount)}</td>
                    <td className="p-3.5 text-slate-600">{exp.approvedBy}</td>
                    <td className="p-3.5 text-slate-400 font-mono text-[11px]">{exp.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ONLINE / ON-SITE PAYMENT MODAL */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                Guichet de Paiement Sécurisé
              </h2>
              <button onClick={() => setShowPayModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Facture:</span>
                <span className="font-mono font-bold text-slate-800">{showPayModal.invoiceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Étudiant:</span>
                <span className="font-bold text-slate-900">{showPayModal.studentName}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-200">
                <span className="text-slate-500 font-semibold">Montant à régler:</span>
                <span className="text-base font-extrabold text-emerald-600">{formatMoney(showPayModal.amount)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Mode de Règlement</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { method: 'Carte BAncaire', label: 'Carte Bancaire', icon: CreditCard },
                  { method: 'Mobile Money', label: 'Mobile Money', icon: Smartphone },
                  { method: 'Virement', label: 'Virement Bancaire', icon: Wallet },
                  { method: 'Espèces', label: 'Espèces / Guichet', icon: DollarSign }
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedMethod === item.method;
                  return (
                    <button
                      key={item.method}
                      type="button"
                      onClick={() => setSelectedMethod(item.method as any)}
                      className={`p-3 rounded-xl border flex items-center gap-2 font-semibold transition-all ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-emerald-600" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPayModal(null)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 text-xs font-medium"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handlePay}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Valider &amp; Générer le Reçu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EMIT INVOICE MODAL */}
      {showInvoiceModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Émettre une Facture de Scolarité</h2>
              <button onClick={() => setShowInvoiceModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Étudiant Débite</label>
                <select
                  value={invoiceForm.studentId}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, studentId: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.className})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Type de Frais</label>
                <select
                  value={invoiceForm.type}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, type: e.target.value as any })}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                >
                  <option value="Frais de Scolarité">Frais de Scolarité</option>
                  <option value="Frais d'Examen">Frais d'Examen</option>
                  <option value="Résidence/Internat">Résidence/Internat</option>
                  <option value="Bibliothèque">Bibliothèque</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Montant (€)</label>
                <input
                  type="number"
                  value={invoiceForm.amount}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, amount: Number(e.target.value) })}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 font-bold"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Générer Facture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
