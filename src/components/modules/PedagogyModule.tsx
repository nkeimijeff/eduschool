import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Grade, Student } from '../../types';
import {
  BookOpen,
  Plus,
  Award,
  Printer,
  Sparkles,
  FileCheck,
  CheckCircle,
  HelpCircle,
  Bot,
  X
} from 'lucide-react';

export const PedagogyModule: React.FC = () => {
  const {
    courses,
    addCourse,
    grades,
    addGrade,
    students,
    t
  } = useApp();

  const [activeTab, setActiveTab] = useState<'courses' | 'grades' | 'bulletins' | 'theses'>('grades');
  const [selectedStudentForBulletin, setSelectedStudentForBulletin] = useState<Student | null>(students[0] || null);

  // AI Comment Generator State
  const [aiComment, setAiComment] = useState<string>('');
  const [loadingAiComment, setLoadingAiComment] = useState<boolean>(false);

  // Grade Entry Form
  const [showAddGradeModal, setShowAddGradeModal] = useState<boolean>(false);
  const [gradeForm, setGradeForm] = useState({
    studentId: students[0]?.id || '',
    courseId: courses[0]?.id || '',
    examType: 'Contrôle Continu' as Grade['examType'],
    score: 14,
    coefficient: 2,
    comment: ''
  });

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find((s) => s.id === gradeForm.studentId);
    const course = courses.find((c) => c.id === gradeForm.courseId);
    if (!student || !course) return;

    addGrade({
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      courseId: course.id,
      courseName: course.name,
      examType: gradeForm.examType,
      score: Number(gradeForm.score),
      coefficient: Number(gradeForm.coefficient),
      date: new Date().toISOString().split('T')[0],
      comment: gradeForm.comment
    });

    setShowAddGradeModal(false);
  };

  const generateAiBulletinComment = async () => {
    if (!selectedStudentForBulletin) return;
    setLoadingAiComment(true);

    try {
      const studentGrades = grades.filter((g) => g.studentId === selectedStudentForBulletin.id);
      const res = await fetch('/api/ai/generate-bulletin-comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: `${selectedStudentForBulletin.firstName} ${selectedStudentForBulletin.lastName}`,
          classRank: '2ème sur 32',
          gpa: selectedStudentForBulletin.gpa,
          subjects: studentGrades.map((g) => ({ subject: g.courseName, score: g.score })),
          attendance: 100 - selectedStudentForBulletin.totalAbsences * 2
        })
      });

      const data = await res.json();
      setAiComment(data.comment || 'Très bon trimestre dans l\'ensemble. Poursuivez vos efforts avec la même rigueur.');
    } catch {
      setAiComment('Excellents résultats scolaires. L\'étudiant fait preuve d\'une très bonne assimilation des concepts.');
    } finally {
      setLoadingAiComment(false);
    }
  };

  return (
    <div id="pedagogy-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            Cahier de Textes, Notes &amp; Examens (6ème à Terminale)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Suivi pédagogique Collège &amp; Lycée, épreuves du Brevet DNB (3e), coefficients du Bac (1ère/Tle), saisie des contrôles &amp; bulletins trimestriels.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="pedagogy-add-grade-btn"
            onClick={() => setShowAddGradeModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Saisir une Note (Brevet / Bac / DS)
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-medium text-slate-500">
        <button
          onClick={() => setActiveTab('grades')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'grades' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Saisie des Notes &amp; Évaluations
        </button>
        <button
          onClick={() => setActiveTab('courses')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'courses' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Matières &amp; Coefficients BAC
        </button>
        <button
          onClick={() => setActiveTab('bulletins')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'bulletins' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Bulletins Trimestriels &amp; Conseil de Classe
        </button>
        <button
          onClick={() => setActiveTab('theses')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'theses' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Préparation Grand Oral &amp; Épreuves BAC
        </button>
      </div>

      {/* TAB 1: GRADES ENTRY */}
      {activeTab === 'grades' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Registre des Évaluations Récentes</h2>
            <span className="text-xs text-slate-500">{grades.length} notes enregistrées</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Étudiant</th>
                  <th className="p-3.5">Matière / Cours</th>
                  <th className="p-3.5">Type d'Évaluation</th>
                  <th className="p-3.5">Coeff.</th>
                  <th className="p-3.5">Note sur 20</th>
                  <th className="p-3.5">Commentaire</th>
                  <th className="p-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {grades.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">{g.studentName}</td>
                    <td className="p-3.5 font-medium text-slate-800">{g.courseName}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-semibold border border-indigo-200">
                        {g.examType}
                      </span>
                    </td>
                    <td className="p-3.5 font-semibold text-slate-700">{g.coefficient}</td>
                    <td className="p-3.5">
                      <span className={`text-sm font-extrabold ${g.score >= 14 ? 'text-emerald-600' : g.score >= 10 ? 'text-indigo-600' : 'text-rose-600'}`}>
                        {g.score} / 20
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-500 italic max-w-xs truncate">{g.comment || '-'}</td>
                    <td className="p-3.5 text-slate-400 font-mono text-[11px]">{g.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: COURSES CATALOG */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.map((crs) => (
            <div key={crs.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-xs font-bold border border-indigo-200">
                    {crs.code}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{crs.creditsEcts} ECTS</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900">{crs.name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{crs.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>Prof: <strong>{crs.teacherName}</strong></span>
                <span className="font-mono text-slate-400">{crs.hoursTotal}h</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: BULLETINS & AI COMMENTARY */}
      {activeTab === 'bulletins' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Selector List */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Sélectionner un Étudiant</h3>
            <div className="space-y-1 max-h-96 overflow-y-auto">
              {students.map((st) => (
                <button
                  key={st.id}
                  onClick={() => {
                    setSelectedStudentForBulletin(st);
                    setAiComment('');
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between transition-all ${
                    selectedStudentForBulletin?.id === st.id
                      ? 'bg-indigo-600 text-white font-bold shadow-xs'
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img src={st.photoUrl} className="w-7 h-7 rounded-full object-cover" alt="" />
                    <span>{st.firstName} {st.lastName}</span>
                  </div>
                  <span className="text-[11px]">{st.gpa}/20</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bulletin Preview */}
          {selectedStudentForBulletin && (
            <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
              
              {/* Bulletin Printable Header */}
              <div className="flex items-start justify-between border-b pb-4 border-slate-200">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">EduGlobe ERP - Relevé de Notes Officiel</h2>
                  <p className="text-xs text-slate-500">Semestre 1 - Année Académique 2025/2026</p>
                </div>
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xs hover:bg-slate-800 transition-colors"
                >
                  <Printer className="w-4 h-4" /> Imprimer / PDF
                </button>
              </div>

              {/* Student info strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Nom complet</span>
                  <span className="font-bold text-slate-900">{selectedStudentForBulletin.firstName} {selectedStudentForBulletin.lastName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Matricule</span>
                  <span className="font-mono font-bold text-slate-800">{selectedStudentForBulletin.matricule}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Classe</span>
                  <span className="font-bold text-slate-800">{selectedStudentForBulletin.className}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Moyenne Générale</span>
                  <span className="font-extrabold text-indigo-600 text-sm">{selectedStudentForBulletin.gpa} / 20</span>
                </div>
              </div>

              {/* Grades Table */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase">Détail des Matières Evaluées</h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 font-semibold">
                      <tr>
                        <th className="p-2.5">Matière</th>
                        <th className="p-2.5">Coeff</th>
                        <th className="p-2.5">Note</th>
                        <th className="p-2.5">Appréciation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {grades
                        .filter((g) => g.studentId === selectedStudentForBulletin.id)
                        .map((g) => (
                          <tr key={g.id}>
                            <td className="p-2.5 font-semibold text-slate-900">{g.courseName}</td>
                            <td className="p-2.5 text-slate-600">{g.coefficient}</td>
                            <td className="p-2.5 font-bold text-indigo-700">{g.score} / 20</td>
                            <td className="p-2.5 text-slate-500 italic">{g.comment || 'Acquis'}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI General Commentary Box */}
              <div className="p-4 bg-indigo-50/60 border border-indigo-200/80 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                    <Bot className="w-4 h-4 text-indigo-600" />
                    Appréciation Globale du Conseil de Classe (Générateur IA)
                  </span>
                  <button
                    onClick={generateAiBulletinComment}
                    disabled={loadingAiComment}
                    className="flex items-center gap-1.5 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold rounded-lg shadow-xs transition-all disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {loadingAiComment ? 'Génération...' : 'Générer via Gemini'}
                  </button>
                </div>

                <p className="text-xs text-indigo-950 italic leading-relaxed pt-1">
                  {aiComment || 'Cliquez sur le bouton ci-dessus pour laisser l\'IA Gemini analyser le relevé et formuler une appréciation synthétique personnalisée.'}
                </p>
              </div>

            </div>
          )}

        </div>
      )}

      {/* TAB 4: GRAND ORAL & BAC */}
      {activeTab === 'theses' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-900">Préparation des Sujets du Grand Oral (Baccalauréat Général &amp; Tech)</h2>
            <span className="text-xs text-slate-500">Élèves de Terminale</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[10px]">Sujet Approuvé</span>
              <h3 className="font-bold text-slate-900 text-sm">En quoi la notion de liberté chez Spinoza dialogue-t-elle avec le roman moderne ?</h3>
              <p className="text-slate-600">Élève: <strong>Claire Rousseau</strong> (Terminale A - Littéraire &amp; LV2 Espagnol)</p>
              <p className="text-slate-500">Prof. Référent: M. Marc Lefebvre</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-500 font-mono text-[10px]">
                <span>Passage Oral: 20 Juin 2026</span>
                <span>Coeff. Grand Oral: 10</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[10px]">Sujet Approuvé</span>
              <h3 className="font-bold text-slate-900 text-sm">Comment les équations différentielles modélisent-elles la propagation des épidémies ?</h3>
              <p className="text-slate-600">Élève: <strong>Amadou Diallo</strong> (Terminale C - Mathématiques &amp; Physique)</p>
              <p className="text-slate-500">Prof. Référent: M. Laurent Moreau</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-500 font-mono text-[10px]">
                <span>Passage Oral: 22 Juin 2026</span>
                <span>Coeff. Grand Oral: 10</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[10px]">Sujet Approuvé</span>
              <h3 className="font-bold text-slate-900 text-sm">En quoi la réaction de titrage acido-basique est-elle cruciale dans le contrôle qualité de l'industrie pharmaceutique ?</h3>
              <p className="text-slate-600">Élève: <strong>Sophie Martin</strong> (Terminale D - SVT &amp; Chimie Biologique)</p>
              <p className="text-slate-500">Prof. Référent: Mme Fatima Zahra</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-500 font-mono text-[10px]">
                <span>Passage Oral: 24 Juin 2026</span>
                <span>Coeff. Grand Oral: 10</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD GRADE MODAL */}
      {showAddGradeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Saisir une Note d'Évaluation</h2>
              <button onClick={() => setShowAddGradeModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGrade} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Étudiant</label>
                <select
                  value={gradeForm.studentId}
                  onChange={(e) => setGradeForm({ ...gradeForm, studentId: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.className})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Matière / Cours</label>
                <select
                  value={gradeForm.courseId}
                  onChange={(e) => setGradeForm({ ...gradeForm, courseId: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Note / 20 *</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    step="0.5"
                    required
                    value={gradeForm.score}
                    onChange={(e) => setGradeForm({ ...gradeForm, score: Number(e.target.value) })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 font-bold text-indigo-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Coefficient</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={gradeForm.coefficient}
                    onChange={(e) => setGradeForm({ ...gradeForm, coefficient: Number(e.target.value) })}
                    className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Commentaire</label>
                <input
                  type="text"
                  value={gradeForm.comment}
                  onChange={(e) => setGradeForm({ ...gradeForm, comment: e.target.value })}
                  placeholder="Ex: Bon travail sur l'implémentation du design pattern."
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddGradeModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
