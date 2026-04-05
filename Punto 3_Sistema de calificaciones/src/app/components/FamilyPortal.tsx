import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  Users,
  CheckCircle2,
  Bell,
  Download,
  Calendar,
  BookOpen,
  Award,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner';
import { grades, students, notifications } from '../data/mockData';

export default function FamilyPortal() {
  const [selectedStudent, setSelectedStudent] = useState('s1');
  const [hasConfirmed, setHasConfirmed] = useState(false);

  const student = students.find((s) => s.id === selectedStudent);
  const studentGrades = grades.filter(
    (g) => g.studentId === selectedStudent && g.status === 'validated'
  );
  const studentNotifications = notifications.filter((n) => n.studentId === selectedStudent);

  const averageGrade =
    studentGrades.length > 0
      ? (
          studentGrades.reduce((sum, g) => sum + g.numericalGrade, 0) / studentGrades.length
        ).toFixed(2)
      : '0.00';

  const handleConfirmReceipt = () => {
    setHasConfirmed(true);
    toast.success('Confirmación de recepción registrada exitosamente');
  };

  const handleDownloadReport = () => {
    toast.success('Descargando informe en PDF...');
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 9) return 'text-green-600 bg-green-50';
    if (grade >= 7) return 'text-blue-600 bg-blue-50';
    if (grade >= 6) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  const getConceptualColor = (conceptual: string) => {
    if (conceptual === 'Excelente') return 'bg-green-100 text-green-800 border-green-300';
    if (conceptual === 'Muy Bueno') return 'bg-blue-100 text-blue-800 border-blue-300';
    if (conceptual === 'Bueno') return 'bg-sky-100 text-sky-800 border-sky-300';
    if (conceptual === 'Regular') return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="size-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="bg-purple-600 p-2 rounded-lg">
                  <Users className="size-6 text-white" />
                </div>
                <div>
                  <h1 className="font-semibold text-slate-900">Portal de Familias</h1>
                  <p className="text-sm text-slate-600">Consulta de calificaciones</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="size-5" />
                {studentNotifications.some((n) => !n.confirmedAt) && (
                  <span className="absolute top-1 right-1 size-2 bg-red-500 rounded-full" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Student Selector */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="size-16 border-4 border-white/30">
                    <AvatarFallback className="bg-white/20 text-white text-xl">
                      {student?.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-semibold mb-1">{student?.name}</h2>
                    <p className="text-purple-100">Curso: {student?.course}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right mr-4">
                    <div className="text-sm text-purple-100">Promedio general</div>
                    <div className="text-4xl font-bold">{averageGrade}</div>
                  </div>
                  <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                    <SelectTrigger className="w-64 bg-white/20 border-white/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.name} - {s.course}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notifications */}
        {studentNotifications.length > 0 && (
          <div className="mb-6">
            {studentNotifications.map((notification) => (
              <Alert
                key={notification.id}
                className={`${
                  notification.confirmedAt
                    ? 'bg-slate-50 border-slate-300'
                    : 'bg-blue-50 border-blue-300'
                }`}
              >
                <Bell className={`size-4 ${notification.confirmedAt ? 'text-slate-600' : 'text-blue-600'}`} />
                <AlertDescription
                  className={notification.confirmedAt ? 'text-slate-700' : 'text-blue-900'}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{notification.message}</p>
                      <p className="text-xs mt-1">
                        {notification.timestamp.toLocaleDateString('es-AR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    {notification.confirmedAt && (
                      <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">
                        <CheckCircle2 className="size-3 mr-1" />
                        Confirmada
                      </Badge>
                    )}
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Grades */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Calificaciones del trimestre</CardTitle>
                  <CardDescription>
                    Primer trimestre 2026 - {studentGrades.length} materias
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleDownloadReport}>
                  <Download className="size-4 mr-2" />
                  Descargar PDF
                </Button>
              </CardHeader>
              <CardContent>
                {studentGrades.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <BookOpen className="size-12 mx-auto mb-3" />
                    <p>Aún no hay calificaciones publicadas</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {studentGrades.map((grade, index) => (
                      <div key={grade.id}>
                        {index > 0 && <Separator />}
                        <div className="py-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-lg">{grade.subject}</h3>
                                <Badge
                                  variant="outline"
                                  className={getConceptualColor(grade.conceptualGrade)}
                                >
                                  {grade.conceptualGrade}
                                </Badge>
                              </div>
                              <p className="text-sm text-slate-600">{grade.teacher}</p>
                            </div>
                            <div
                              className={`text-4xl font-bold px-6 py-3 rounded-lg ${getGradeColor(
                                grade.numericalGrade
                              )}`}
                            >
                              {grade.numericalGrade}
                            </div>
                          </div>

                          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                            <div className="text-sm font-medium text-slate-700 mb-2">
                              Observaciones del docente:
                            </div>
                            <p className="text-slate-600">{grade.observations}</p>
                          </div>

                          {grade.validatedAt && (
                            <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
                              <Calendar className="size-3" />
                              <span>
                                Publicado el{' '}
                                {grade.validatedAt.toLocaleDateString('es-AR', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                })}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Resumen académico</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="size-6 text-purple-600" />
                    <div className="text-sm text-slate-600">Promedio general</div>
                  </div>
                  <div className="text-4xl font-bold text-purple-600">{averageGrade}</div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Total de materias</span>
                    <span className="font-semibold">{studentGrades.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Calificaciones Excelentes</span>
                    <span className="font-semibold text-green-600">
                      {studentGrades.filter((g) => g.conceptualGrade === 'Excelente').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Materias aprobadas</span>
                    <span className="font-semibold text-blue-600">
                      {studentGrades.filter((g) => g.numericalGrade >= 6).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-blue-50/50">
              <CardHeader>
                <CardTitle className="text-base">Confirmación de recepción</CardTitle>
                <CardDescription>
                  Confirme que ha revisado las calificaciones
                </CardDescription>
              </CardHeader>
              <CardContent>
                {hasConfirmed || studentNotifications.some((n) => n.confirmedAt) ? (
                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-green-800 mb-2">
                      <CheckCircle2 className="size-5" />
                      <span className="font-semibold">Confirmado</span>
                    </div>
                    <p className="text-sm text-green-700">
                      Recepción confirmada el{' '}
                      {new Date().toLocaleDateString('es-AR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-slate-600 mb-4">
                      Al confirmar, registramos que usted ha visualizado y tomado conocimiento
                      de las calificaciones del estudiante.
                    </p>
                    <Button
                      onClick={handleConfirmReceipt}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <CheckCircle2 className="size-4 mr-2" />
                      Confirmar recepción
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Información de contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-600">
                <p>
                  <strong>Institución:</strong> Instituto Educativo Secundario
                </p>
                <p>
                  <strong>Preceptoría:</strong> preceptoria@instituto.edu.ar
                </p>
                <p>
                  <strong>Teléfono:</strong> (011) 4444-5555
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 pb-8 text-center text-sm text-slate-500">
        <p>Sistema de Gestión Académica © 2026</p>
        <p className="text-xs mt-1">Para consultas, comuníquese con la institución</p>
      </footer>
    </div>
  );
}
