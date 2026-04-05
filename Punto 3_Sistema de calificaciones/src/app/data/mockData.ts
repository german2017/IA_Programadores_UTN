// Datos de ejemplo para el sistema de gestión de calificaciones

export interface Student {
  id: string;
  name: string;
  course: string;
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  teacher: string;
  teacherId: string;
  course: string;
  numericalGrade: number;
  conceptualGrade: 'Excelente' | 'Muy Bueno' | 'Bueno' | 'Regular' | 'Insuficiente';
  observations: string;
  status: 'pending' | 'validated' | 'rejected';
  submittedAt: Date;
  validatedAt?: Date;
}

export interface Teacher {
  id: string;
  name: string;
  subjects: string[];
  hasSubmitted: boolean;
}

export interface FamilyNotification {
  id: string;
  studentId: string;
  message: string;
  timestamp: Date;
  confirmedAt?: Date;
}

export const courses = ['1° A', '1° B', '2° A', '2° B', '3° A', '3° B'];

export const students: Student[] = [
  { id: 's1', name: 'Ana García Martínez', course: '1° A' },
  { id: 's2', name: 'Carlos López Fernández', course: '1° A' },
  { id: 's3', name: 'María Rodríguez Silva', course: '1° A' },
  { id: 's4', name: 'Juan Pérez González', course: '1° A' },
  { id: 's5', name: 'Laura Sánchez Díaz', course: '1° A' },
  { id: 's6', name: 'Diego Martín Ruiz', course: '2° A' },
  { id: 's7', name: 'Sofía Torres Moreno', course: '2° A' },
  { id: 's8', name: 'Lucas Ramírez Castro', course: '2° A' },
];

export const teachers: Teacher[] = [
  { id: 't1', name: 'Prof. Roberto Gómez', subjects: ['Matemática'], hasSubmitted: true },
  { id: 't2', name: 'Prof. Patricia Álvarez', subjects: ['Lengua y Literatura'], hasSubmitted: true },
  { id: 't3', name: 'Prof. Miguel Ángel Ruiz', subjects: ['Historia'], hasSubmitted: true },
  { id: 't4', name: 'Prof. Carmen Jiménez', subjects: ['Biología'], hasSubmitted: false },
  { id: 't5', name: 'Prof. Fernando Castro', subjects: ['Física'], hasSubmitted: true },
  { id: 't6', name: 'Prof. Isabel Morales', subjects: ['Inglés'], hasSubmitted: true },
];

export const grades: Grade[] = [
  {
    id: 'g1',
    studentId: 's1',
    studentName: 'Ana García Martínez',
    subject: 'Matemática',
    teacher: 'Prof. Roberto Gómez',
    teacherId: 't1',
    course: '1° A',
    numericalGrade: 9,
    conceptualGrade: 'Excelente',
    observations: 'Alumna destacada, excelente razonamiento lógico y participación en clase.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T10:30:00'),
    validatedAt: new Date('2026-04-02T14:20:00'),
  },
  {
    id: 'g2',
    studentId: 's1',
    studentName: 'Ana García Martínez',
    subject: 'Lengua y Literatura',
    teacher: 'Prof. Patricia Álvarez',
    teacherId: 't2',
    course: '1° A',
    numericalGrade: 8,
    conceptualGrade: 'Muy Bueno',
    observations: 'Muy buena comprensión lectora. Se recomienda trabajar más en producción escrita.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T11:00:00'),
    validatedAt: new Date('2026-04-02T14:25:00'),
  },
  {
    id: 'g3',
    studentId: 's1',
    studentName: 'Ana García Martínez',
    subject: 'Historia',
    teacher: 'Prof. Miguel Ángel Ruiz',
    teacherId: 't3',
    course: '1° A',
    numericalGrade: 7,
    conceptualGrade: 'Bueno',
    observations: 'Buen desempeño general. Debe reforzar estudio de fechas históricas.',
    status: 'pending',
    submittedAt: new Date('2026-04-02T09:15:00'),
  },
  {
    id: 'g4',
    studentId: 's2',
    studentName: 'Carlos López Fernández',
    subject: 'Matemática',
    teacher: 'Prof. Roberto Gómez',
    teacherId: 't1',
    course: '1° A',
    numericalGrade: 6,
    conceptualGrade: 'Bueno',
    observations: 'Progreso notable en el segundo trimestre. Continuar con el esfuerzo.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T10:35:00'),
    validatedAt: new Date('2026-04-02T14:22:00'),
  },
  {
    id: 'g5',
    studentId: 's2',
    studentName: 'Carlos López Fernández',
    subject: 'Lengua y Literatura',
    teacher: 'Prof. Patricia Álvarez',
    teacherId: 't2',
    course: '1° A',
    numericalGrade: 7,
    conceptualGrade: 'Bueno',
    observations: 'Mejora continua en expresión oral y escrita.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T11:05:00'),
    validatedAt: new Date('2026-04-02T14:26:00'),
  },
  {
    id: 'g6',
    studentId: 's3',
    studentName: 'María Rodríguez Silva',
    subject: 'Matemática',
    teacher: 'Prof. Roberto Gómez',
    teacherId: 't1',
    course: '1° A',
    numericalGrade: 10,
    conceptualGrade: 'Excelente',
    observations: 'Rendimiento sobresaliente. Resuelve problemas con gran creatividad.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T10:40:00'),
    validatedAt: new Date('2026-04-02T14:21:00'),
  },
  {
    id: 'g7',
    studentId: 's3',
    studentName: 'María Rodríguez Silva',
    subject: 'Historia',
    teacher: 'Prof. Miguel Ángel Ruiz',
    teacherId: 't3',
    course: '1° A',
    numericalGrade: 9,
    conceptualGrade: 'Excelente',
    observations: 'Excelente análisis crítico de los procesos históricos.',
    status: 'pending',
    submittedAt: new Date('2026-04-02T09:20:00'),
  },
  {
    id: 'g8',
    studentId: 's4',
    studentName: 'Juan Pérez González',
    subject: 'Matemática',
    teacher: 'Prof. Roberto Gómez',
    teacherId: 't1',
    course: '1° A',
    numericalGrade: 5,
    conceptualGrade: 'Regular',
    observations: 'Necesita apoyo adicional. Se sugiere tutoría en contraturno.',
    status: 'pending',
    submittedAt: new Date('2026-04-01T10:45:00'),
  },
  {
    id: 'g9',
    studentId: 's6',
    studentName: 'Diego Martín Ruiz',
    subject: 'Física',
    teacher: 'Prof. Fernando Castro',
    teacherId: 't5',
    course: '2° A',
    numericalGrade: 8,
    conceptualGrade: 'Muy Bueno',
    observations: 'Muy buena comprensión de conceptos teóricos y aplicación práctica.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T14:00:00'),
    validatedAt: new Date('2026-04-02T15:00:00'),
  },
  {
    id: 'g10',
    studentId: 's7',
    studentName: 'Sofía Torres Moreno',
    subject: 'Inglés',
    teacher: 'Prof. Isabel Morales',
    teacherId: 't6',
    course: '2° A',
    numericalGrade: 9,
    conceptualGrade: 'Excelente',
    observations: 'Excelente fluidez oral. Destacada en conversación y listening.',
    status: 'validated',
    submittedAt: new Date('2026-04-01T15:30:00'),
    validatedAt: new Date('2026-04-02T15:10:00'),
  },
];

export const notifications: FamilyNotification[] = [
  {
    id: 'n1',
    studentId: 's1',
    message: 'Las calificaciones del primer trimestre están disponibles',
    timestamp: new Date('2026-04-02T16:00:00'),
    confirmedAt: new Date('2026-04-03T09:30:00'),
  },
  {
    id: 'n2',
    studentId: 's2',
    message: 'Las calificaciones del primer trimestre están disponibles',
    timestamp: new Date('2026-04-02T16:00:00'),
  },
];
