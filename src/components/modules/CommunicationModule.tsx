import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  Send,
  Bot,
  UserCheck,
  BellRing,
  Sparkles,
  Search
} from 'lucide-react';

export const CommunicationModule: React.FC = () => {
  const { currentRole, t } = useApp();
  const [activeTab, setActiveTab] = useState<'forum' | 'chatbot' | 'portals'>('chatbot');

  // Chatbot State
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    {
      sender: 'bot',
      text: `Bonjour ! Je suis LycéeBot 🤖, l'assistant virtuel du lycée. Comment puis-je vous aider aujourd'hui ? (Session active: ${currentRole})`
    }
  ]);

  const [inputMessage, setInputMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          role: currentRole
        })
      });

      const data = await res.json();
      setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Désolé, l\'assistant virtuel rencontre un problème de connexion momentané avec le serveur.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="communication-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-indigo-600" />
            Communication &amp; Chatbot Assistant IA
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Portails Étudiant/Parent/Enseignant, messagerie interne et assistant virtuel "EduBot".
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-medium text-slate-500">
        <button
          onClick={() => setActiveTab('chatbot')}
          className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
            activeTab === 'chatbot' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          <Bot className="w-4 h-4" /> Assistant Virtuel IA (EduBot)
        </button>
        <button
          onClick={() => setActiveTab('forum')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'forum' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Annonces &amp; Messagerie Interne
        </button>
      </div>

      {/* TAB 1: AI CHATBOT */}
      {activeTab === 'chatbot' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-900">EduBot - Assistant IA de l'Établissement</h2>
              <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Propulsé par Gemini 3.6 Flash
              </span>
            </div>
          </div>

          {/* Chat log */}
          <div className="h-80 overflow-y-auto space-y-3 p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 max-w-md ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 font-bold text-[10px] ${
                    m.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-indigo-300'
                  }`}
                >
                  {m.sender === 'user' ? 'Moi' : 'IA'}
                </div>
                <div
                  className={`p-3 rounded-2xl leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-slate-400 italic text-center py-2 animate-pulse">
                EduBot rédige une réponse...
              </div>
            )}
          </div>

          {/* Input form */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Posez votre question (ex: Comment effectuer le règlement de scolarité ?)..."
              className="flex-1 p-3 text-xs border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="w-4 h-4" /> Envoyer
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: ANNOUNCEMENTS */}
      {activeTab === 'forum' && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Annonces &amp; Forum de la Communauté</h2>
          
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1">
              <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-[10px]">Officiel Direction</span>
              <h3 className="font-bold text-slate-900 text-sm">Ouverture des Inscriptions pour le Second Semestre</h3>
              <p className="text-slate-700">Tous les étudiants sont priés de régulariser leur dossier administratif au guichet ou en ligne avant le 28 Février.</p>
              <span className="text-[10px] text-slate-400 block pt-1">Publié par le Secrétariat Général • Hier à 14:00</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">Clubs &amp; Associations</span>
              <h3 className="font-bold text-slate-900 text-sm">Hackathon IA &amp; Robotique EduGlobe 2026</h3>
              <p className="text-slate-700">Le club EduTech Robotics organise 48h de compétition de développement d'assistants IA avec récompenses financières à la clé.</p>
              <span className="text-[10px] text-slate-400 block pt-1">Publié par Amadou Diallo • Aujourd'hui à 09:30</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
