import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student, AiDropoutPrediction } from '../../types';
import { Bot, Sparkles, AlertTriangle, CheckCircle2, RefreshCw, User } from 'lucide-react';

export const AiPredictiveModule: React.FC = () => {
  const { students } = useApp();
  const [selectedStudent, setSelectedStudent] = useState<Student>(students[0] || null);

  const [prediction, setPrediction] = useState<AiDropoutPrediction | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const runDropoutPrediction = async (student: Student) => {
    setSelectedStudent(student);
    setLoading(true);
    setErrorMessage('');
    setPrediction(null);

    try {
      const res = await fetch('/api/ai/predict-dropout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student })
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || 'Erreur lors de la prédiction IA.');
      } else {
        setPrediction(data);
      }
    } catch (err: any) {
      setErrorMessage('Erreur réseau ou clé Gemini absente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-predictive-module-container" className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Module IA Avancé
            </span>
            <span className="text-xs text-slate-400">Gemini 3.6 Flash Engine</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight mt-1 text-white">
            Analyse Prédictive du Décrochage Scolaire en Lycée
          </h1>
          <p className="text-slate-300 text-xs mt-1 max-w-xl">
            Détection précoce des lycéens en difficulté, analyse des notes du Bac, absences Vie Scolaire et plans de soutien CPE / Professeur principal.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Student Selector */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Sélectionner un Étudiant à Analyser</h2>
          <div className="space-y-2">
            {students.map((st) => (
              <button
                key={st.id}
                onClick={() => runDropoutPrediction(st)}
                className={`w-full text-left p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                  selectedStudent?.id === st.id
                    ? 'bg-indigo-600 text-white font-bold shadow-md border-indigo-600'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <img src={st.photoUrl} className="w-8 h-8 rounded-full object-cover" alt="" />
                  <div>
                    <span className="block font-bold leading-tight">{st.firstName} {st.lastName}</span>
                    <span className="text-[10px] opacity-80">{st.className}</span>
                  </div>
                </div>

                <span className={`text-xs font-extrabold ${st.gpa < 10 ? 'text-rose-400' : 'text-emerald-300'}`}>
                  {st.gpa}/20
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Prediction Results Area */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5">
          
          <div className="flex items-center justify-between border-b pb-4 border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Bot className="w-5 h-5 text-indigo-600" />
                Rapport d'Analyse IA pour {selectedStudent?.firstName} {selectedStudent?.lastName}
              </h2>
              <p className="text-xs text-slate-500">Moyenne: {selectedStudent?.gpa}/20 • Absences: {selectedStudent?.unjustifiedAbsences} non justifiées</p>
            </div>

            <button
              onClick={() => selectedStudent && runDropoutPrediction(selectedStudent)}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Analyse en cours...' : 'Relancer l\'Analyse IA'}
            </button>
          </div>

          {errorMessage && (
            <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl space-y-1">
              <span className="font-bold block">Avis du système:</span>
              <p>{errorMessage}</p>
            </div>
          )}

          {!prediction && !loading && !errorMessage && (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <Sparkles className="w-8 h-8 mx-auto text-indigo-400 animate-pulse" />
              <p className="text-xs font-medium">Cliquez sur un étudiant ou sur le bouton "Relancer" pour déclencher l'analyse Gemini en temps réel.</p>
            </div>
          )}

          {prediction && (
            <div className="space-y-4">
              
              {/* Risk Badge & Gauge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className={`p-4 rounded-xl border flex items-center justify-between ${
                  prediction.riskLevel === 'Faible'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : prediction.riskLevel === 'Moyen'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider block opacity-75">Niveau de Risque</span>
                    <span className="text-xl font-extrabold">{prediction.riskLevel}</span>
                  </div>
                  <span className="text-2xl font-black">{prediction.riskPercentage}%</span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Synthèse IA</span>
                  <p className="text-slate-800 italic leading-snug">{prediction.summaryComment}</p>
                </div>
              </div>

              {/* Factors */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Facteurs de Risque Identifiés</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {prediction.keyFactors.map((f, idx) => (
                    <div key={idx} className="p-2.5 bg-rose-50/60 border border-rose-200/80 rounded-xl text-rose-900 text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Actions Pédagogiques Recommandées</h4>
                <div className="space-y-2">
                  {prediction.recommendedActions.map((act, idx) => (
                    <div key={idx} className="p-3 bg-indigo-50/60 border border-indigo-200/80 rounded-xl text-indigo-950 text-xs flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
