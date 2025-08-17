import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import LandingPage from '../pages/LandingPage';
import GuestForm from '../pages/GuestForm';
import Login from '../pages/admin/Login';
import Layout from '../layouts/admin/Layout';
import Dashboard from '../pages/admin/Dashboard';
import Guests from '../pages/admin/Guests';
import InvitationsPage from '../pages/admin/InvitationsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout><Outlet /></MainLayout>,
    children: [
      { index: true, element: <LandingPage/> },
      { path: 'guest-form', element: <GuestForm /> },
      { path: 'admin/login', element: <Login /> },
    ]
  },
  {
    path: '/admin',
    element: <Layout><Outlet /></Layout>,
    children: [
      { index: true, element: <Dashboard/> },
       { path: 'guests', element: <Guests /> },
        { path: 'invitations', element: <InvitationsPage /> },
    ]
  },
]);

const AppRoutes = () => <RouterProvider router={router} />;
export default AppRoutes;
