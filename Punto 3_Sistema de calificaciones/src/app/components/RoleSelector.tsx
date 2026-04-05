import { Link } from 'react-router';
import { GraduationCap, UserCircle, Users, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export default function RoleSelector() {
  const roles = [
    {
      id: 'teacher',
      title: 'Docente',
      description: 'Cargar calificaciones y observaciones de estudiantes',
      icon: BookOpen,
      path: '/docente',
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
      iconColor: 'text-blue-600',
    },
    {
      id: 'preceptor',
      title: 'Preceptor',
      description: 'Validar y aprobar calificaciones por curso',
      icon: GraduationCap,
      path: '/preceptor',
      color: 'bg-green-50 hover:bg-green-100 border-green-200',
      iconColor: 'text-green-600',
    },
    {
      id: 'family',
      title: 'Familia',
      description: 'Consultar calificaciones y confirmar recepción',
      icon: Users,
      path: '/familia',
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <GraduationCap className="size-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">
                Sistema de Gestión Académica
              </h1>
              <p className="text-slate-600 text-sm">
                Instituto Educativo Secundario
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-slate-900 mb-3">
            Seleccione su perfil
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Acceda al sistema según su rol institucional para gestionar y consultar
            información académica de manera segura y eficiente.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Link key={role.id} to={role.path}>
                <Card
                  className={`${role.color} border-2 transition-all duration-200 hover:shadow-lg cursor-pointer h-full`}
                >
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className={`p-4 rounded-full bg-white shadow-md`}>
                        <Icon className={`size-12 ${role.iconColor}`} />
                      </div>
                    </div>
                    <CardTitle className="text-xl mb-2">{role.title}</CardTitle>
                    <CardDescription className="text-slate-700">
                      {role.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pb-6">
                    <Button variant="outline" className="bg-white hover:bg-slate-50">
                      Ingresar
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-white rounded-lg shadow-sm border border-slate-200 p-8 max-w-3xl mx-auto">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <UserCircle className="size-5 text-blue-600" />
            Información del Sistema
          </h3>
          <div className="space-y-2 text-sm text-slate-600">
            <p>
              <strong>Docentes:</strong> Cargan calificaciones numéricas, conceptuales y observaciones pedagógicas.
            </p>
            <p>
              <strong>Preceptor:</strong> Valida y aprueba las calificaciones antes de su publicación.
            </p>
            <p>
              <strong>Familias:</strong> Visualizan las calificaciones aprobadas y confirman su recepción.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 pb-8 text-center text-sm text-slate-500">
        <p>Sistema de Gestión Académica © 2026 - Versión Demo</p>
      </footer>
    </div>
  );
}
