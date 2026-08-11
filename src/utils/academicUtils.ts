import { Student, Grade } from '../types';

export interface SubjectGradeDetail {
  subjectName: string;
  coefficient: number;
  score: number; // sur 20
  points: number; // score * coefficient
  comment: string;
  isCustomGrade?: boolean;
}

export interface StudentTranscript {
  student: Student;
  subjects: SubjectGradeDetail[];
  totalCoefficients: number;
  totalPoints: number;
  calculatedGpa: number; // totalPoints / totalCoefficients
  rankInClass: number;
  totalInClass: number;
  rankLabel: string; // e.g. "1er", "2ème"
  medalEmoji: string; // 🥇, 🥈, 🥉
  mention: string; // e.g. "Tableau d'Honneur avec Félicitations"
}

/**
 * Returns subjects and coefficients for a given student based on class/series or custom grades
 */
export function getStudentSubjectBreakdown(student: Student, customGrades: Grade[] = []): SubjectGradeDetail[] {
  const cls = (student.className || '').toUpperCase();
  const major = (student.major || '').toUpperCase();
  const lvl = (student.level || '').toUpperCase();

  // Find custom grades belonging to this student
  const studentCustomGrades = customGrades.filter(g => g.studentId === student.id);

  // Base subjects template based on series / class
  let baseSubjects: { name: string; coeff: number; seedOffset: number }[] = [];

  if (cls.includes('SERIE A') || cls.includes('1ÈRE A') || cls.includes('TERMINALE A') || cls.includes('2NDE A') || major.includes('LITTÉRAIRE')) {
    baseSubjects = [
      { name: 'Philosophie & Pensée', coeff: 5, seedOffset: 0.5 },
      { name: 'Littérature & Français', coeff: 5, seedOffset: 0.8 },
      { name: 'Langue Vivante 2 (LV2)', coeff: 4, seedOffset: -0.3 },
      { name: 'Anglais LV1', coeff: 3, seedOffset: 0.2 },
      { name: 'Histoire-Géographie', coeff: 3, seedOffset: 0.0 },
      { name: 'Mathématiques Appliquées', coeff: 2, seedOffset: -1.2 },
      { name: 'SVT & Sciences', coeff: 2, seedOffset: -0.5 },
      { name: 'Éducation Physique (EPS)', coeff: 2, seedOffset: 1.5 },
    ];
  } else if (cls.includes('SERIE C') || cls.includes('1ÈRE C') || cls.includes('TERMINALE C') || cls.includes('2NDE C') || major.includes('MATH')) {
    baseSubjects = [
      { name: 'Mathématiques Spécialité', coeff: 5, seedOffset: 1.2 },
      { name: 'Physique-Chimie Spécialité', coeff: 5, seedOffset: 0.8 },
      { name: 'Sciences de la Vie (SVT)', coeff: 3, seedOffset: 0.2 },
      { name: 'Français & Culture Général', coeff: 3, seedOffset: -0.5 },
      { name: 'Philosophie', coeff: 3, seedOffset: -0.8 },
      { name: 'Anglais LV1', coeff: 2, seedOffset: 0.5 },
      { name: 'Histoire-Géographie', coeff: 2, seedOffset: -0.2 },
      { name: 'Éducation Physique (EPS)', coeff: 2, seedOffset: 1.0 },
    ];
  } else if (cls.includes('SERIE D') || cls.includes('1ÈRE D') || cls.includes('TERMINALE D') || major.includes('SVT')) {
    baseSubjects = [
      { name: 'Sciences de la Vie (SVT)', coeff: 5, seedOffset: 1.0 },
      { name: 'Physique-Chimie', coeff: 4, seedOffset: 0.6 },
      { name: 'Mathématiques', coeff: 4, seedOffset: -0.2 },
      { name: 'Français & Rédaction', coeff: 3, seedOffset: 0.3 },
      { name: 'Philosophie', coeff: 3, seedOffset: -0.6 },
      { name: 'Anglais LV1', coeff: 2, seedOffset: 0.8 },
      { name: 'Histoire-Géographie', coeff: 2, seedOffset: 0.1 },
      { name: 'Éducation Physique (EPS)', coeff: 2, seedOffset: 1.2 },
    ];
  } else {
    // Premier cycle (Collège: 6e, 5e, 4e, 3e) or General
    baseSubjects = [
      { name: 'Mathématiques', coeff: 4, seedOffset: 0.3 },
      { name: 'Français (Orthographe & Rédaction)', coeff: 4, seedOffset: 0.2 },
      { name: 'Histoire-Géographie & EMC', coeff: 3, seedOffset: -0.2 },
      { name: 'Physique-Chimie', coeff: 3, seedOffset: 0.5 },
      { name: 'Sciences de la Vie et Terre (SVT)', coeff: 3, seedOffset: 0.0 },
      { name: 'Anglais LV1', coeff: 3, seedOffset: 0.7 },
      { name: 'Langue Vivante 2 (LV2)', coeff: 2, seedOffset: -0.4 },
      { name: 'EPS (Sport)', coeff: 2, seedOffset: 1.2 },
      { name: 'Travaux Manuels & Techno', coeff: 2, seedOffset: 0.8 },
    ];
  }

  // Generate individual scores around student.gpa
  const targetGpa = student.gpa || 12.0;

  const resultSubjects: SubjectGradeDetail[] = baseSubjects.map((bSub, index) => {
    // Check if custom grade exists for this course
    const matchedCustom = studentCustomGrades.find(cg => cg.courseName.toLowerCase().includes(bSub.name.toLowerCase().split(' ')[0]));
    
    if (matchedCustom) {
      return {
        subjectName: matchedCustom.courseName,
        coefficient: matchedCustom.coefficient || bSub.coeff,
        score: matchedCustom.score,
        points: Number((matchedCustom.score * (matchedCustom.coefficient || bSub.coeff)).toFixed(2)),
        comment: matchedCustom.comment || getGradeComment(matchedCustom.score),
        isCustomGrade: true,
      };
    }

    // Deterministic pseudo-random variation based on student id and subject index
    const variation = ((index * 3 + student.id.charCodeAt(student.id.length - 1)) % 7 - 3) * 0.4;
    let score = Number((targetGpa + bSub.seedOffset + variation).toFixed(1));

    // Clamp score between 4.0 and 20.0
    if (score > 20) score = 20;
    if (score < 4) score = 4.0;

    const coeff = bSub.coeff;
    const points = Number((score * coeff).toFixed(2));

    return {
      subjectName: bSub.name,
      coefficient: coeff,
      score: score,
      points: points,
      comment: getGradeComment(score),
    };
  });

  // If there are additional custom grades not matched above, append them
  studentCustomGrades.forEach(cg => {
    const alreadyAdded = resultSubjects.some(s => s.subjectName.toLowerCase() === cg.courseName.toLowerCase());
    if (!alreadyAdded) {
      const coeff = cg.coefficient || 2;
      resultSubjects.push({
        subjectName: cg.courseName,
        coefficient: coeff,
        score: cg.score,
        points: Number((cg.score * coeff).toFixed(2)),
        comment: cg.comment || getGradeComment(cg.score),
        isCustomGrade: true,
      });
    }
  });

  return resultSubjects;
}

export function getGradeComment(score: number): string {
  if (score >= 17) return 'Très Excellent - Félicitations';
  if (score >= 15) return 'Très Bien - Travail Solide';
  if (score >= 13) return 'Bien - Résultat Satisfaisant';
  if (score >= 11) return 'Assez Bien - Résultats Corrects';
  if (score >= 10) return 'Passable - À Consolider';
  if (score >= 8) return 'Insuffisant - Soutien Recommandé';
  return 'Très Insuffisant - Avertissement Travail';
}

/**
 * Returns list of students sorted strictly by GPA descending (Ordre de Mérite)
 */
export function sortStudentsByMerit(students: Student[]): Student[] {
  return [...students].sort((a, b) => b.gpa - a.gpa);
}

/**
 * Computes rank, medal, and mention for a given student relative to their class or overall
 */
export function getStudentRankInfo(student: Student, allStudents: Student[]) {
  // Same class students or overall
  const sameClassStudents = allStudents.filter(s => s.className === student.className);
  const pool = sameClassStudents.length > 1 ? sameClassStudents : allStudents;

  const sortedPool = sortStudentsByMerit(pool);
  const rank = sortedPool.findIndex(s => s.id === student.id) + 1;
  const totalInClass = pool.length;

  let rankLabel = `${rank}ème`;
  let medalEmoji = '';
  if (rank === 1) {
    rankLabel = '1er';
    medalEmoji = '🥇';
  } else if (rank === 2) {
    rankLabel = '2ème';
    medalEmoji = '🥈';
  } else if (rank === 3) {
    rankLabel = '3ème';
    medalEmoji = '🥉';
  }

  let mention = 'Conseil de classe ordinaire';
  if (student.gpa >= 16) {
    mention = '🥇 Tableau d\'Honneur & Félicitations du Conseil';
  } else if (student.gpa >= 14) {
    mention = '🥈 Tableau d\'Honneur & Compliments';
  } else if (student.gpa >= 12) {
    mention = '🥉 Encouragements du Conseil de Classe';
  } else if (student.gpa >= 10) {
    mention = 'Passing - Travail Régulier';
  } else {
    mention = '⚠️ Avertissement Travail & Soutien Pédagogique';
  }

  return {
    rank,
    totalInClass,
    rankLabel,
    medalEmoji,
    mention,
    isFirst: rank === 1,
    isTopThree: rank <= 3
  };
}
