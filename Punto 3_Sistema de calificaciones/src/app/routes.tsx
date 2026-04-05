import { createBrowserRouter } from 'react-router';
import RoleSelector from './components/RoleSelector';
import TeacherPanel from './components/TeacherPanel';
import PreceptorPanel from './components/PreceptorPanel';
import FamilyPortal from './components/FamilyPortal';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RoleSelector,
  },
  {
    path: '/docente',
    Component: TeacherPanel,
  },
  {
    path: '/preceptor',
    Component: PreceptorPanel,
  },
  {
    path: '/familia',
    Component: FamilyPortal,
  },
]);
