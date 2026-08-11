import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LibraryBook } from '../../types';
import {
  Library,
  BookOpen,
  Search,
  CheckCircle,
  Download,
  BookmarkCheck,
  X
} from 'lucide-react';

export const LibraryModule: React.FC = () => {
  const { books, borrowBook, returnBook, students } = useApp();
  const [search, setSearch] = useState('');
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null);

  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="library-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Library className="w-6 h-6 text-indigo-600" />
            CDI (Centre de Documentation) &amp; Manuels Scolaires
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Catalogue des manuels scolaires du lycée, annales Annabac, ressources e-sidoc &amp; prêt de romans du CDI.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par titre, auteur..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl bg-slate-50"
          />
        </div>
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((bk) => (
          <div key={bk.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[10px] font-bold border border-indigo-200">
                  {bk.category}
                </span>
                <span className={`text-xs font-bold ${bk.availableCopies > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {bk.availableCopies} / {bk.totalCopies} dispo.
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900">{bk.title}</h3>
              <p className="text-xs text-slate-500">Auteur: <strong>{bk.author}</strong></p>
              <span className="text-[10px] text-slate-400 font-mono block">ISBN: {bk.isbn}</span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              {bk.hasEbook && (
                <button
                  onClick={() => alert(`Téléchargement e-book (${bk.title}) démarré.`)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
              )}

              {bk.availableCopies > 0 ? (
                <button
                  onClick={() => borrowBook(bk.id, students[0].id, `${students[0].firstName} ${students[0].lastName}`)}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg shadow-xs transition-colors ml-auto"
                >
                  Emprunter Livre
                </button>
              ) : (
                <span className="text-xs text-rose-500 font-medium italic ml-auto">Épuisé</span>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
