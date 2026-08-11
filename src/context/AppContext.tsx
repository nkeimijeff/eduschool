import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  Language,
  Currency,
  Student,
  Teacher,
  Course,
  TimetableSlot,
  Grade,
  AttendanceRecord,
  PaymentInvoice,
  ExpenseRecord,
  FacilityRoom,
  DormRoom,
  LibraryBook,
  ResearchProject,
  StudentClub,
  AuditLog
} from '../types';
import {
  INITIAL_STUDENTS,
  INITIAL_TEACHERS,
  INITIAL_COURSES,
  INITIAL_TIMETABLE,
  INITIAL_GRADES,
  INITIAL_ATTENDANCE,
  INITIAL_PAYMENTS,
  INITIAL_EXPENSES,
  INITIAL_FACILITIES,
  INITIAL_DORMS,
  INITIAL_BOOKS,
  INITIAL_RESEARCH,
  INITIAL_CLUBS,
  INITIAL_AUDIT_LOGS
} from '../data/mockData';

interface AppContextType {
  // Config & Role
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  rolePinCodes: Record<UserRole, string>;
  updateRolePinCode: (role: UserRole, newPin: string) => void;
  verifyRolePin: (role: UserRole, pin: string) => boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  activeModule: string;
  setActiveModule: (module: string) => void;

  // Search & Filters
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;

  // Data Collections
  students: Student[];
  teachers: Teacher[];
  courses: Course[];
  timetable: TimetableSlot[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  payments: PaymentInvoice[];
  expenses: ExpenseRecord[];
  facilities: FacilityRoom[];
  dorms: DormRoom[];
  books: LibraryBook[];
  researchProjects: ResearchProject[];
  clubs: StudentClub[];
  auditLogs: AuditLog[];

  // Mutators
  addStudent: (student: Omit<Student, 'id' | 'matricule' | 'rfidBadgeId'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;

  addTeacher: (teacher: Omit<Teacher, 'id' | 'employeeId'>) => void;
  updateTeacher: (teacher: Teacher) => void;
  deleteTeacher: (id: string) => void;

  addCourse: (course: Omit<Course, 'id'>) => void;
  addGrade: (grade: Omit<Grade, 'id'>) => void;
  addAttendanceRecord: (record: Omit<AttendanceRecord, 'id'>) => void;

  addPaymentInvoice: (invoice: Omit<PaymentInvoice, 'id' | 'invoiceNumber'>) => void;
  markPaymentPaid: (invoiceId: string, method: PaymentInvoice['paymentMethod']) => void;

  addExpense: (expense: Omit<ExpenseRecord, 'id'>) => void;
  bookFacilityRoom: (roomId: string, notes: string) => void;
  borrowBook: (bookId: string, studentId: string, studentName: string) => void;
  returnBook: (bookId: string, studentId: string) => void;

  addAuditLog: (action: string) => void;

  // Currency & Helper formatting
  formatMoney: (amountInEUR: number) => string;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('Admin');
  const [rolePinCodes, setRolePinCodes] = useState<Record<UserRole, string>>(() => {
    try {
      const saved = localStorage.getItem('edugestion_role_pins');
      return saved ? JSON.parse(saved) : {
        Admin: '1234',
        Enseignant: '2025',
        Finance: '8888',
        Bibliothecaire: '5555',
        Parent: '0000',
        Etudiant: '0000'
      };
    } catch {
      return {
        Admin: '1234',
        Enseignant: '2025',
        Finance: '8888',
        Bibliothecaire: '5555',
        Parent: '0000',
        Etudiant: '0000'
      };
    }
  });

  useEffect(() => {
    localStorage.setItem('edugestion_role_pins', JSON.stringify(rolePinCodes));
  }, [rolePinCodes]);

  const updateRolePinCode = (role: UserRole, newPin: string) => {
    setRolePinCodes((prev) => ({ ...prev, [role]: newPin }));
    addAuditLog(`Code de sécurité (PIN) mis à jour pour le rôle [${role}]`);
  };

  const verifyRolePin = (role: UserRole, pin: string): boolean => {
    return rolePinCodes[role] === pin.trim();
  };
  const [language, setLanguage] = useState<Language>('FR');
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Load state from localStorage or initial mock data
  const loadInitial = <T,>(key: string, fallback: T): T => {
    try {
      const saved = localStorage.getItem(`edugestion_${key}`);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const [students, setStudents] = useState<Student[]>(() => loadInitial('students', INITIAL_STUDENTS));
  const [teachers, setTeachers] = useState<Teacher[]>(() => loadInitial('teachers', INITIAL_TEACHERS));
  const [courses, setCourses] = useState<Course[]>(() => loadInitial('courses', INITIAL_COURSES));
  const [timetable, setTimetable] = useState<TimetableSlot[]>(() => loadInitial('timetable', INITIAL_TIMETABLE));
  const [grades, setGrades] = useState<Grade[]>(() => loadInitial('grades', INITIAL_GRADES));
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => loadInitial('attendance', INITIAL_ATTENDANCE));
  const [payments, setPayments] = useState<PaymentInvoice[]>(() => loadInitial('payments', INITIAL_PAYMENTS));
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(() => loadInitial('expenses', INITIAL_EXPENSES));
  const [facilities, setFacilities] = useState<FacilityRoom[]>(() => loadInitial('facilities', INITIAL_FACILITIES));
  const [dorms, setDorms] = useState<DormRoom[]>(() => loadInitial('dorms', INITIAL_DORMS));
  const [books, setBooks] = useState<LibraryBook[]>(() => loadInitial('books', INITIAL_BOOKS));
  const [researchProjects, setResearchProjects] = useState<ResearchProject[]>(() => loadInitial('research', INITIAL_RESEARCH));
  const [clubs, setClubs] = useState<StudentClub[]>(() => loadInitial('clubs', INITIAL_CLUBS));
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => loadInitial('logs', INITIAL_AUDIT_LOGS));

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('edugestion_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('edugestion_teachers', JSON.stringify(teachers)); }, [teachers]);
  useEffect(() => { localStorage.setItem('edugestion_courses', JSON.stringify(courses)); }, [courses]);
  useEffect(() => { localStorage.setItem('edugestion_grades', JSON.stringify(grades)); }, [grades]);
  useEffect(() => { localStorage.setItem('edugestion_attendance', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('edugestion_payments', JSON.stringify(payments)); }, [payments]);
  useEffect(() => { localStorage.setItem('edugestion_expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('edugestion_facilities', JSON.stringify(facilities)); }, [facilities]);
  useEffect(() => { localStorage.setItem('edugestion_books', JSON.stringify(books)); }, [books]);
  useEffect(() => { localStorage.setItem('edugestion_logs', JSON.stringify(auditLogs)); }, [auditLogs]);

  // Log Action
  const addAuditLog = (action: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString('fr-FR'),
      user: `${currentRole} Utilisateur`,
      role: currentRole,
      action,
      ipAddress: '192.168.1.15'
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Student Mutators
  const addStudent = (stData: Omit<Student, 'id' | 'matricule' | 'rfidBadgeId'>) => {
    const id = `std-${Date.now()}`;
    const matricule = `ETU-2025-${Math.floor(100 + Math.random() * 900)}`;
    const rfidBadgeId = `RFID-${Math.floor(1000 + Math.random() * 9000)}-${stData.gender}`;
    const newSt: Student = {
      ...stData,
      id,
      matricule,
      rfidBadgeId
    };
    setStudents((prev) => [newSt, ...prev]);
    addAuditLog(`Inscription d'un nouvel étudiant: ${stData.firstName} ${stData.lastName}`);
  };

  const updateStudent = (student: Student) => {
    setStudents((prev) => prev.map((s) => (s.id === student.id ? student : s)));
    addAuditLog(`Mise à jour dossier étudiant: ${student.firstName} ${student.lastName}`);
  };

  const deleteStudent = (id: string) => {
    const target = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (target) {
      addAuditLog(`Suppression/Archivage dossier étudiant: ${target.firstName} ${target.lastName}`);
    }
  };

  // Teacher Mutators
  const addTeacher = (tchData: Omit<Teacher, 'id' | 'employeeId'>) => {
    const id = `tch-${Date.now()}`;
    const employeeId = `ENS-${Math.floor(100 + Math.random() * 900)}`;
    const newTch: Teacher = {
      ...tchData,
      id,
      employeeId
    };
    setTeachers((prev) => [newTch, ...prev]);
    addAuditLog(`Nouveau dossier enseignant: ${tchData.firstName} ${tchData.lastName}`);
  };

  const updateTeacher = (teacher: Teacher) => {
    setTeachers((prev) => prev.map((t) => (t.id === teacher.id ? teacher : t)));
    addAuditLog(`Mise à jour dossier enseignant: ${teacher.firstName} ${teacher.lastName}`);
  };

  const deleteTeacher = (id: string) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  };

  // Course & Grades
  const addCourse = (courseData: Omit<Course, 'id'>) => {
    const newCourse: Course = { ...courseData, id: `crs-${Date.now()}` };
    setCourses((prev) => [...prev, newCourse]);
    addAuditLog(`Création nouveau cours: ${courseData.name} (${courseData.code})`);
  };

  const addGrade = (gradeData: Omit<Grade, 'id'>) => {
    const newGrade: Grade = { ...gradeData, id: `grd-${Date.now()}` };
    setGrades((prev) => [newGrade, ...prev]);

    // Recalculate Student GPA
    const studentGrades = [...grades, newGrade].filter((g) => g.studentId === gradeData.studentId);
    let totalScoreCoeff = 0;
    let totalCoeff = 0;
    studentGrades.forEach((g) => {
      totalScoreCoeff += g.score * g.coefficient;
      totalCoeff += g.coefficient;
    });
    const newGpa = totalCoeff > 0 ? Number((totalScoreCoeff / totalCoeff).toFixed(1)) : 10;

    setStudents((prev) =>
      prev.map((s) => (s.id === gradeData.studentId ? { ...s, gpa: newGpa } : s))
    );

    addAuditLog(`Saisie note (${gradeData.score}/20) pour ${gradeData.studentName} en ${gradeData.courseName}`);
  };

  const addAttendanceRecord = (recData: Omit<AttendanceRecord, 'id'>) => {
    const newRec: AttendanceRecord = { ...recData, id: `att-${Date.now()}` };
    setAttendance((prev) => [newRec, ...prev]);

    if (recData.status === 'Absent') {
      setStudents((prev) =>
        prev.map((s) => {
          if (s.id === recData.studentId) {
            return {
              ...s,
              totalAbsences: s.totalAbsences + 1,
              unjustifiedAbsences: !recData.justified ? s.unjustifiedAbsences + 1 : s.unjustifiedAbsences
            };
          }
          return s;
        })
      );
    }
  };

  // Finances
  const addPaymentInvoice = (invData: Omit<PaymentInvoice, 'id' | 'invoiceNumber'>) => {
    const invoiceNumber = `FAC-2025-${Math.floor(100 + Math.random() * 900)}`;
    const newInv: PaymentInvoice = {
      ...invData,
      id: `inv-${Date.now()}`,
      invoiceNumber
    };
    setPayments((prev) => [newInv, ...prev]);
    addAuditLog(`Génération facture ${invoiceNumber} (${invData.amount}€) pour ${invData.studentName}`);
  };

  const markPaymentPaid = (invoiceId: string, method: PaymentInvoice['paymentMethod']) => {
    const paidDate = new Date().toISOString().split('T')[0];
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === invoiceId) {
          return {
            ...p,
            status: 'Payé',
            paidDate,
            paymentMethod: method,
            receiptUrl: `REC-${Date.now().toString().slice(-6)}.pdf`
          };
        }
        return p;
      })
    );
    addAuditLog(`Paiement de facture encaissé en ligne/guichet pour ID ${invoiceId}`);
  };

  const addExpense = (expData: Omit<ExpenseRecord, 'id'>) => {
    const newExp: ExpenseRecord = { ...expData, id: `exp-${Date.now()}` };
    setExpenses((prev) => [newExp, ...prev]);
    addAuditLog(`Comptabilité: enregistrement dépense de ${expData.amount}€ (${expData.description})`);
  };

  // Facilities & Library
  const bookFacilityRoom = (roomId: string, notes: string) => {
    setFacilities((prev) =>
      prev.map((f) => (f.id === roomId ? { ...f, status: 'Occupé', maintenanceNotes: notes } : f))
    );
    addAuditLog(`Réservation salle/labo ID ${roomId}`);
  };

  const borrowBook = (bookId: string, studentId: string, studentName: string) => {
    const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === bookId && b.availableCopies > 0) {
          const borrowedBy = b.borrowedBy || [];
          return {
            ...b,
            availableCopies: b.availableCopies - 1,
            borrowedBy: [...borrowedBy, { studentId, studentName, returnDueDate: dueDate }]
          };
        }
        return b;
      })
    );
    addAuditLog(`Bibliothèque: Emprunt de livre ID ${bookId} par ${studentName}`);
  };

  const returnBook = (bookId: string, studentId: string) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === bookId) {
          const updatedBorrowed = (b.borrowedBy || []).filter((item) => item.studentId !== studentId);
          return {
            ...b,
            availableCopies: b.availableCopies + 1,
            borrowedBy: updatedBorrowed
          };
        }
        return b;
      })
    );
    addAuditLog(`Bibliothèque: Retour de livre ID ${bookId}`);
  };

  // Currency Formatter
  const formatMoney = (amountInEUR: number): string => {
    if (currency === 'EUR') {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amountInEUR);
    } else if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amountInEUR * 1.08);
    } else {
      // XOF FCFA
      const xof = Math.round(amountInEUR * 655.957);
      return `${xof.toLocaleString('fr-FR')} FCFA`;
    }
  };

  // Translations
  const t = (key: string): string => {
    const dictionary: Record<string, Record<Language, string>> = {
      dashboard: { FR: 'Tableau de Bord Lycée', EN: 'High School Dashboard', ES: 'Panel de Control Liceo' },
      academic: { FR: 'Gestion des Élèves & Classes', EN: 'Students & Classes', ES: 'Gestión de Alumnos y Clases' },
      pedagogy: { FR: 'Cahier de Textes, Notes & BAC', EN: 'Grades & Baccalaureate', ES: 'Notas y Exámenes Bac' },
      staff: { FR: 'Corps Enseignant & Vie Scolaire', EN: 'Teachers & CPE Staff', ES: 'Profesores y Vida Escolar' },
      finances: { FR: 'Scolarité, Cantine & Internat', EN: 'Tuition, Canteen & Dorms', ES: 'Matrícula, Comedor e Internado' },
      infrastructure: { FR: 'Salles, Labos & Internat', EN: 'Facilities & Labs', ES: 'Aulas, Labs e Internado' },
      communication: { FR: 'Portail Pronote & Messagerie', EN: 'Parents/Students Portal', ES: 'Portal Familias y Mensajería' },
      library: { FR: 'CDI Numérique & Manuels', EN: 'CDI Library & Textbooks', ES: 'Biblioteca CDI y Libros' },
      research: { FR: 'Orientation & Parcoursup', EN: 'Guidance & Parcoursup', ES: 'Orientación y Parcoursup' },
      studentLife: { FR: 'Vie Lycéenne (MDL & CVL)', EN: 'Student Life & Clubs', ES: 'Vida en el Liceo y Clubs' },
      security: { FR: 'Sécurité & Badges Cantine', EN: 'Security & Access Control', ES: 'Seguridad y Fichajes' },
      aiPredictive: { FR: 'Détection Décrochage IA', EN: 'AI Dropout Prevention', ES: 'Detección Abandono IA' }
    };

    return dictionary[key]?.[language] || key;
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        rolePinCodes,
        updateRolePinCode,
        verifyRolePin,
        language,
        setLanguage,
        currency,
        setCurrency,
        activeModule,
        setActiveModule,
        globalSearchQuery,
        setGlobalSearchQuery,
        students,
        teachers,
        courses,
        timetable,
        grades,
        attendance,
        payments,
        expenses,
        facilities,
        dorms,
        books,
        researchProjects,
        clubs,
        auditLogs,
        addStudent,
        updateStudent,
        deleteStudent,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addCourse,
        addGrade,
        addAttendanceRecord,
        addPaymentInvoice,
        markPaymentPaid,
        addExpense,
        bookFacilityRoom,
        borrowBook,
        returnBook,
        addAuditLog,
        formatMoney,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
