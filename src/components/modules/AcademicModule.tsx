import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import {
  sortStudentsByMerit,
  getStudentSubjectBreakdown,
  getStudentRankInfo
} from '../../utils/academicUtils';
import {
  GraduationCap,
  Plus,
  Search,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  CreditCard,
  QrCode,
  FileText,
  UserPlus,
  Check,
  X,
  Award,
  Trophy,
  ArrowUpDown
} from 'lucide-react';

export const AcademicModule: React.FC = () => {
  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    timetable,
    attendance,
    addAttendanceRecord,
    globalSearchQuery,
    formatMoney
  } = useApp();

  const [activeTab, setActiveTab] = useState<'students' | 'timetable' | 'attendance'>('students');
  const [filterClass, setFilterClass] = useState<string>('All');
  const [selectedCycle, setSelectedCycle] = useState<'Tous' | '1er Cycle' | '2nd Cycle'>('Tous');
  const [selectedGender, setSelectedGender] = useState<'Tous' | 'M' | 'F'>('Tous');
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState<'Tous' | 'UpToDate' | 'Pending' | 'Late'>('Tous');
  const [sortByMerit, setSortByMerit] = useState<boolean>(true);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New Student Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '2008-01-01',
    address: '10 Rue de la Paix, Paris',
    gender: 'M' as 'M' | 'F',
    className: '6ème',
    major: 'Tronc Commun Collège',
    level: '6ème',
    status: 'Inscrit' as Student['status'],
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    parentName: '',
    parentContact: '',
    scholarshipStatus: 'Aucune' as Student['scholarshipStatus'],
    dormRoom: '',
    paymentStatus: 'UpToDate' as Student['paymentStatus'],
    tuitionTotal: 350000,
    tuitionPaid: 350000
  });

  // Helper cycle checks
  const isFirstCycle = (cls: string, lvl: string) => {
    return ['6ème', '5ème', '4ème', '3ème', '4e', '3e', 'Lit'].some(c => cls.includes(c) || lvl.includes(c));
  };

  const isSecondCycle = (cls: string, lvl: string) => {
    return ['2nde', '1ère', 'Terminale', '2nde A', '2nde C', '1ère A', '1ère C', '1ère D', 'Terminale A', 'Terminale C', 'Terminale D', 'Tle'].some(c => cls.includes(c) || lvl.includes(c));
  };

  // Filtered Students
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.firstName.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
      s.lastName.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
      s.matricule.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
      s.major.toLowerCase().includes(globalSearchQuery.toLowerCase());

    const matchesClass = filterClass === 'All' || s.className === filterClass;

    const matchesCycle = 
      selectedCycle === 'Tous' ||
      (selectedCycle === '1er Cycle' && isFirstCycle(s.className, s.level)) ||
      (selectedCycle === '2nd Cycle' && isSecondCycle(s.className, s.level));

    const matchesGender =
      selectedGender === 'Tous' || s.gender === selectedGender;

    const matchesPayment =
      selectedPaymentStatus === 'Tous' || s.paymentStatus === selectedPaymentStatus;

    return matchesSearch && matchesClass && matchesCycle && matchesGender && matchesPayment;
  });

  // Displayed Students sorted by Merit (GPA Descending) or Default
  const displayedStudents = sortByMerit
    ? sortStudentsByMerit(filteredStudents)
    : filteredStudents;

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName) return;

    addStudent({
      ...formData,
      gpa: 12.0,
      unjustifiedAbsences: 0,
      totalAbsences: 0
    });

    setShowAddModal(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '2004-01-01',
      address: '',
      gender: 'M',
      className: 'Terminale Général 1',
      major: 'Spécialités Maths & NSI',
      level: 'Terminale',
      status: 'Inscrit',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      parentName: '',
      parentContact: '',
      scholarshipStatus: 'Aucune',
      dormRoom: ''
    });
  };

  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div id="academic-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
            Gestion des Élèves &amp; Classes (De la 6ème à la Terminale)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Collège (6e, 5e, 4e, 3e Brevet DNB) &amp; Lycée (Seconde, 1ère, Terminale Bac), fiches d'inscription, emplois du temps et suivi Vie Scolaire.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="academic-add-student-btn"
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
          >
            <UserPlus className="w-4 h-4" />
            Nouvel Élève
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-medium text-slate-500">
        <button
          id="academic-tab-students"
          onClick={() => setActiveTab('students')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'students' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Dossiers Étudiants ({students.length})
        </button>
        <button
          id="academic-tab-timetable"
          onClick={() => setActiveTab('timetable')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'timetable' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Emplois du Temps
        </button>
        <button
          id="academic-tab-attendance"
          onClick={() => setActiveTab('attendance')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'attendance' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Feuille de Présence &amp; Absences
        </button>
      </div>

      {/* TAB 1: STUDENTS DIRECTORY */}
      {activeTab === 'students' && (
        <div className="space-y-4">
          
          {/* Structure des Niveaux, Effectifs & Horaires Officiels Card */}
          <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-2xl p-4 shadow-md border border-indigo-800/60 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-indigo-700/50 pb-2.5">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-300 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                  Structure des Cycles, Effectifs Rentrée &amp; Organisation des Évaluations
                </h2>
                <p className="text-[11px] text-slate-300 mt-0.5">Premier Cycle (6e ➔ 3e) &amp; Second Cycle (2nde ➔ Terminale A, C, D)</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-amber-500/20 text-amber-200 px-2.5 py-1 rounded-lg font-bold border border-amber-400/30">
                  ⏰ Cours ➔ 15h30 (Mercredi: 13h30)
                </span>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-200 px-2.5 py-1 rounded-lg font-bold border border-indigo-400/30">
                  ☕ Pauses: 10h-10h15 &amp; 13h-13h30
                </span>
              </div>
            </div>

            {/* 4 Cards: 1er Cycle Effectifs, 2nd Cycle Effectifs, Horaires/Pauses, Trimestres & Évaluations */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              
              {/* Card 1: Premier Cycle Effectifs & Matières */}
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 block text-xs">🏫 Premier Cycle (6e, 5e, 4e, 3e)</span>
                  <span className="bg-amber-500/30 text-amber-200 text-[10px] px-2 py-0.5 rounded font-extrabold">185 Élèves</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  • <strong>6ème &amp; 5ème :</strong> Mathématiques, EPS, TM, Histoire-Géo, Langue &amp; Culture Générale, Physique, Orthographe, Rédaction, Dictée, Anglais.
                  <br />
                  • <strong>4ème &amp; 3ème :</strong> Mêmes matières + <strong>LV2 au choix</strong> (Allemand, Espagnol, Arabe, Chinois).
                </p>
                <div className="pt-1 text-[10px] text-amber-200/80 font-medium border-t border-white/10">
                  Effectifs: 6e (42), 5e (45), 4e (46), 3e (52)
                </div>
              </div>

              {/* Card 2: Second Cycle Effectifs & Matières */}
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-purple-300 block text-xs">🏛️ Second Cycle (2nde, 1ère, Terminale)</span>
                  <span className="bg-purple-500/30 text-purple-200 text-[10px] px-2 py-0.5 rounded font-extrabold">215 Élèves</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  • <strong>Série A (2nde A, 1ère A, Tle A) :</strong> Philosophie, Langue Vivante (LV2), Histoire-Géo, Littérature, Langue Française, Maths, EPS, TM.
                  <br />
                  • <strong>Séries C &amp; D (2nde C, 1ère C/D, Tle C/D) :</strong> Maths, Physique-Chimie, EPS, Histoire-Géo, Anglais, Dissertation, Langue Française, TM.
                </p>
                <div className="pt-1 text-[10px] text-purple-200/80 font-medium border-t border-white/10">
                  Effectifs: 2nde (65), 1ère (75), Terminale (75)
                </div>
              </div>

              {/* Card 3: Horaires & Pauses */}
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1.5">
                <span className="font-bold text-sky-300 block text-xs">⏰ Horaires de Cours &amp; Pauses</span>
                <p className="text-[11px] text-slate-300 leading-snug">
                  • <strong>Lundi, Mardi, Jeudi, Vendredi :</strong>
                  <br />
                  &nbsp;&nbsp;- Cours: 08h00 ➔ 10h00
                  <br />
                  &nbsp;&nbsp;- <strong>☕ 1ère Pause: 10h00 ➔ 10h15 (15 min)</strong>
                  <br />
                  &nbsp;&nbsp;- Cours: 10h15 ➔ 13h00
                  <br />
                  &nbsp;&nbsp;- <strong>🍽️ 2ème Pause: 13h00 ➔ 13h30 (30 min)</strong>
                  <br />
                  &nbsp;&nbsp;- Cours: 13h30 ➔ 15h30 (Fin de journée)
                  <br />
                  • <strong>Mercredi :</strong> Fin des cours à <strong>13h30</strong> (1 Pause 10h-10h15).
                </p>
              </div>

              {/* Card 4: Trimestres & Évaluations */}
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1.5">
                <span className="font-bold text-emerald-300 block text-xs">📝 Trimestres &amp; Évaluations Séquentielles</span>
                <p className="text-[11px] text-slate-300 leading-snug">
                  • <strong>Trimestre 1 :</strong> Évaluations Séquence 1 &amp; Séquence 2 + Composition T1
                  <br />
                  • <strong>Trimestre 2 :</strong> Évaluations Séquence 3 &amp; Séquence 4 + Compositions &amp; Brevet/Bac Blanc
                  <br />
                  • <strong>Trimestre 3 :</strong> Évaluations Séquence 5 &amp; Séquence 6 + Examens Officiels (DNB &amp; Bac)
                </p>
                <div className="pt-1 text-[10px] text-emerald-200/80 font-medium border-t border-white/10">
                  Bulletin Trimestriel délivré à chaque fin de Trimestre.
                </div>
              </div>

            </div>
          </div>

          {/* Cycle & Class Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs">
            {/* Cycle Selector */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700 text-[11px] uppercase tracking-wider">Cycle :</span>
              <button
                onClick={() => setSelectedCycle('Tous')}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  selectedCycle === 'Tous' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                🎓 Tous les Cycles (400 Élèves)
              </button>
              <button
                onClick={() => setSelectedCycle('1er Cycle')}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  selectedCycle === '1er Cycle' ? 'bg-amber-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                🏫 Premier Cycle (Collège 6e-3e • 185)
              </button>
              <button
                onClick={() => setSelectedCycle('2nd Cycle')}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  selectedCycle === '2nd Cycle' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                🏛️ Second Cycle (Lycée 2nde-Tle • 215)
              </button>
            </div>

            {/* Class & Gender Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-500 text-[11px]">Classe :</span>
                {['All', '6ème', '5ème', '4ème', '4ème Lit', '3ème', '3ème Lit', '2nde A', '2nde C', '1ère A', '1ère C', '1ère D', 'Terminale A', 'Terminale C', 'Terminale D'].map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setFilterClass(cls)}
                    className={`px-2 py-0.5 rounded-md font-medium text-[10px] transition-all ${
                      filterClass === cls ? 'bg-slate-800 text-white font-bold' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cls === 'All' ? 'Toutes' : cls}
                  </button>
                ))}
              </div>

              {/* Sexe Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-600 text-[10px] px-1 uppercase tracking-wider">Sexe :</span>
                <button
                  onClick={() => setSelectedGender('Tous')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedGender === 'Tous' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Tous
                </button>
                <button
                  onClick={() => setSelectedGender('M')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedGender === 'M' ? 'bg-blue-600 text-white shadow-2xs' : 'text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  ♂️ Garçons
                </button>
                <button
                  onClick={() => setSelectedGender('F')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedGender === 'F' ? 'bg-pink-600 text-white shadow-2xs' : 'text-pink-700 hover:bg-pink-50'
                  }`}
                >
                  ♀️ Filles
                </button>
              </div>

              {/* Pension / Payment Status Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-600 text-[10px] px-1 uppercase tracking-wider">Pension :</span>
                <button
                  onClick={() => setSelectedPaymentStatus('Tous')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedPaymentStatus === 'Tous' ? 'bg-slate-800 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Tous
                </button>
                <button
                  onClick={() => setSelectedPaymentStatus('UpToDate')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedPaymentStatus === 'UpToDate' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  🟢 Payé (100%)
                </button>
                <button
                  onClick={() => setSelectedPaymentStatus('Pending')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedPaymentStatus === 'Pending' ? 'bg-amber-600 text-white shadow-2xs' : 'text-amber-700 hover:bg-amber-50'
                  }`}
                >
                  🟠 Avance versée
                </button>
                <button
                  onClick={() => setSelectedPaymentStatus('Late')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedPaymentStatus === 'Late' ? 'bg-rose-600 text-white shadow-2xs' : 'text-rose-700 hover:bg-rose-50'
                  }`}
                >
                  🔴 Non payé
                </button>
              </div>
            </div>
          </div>

          {/* Quick Summary Cards for Pension Payments */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setSelectedPaymentStatus(selectedPaymentStatus === 'UpToDate' ? 'Tous' : 'UpToDate')}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedPaymentStatus === 'UpToDate' ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500' : 'bg-white border-slate-200/80 hover:bg-emerald-50/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Pension Payée Intégralement</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <div className="text-lg font-extrabold text-emerald-900 mt-1">
                {students.filter(s => s.paymentStatus === 'UpToDate').length} Élèves
              </div>
              <span className="text-[10px] text-emerald-700 font-medium">100% de la pension scolaire réglée</span>
            </button>

            <button
              onClick={() => setSelectedPaymentStatus(selectedPaymentStatus === 'Pending' ? 'Tous' : 'Pending')}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedPaymentStatus === 'Pending' ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-500' : 'bg-white border-slate-200/80 hover:bg-amber-50/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Avance Effectuée (Acompte)</span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              </div>
              <div className="text-lg font-extrabold text-amber-900 mt-1">
                {students.filter(s => s.paymentStatus === 'Pending').length} Élèves
              </div>
              <span className="text-[10px] text-amber-700 font-medium">Paiement partiel / 1ère tranche versée</span>
            </button>

            <button
              onClick={() => setSelectedPaymentStatus(selectedPaymentStatus === 'Late' ? 'Tous' : 'Late')}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedPaymentStatus === 'Late' ? 'bg-rose-50 border-rose-300 ring-2 ring-rose-500' : 'bg-white border-slate-200/80 hover:bg-rose-50/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">Non Payé / En Retard</span>
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              </div>
              <div className="text-lg font-extrabold text-rose-900 mt-1">
                {students.filter(s => s.paymentStatus === 'Late').length} Élèves
              </div>
              <span className="text-[10px] text-rose-700 font-medium">Aucun versement enregistré</span>
            </button>
          </div>

          {/* Students Table */}
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-3.5">Matricule &amp; Nom</th>
                    <th className="p-3.5">Sexe</th>
                    <th className="p-3.5">Classe &amp; Filière</th>
                    <th className="p-3.5">Bourse / Logement</th>
                    <th className="p-3.5">Moyenne (GPA)</th>
                    <th className="p-3.5">Absences</th>
                    <th className="p-3.5">Statut Paiement</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={st.photoUrl}
                            alt={st.firstName}
                            className="w-9 h-9 rounded-full object-cover border border-slate-300 shadow-2xs"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">{st.firstName} {st.lastName}</span>
                              {st.gender === 'M' ? (
                                <span className="text-[10px] text-blue-600 font-extrabold" title="Garçon">♂</span>
                              ) : (
                                <span className="text-[10px] text-pink-600 font-extrabold" title="Fille">♀</span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono block">{st.matricule}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        {st.gender === 'M' ? (
                          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 border border-blue-200 text-[10px] px-2 py-0.5 rounded-md font-bold">
                            ♂️ Garçon
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-pink-50 text-pink-800 border border-pink-200 text-[10px] px-2 py-0.5 rounded-md font-bold">
                            ♀️ Fille
                          </span>
                        )}
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold text-slate-800 block">{st.className}</span>
                        <span className="text-[11px] text-slate-500">{st.major} ({st.level})</span>
                      </td>

                      <td className="p-3.5">
                        <span className="text-[11px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200 block w-fit font-medium">
                          {st.scholarshipStatus || 'Aucune'}
                        </span>
                        {st.dormRoom && (
                          <span className="text-[10px] text-slate-500 mt-0.5 block">{st.dormRoom}</span>
                        )}
                      </td>

                      <td className="p-3.5">
                        <span className={`font-bold ${st.gpa >= 12 ? 'text-emerald-600' : st.gpa >= 10 ? 'text-amber-600' : 'text-rose-600'}`}>
                          {st.gpa} / 20
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className="font-medium text-slate-800">{st.totalAbsences} abs.</span>
                        {st.unjustifiedAbsences > 0 && (
                          <span className="text-[10px] text-rose-500 font-semibold block">({st.unjustifiedAbsences} non jus.)</span>
                        )}
                      </td>

                      <td className="p-3.5">
                        {st.paymentStatus === 'UpToDate' ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 rounded-md font-bold">
                              🟢 Payé Intégralement
                            </span>
                            <div className="text-[10px] text-slate-500 font-medium">
                              {formatMoney(st.tuitionPaid || st.tuitionTotal || 350000)} / {formatMoney(st.tuitionTotal || 350000)}
                            </div>
                          </div>
                        ) : st.paymentStatus === 'Pending' ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 text-[10px] px-2 py-0.5 rounded-md font-bold">
                              🟠 Avance effectuée
                            </span>
                            <div className="text-[10px] text-slate-700 font-semibold">
                              Versé : {formatMoney(st.tuitionPaid || 180000)}
                            </div>
                            <div className="text-[9px] text-amber-700 font-bold">
                              Reste : {formatMoney((st.tuitionTotal || 350000) - (st.tuitionPaid || 180000))}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-800 border border-rose-200 text-[10px] px-2 py-0.5 rounded-md font-bold">
                              🔴 Non payé (0%)
                            </span>
                            <div className="text-[10px] text-rose-600 font-bold">
                              Reste : {formatMoney(st.tuitionTotal || 350000)}
                            </div>
                          </div>
                        )}
                      </td>

                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => setSelectedStudent(st)}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors text-xs"
                        >
                          Dossier Complett
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TIMETABLE */}
      {activeTab === 'timetable' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                Emploi du Temps Hebdomadaire (Par Cycle &amp; Classe)
              </h2>
              <p className="text-xs text-slate-500">
                Fin des cours à <strong>15h30</strong> (Mercredi à <strong>13h30</strong>) • 1ère Pause: <strong>10h00-10h15</strong> • 2ème Pause: <strong>13h00-13h30</strong>
              </p>
            </div>

            {/* Timetable Cycle Selector */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setSelectedCycle('Tous')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedCycle === 'Tous' ? 'bg-indigo-600 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tous les Cycles
              </button>
              <button
                onClick={() => setSelectedCycle('1er Cycle')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedCycle === '1er Cycle' ? 'bg-amber-600 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🏫 1er Cycle (Collège 6e-3e)
              </button>
              <button
                onClick={() => setSelectedCycle('2nd Cycle')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedCycle === '2nd Cycle' ? 'bg-purple-600 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🏛️ 2nd Cycle (Lycée 2nde-Tle)
              </button>
            </div>
          </div>

          {/* Horaires Banners */}
          <div className="bg-indigo-50 border border-indigo-200/80 rounded-xl p-3 flex flex-wrap items-center justify-between text-xs text-indigo-900 font-medium">
            <span className="flex items-center gap-1.5 font-bold text-indigo-950">
              <Clock className="w-4 h-4 text-indigo-600" />
              Cycle Actuel Sélectionné : {selectedCycle === 'Tous' ? 'Tous les Niveaux (1er & 2nd Cycle)' : selectedCycle}
            </span>
            <span className="text-[11px] text-indigo-800">
              🕒 08h00 - 10h00 (Cours) ➔ <strong>☕ 10h00-10h15 (Pause 1)</strong> ➔ 10h15-13h00 (Cours) ➔ <strong>🍽️ 13h00-13h30 (Pause 2)</strong> ➔ 13h30-15h30 (Fin)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'].map((day) => {
              const daySlots = timetable.filter((ts) => {
                const matchesDay = ts.day === day;
                const matchesCycle =
                  selectedCycle === 'Tous' ||
                  ts.cycle === 'Tous' ||
                  ts.cycle === selectedCycle;
                return matchesDay && matchesCycle;
              });

              return (
                <div key={day} className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 space-y-2">
                  <div className="text-center pb-2 border-b border-slate-200">
                    <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                      {day}
                    </h3>
                    <span className="text-[10px] text-indigo-600 font-bold block mt-0.5">
                      {day === 'Mercredi' ? '1 Pause (10h) • Fin 13h30' : '2 Pauses (10h & 13h) • Fin 15h30'}
                    </span>
                  </div>
                  
                  {daySlots.length === 0 ? (
                    <p className="text-[11px] text-slate-400 italic text-center py-6">Aucun cours pour ce cycle</p>
                  ) : (
                    daySlots.map((ts) => (
                      <div key={ts.id} className={`p-2.5 rounded-lg border text-xs space-y-1 ${ts.color}`}>
                        <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                          <span>{ts.timeSlot}</span>
                          {ts.cycle && ts.cycle !== 'Tous' && (
                            <span className={`px-1.5 py-0.2 rounded text-[9px] ${
                              ts.cycle === '1er Cycle' ? 'bg-amber-200 text-amber-900' : 'bg-purple-200 text-purple-900'
                            }`}>
                              {ts.cycle}
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-slate-900 leading-tight">{ts.courseName}</h4>
                        <p className="text-[10px] text-slate-700 font-semibold">{ts.className}</p>
                        <p className="text-[10px] text-slate-500">{ts.teacherName}</p>
                        <span className="text-[9px] bg-white/90 px-1.5 py-0.5 rounded font-bold text-slate-800 block w-fit border border-slate-200 shadow-2xs">
                          {ts.roomName}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                Saisie &amp; Registre de Présences
              </h2>
              <p className="text-xs text-slate-500">Saisie quotidienne des absences, retards et motifs justificatifs</p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label className="font-medium text-slate-600">Date:</label>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg bg-slate-50 font-medium"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-700 uppercase">Appel rapide par étudiant</h3>
            {students.map((st) => (
              <div key={st.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-xs">
                <div className="flex items-center gap-3">
                  <img src={st.photoUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <span className="font-bold text-slate-900 block">{st.firstName} {st.lastName}</span>
                    <span className="text-[10px] text-slate-500">{st.className}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => addAttendanceRecord({
                      date: attendanceDate,
                      studentId: st.id,
                      studentName: `${st.firstName} ${st.lastName}`,
                      className: st.className,
                      courseName: 'Génie Logiciel',
                      status: 'Présent',
                      justified: true
                    })}
                    className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300 rounded-lg font-semibold transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Présent
                  </button>

                  <button
                    onClick={() => addAttendanceRecord({
                      date: attendanceDate,
                      studentId: st.id,
                      studentName: `${st.firstName} ${st.lastName}`,
                      className: st.className,
                      courseName: 'Génie Logiciel',
                      status: 'Absent',
                      justified: false,
                      reason: 'Non justifié'
                    })}
                    className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 rounded-lg font-semibold transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Absent
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STUDENT DETAIL MODAL */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                Fiche Étudiant &amp; Carte RFID Numérique
              </h2>
              <button
                onClick={() => setSelectedStudent(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* RFID Card Preview */}
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-4 shadow-lg flex flex-col justify-between h-56 border border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-indigo-300 tracking-wider">EduGlobe Badge RFID</span>
                  <QrCode className="w-5 h-5 text-indigo-400" />
                </div>

                <div className="flex items-center gap-3">
                  <img src={selectedStudent.photoUrl} className="w-12 h-12 rounded-xl object-cover border-2 border-indigo-400" alt="" />
                  <div>
                    <span className="font-bold text-sm block leading-tight">{selectedStudent.firstName} {selectedStudent.lastName}</span>
                    <span className="text-[10px] text-slate-300">{selectedStudent.className}</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>ID: {selectedStudent.rfidBadgeId}</span>
                  <span className="text-emerald-400">Actif</span>
                </div>
              </div>

              {/* Personal Details */}
              <div className="md:col-span-2 space-y-2 text-xs text-slate-700">
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">Matricule</span>
                    <span className="font-mono font-bold text-slate-900">{selectedStudent.matricule}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">Sexe / Genre</span>
                    <span className={`font-bold text-xs inline-flex items-center gap-1 ${
                      selectedStudent.gender === 'M' ? 'text-blue-700' : 'text-pink-700'
                    }`}>
                      {selectedStudent.gender === 'M' ? '♂️ Garçon (Masculin)' : '♀️ Fille (Féminin)'}
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                    <span className="text-[10px] text-slate-400 block font-semibold">Filière / Niveau</span>
                    <span className="font-bold text-slate-900">{selectedStudent.major} ({selectedStudent.level})</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1">
                  <span className="text-[10px] text-slate-400 block font-semibold">Contact &amp; Adresse</span>
                  <p>Email: <strong>{selectedStudent.email}</strong></p>
                  <p>Tél: <strong>{selectedStudent.phone}</strong></p>
                  <p>Adresse: {selectedStudent.address}</p>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1">
                  <span className="text-[10px] text-slate-400 block font-semibold">Tuteur / Parent d'élève</span>
                  <p>Nom: <strong>{selectedStudent.parentName || 'Non renseigné'}</strong> ({selectedStudent.parentContact || 'N/A'})</p>
                </div>

                {/* Pension Payment Detail Box */}
                <div className={`p-3 rounded-xl border space-y-1.5 ${
                  selectedStudent.paymentStatus === 'UpToDate'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : selectedStudent.paymentStatus === 'Pending'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider block opacity-75">
                    💳 Statut de la Pension Scolaire
                  </span>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>
                      {selectedStudent.paymentStatus === 'UpToDate'
                        ? '🟢 Pension Payée Intégralement (100%)'
                        : selectedStudent.paymentStatus === 'Pending'
                        ? '🟠 Avance de Pension Effectuée (Acompte)'
                        : '🔴 Pension Non Payée (0%)'}
                    </span>
                    <span>
                      {formatMoney(selectedStudent.tuitionPaid || (selectedStudent.paymentStatus === 'UpToDate' ? 350000 : selectedStudent.paymentStatus === 'Pending' ? 180000 : 0))} / {formatMoney(selectedStudent.tuitionTotal || 350000)}
                    </span>
                  </div>
                  {selectedStudent.paymentStatus !== 'UpToDate' && (
                    <div className="text-[11px] font-semibold text-rose-700 pt-1.5 border-t border-rose-200/60 flex justify-between">
                      <span>Reste à Régler :</span>
                      <span className="font-extrabold">{formatMoney((selectedStudent.tuitionTotal || 350000) - (selectedStudent.tuitionPaid || (selectedStudent.paymentStatus === 'Pending' ? 180000 : 0)))}</span>
                    </div>
                  )}
                </div>

                {selectedStudent.behaviorNotes && (
                  <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-0.5">
                    <span className="text-[10px] font-bold uppercase text-amber-700">Notes de comportement</span>
                    <p className="text-[11px]">{selectedStudent.behaviorNotes}</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ADD STUDENT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-600" />
                Inscription d'un Nouvel Étudiant
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStudent} className="space-y-3 text-xs">
              
              {/* Sexe Selection */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5">
                <label className="block text-slate-700 font-bold">Sexe de l'Élève *</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({
                      ...formData,
                      gender: 'M',
                      photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'
                    })}
                    className={`p-2.5 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      formData.gender === 'M' ? 'bg-blue-600 text-white border-blue-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    ♂️ Garçon (Masculin)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({
                      ...formData,
                      gender: 'F',
                      photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
                    })}
                    className={`p-2.5 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      formData.gender === 'F' ? 'bg-pink-600 text-white border-pink-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    ♀️ Fille (Féminin)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Prénom *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Nom *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Téléphone</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Classe</label>
                  <select
                    value={formData.className}
                    onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  >
                    <option value="6ème">6ème (Collège - Matières Communes)</option>
                    <option value="5ème">5ème (Collège - Matières Communes)</option>
                    <option value="4ème">4ème (Collège Scientifique + LV2)</option>
                    <option value="4ème Lit">4ème Littéraire (Collège - Lettres &amp; LV2)</option>
                    <option value="3ème">3ème (Collège Scientifique + DNB)</option>
                    <option value="3ème Lit">3ème Littéraire (Collège - Lettres, LV2 &amp; DNB)</option>
                    <option value="2nde A">2nde A (Lycée - Littéraire &amp; LV2)</option>
                    <option value="2nde C">2nde C (Lycée - Série C Scientifique)</option>
                    <option value="1ère A">1ère A (Lycée - Littéraire &amp; EAF)</option>
                    <option value="1ère C">1ère C (Lycée - Série C Maths &amp; Physique)</option>
                    <option value="1ère D">1ère D (Lycée - Série D SVT &amp; Biologie)</option>
                    <option value="Terminale A">Terminale A (Lycée - Littéraire Baccalauréat)</option>
                    <option value="Terminale C">Terminale C (Lycée - Série C Baccalauréat)</option>
                    <option value="Terminale D">Terminale D (Lycée - Série D Baccalauréat)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Niveau / Cycle</label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 font-semibold text-slate-800"
                  >
                    <option value="6ème">6ème (Collège - Cycle 3)</option>
                    <option value="5ème">5ème (Collège - Cycle 4)</option>
                    <option value="4ème">4ème (Collège - Cycle 4)</option>
                    <option value="3ème">3ème (Collège - Brevet DNB)</option>
                    <option value="Seconde">Seconde (Lycée Général & Tech)</option>
                    <option value="Première">Première (Lycée EAF)</option>
                    <option value="Terminale">Terminale (Lycée Baccalauréat)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Nom du Parent/Tuteur</label>
                  <input
                    type="text"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Contact Parent</label>
                  <input
                    type="text"
                    value={formData.parentContact}
                    onChange={(e) => setFormData({ ...formData, parentContact: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-sm"
                >
                  Inscrire l'étudiant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
