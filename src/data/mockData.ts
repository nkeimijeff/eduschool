import {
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

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-1',
    matricule: 'TLE-2025-001',
    firstName: 'Amadou',
    lastName: 'Diallo',
    email: 'a.diallo@lycee.edu.fr',
    phone: '+33 6 12 34 56 78',
    dateOfBirth: '2008-05-14',
    address: '12 Rue de la République, Paris',
    gender: 'M',
    className: 'Terminale C',
    major: 'Série C - Mathématiques & Physique-Chimie',
    level: 'Terminale',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    parentName: 'Ousmane Diallo',
    parentContact: '+33 6 99 88 77 66',
    gpa: 16.5,
    unjustifiedAbsences: 1,
    totalAbsences: 3,
    paymentStatus: 'UpToDate',
    tuitionTotal: 350000,
    tuitionPaid: 350000,
    dormRoom: 'Internat Garçons - Ch. 104',
    scholarshipStatus: 'Bourse Nationale Échelon 6',
    rfidBadgeId: 'RFID-8820-A',
    behaviorNotes: 'Délégué de classe Terminale C. Excellent niveau en Maths & Physique, visant CPGE Scientifique.'
  },
  {
    id: 'std-2',
    matricule: 'TLE-2025-002',
    firstName: 'Sophie',
    lastName: 'Martin',
    email: 's.martin@lycee.edu.fr',
    phone: '+33 6 98 76 54 32',
    dateOfBirth: '2008-02-20',
    address: '45 Avenue Foch, Lyon',
    gender: 'F',
    className: 'Terminale D',
    major: 'Série D - SVT, Chimie & Biologie',
    level: 'Terminale',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    parentName: 'Jean Martin',
    parentContact: '+33 6 11 22 33 44',
    gpa: 15.2,
    unjustifiedAbsences: 0,
    totalAbsences: 2,
    paymentStatus: 'UpToDate',
    tuitionTotal: 350000,
    tuitionPaid: 350000,
    scholarshipStatus: 'Aucune',
    rfidBadgeId: 'RFID-9041-B',
    behaviorNotes: 'Élève sérieuse en Terminale D (Sciences Expérimentales). LV2 Espagnol.'
  },
  {
    id: 'std-3',
    matricule: '1RE-2025-003',
    firstName: 'Kouassi',
    lastName: 'Kouadio',
    email: 'k.kouadio@lycee.edu.fr',
    phone: '+225 07 08 09 10 11',
    dateOfBirth: '2007-11-03',
    address: 'Internat du Lycée',
    gender: 'M',
    className: '1ère D',
    major: 'Série D - Sciences de la Vie et de la Terre',
    level: 'Première',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    parentName: 'Awa Kouadio',
    parentContact: '+225 01 02 03 04 05',
    gpa: 11.2,
    unjustifiedAbsences: 5,
    totalAbsences: 9,
    paymentStatus: 'Late',
    tuitionTotal: 350000,
    tuitionPaid: 0,
    dormRoom: 'Internat Garçons - Ch. 210',
    scholarshipStatus: 'Aide Cantine',
    rfidBadgeId: 'RFID-1002-C',
    behaviorNotes: 'Élève en 1ère D. LV2 Arabe. Nécessite un suivi renforcé en SVT et Physiques.'
  },
  {
    id: 'std-4',
    matricule: '1RE-2025-004',
    firstName: 'Amina',
    lastName: 'Benali',
    email: 'a.benali@lycee.edu.fr',
    phone: '+33 7 44 55 66 77',
    dateOfBirth: '2008-08-11',
    address: '18 Rue Victor Hugo, Lille',
    gender: 'F',
    className: '1ère C',
    major: 'Série C - Mathématiques & Physique',
    level: 'Première',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    parentName: 'Tariq Benali',
    parentContact: '+33 6 55 44 33 22',
    gpa: 17.8,
    unjustifiedAbsences: 0,
    totalAbsences: 1,
    paymentStatus: 'UpToDate',
    tuitionTotal: 350000,
    tuitionPaid: 350000,
    scholarshipStatus: 'Bourse Nationale Échelon 1',
    rfidBadgeId: 'RFID-3044-D',
    behaviorNotes: 'Excellents résultats en 1ère C. LV2 Chinois. Félicitations du Conseil de Classe.'
  },
  {
    id: 'std-5',
    matricule: '2ND-2025-005',
    firstName: 'Lucas',
    lastName: 'Dubois',
    email: 'l.dubois@lycee.edu.fr',
    phone: '+33 6 88 11 22 33',
    dateOfBirth: '2009-12-01',
    address: '8 Boulevard Carnot, Bordeaux',
    gender: 'M',
    className: '2nde C',
    major: 'Seconde Série C - Sciences & Mathématiques',
    level: 'Seconde',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    parentName: 'Claire Dubois',
    parentContact: '+33 6 77 88 99 00',
    gpa: 13.2,
    unjustifiedAbsences: 2,
    totalAbsences: 4,
    paymentStatus: 'Pending',
    tuitionTotal: 350000,
    tuitionPaid: 200000,
    scholarshipStatus: 'Aucune',
    rfidBadgeId: 'RFID-5012-E',
    behaviorNotes: 'Bonne adaptation en Seconde C. LV2 Allemand. Option orientation 1ère C ou 1ère D.'
  },
  {
    id: 'std-6',
    matricule: '3EM-2025-006',
    firstName: 'Léa',
    lastName: 'Bernard',
    email: 'l.bernard@college.edu.fr',
    phone: '+33 6 44 33 22 11',
    dateOfBirth: '2011-04-18',
    address: '25 Rue Molière, Nantes',
    gender: 'F',
    className: '3ème',
    major: 'Classe de 3ème - LV2 Espagnol & Prépa DNB',
    level: '3ème',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    parentName: 'Marc Bernard',
    parentContact: '+33 6 12 90 87 65',
    gpa: 14.8,
    unjustifiedAbsences: 0,
    totalAbsences: 2,
    paymentStatus: 'UpToDate',
    tuitionTotal: 280000,
    tuitionPaid: 280000,
    scholarshipStatus: 'Bourse Nationale Échelon 1',
    rfidBadgeId: 'RFID-3006-F',
    behaviorNotes: 'Très bonne élève de 3ème. Préparation efficace au Brevet DNB. LV2 Espagnol.'
  },
  {
    id: 'std-7',
    matricule: '4EM-2025-007',
    firstName: 'Youssef',
    lastName: 'Mansouri',
    email: 'y.mansouri@college.edu.fr',
    phone: '+33 7 11 22 33 44',
    dateOfBirth: '2012-09-05',
    address: '14 Avenue de la Gare, Strasbourg',
    gender: 'M',
    className: '4ème',
    major: 'Classe de 4ème - LV2 Arabe',
    level: '4ème',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    parentName: 'Samir Mansouri',
    parentContact: '+33 6 44 11 99 88',
    gpa: 12.5,
    unjustifiedAbsences: 1,
    totalAbsences: 3,
    paymentStatus: 'Pending',
    tuitionTotal: 280000,
    tuitionPaid: 140000,
    scholarshipStatus: 'Aucune',
    rfidBadgeId: 'RFID-4007-G',
    behaviorNotes: '4ème. Matières communes très réussies. LV2 Arabe.'
  },
  {
    id: 'std-8',
    matricule: '5EM-2025-008',
    firstName: 'Inès',
    lastName: 'Petit',
    email: 'i.petit@college.edu.fr',
    phone: '+33 6 77 66 55 44',
    dateOfBirth: '2013-03-22',
    address: '3 Impasse des Lilas, Toulouse',
    gender: 'F',
    className: '5ème',
    major: 'Classe de 5ème - Tronc Commun Cycle 4',
    level: '5ème',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=250',
    parentName: 'Valérie Petit',
    parentContact: '+33 6 33 22 11 00',
    gpa: 15.9,
    unjustifiedAbsences: 0,
    totalAbsences: 1,
    paymentStatus: 'Pending',
    tuitionTotal: 280000,
    tuitionPaid: 180000,
    scholarshipStatus: 'Aucune',
    rfidBadgeId: 'RFID-5008-H',
    behaviorNotes: 'Excellente élève en 5ème. Préparation du choix de LV2 pour la 4ème.'
  },
  {
    id: 'std-9',
    matricule: '6EM-2025-009',
    firstName: 'Thomas',
    lastName: 'Morel',
    email: 't.morel@college.edu.fr',
    phone: '+33 6 55 44 88 99',
    dateOfBirth: '2014-07-10',
    address: '9 Rue Pasteur, Nice',
    gender: 'M',
    className: '6ème',
    major: 'Classe de 6ème - Adaptation Cycle 3',
    level: '6ème',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=250',
    parentName: 'Antoine Morel',
    parentContact: '+33 6 88 44 22 11',
    gpa: 13.7,
    unjustifiedAbsences: 0,
    totalAbsences: 2,
    paymentStatus: 'Late',
    tuitionTotal: 280000,
    tuitionPaid: 0,
    scholarshipStatus: 'Aide Cantine',
    rfidBadgeId: 'RFID-6009-I',
    behaviorNotes: 'Classe de 6ème. Bon début d\'année scolaire en collège.'
  },
  {
    id: 'std-10',
    matricule: 'TLE-2025-010',
    firstName: 'Claire',
    lastName: 'Rousseau',
    email: 'c.rousseau@lycee.edu.fr',
    phone: '+33 6 11 99 88 77',
    dateOfBirth: '2008-01-15',
    address: '14 Rue des Écoles, Paris',
    gender: 'F',
    className: 'Terminale A',
    major: 'Série A - Littéraire, Philosophie & LV2 Espagnol',
    level: 'Terminale',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    parentName: 'Hélène Rousseau',
    parentContact: '+33 6 22 33 44 55',
    gpa: 16.8,
    unjustifiedAbsences: 0,
    totalAbsences: 1,
    paymentStatus: 'UpToDate',
    tuitionTotal: 350000,
    tuitionPaid: 350000,
    scholarshipStatus: 'Bourse Nationale Échelon 1',
    rfidBadgeId: 'RFID-7010-J',
    behaviorNotes: 'Terminale A Littéraire. Excellente en Philosophie, Lettres & LV2 Espagnol. Projet CPGE Hypokhâgne.'
  },
  {
    id: 'std-11',
    matricule: '1RE-2025-011',
    firstName: 'Ibrahima',
    lastName: 'Sow',
    email: 'i.sow@lycee.edu.fr',
    phone: '+33 7 88 77 66 55',
    dateOfBirth: '2007-06-25',
    address: '22 Avenue Jean Jaurès, Lyon',
    gender: 'M',
    className: '1ère A',
    major: 'Série A - Lettres, Histoire & LV2 Allemand',
    level: 'Première',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    parentName: 'Mamadou Sow',
    parentContact: '+33 6 44 33 22 11',
    gpa: 14.5,
    unjustifiedAbsences: 1,
    totalAbsences: 3,
    paymentStatus: 'Pending',
    tuitionTotal: 350000,
    tuitionPaid: 250000,
    scholarshipStatus: 'Aucune',
    rfidBadgeId: 'RFID-1011-K',
    behaviorNotes: '1ère A Littéraire. Épreuves anticipées de Français en préparation. Passionné de Littérature.'
  },
  {
    id: 'std-12',
    matricule: '2ND-2025-012',
    firstName: 'Camille',
    lastName: 'Lefèvre',
    email: 'c.lefevre@lycee.edu.fr',
    phone: '+33 6 33 22 11 00',
    dateOfBirth: '2009-04-12',
    address: '5 Rue Victor Hugo, Marseille',
    gender: 'F',
    className: '2nde A',
    major: 'Seconde Série A - Littéraire & LV2 Chinois',
    level: 'Seconde',
    status: 'Inscrit',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    parentName: 'Éric Lefèvre',
    parentContact: '+33 6 99 00 11 22',
    gpa: 15.0,
    unjustifiedAbsences: 0,
    totalAbsences: 2,
    paymentStatus: 'UpToDate',
    tuitionTotal: 350000,
    tuitionPaid: 350000,
    scholarshipStatus: 'Aucune',
    rfidBadgeId: 'RFID-2012-L',
    behaviorNotes: '2nde A Littéraire. Très appliquée en LV2 Chinois & Français.'
  }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: 'tch-1',
    employeeId: 'ENS-101',
    firstName: 'M. Laurent',
    lastName: 'Moreau',
    email: 'l.moreau@lycee.edu.fr',
    phone: '+33 6 11 00 22 33',
    department: 'Mathématiques & NSI',
    specialty: 'Professeur Agrégé de Mathématiques',
    contractType: 'Titulaire CAPES/Agrégation',
    monthlySalary: 3400,
    subjects: ['Spécialité Mathématiques', 'NSI (Numérique et Sciences Informatiques)', 'Option Maths Expertes'],
    totalHoursPerWeek: 18,
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250',
    availability: ['Lundi Matin', 'Mardi Après-midi', 'Jeudi Matin'],
    leaveBalanceDays: 18,
    performanceScore: 94,
    isProfPrincipal: true,
    assignedClass: 'Terminale Général 1'
  },
  {
    id: 'tch-2',
    employeeId: 'ENS-102',
    firstName: 'Mme Fatima',
    lastName: 'Zahra',
    email: 'f.zahra@lycee.edu.fr',
    phone: '+33 6 22 33 44 55',
    department: 'Physique-Chimie',
    specialty: 'Professeur Certifié Physique-Chimie',
    contractType: 'Titulaire CAPES/Agrégation',
    monthlySalary: 3100,
    subjects: ['Physique-Chimie Spécialité', 'Sciences Physiques STMG'],
    totalHoursPerWeek: 18,
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    availability: ['Mercredi Matin', 'Jeudi Après-midi', 'Vendredi Toute la journée'],
    leaveBalanceDays: 22,
    performanceScore: 98,
    isProfPrincipal: false
  },
  {
    id: 'tch-3',
    employeeId: 'ENS-103',
    firstName: 'M. Marc',
    lastName: 'Lefebvre',
    email: 'm.lefebvre@lycee.edu.fr',
    phone: '+33 6 33 44 55 66',
    department: 'Philosophie & Lettres',
    specialty: 'Professeur de Philosophie',
    contractType: 'Titulaire CAPES/Agrégation',
    monthlySalary: 2900,
    subjects: ['Philosophie Terminale', 'Humanités, Littérature et Philosophie (HLP)'],
    totalHoursPerWeek: 15,
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
    availability: ['Mardi Matin', 'Vendredi Matin'],
    leaveBalanceDays: 12,
    performanceScore: 90,
    isProfPrincipal: true,
    assignedClass: 'Première Général 3'
  }
];

export const INITIAL_COURSES: Course[] = [
  // Premier Cycle (6e, 5e, 4e, 3e)
  {
    id: 'crs-1',
    code: 'MATH-1CYCLE',
    name: 'Mathématiques (6e, 5e, 4e, 3e & Lycée)',
    department: 'Mathématiques',
    coefficient: 4,
    teacherId: 'tch-1',
    teacherName: 'M. Laurent Moreau',
    hoursTotal: 120,
    description: 'Calcul, algèbre, géométrie et résolution de problèmes.'
  },
  {
    id: 'crs-2',
    code: 'EPS-ALL',
    name: 'EPS - Éducation Physique et Sportive (6e à Tle)',
    department: 'Éducation Physique',
    coefficient: 2,
    teacherId: 'tch-1',
    teacherName: 'Équipe EPS',
    hoursTotal: 60,
    description: 'Sports collectifs, athlétisme, endurance et santé.'
  },
  {
    id: 'crs-3',
    code: 'TM-ALL',
    name: 'TM - Travaux Manuel & Technologie (6e à Tle)',
    department: 'Technologie & Métiers',
    coefficient: 2,
    teacherId: 'tch-2',
    teacherName: 'Enseignants TM',
    hoursTotal: 60,
    description: 'Bricolage, dessin technique, réalisation de projets manuels et technologiques.'
  },
  {
    id: 'crs-4',
    code: 'HIST-GEO',
    name: 'Histoire-Géographie & EMC (6e à Tle)',
    department: 'Sciences Humaines',
    coefficient: 3,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 90,
    description: 'Histoire ancienne, contemporaine, géographie et éducation civique.'
  },
  {
    id: 'crs-5',
    code: 'LANG-CULT',
    name: 'Langue & Culture Générale (6e, 5e, 4e, 3e)',
    department: 'Humanités',
    coefficient: 3,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 80,
    description: 'Initiation à la culture générale, patrimoine, mythologie et expression orale.'
  },
  {
    id: 'crs-6',
    code: 'PHY-1CYCLE',
    name: 'Physique (6e, 5e, 4e, 3e)',
    department: 'Sciences Physiques',
    coefficient: 3,
    teacherId: 'tch-2',
    teacherName: 'Mme Fatima Zahra',
    hoursTotal: 80,
    description: 'Initiation à la physique, états de la matière, électricité et optique.'
  },
  {
    id: 'crs-7',
    code: 'ORTHO-1C',
    name: 'Orthographe (6e, 5e, 4e, 3e)',
    department: 'Lettres',
    coefficient: 2,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 50,
    description: 'Règles d\'orthographe grammaticale et d\'usage, accords et exercices pratiques.'
  },
  {
    id: 'crs-8',
    code: 'REDAC-1C',
    name: 'Rédaction & Expression Écrite (6e, 5e, 4e, 3e)',
    department: 'Lettres',
    coefficient: 3,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 60,
    description: 'Techniques de narration, de description et de structuration du texte.'
  },
  {
    id: 'crs-9',
    code: 'DICTEE-1C',
    name: 'Dictée & Maîtrise de la Langue (6e, 5e, 4e, 3e)',
    department: 'Lettres',
    coefficient: 2,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 50,
    description: 'Exercices de dictée préparée et négociée, vérification du vocabulaire.'
  },
  {
    id: 'crs-10',
    code: 'ANG-LV1',
    name: 'Anglais LV1 (6e à Tle)',
    department: 'Langues Vivantes',
    coefficient: 3,
    teacherId: 'tch-3',
    teacherName: 'Mme Schmidt',
    hoursTotal: 90,
    description: 'Grammaire anglaise, compréhension orale et écrite, expression guidée.'
  },

  // Langues Vivantes 2 (4e, 3e & Série A)
  {
    id: 'crs-11',
    code: 'LV2-ALL',
    name: 'Allemand LV2 (4e, 3e, 2nde A, 1ère A, Tle A)',
    department: 'Langues Vivantes LV2',
    coefficient: 4,
    teacherId: 'tch-3',
    teacherName: 'Mme Ingrid Schmidt',
    hoursTotal: 90,
    description: 'Apprentissage et renforcement de l\'allemand LV2.'
  },
  {
    id: 'crs-12',
    code: 'LV2-ESP',
    name: 'Espagnol LV2 (4e, 3e, 2nde A, 1ère A, Tle A)',
    department: 'Langues Vivantes LV2',
    coefficient: 4,
    teacherId: 'tch-3',
    teacherName: 'Mme Isabel Garcia',
    hoursTotal: 90,
    description: 'Apprentissage et renforcement de l\'espagnol LV2.'
  },
  {
    id: 'crs-13',
    code: 'LV2-ARA',
    name: 'Arabe LV2 (4e, 3e, 2nde A, 1ère A, Tle A)',
    department: 'Langues Vivantes LV2',
    coefficient: 4,
    teacherId: 'tch-2',
    teacherName: 'Mme Fatima Zahra',
    hoursTotal: 90,
    description: 'Apprentissage et renforcement de la langue arabe LV2.'
  },
  {
    id: 'crs-14',
    code: 'LV2-CHI',
    name: 'Chinois LV2 (4e, 3e, 2nde A, 1ère A, Tle A)',
    department: 'Langues Vivantes LV2',
    coefficient: 4,
    teacherId: 'tch-1',
    teacherName: 'Mme Li Wei',
    hoursTotal: 90,
    description: 'Apprentissage et renforcement du chinois mandarin LV2.'
  },

  // Second Cycle - Série A (2nde A, 1ère A, Terminale A)
  {
    id: 'crs-15',
    code: 'PHIL-A',
    name: 'Philosophie (2nde A, 1ère A, Terminale A)',
    department: 'Philosophie',
    coefficient: 5,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 120,
    description: 'Notions philosophiques, réflexion critique, dissertation et explication de texte.'
  },
  {
    id: 'crs-16',
    code: 'LIT-A',
    name: 'Littérature (2nde A, 1ère A, Terminale A)',
    department: 'Lettres',
    coefficient: 5,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 120,
    description: 'Grandes œuvres littéraires, genres, courants et critique littéraire.'
  },
  {
    id: 'crs-17',
    code: 'FR-LANGUE',
    name: 'Langue Française (2nde A, 2nde C, 1ère A/C/D, Tle A/C/D)',
    department: 'Lettres',
    coefficient: 4,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 100,
    description: 'Linguistique, stylistique, syntaxe et grammaire française supérieure.'
  },

  // Second Cycle - Série C & D (2nde C, 1ère C/D, Terminale C/D)
  {
    id: 'crs-18',
    code: 'PHY-CHIM-C',
    name: 'Physique-Chimie (2nde C, 1ère C/D, Terminale C/D)',
    department: 'Sciences Physiques & Chimie',
    coefficient: 6,
    teacherId: 'tch-2',
    teacherName: 'Mme Fatima Zahra',
    hoursTotal: 140,
    description: 'Mécanique, électricité, chimie organique, solutions aqueuses et TP de laboratoire.'
  },
  {
    id: 'crs-19',
    code: 'DISSERT-C',
    name: 'Dissertation (2nde C, 1ère C/D, Terminale C/D)',
    department: 'Lettres & Philosophie',
    coefficient: 3,
    teacherId: 'tch-3',
    teacherName: 'M. Marc Lefebvre',
    hoursTotal: 80,
    description: 'Méthodologie de la dissertation littéraire et philosophique pour séries scientifiques.'
  }
];

export const INITIAL_TIMETABLE: TimetableSlot[] = [
  // LUNDI (2 Pauses : 10:00-10:15 & 13:00-13:30 | Fin à 15:30)
  {
    id: 'ts-1-c1',
    day: 'Lundi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Mathématiques & Français (1er Cycle)',
    className: '6ème & 5ème',
    teacherName: 'M. Laurent Moreau',
    roomName: 'Salle 101 - Tronc Commun',
    color: 'bg-blue-500/10 text-blue-700 border-blue-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-1-c2',
    day: 'Lundi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Physique & Analyse Spécialité (2nd Cycle)',
    className: '2nde C, 1ère C, Terminale C',
    teacherName: 'Mme Fatima Zahra',
    roomName: 'Salle 201 - Sciences',
    color: 'bg-purple-500/10 text-purple-700 border-purple-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p1-lun',
    day: 'Lundi',
    timeSlot: '10:00 - 10:15',
    courseName: '☕ Pause 1 : Récréation Matin',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Surveillance Vie Scolaire',
    roomName: 'Cour de Récréation',
    color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-2-c1',
    day: 'Lundi',
    timeSlot: '10:15 - 13:00',
    courseName: 'Allemand & Espagnol LV2 (1er Cycle)',
    className: '4ème, 4ème Lit, 3ème, 3ème Lit',
    teacherName: 'Mme Schmidt & Mme Garcia',
    roomName: 'Salle 105 - Langues',
    color: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-2-c2',
    day: 'Lundi',
    timeSlot: '10:15 - 13:00',
    courseName: 'Philosophie & Humanités (2nd Cycle)',
    className: '2nde A, 1ère A, Terminale A',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Salle 104 - Lettres',
    color: 'bg-amber-500/10 text-amber-700 border-amber-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p2-lun',
    day: 'Lundi',
    timeSlot: '13:00 - 13:30',
    courseName: '🍽️ Pause 2 : Déjeuner & Repos',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Service Restauration / Cantine',
    roomName: 'Refectoire / Foyer',
    color: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-3-c1',
    day: 'Lundi',
    timeSlot: '13:30 - 15:30',
    courseName: 'Histoire-Géographie & EMC (1er Cycle)',
    className: '6ème, 5ème, 4ème Lit, 3ème Lit',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Salle 102',
    color: 'bg-sky-500/10 text-sky-700 border-sky-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-3-c2',
    day: 'Lundi',
    timeSlot: '13:30 - 15:30',
    courseName: 'SVT & Chimie Biologique (2nd Cycle)',
    className: '1ère D & Terminale D',
    teacherName: 'Mme Fatima Zahra',
    roomName: 'Labo SVT 1',
    color: 'bg-teal-500/10 text-teal-700 border-teal-200',
    cycle: '2nd Cycle'
  },

  // MARDI (2 Pauses : 10:00-10:15 & 13:00-13:30 | Fin à 15:30)
  {
    id: 'ts-4-c1',
    day: 'Mardi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Français & Expression Écrite (1er Cycle)',
    className: '6ème, 5ème, 4ème Lit',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Salle 102 - Français',
    color: 'bg-indigo-500/10 text-indigo-700 border-indigo-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-4-c2',
    day: 'Mardi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Mathématiques Spécialités C (2nd Cycle)',
    className: '2nde C, 1ère C, Terminale C',
    teacherName: 'M. Laurent Moreau',
    roomName: 'Salle 201',
    color: 'bg-blue-500/10 text-blue-700 border-blue-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p1-mar',
    day: 'Mardi',
    timeSlot: '10:00 - 10:15',
    courseName: '☕ Pause 1 : Récréation Matin',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Surveillance Vie Scolaire',
    roomName: 'Cour de Récréation',
    color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-5-c1',
    day: 'Mardi',
    timeSlot: '10:15 - 13:00',
    courseName: 'SVT & Physique Initiation (1er Cycle)',
    className: '4ème, 4ème Lit, 3ème, 3ème Lit',
    teacherName: 'Mme Fatima Zahra',
    roomName: 'Labo SVT 2',
    color: 'bg-teal-500/10 text-teal-700 border-teal-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-5-c2',
    day: 'Mardi',
    timeSlot: '10:15 - 13:00',
    courseName: 'LV2 Arabe & Chinois (2nd Cycle)',
    className: '2nde A, 1ère A, Terminale A',
    teacherName: 'Mme Zahra & Mme Li Wei',
    roomName: 'Salle 108 - Langues Orientales',
    color: 'bg-rose-500/10 text-rose-700 border-rose-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p2-mar',
    day: 'Mardi',
    timeSlot: '13:00 - 13:30',
    courseName: '🍽️ Pause 2 : Déjeuner & Repos',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Service Restauration / Cantine',
    roomName: 'Refectoire / Foyer',
    color: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-6-c1',
    day: 'Mardi',
    timeSlot: '13:30 - 15:30',
    courseName: 'Éducation Physique & Sportive (1er Cycle)',
    className: '6ème, 5ème, 4ème, 3ème',
    teacherName: 'Équipe EPS Collège',
    roomName: 'Gymnase / Plateau EPS',
    color: 'bg-orange-500/10 text-orange-700 border-orange-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-6-c2',
    day: 'Mardi',
    timeSlot: '13:30 - 15:30',
    courseName: 'Littérature Comparée & Philosophie (2nd Cycle)',
    className: '1ère A & Terminale A',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Amphi Lettres',
    color: 'bg-amber-500/10 text-amber-700 border-amber-200',
    cycle: '2nd Cycle'
  },

  // MERCREDI (1 Pause : 10:00-10:15 | Fin des cours à 13:30)
  {
    id: 'ts-7-c1',
    day: 'Mercredi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Préparation Brevet DNB & Devoirs (1er Cycle)',
    className: '3ème & 3ème Littéraire',
    teacherName: 'M. Moreau & M. Lefebvre',
    roomName: 'Salle 103 - DNB',
    color: 'bg-sky-500/10 text-sky-700 border-sky-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-7-c2',
    day: 'Mercredi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Évaluations Séquentielles & DS (2nd Cycle)',
    className: '2nde, 1ère, Terminale (A/C/D)',
    teacherName: 'Professeurs Principaux',
    roomName: 'Grande Salle Examens',
    color: 'bg-purple-500/10 text-purple-700 border-purple-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p1-mer',
    day: 'Mercredi',
    timeSlot: '10:00 - 10:15',
    courseName: '☕ Pause Unique : Récréation Matin',
    className: 'Tous Niveaux',
    teacherName: 'Surveillance Vie Scolaire',
    roomName: 'Cour de Récréation',
    color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-8-c1',
    day: 'Mercredi',
    timeSlot: '10:15 - 13:30',
    courseName: 'Ateliers Langues & Culture (1er Cycle)',
    className: '6ème, 5ème, 4ème Lit, 3ème Lit',
    teacherName: 'Enseignants LV2 & Français',
    roomName: 'Médiathèque CDI',
    color: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-8-c2',
    day: 'Mercredi',
    timeSlot: '10:15 - 13:30',
    courseName: 'Travaux Pratiques & Soutien Bac (2nd Cycle)',
    className: '1ère C/D & Terminale A/C/D',
    teacherName: 'Équipe Enseignants Lycée',
    roomName: 'Labos & Salles 201-205',
    color: 'bg-indigo-500/10 text-indigo-700 border-indigo-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-fin-mer',
    day: 'Mercredi',
    timeSlot: '13:30 - 18:00',
    courseName: '🏁 Fin des Cours à 13h30 (Après-midi Libre)',
    className: 'Tous Niveaux - Activités Sportives & Clubs',
    teacherName: 'Association Sportive & Culturelle',
    roomName: 'Gymnase & Stades',
    color: 'bg-slate-100 text-slate-500 border-slate-200 italic',
    cycle: 'Tous'
  },

  // JEUDI (2 Pauses : 10:00-10:15 & 13:00-13:30 | Fin à 15:30)
  {
    id: 'ts-9-c1',
    day: 'Jeudi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Français & Humanités Anciennes (1er Cycle)',
    className: '4ème Lit, 3ème Lit',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Salle 104',
    color: 'bg-amber-500/10 text-amber-700 border-amber-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-9-c2',
    day: 'Jeudi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Épreuves Anticipées Français EAF (2nd Cycle)',
    className: '1ère A, 1ère C, 1ère D',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Amphi Lettres',
    color: 'bg-amber-500/10 text-amber-700 border-amber-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p1-jeu',
    day: 'Jeudi',
    timeSlot: '10:00 - 10:15',
    courseName: '☕ Pause 1 : Récréation Matin',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Surveillance Vie Scolaire',
    roomName: 'Cour de Récréation',
    color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-10-c1',
    day: 'Jeudi',
    timeSlot: '10:15 - 13:00',
    courseName: 'Mathématiques & Géométrie (1er Cycle)',
    className: '6ème, 5ème, 4ème, 3ème',
    teacherName: 'M. Laurent Moreau',
    roomName: 'Salle 101',
    color: 'bg-blue-500/10 text-blue-700 border-blue-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-10-c2',
    day: 'Jeudi',
    timeSlot: '10:15 - 13:00',
    courseName: 'TP Physique-Chimie Labo Spé C (2nd Cycle)',
    className: 'Terminale C',
    teacherName: 'Mme Fatima Zahra',
    roomName: 'Labo Physique 2',
    color: 'bg-purple-500/10 text-purple-700 border-purple-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p2-jeu',
    day: 'Jeudi',
    timeSlot: '13:00 - 13:30',
    courseName: '🍽️ Pause 2 : Déjeuner & Repos',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Service Restauration / Cantine',
    roomName: 'Refectoire / Foyer',
    color: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-11-c1',
    day: 'Jeudi',
    timeSlot: '13:30 - 15:30',
    courseName: 'Sciences & Technologie (1er Cycle)',
    className: '6ème, 5ème',
    teacherName: 'Mme Fatima Zahra',
    roomName: 'Labo SVT 2',
    color: 'bg-teal-500/10 text-teal-700 border-teal-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-11-c2',
    day: 'Jeudi',
    timeSlot: '13:30 - 15:30',
    courseName: 'LV2 Espagnol, Allemand, Arabe, Chinois (2nd Cycle)',
    className: '2nde A/C, 1ère A/C/D, Tle A/C/D',
    teacherName: 'Équipe Langues LV2',
    roomName: 'Pôle Langues 201-205',
    color: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    cycle: '2nd Cycle'
  },

  // VENDREDI (2 Pauses : 10:00-10:15 & 13:00-13:30 | Fin à 15:30)
  {
    id: 'ts-12-c1',
    day: 'Vendredi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Anglais LV1 & Expression (1er Cycle)',
    className: '6ème, 5ème, 4ème Lit, 3ème Lit',
    teacherName: 'Mme Schmidt',
    roomName: 'Salle 105',
    color: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-12-c2',
    day: 'Vendredi',
    timeSlot: '08:00 - 10:00',
    courseName: 'Série A : Philosophie du Bac (2nd Cycle)',
    className: 'Terminale A',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Salle 104 - Terminales A',
    color: 'bg-amber-500/10 text-amber-700 border-amber-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p1-ven',
    day: 'Vendredi',
    timeSlot: '10:00 - 10:15',
    courseName: '☕ Pause 1 : Récréation Matin',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Surveillance Vie Scolaire',
    roomName: 'Cour de Récréation',
    color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-13-c1',
    day: 'Vendredi',
    timeSlot: '10:15 - 13:00',
    courseName: 'SVT & Chimie Découverte (1er Cycle)',
    className: '5ème, 4ème Lit, 3ème Lit',
    teacherName: 'Mme Fatima Zahra',
    roomName: 'Labo SVT 2',
    color: 'bg-teal-500/10 text-teal-700 border-teal-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-13-c2',
    day: 'Vendredi',
    timeSlot: '10:15 - 13:00',
    courseName: 'Mathématiques Approfondies Spé C (2nd Cycle)',
    className: '1ère C & Terminale C',
    teacherName: 'M. Laurent Moreau',
    roomName: 'Salle 201',
    color: 'bg-blue-500/10 text-blue-700 border-blue-200',
    cycle: '2nd Cycle'
  },
  {
    id: 'ts-p2-ven',
    day: 'Vendredi',
    timeSlot: '13:00 - 13:30',
    courseName: '🍽️ Pause 2 : Déjeuner & Repos',
    className: 'Tous Niveaux (1er & 2nd Cycle)',
    teacherName: 'Service Restauration / Cantine',
    roomName: 'Refectoire / Foyer',
    color: 'bg-indigo-100 text-indigo-900 border-indigo-300 font-bold',
    cycle: 'Tous'
  },
  {
    id: 'ts-14-c1',
    day: 'Vendredi',
    timeSlot: '13:30 - 15:30',
    courseName: 'Atelier Littéraire & Théâtre (1er Cycle)',
    className: '4ème Lit & 3ème Lit',
    teacherName: 'M. Marc Lefebvre',
    roomName: 'Médiathèque CDI',
    color: 'bg-rose-500/10 text-rose-700 border-rose-200',
    cycle: '1er Cycle'
  },
  {
    id: 'ts-14-c2',
    day: 'Vendredi',
    timeSlot: '13:30 - 15:30',
    courseName: 'Éducation Physique & Sportive EPS (2nd Cycle)',
    className: '2nde, 1ère, Terminale',
    teacherName: 'Équipe EPS Lycée',
    roomName: 'Gymnase & Stades',
    color: 'bg-orange-500/10 text-orange-700 border-orange-200',
    cycle: '2nd Cycle'
  }
];

export const INITIAL_GRADES: Grade[] = [
  {
    id: 'grd-1',
    studentId: 'std-1',
    studentName: 'Amadou Diallo',
    courseId: 'crs-1',
    courseName: 'Mathématiques Spécialité',
    examType: 'Devoir Surveillé (DS)',
    score: 17.5,
    coefficient: 3,
    date: '2025-01-15',
    comment: 'Excellente maîtrise des suites et du calcul intégral.',
    term: 'Trimestre 2'
  },
  {
    id: 'grd-2',
    studentId: 'std-1',
    studentName: 'Amadou Diallo',
    courseId: 'crs-2',
    courseName: 'Physique-Chimie Spécialité',
    examType: 'TP Sciences',
    score: 16.0,
    coefficient: 1.5,
    date: '2025-01-20',
    comment: 'Manipulation rigoureuse lors du titrage acido-basique.',
    term: 'Trimestre 2'
  },
  {
    id: 'grd-3',
    studentId: 'std-3',
    studentName: 'Kouassi Kouadio',
    courseId: 'crs-1',
    courseName: 'Mathématiques Spécialité',
    examType: 'Devoir Surveillé (DS)',
    score: 8.5,
    coefficient: 3,
    date: '2025-01-18',
    comment: 'Lacunes importantes sur les formules de trigonométrie. Soutien demandé.',
    term: 'Trimestre 2'
  },
  {
    id: 'grd-4',
    studentId: 'std-4',
    studentName: 'Amina Benali',
    courseId: 'crs-3',
    courseName: 'Philosophie Tronc Commun',
    examType: 'Bac Blanc',
    score: 18.0,
    coefficient: 4,
    date: '2025-01-10',
    comment: 'Dissertation remarquable sur la notion de Justice et d\'Équité.',
    term: 'Trimestre 2'
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-1',
    date: '2025-02-03',
    studentId: 'std-3',
    studentName: 'Kouassi Kouadio',
    className: 'Première STMG 2',
    courseName: 'Mathématiques',
    status: 'Absent',
    justified: false,
    reason: 'Absence non justifiée en Vie Scolaire',
    sanctionNeeded: true
  },
  {
    id: 'att-2',
    date: '2025-02-03',
    studentId: 'std-1',
    studentName: 'Amadou Diallo',
    className: 'Terminale Général 1',
    courseName: 'Mathématiques Spécialité',
    status: 'Présent',
    justified: true
  },
  {
    id: 'att-3',
    date: '2025-02-04',
    studentId: 'std-5',
    studentName: 'Lucas Dubois',
    className: 'Seconde 4',
    courseName: 'Histoire-Géographie',
    status: 'Retard',
    justified: true,
    reason: 'Billet de retard visé par le CPE (Retard bus)'
  }
];

export const INITIAL_PAYMENTS: PaymentInvoice[] = [
  {
    id: 'inv-101',
    invoiceNumber: 'FAC-LYC-001',
    studentId: 'std-1',
    studentName: 'Amadou Diallo',
    className: 'Terminale Général 1',
    type: 'Restauration Scolaire (Cantine)',
    amount: 320,
    dueDate: '2025-01-15',
    paidDate: '2025-01-10',
    status: 'Payé',
    paymentMethod: 'Carte BAncaire',
    receiptUrl: 'REC-2025-001.pdf'
  },
  {
    id: 'inv-102',
    invoiceNumber: 'FAC-LYC-002',
    studentId: 'std-3',
    studentName: 'Kouassi Kouadio',
    className: 'Première STMG 2',
    type: 'Internat du Lycée',
    amount: 480,
    dueDate: '2025-01-30',
    status: 'En retard',
    paymentMethod: 'Mobile Money'
  },
  {
    id: 'inv-103',
    invoiceNumber: 'FAC-LYC-003',
    studentId: 'std-4',
    studentName: 'Amina Benali',
    className: 'Première Général 3',
    type: 'Voyage Scolaire',
    amount: 250,
    dueDate: '2025-02-01',
    paidDate: '2025-01-28',
    status: 'Payé',
    paymentMethod: 'Virement'
  }
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [
  {
    id: 'exp-1',
    description: 'Achat d\'oscilloscopes et multimètres pour le Labo Physique',
    category: 'Matériel Pédagogique',
    amount: 6800,
    date: '2025-01-12',
    approvedBy: 'Intendance du Lycée'
  },
  {
    id: 'exp-2',
    description: 'Rapprovisionnement produits frais Cantine & Demi-Pension',
    category: 'Restauration',
    amount: 14200,
    date: '2025-01-28',
    approvedBy: 'Chef Cuisinier / Intendant'
  },
  {
    id: 'exp-3',
    description: 'Renouvellement abonnements manuels numériques & Izneo CDI',
    category: 'Services',
    amount: 1850,
    date: '2025-02-01',
    approvedBy: 'Proviseur Adjoint'
  }
];

export const INITIAL_FACILITIES: FacilityRoom[] = [
  {
    id: 'fac-1',
    name: 'Salle Polyvalente & Amphithéâtre',
    type: 'Salle Polyvalente',
    building: 'Bâtiment Principal',
    capacity: 220,
    equipment: ['Vidéoprojecteur HD', 'Sonorisation', 'Scène théâtrale', 'Wi-Fi Lycée'],
    status: 'Disponible'
  },
  {
    id: 'fac-2',
    name: 'Laboratoire Physique-Chimie 2',
    type: 'Laboratoire Physique/SVT',
    building: 'Bâtiment Sciences',
    capacity: 32,
    equipment: ['Paillasses électrifiées', 'Hotte d\'aspiration', 'EIA', 'Postes informatique'],
    status: 'Occupé'
  },
  {
    id: 'fac-3',
    name: 'CDI (Centre de Documentation et d\'Information)',
    type: 'CDI',
    building: 'Bâtiment C - Centre Médias',
    capacity: 70,
    equipment: ['15 Ordinateurs e-sidoc', 'Espace lecture quiet', 'Imprimante réseau'],
    status: 'Disponible'
  }
];

export const INITIAL_DORMS: DormRoom[] = [
  {
    id: 'drm-1',
    roomNumber: '104',
    building: 'Internat Garçons - Aile Est',
    capacity: 2,
    occupied: 1,
    monthlyFee: 160,
    occupants: [{ studentId: 'std-1', studentName: 'Amadou Diallo' }]
  },
  {
    id: 'drm-2',
    roomNumber: '210',
    building: 'Internat Garçons - Aile Est',
    capacity: 2,
    occupied: 1,
    monthlyFee: 160,
    occupants: [{ studentId: 'std-3', studentName: 'Kouassi Kouadio' }]
  }
];

export const INITIAL_BOOKS: LibraryBook[] = [
  {
    id: 'bk-1',
    isbn: '978-2100821234',
    title: 'Annales Annabac 2026 - Spécialité Mathématiques Terminale',
    author: 'Collectif d\'Enseignants',
    category: 'Annales BAC & Brevet',
    totalCopies: 15,
    availableCopies: 11,
    hasEbook: true,
    pdfDownloadUrl: '#'
  },
  {
    id: 'bk-2',
    isbn: '978-2070360024',
    title: 'Les Misérables (Édition Intégrale Lycée)',
    author: 'Victor Hugo',
    category: 'Littérature & Romans',
    totalCopies: 25,
    availableCopies: 18,
    hasEbook: true
  },
  {
    id: 'bk-3',
    isbn: '978-2091728345',
    title: 'Manuel Philosophie Terminale Général - Programme Officiel',
    author: 'Éditions Nathan',
    category: 'Manuels Scolaires',
    totalCopies: 40,
    availableCopies: 32,
    hasEbook: true
  }
];

export const INITIAL_RESEARCH: ResearchProject[] = [
  {
    id: 'res-1',
    code: 'PARCOURSUP-2026',
    title: 'Programme de Préparation aux Filères Sélectives (CPGE, Sciences Po, Écoles d\'Ingénieurs)',
    leadInvestigator: 'M. Laurent Moreau (Prof. Principal)',
    department: 'Orientation Post-Bac',
    budget: 4500,
    grantProvider: 'Région & Foyer Socio-Éducatif',
    status: 'En cours',
    publicationsCount: 0,
    studentAssistantsCount: 28
  },
  {
    id: 'res-2',
    code: 'GRAND-ORAL-2026',
    title: 'Ateliers d\'Éloquence et Préparation au Grand Oral du Baccalauréat',
    leadInvestigator: 'M. Marc Lefebvre',
    department: 'Philosophie & Lettres',
    budget: 2200,
    grantProvider: 'Cités Éducatives',
    status: 'En cours',
    publicationsCount: 0,
    studentAssistantsCount: 42
  }
];

export const INITIAL_CLUBS: StudentClub[] = [
  {
    id: 'clb-1',
    name: 'Maison des Lycéens (MDL) & Foyer',
    category: 'Vie Lycéenne',
    presidentName: 'Amadou Diallo',
    membersCount: 140,
    annualBudget: 3500,
    nextEvent: 'Tournoi d\'Échecs & Gaming - 22 Février',
    description: 'Association gérée par les élèves pour dynamiser la vie culturelle, conviviale et sportive du lycée.'
  },
  {
    id: 'clb-2',
    name: 'Club NSI & Robotique Lycée',
    category: 'Technologie & Sciences',
    presidentName: 'Sophie Martin',
    membersCount: 28,
    annualBudget: 1200,
    nextEvent: 'Concours Castor Informatique & Trophées de Robotique',
    description: 'Projets Arduino, Python, création de jeux vidéo et participation aux concours académiques.'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2025-02-10 09:14:22',
    user: 'Proviseur (admin@lycee.edu.fr)',
    role: 'Admin',
    action: 'Clôture du Conseil de Classe T1 - Terminale Général 1',
    ipAddress: '192.168.1.45'
  },
  {
    id: 'log-2',
    timestamp: '2025-02-10 10:02:11',
    user: 'M. Laurent Moreau',
    role: 'Enseignant',
    action: 'Saisie des notes du DS n°3 de Mathématiques',
    ipAddress: '192.168.1.102'
  },
  {
    id: 'log-3',
    timestamp: '2025-02-10 11:30:00',
    user: 'Vie Scolaire / CPE',
    role: 'Admin',
    action: 'Billet de retard délivré à Lucas Dubois (Seconde 4)',
    ipAddress: '192.168.1.12'
  }
];
