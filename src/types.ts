export type UserRole = 'Admin' | 'Enseignant' | 'Etudiant' | 'Parent' | 'Finance' | 'Bibliothecaire';

export type Language = 'FR' | 'EN' | 'ES';

export type Currency = 'EUR' | 'USD' | 'XOF';

export interface Student {
  id: string;
  matricule: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  gender: 'M' | 'F';
  className: string; // ex: Terminale Général 1, Première STMG, Seconde 4
  major: string; // Spécialités / Filière
  level: string; // Seconde, Première, Terminale
  status: 'Inscrit' | 'En attente' | 'Exclu' | 'Bachelier';
  photoUrl: string;
  parentName: string;
  parentContact: string;
  gpa: number; // /20 (Moyenne générale)
  unjustifiedAbsences: number;
  totalAbsences: number;
  paymentStatus: 'UpToDate' | 'Pending' | 'Late'; // UpToDate = Payé intégralement, Pending = Avancé (Acompte), Late = Non payé
  tuitionTotal?: number; // Montant total pension (ex: 350 000 FCFA)
  tuitionPaid?: number; // Montant payé (ex: 350 000, 180 000, 0)
  dormRoom?: string; // Internat
  scholarshipStatus?: 'Aucune' | 'Bourse Nationale Échelon 1' | 'Bourse Nationale Échelon 6' | 'Aide Cantine';
  rfidBadgeId: string;
  behaviorNotes?: string;
}

export interface Teacher {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  specialty: string;
  contractType: 'Titulaire CAPES/Agrégation' | 'Contractuel' | 'Vacataire';
  monthlySalary: number;
  subjects: string[];
  totalHoursPerWeek: number;
  photoUrl: string;
  availability: string[];
  leaveBalanceDays: number;
  performanceScore: number; // /100
  isProfPrincipal?: boolean;
  assignedClass?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  department: string;
  coefficient: number;
  teacherId: string;
  teacherName: string;
  hoursTotal: number;
  description: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Lundi' | 'Mardi' | 'Mercredi' | 'Jeudi' | 'Vendredi' | 'Samedi';
  timeSlot: string; // e.g. "08:00 - 09:00"
  courseName: string;
  className: string;
  teacherName: string;
  roomName: string;
  color: string;
  cycle?: '1er Cycle' | '2nd Cycle' | 'Tous';
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  examType: 'Devoir Surveillé (DS)' | 'Interrogation Écrite (IE)' | 'Bac Blanc' | 'Grand Oral' | 'TP Sciences';
  score: number; // /20
  coefficient: number;
  date: string;
  comment?: string;
  term?: 'Trimestre 1' | 'Trimestre 2' | 'Trimestre 3';
}

export interface AttendanceRecord {
  id: string;
  date: string;
  studentId: string;
  studentName: string;
  className: string;
  courseName: string;
  status: 'Présent' | 'Absent' | 'Retard' | 'Excusé';
  justified: boolean;
  reason?: string;
  sanctionNeeded?: boolean;
}

export interface PaymentInvoice {
  id: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  className: string;
  type: 'Frais de Scolarité' | 'Restauration Scolaire (Cantine)' | 'Internat du Lycée' | 'Voyage Scolaire' | 'Cotisation MDL';
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'Payé' | 'En attente' | 'En retard';
  paymentMethod?: 'Carte BAncaire' | 'Mobile Money' | 'Virement' | 'Espèces';
  receiptUrl?: string;
}

export interface ExpenseRecord {
  id: string;
  description: string;
  category: 'Salaires' | 'Matériel Pédagogique' | 'Maintenance' | 'Voyages & Sorties' | 'Restauration' | 'Services';
  amount: number;
  date: string;
  approvedBy: string;
}

export interface FacilityRoom {
  id: string;
  name: string;
  type: 'Salle de cours' | 'Laboratoire Physique/SVT' | 'CDI' | 'Gymnase / Plateau EPS' | 'Chambre Internat' | 'Salle Polyvalente' | 'Permanence';
  building: string;
  capacity: number;
  equipment: string[];
  status: 'Disponible' | 'Occupé' | 'En Maintenance';
  maintenanceNotes?: string;
}

export interface DormRoom {
  id: string;
  roomNumber: string;
  building: string;
  capacity: number;
  occupied: number;
  monthlyFee: number;
  occupants: { studentId: string; studentName: string }[];
}

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  hasEbook: boolean;
  pdfDownloadUrl?: string;
  borrowedBy?: { studentId: string; studentName: string; returnDueDate: string }[];
}

export interface ResearchProject {
  id: string;
  code: string;
  title: string;
  leadInvestigator: string;
  department: string;
  budget: number;
  grantProvider: string;
  status: 'En cours' | 'Soumis' | 'Terminé';
  publicationsCount: number;
  studentAssistantsCount: number;
}

export interface StudentClub {
  id: string;
  name: string;
  category: string;
  presidentName: string;
  membersCount: number;
  annualBudget: number;
  nextEvent: string;
  description: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  ipAddress: string;
}

export interface AiDropoutPrediction {
  riskLevel: 'Faible' | 'Moyen' | 'Élevé' | 'Critique';
  riskPercentage: number;
  keyFactors: string[];
  recommendedActions: string[];
  summaryComment: string;
}
