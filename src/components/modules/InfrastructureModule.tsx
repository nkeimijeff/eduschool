import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FacilityRoom, DormRoom } from '../../types';
import {
  Building2,
  Plus,
  Home,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Clock,
  X
} from 'lucide-react';

export const InfrastructureModule: React.FC = () => {
  const { facilities, dorms, bookFacilityRoom, formatMoney } = useApp();
  const [activeTab, setActiveTab] = useState<'rooms' | 'dorms'>('rooms');
  const [selectedRoom, setSelectedRoom] = useState<FacilityRoom | null>(null);
  const [bookingNotes, setBookingNotes] = useState<string>('');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRoom) {
      bookFacilityRoom(selectedRoom.id, bookingNotes || 'Réservé pour TP / Conférence');
      setSelectedRoom(null);
      setBookingNotes('');
    }
  };

  return (
    <div id="infrastructure-module-container" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-600" />
            Infrastructures, Salles &amp; Internat du Lycée
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Occupation des salles de cours, réservation des labos de sciences, gymnase, CDI et chambres d'internat.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-medium text-slate-500">
        <button
          onClick={() => setActiveTab('rooms')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'rooms' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Salles, Labos &amp; Gymnase ({facilities.length})
        </button>
        <button
          onClick={() => setActiveTab('dorms')}
          className={`pb-3 border-b-2 transition-all ${
            activeTab === 'dorms' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent hover:text-slate-800'
          }`}
        >
          Internat du Lycée ({dorms.length})
        </button>
      </div>

      {/* TAB 1: FACILITY ROOMS & LABS */}
      {activeTab === 'rooms' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {facilities.map((fac) => (
            <div key={fac.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                    fac.status === 'Disponible'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : fac.status === 'Occupé'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}>
                    {fac.status}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{fac.capacity} places</span>
                </div>

                <h3 className="font-bold text-sm text-slate-900">{fac.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{fac.building}</p>

                <div className="pt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Équipements</span>
                  <div className="flex flex-wrap gap-1">
                    {fac.equipment.map((eq, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                        {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                {fac.status === 'Disponible' ? (
                  <button
                    onClick={() => setSelectedRoom(fac)}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    Réserver la Salle
                  </button>
                ) : (
                  <span className="text-xs text-slate-400 italic">Occupe actuellement</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: DORMS & RESIDENCES */}
      {activeTab === 'dorms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dorms.map((drm) => (
            <div key={drm.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b pb-3 border-slate-100">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Chambre N° {drm.roomNumber}</h3>
                  <p className="text-xs text-slate-500">{drm.building}</p>
                </div>
                <span className="font-extrabold text-indigo-600 text-sm">{formatMoney(drm.monthlyFee)} / mois</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Capacité:</span>
                  <span className="font-bold">{drm.occupied} / {drm.capacity} places occupées</span>
                </div>

                <div className="pt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Occupants Actuels</span>
                  {drm.occupants.map((occ, idx) => (
                    <div key={idx} className="p-2 bg-slate-50 rounded-lg border border-slate-200/60 font-semibold text-slate-800">
                      {occ.studentName}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BOOKING MODAL */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Réserver {selectedRoom.name}</h2>
              <button onClick={() => setSelectedRoom(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBook} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Motif de la réservation / Événement</label>
                <input
                  type="text"
                  required
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="Ex: TP d'Intelligence Artificielle L3"
                  className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Confirmer la Réservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
