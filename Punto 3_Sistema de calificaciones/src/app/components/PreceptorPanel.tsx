import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  GraduationCap,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Eye,
  Send,
  Filter,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { grades, teachers, courses, Grade } from '../data/mockData';

export default function PreceptorPanel() {
  const [selectedCourse, setSelectedCourse] = useState('1° A');
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [gradesState, setGradesState] = useState(grades);

  const courseGrades = gradesState.filter((g) => g.course === selectedCourse);
  const pendingGrades = courseGrades.filter((g) => g.status === 'pending');
  const validatedGrades = courseGrades.filter((g) => g.status === 'validated');
  const rejectedGrades = courseGrades.filter((g) => g.status === 'rejected');

  const courseTeachers = teachers.filter((t) =>
    gradesState.some((g) => g.teacherId === t.id && g.course === selectedCourse)
  );
  
  const completedTeachers = courseTeachers.filter((t) => t.hasSubmitted).length;
  const totalTeachers = courseTeachers.length;
  const completionPercentage = totalTeachers > 0 ? (completedTeachers / totalTeachers) * 100 : 0;

  const handleValidate = (gradeId: string) => {
    setGradesState((prev) =>
      prev.map((g) =>
        g.id === gradeId ? { ...g, status: 'validated' as const, validatedAt: new Date() } : g
      )
    );
    toast.success('Calificación validada exitosamente');
    setSelectedGrade(null);
  };

  const handleReject = (gradeId: string) => {
    if (!rejectionReason.trim()) {
      toast.error('Debe especificar el motivo del rechazo');
      return;
    }
    
    setGradesState((prev) =>
      prev.map((g) => (g.id === gradeId ? { ...g, status: 'rejected' as const } : g))
    );
    toast.error('Calificación rechazada. Se notificó al docente.');
    setSelectedGrade(null);
    setRejectionReason('');
  };

  const handlePublish = () => {
    if (pendingGrades.length > 0) {
      toast.error('Aún hay calificaciones pendientes de validación');
      return;
    }
    toast.success('Calificaciones publicadas. Las familias han sido notificadas.');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'validated':
        return (
          <Badge className="bg-green-100 text-green-800 border-green-300">
            <CheckCircle2 className="size-3 mr-1" />
            Validada
          </Badge>
        );
      case 'rejected':
        return (
          <Badge className="bg-red-100 text-red-800 border-red-300">
            <XCircle className="size-3 mr-1" />
            Rechazada
          </Badge>
        );
      default:
        return (
          <Badge className="bg-amber-100 text-amber-800 border-amber-300">
            <Clock className="size-3 mr-1" />
            Pendiente
          </Badge>
        );
    }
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
                <div className="bg-green-600 p-2 rounded-lg">
                  <GraduationCap className="size-6 text-white" />
                </div>
                <div>
                  <h1 className="font-semibold text-slate-900">Panel de Preceptor</h1>
                  <p className="text-sm text-slate-600">Validación de calificaciones</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm text-slate-600">Curso seleccionado</div>
                <div className="font-medium">{selectedCourse}</div>
              </div>
              <div className="h-8 w-px bg-slate-300" />
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger className="w-32">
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
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total calificaciones</p>
                  <p className="text-3xl font-semibold">{courseGrades.length}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Filter className="size-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Validadas</p>
                  <p className="text-3xl font-semibold text-green-600">{validatedGrades.length}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <CheckCircle2 className="size-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Pendientes</p>
                  <p className="text-3xl font-semibold text-amber-600">{pendingGrades.length}</p>
                </div>
                <div className="bg-amber-100 p-3 rounded-lg">
                  <Clock className="size-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Rechazadas</p>
                  <p className="text-3xl font-semibold text-red-600">{rejectedGrades.length}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-lg">
                  <XCircle className="size-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Calificaciones por validar</CardTitle>
                <CardDescription>
                  Revise y valide las calificaciones cargadas por los docentes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="pending" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="pending">
                      Pendientes ({pendingGrades.length})
                    </TabsTrigger>
                    <TabsTrigger value="validated">
                      Validadas ({validatedGrades.length})
                    </TabsTrigger>
                    <TabsTrigger value="rejected">
                      Rechazadas ({rejectedGrades.length})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="pending" className="mt-4">
                    {pendingGrades.length === 0 ? (
                      <div className="text-center py-12 text-slate-500">
                        <CheckCircle2 className="size-12 mx-auto mb-3 text-green-500" />
                        <p>No hay calificaciones pendientes</p>
                      </div>
                    ) : (
                      <div className="border rounded-lg overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Estudiante</TableHead>
                              <TableHead>Materia</TableHead>
                              <TableHead>Nota</TableHead>
                              <TableHead>Estado</TableHead>
                              <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {pendingGrades.map((grade) => (
                              <TableRow key={grade.id}>
                                <TableCell className="font-medium">
                                  {grade.studentName}
                                </TableCell>
                                <TableCell>{grade.subject}</TableCell>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <span className="font-semibold">
                                      {grade.numericalGrade}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                      {grade.conceptualGrade}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell>{getStatusBadge(grade.status)}</TableCell>
                                <TableCell className="text-right">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setSelectedGrade(grade)}
                                  >
                                    <Eye className="size-4 mr-1" />
                                    Revisar
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="validated" className="mt-4">
                    {validatedGrades.length === 0 ? (
                      <div className="text-center py-12 text-slate-500">
                        <AlertCircle className="size-12 mx-auto mb-3" />
                        <p>No hay calificaciones validadas</p>
                      </div>
                    ) : (
                      <div className="border rounded-lg overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Estudiante</TableHead>
                              <TableHead>Materia</TableHead>
                              <TableHead>Nota</TableHead>
                              <TableHead>Estado</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {validatedGrades.map((grade) => (
                              <TableRow key={grade.id}>
                                <TableCell className="font-medium">
                                  {grade.studentName}
                                </TableCell>
                                <TableCell>{grade.subject}</TableCell>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <span className="font-semibold">
                                      {grade.numericalGrade}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                      {grade.conceptualGrade}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell>{getStatusBadge(grade.status)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="rejected" className="mt-4">
                    {rejectedGrades.length === 0 ? (
                      <div className="text-center py-12 text-slate-500">
                        <CheckCircle2 className="size-12 mx-auto mb-3 text-green-500" />
                        <p>No hay calificaciones rechazadas</p>
                      </div>
                    ) : (
                      <div className="border rounded-lg overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Estudiante</TableHead>
                              <TableHead>Materia</TableHead>
                              <TableHead>Nota</TableHead>
                              <TableHead>Estado</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {rejectedGrades.map((grade) => (
                              <TableRow key={grade.id}>
                                <TableCell className="font-medium">
                                  {grade.studentName}
                                </TableCell>
                                <TableCell>{grade.subject}</TableCell>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <span className="font-semibold">
                                      {grade.numericalGrade}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                      {grade.conceptualGrade}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell>{getStatusBadge(grade.status)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Estado de carga docente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Progreso</span>
                    <span className="font-medium">
                      {completedTeachers} / {totalTeachers} docentes
                    </span>
                  </div>
                  <Progress value={completionPercentage} className="h-2" />
                </div>

                <div className="space-y-2">
                  {courseTeachers.map((teacher) => (
                    <div
                      key={teacher.id}
                      className="flex items-center justify-between p-2 bg-slate-50 rounded"
                    >
                      <span className="text-sm">{teacher.name}</span>
                      {teacher.hasSubmitted ? (
                        <CheckCircle2 className="size-4 text-green-600" />
                      ) : (
                        <Clock className="size-4 text-amber-600" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Publicar calificaciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingGrades.length > 0 ? (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <div className="flex gap-2 text-amber-800">
                      <AlertCircle className="size-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">
                        Aún hay {pendingGrades.length} calificaciones pendientes de validación
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex gap-2 text-green-800">
                      <CheckCircle2 className="size-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">
                        Todas las calificaciones han sido validadas
                      </p>
                    </div>
                  </div>
                )}
                
                <Button
                  onClick={handlePublish}
                  disabled={pendingGrades.length > 0}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-300"
                >
                  <Send className="size-4 mr-2" />
                  Publicar a familias
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Review Dialog */}
      <Dialog open={selectedGrade !== null} onOpenChange={() => setSelectedGrade(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Revisar calificación</DialogTitle>
            <DialogDescription>
              Valide o rechace la calificación cargada por el docente
            </DialogDescription>
          </DialogHeader>

          {selectedGrade && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-600 mb-1">Estudiante</div>
                  <div className="font-medium">{selectedGrade.studentName}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 mb-1">Curso</div>
                  <div className="font-medium">{selectedGrade.course}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 mb-1">Materia</div>
                  <div className="font-medium">{selectedGrade.subject}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 mb-1">Docente</div>
                  <div className="font-medium">{selectedGrade.teacher}</div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-slate-600 mb-1">Calificación numérica</div>
                  <div className="text-3xl font-semibold text-blue-600">
                    {selectedGrade.numericalGrade}
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-sm text-slate-600 mb-1">Calificación conceptual</div>
                  <div className="text-xl font-semibold text-purple-600">
                    {selectedGrade.conceptualGrade}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm text-slate-600 mb-2">Observaciones pedagógicas</div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  {selectedGrade.observations}
                </div>
              </div>

              {selectedGrade.status === 'pending' && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-600">
                      Motivo de rechazo (opcional)
                    </label>
                    <Textarea
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Especifique el motivo si va a rechazar esta calificación..."
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleValidate(selectedGrade.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle2 className="size-4 mr-2" />
                      Validar
                    </Button>
                    <Button
                      onClick={() => handleReject(selectedGrade.id)}
                      variant="destructive"
                      className="flex-1"
                    >
                      <XCircle className="size-4 mr-2" />
                      Rechazar
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
