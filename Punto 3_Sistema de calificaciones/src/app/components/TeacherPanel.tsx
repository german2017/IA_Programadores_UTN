import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, BookOpen, Upload, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner';
import { grades, students, teachers, courses } from '../data/mockData';

export default function TeacherPanel() {
  const [selectedTeacher, setSelectedTeacher] = useState('t1');
  const [selectedCourse, setSelectedCourse] = useState('1° A');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [numericalGrade, setNumericalGrade] = useState('');
  const [conceptualGrade, setConceptualGrade] = useState('');
  const [observations, setObservations] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const currentTeacher = teachers.find((t) => t.id === selectedTeacher);
  const courseStudents = students.filter((s) => s.course === selectedCourse);
  const teacherGrades = grades.filter((g) => g.teacherId === selectedTeacher);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedStudent || !numericalGrade || !conceptualGrade || !observations) {
      toast.error('Por favor complete todos los campos');
      return;
    }

    // Simular guardado
    toast.success('Calificación guardada exitosamente');
    setShowSuccess(true);
    
    // Reset form
    setTimeout(() => {
      setSelectedStudent('');
      setNumericalGrade('');
      setConceptualGrade('');
      setObservations('');
      setShowSuccess(false);
    }, 2000);
  };

  const handleMarkAsComplete = () => {
    toast.success('Planilla marcada como completa. El preceptor será notificado.');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="size-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <BookOpen className="size-6 text-white" />
                </div>
                <div>
                  <h1 className="font-semibold text-slate-900">Panel de Docente</h1>
                  <p className="text-sm text-slate-600">Carga de calificaciones</p>
                </div>
              </div>
            </div>
            {currentTeacher?.hasSubmitted ? (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                <CheckCircle2 className="size-3 mr-1" />
                Planilla completa
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300">
                <AlertCircle className="size-3 mr-1" />
                Pendiente de completar
              </Badge>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Cargar nueva calificación</CardTitle>
                <CardDescription>
                  Complete los datos del estudiante y su evaluación
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Teacher Selection */}
                  <div className="space-y-2">
                    <Label>Docente</Label>
                    <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {teachers.map((teacher) => (
                          <SelectItem key={teacher.id} value={teacher.id}>
                            {teacher.name} - {teacher.subjects.join(', ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Course Selection */}
                  <div className="space-y-2">
                    <Label>Curso</Label>
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((course) => (
                          <SelectItem key={course} value={course}>
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Student Selection */}
                  <div className="space-y-2">
                    <Label>Estudiante</Label>
                    <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un estudiante" />
                      </SelectTrigger>
                      <SelectContent>
                        {courseStudents.map((student) => (
                          <SelectItem key={student.id} value={student.id}>
                            {student.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Numerical Grade */}
                    <div className="space-y-2">
                      <Label>Calificación numérica</Label>
                      <Input
                        type="number"
                        min="1"
                        max="10"
                        value={numericalGrade}
                        onChange={(e) => setNumericalGrade(e.target.value)}
                        placeholder="1-10"
                      />
                    </div>

                    {/* Conceptual Grade */}
                    <div className="space-y-2">
                      <Label>Calificación conceptual</Label>
                      <Select value={conceptualGrade} onValueChange={setConceptualGrade}>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Excelente">Excelente</SelectItem>
                          <SelectItem value="Muy Bueno">Muy Bueno</SelectItem>
                          <SelectItem value="Bueno">Bueno</SelectItem>
                          <SelectItem value="Regular">Regular</SelectItem>
                          <SelectItem value="Insuficiente">Insuficiente</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Observations */}
                  <div className="space-y-2">
                    <Label>Observaciones pedagógicas</Label>
                    <Textarea
                      value={observations}
                      onChange={(e) => setObservations(e.target.value)}
                      placeholder="Describa el desempeño del estudiante, fortalezas y áreas de mejora..."
                      rows={4}
                    />
                  </div>

                  {showSuccess && (
                    <Alert className="bg-green-50 border-green-200">
                      <CheckCircle2 className="size-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        Calificación guardada exitosamente
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1">
                      <Save className="size-4 mr-2" />
                      Guardar calificación
                    </Button>
                    <Button type="button" variant="outline">
                      <Upload className="size-4 mr-2" />
                      Importar CSV
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Estado de carga</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-slate-600 mb-1">Materia</div>
                  <div className="font-medium">{currentTeacher?.subjects[0]}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 mb-1">Calificaciones cargadas</div>
                  <div className="font-medium text-2xl text-blue-600">
                    {teacherGrades.length}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 mb-1">Total de cursos</div>
                  <div className="font-medium">{courses.length}</div>
                </div>
                {!currentTeacher?.hasSubmitted && (
                  <Button
                    onClick={handleMarkAsComplete}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="size-4 mr-2" />
                    Marcar como completa
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Calificaciones recientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {teacherGrades.slice(0, 5).map((grade) => (
                    <div
                      key={grade.id}
                      className="border-l-4 border-blue-500 pl-3 py-2 bg-slate-50 rounded-r"
                    >
                      <div className="font-medium text-sm">{grade.studentName}</div>
                      <div className="text-xs text-slate-600">
                        Nota: {grade.numericalGrade} - {grade.conceptualGrade}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
