import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

// project imports
import Loadable from 'components/Loadable';
import MainLayout from 'layouts/MainLayout';

// pages
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/default')));

//! ==============================|| Employee Dashboard ||============================== //
const EmployeeDashboard = Loadable(lazy(() => import('views/Employee Dashboard/dashboard')));
const EmployeeTimesheet = Loadable(lazy(() => import('views/Employee Dashboard/Timesheet')));

//! ==============================|| HR & Administration ||============================== //
const EmployeeManagement = Loadable(lazy(() => import('views/HR & Administration/EmployeeManagement')));
const HRDashboard = Loadable(lazy(() => import('views/HR & Administration/HRDashboard')));
const AttendanceSystem = Loadable(lazy(() => import('views/HR & Administration/AttendanceSystem')));
const RecuitmentSchedule = Loadable(lazy(() => import('views/HR & Administration/RecuitmentSchedule')));

//! ==============================|| HTST Operations ||============================== //
const InstitutesManagement = Loadable(lazy(() => import('views/Htst-Operations/InstitutesManagement')));
const PassengersDatabase = Loadable(lazy(() => import('views/Htst-Operations/PassengersDatabase')));
const AssistantManagement = Loadable(lazy(() => import('views/Htst-Operations/AssistantManagement')));
const RouteLogs = Loadable(lazy(() => import('views/Htst-Operations/RouteLogs')));
const AssignmentTracking = Loadable(lazy(() => import('views/Htst-Operations/AssignmentTracking')));
const RoutesManagement = Loadable(lazy(() => import('views/Htst-Operations/RoutesManagement')));
const HtstHub = Loadable(lazy(() => import('views/Htst-Operations/HtstHub')));
const MiReports = Loadable(lazy(() => import('views/Htst-Operations/MiReports')));
const OperationalReports = Loadable(lazy(() => import('views/Htst-Operations/OperationalReports')));
const HtstDashboard = Loadable(lazy(() => import('views/Htst-Operations/HtstDashboard')));

//! ------------------------- Rota Management all links are here -------------------------
const ReportAnalytics = Loadable(lazy(() => import('views/RotaManagement/ReportAnalysis')));
const RotaManagement = Loadable(lazy(() => import('views/RotaManagement/RotaManagement')));
const LeavesManagement = Loadable(lazy(() => import('views/RotaManagement/LeavesManagement/index')));
const MyLeaves = Loadable(lazy(() => import('views/RotaManagement/MyLeaves')));
const OvertimeRequests = Loadable(lazy(() => import('views/RotaManagement/OvertimeRequests')));
const MyOvertime = Loadable(lazy(() => import('views/RotaManagement/MyOvertime')));
const ShiftManagement = Loadable(lazy(() => import('views/RotaManagement/ShiftManagement')));

//! ==============================|| Fleet Management ||============================== //
const FuelCardsManagement = Loadable(lazy(() => import('views/FleetManagement/FuelCardsManagement')));
const FillUpTracking = Loadable(lazy(() => import('views/FleetManagement/FillUpTracking')));
const FleetDashboard = Loadable(lazy(() => import('views/FleetManagement/FleetDashboard')));

//! ==============================|| Vehicle Management ||============================== //
const VehicleManagement = Loadable(lazy(() => import('views/VehicleManagement/VehiclesLists')));
const MaintenanceTracking = Loadable(lazy(() => import('views/VehicleManagement/MaintenanceTracking')));
const InspectionManagement = Loadable(lazy(() => import('views/VehicleManagement/InspectionManagement')));
const DocumentManagement = Loadable(lazy(() => import('views/VehicleManagement/DocumentManagement')));
const VehicleDashboard = Loadable(lazy(() => import('views/VehicleManagement/FleetDashboard')));

//! ==============================|| Finance ||============================== //
const SalaryManagement = Loadable(lazy(() => import('views/Finance/SalaryManagement')));
const SalarySlip = Loadable(lazy(() => import('views/Finance/SalarySlip')));
const HoursNcost = Loadable(lazy(() => import('views/Finance/HoursNcost')));
const FinancialReport = Loadable(lazy(() => import('views/Finance/FinancialReport')));

//! ==============================|| Settings ||============================== //
const Settings = Loadable(lazy(() => import('views/Settings')));
const OperationalData = Loadable(lazy(() => import('views/Settings/OperationalData')));
const DepartmentConfig = Loadable(lazy(() => import('views/Settings/DepartmentConfig')));
const RolesPermissions = Loadable(lazy(() => import('views/Settings/RolesPermissions')));

//! ==============================|| Hiring ||============================== //
const JobManagement = Loadable(lazy(() => import('views/Hirings/JobManagement')));
const JobApplicants = Loadable(lazy(() => import('views/Hirings/JobApplicants')));

//! ==============================|| Help ||============================== //
const HelpFAQs = Loadable(lazy(() => import('views/Help/HelpFAQs')));
const SupportTickets = Loadable(lazy(() => import('views/Help/SupportTickets')));
const ContactDeveloper = Loadable(lazy(() => import('views/Help/ContactDeveloper')));
// ==============================|| MAIN ROUTES ||============================== //

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: (() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const userModule = localStorage.getItem('userModule') || 'all';
        const moduleRedirects = {
          all: '/dashboard/employee',
          'emp-dashboard': '/dashboard/employee',
          'hr-administration': '/hr/dashboard',
          'htst-operations': '/htst/dashboard',
          rota: '/rota/report-analysis',
          'fleet-management': '/fleet/dashboard',
          'vehicle-management': '/vehicle/dashboard',
          'finance-payroll': '/finance/hoursNcost',
          hirings: '/hirings/jobs-management',
          Settings: '/settings/general-settings',
          help: '/help/faqs'
        };
        return <Navigate to={isLoggedIn ? (moduleRedirects[userModule] || '/dashboard/employee') : '/pages/auth/login'} replace />;
      })()
    },
    {
      path: '/dashboard/default',
      element: <Navigate to="/dashboard/employee" replace />
    },
    //! ------- Employee Management -------
    {
      path: '/dashboard/employee',
      element: <EmployeeDashboard />
    },
    {
      path: '/dashboard/employee/timesheet',
      element: <EmployeeTimesheet />
    },
    //! ------- HR Management -------
    {
      path: '/hr/dashboard',
      element: <HRDashboard />
    },
    {
      path: '/hr/employee-management',
      element: <EmployeeManagement />
    },
    {
      path: '/hr/attendence-system',
      element: <AttendanceSystem />
    },
    {
      path: '/hr/recuitment-schedule',
      element: <RecuitmentSchedule />
    },
    //! ------- HTST Management -------
    {
      path: '/htst/routes-management',
      element: <RoutesManagement />
    },
    {
      path: '/htst/institute-management',
      element: <InstitutesManagement />
    },
    {
      path: '/htst/passengers-database',
      element: <PassengersDatabase />
    },
    {
      path: '/htst/assistant-management',
      element: <AssistantManagement />
    },
    {
      path: '/htst/route-logs',
      element: <RouteLogs />
    },
    {
      path: '/htst/assignment-tracking',
      element: <AssignmentTracking />
    },
    {
      path: '/htst/hub',
      element: <HtstHub />
    },
    {
      path: '/htst/mi-report',
      element: <MiReports />
    },
    {
      path: '/htst/operations-report',
      element: <OperationalReports />
    },
    {
      path: '/htst/dashboard',
      element: <HtstDashboard />
    },
    //! ------- Rota Management -------
    {
      path: '/rota/report-analysis',
      element: <ReportAnalytics />
    },
    {
      path: '/rota/crew-management',
      element: <RotaManagement />
    },
    {
      path: '/rota/leave-management',
      element: <LeavesManagement />
    },
    {
      path: '/rota/my-leaves',
      element: <MyLeaves />
    },
    {
      path: '/rota/shift-management',
      element: <ShiftManagement />
    },
    {
      path: '/rota/overtime-requests',
      element: <OvertimeRequests />
    },
    {
      path: '/rota/my-overtime',
      element: <MyOvertime />
    },
    {
      path: '/rota/shift-management',
      element: <ShiftManagement />
    },
    //! ------- Fleet Management -------
    {
      path: '/fleet/fuel-cards',
      element: <FuelCardsManagement />
    },
    {
      path: '/fleet/fill-up',
      element: <FillUpTracking />
    },
    {
      path: '/fleet/dashboard',
      element: <FleetDashboard />
    },
    //! ------- Vehicle Management -------
    {
      path: '/vehicle/list',
      element: <VehicleManagement />
    },
    {
      path: '/vehicle/maintenance',
      element: <MaintenanceTracking />
    },
    {
      path: '/vehicle/inspections',
      element: <InspectionManagement />
    },
    {
      path: '/vehicle/document',
      element: <DocumentManagement />
    },
    {
      path: '/vehicle/dashboard',
      element: <VehicleDashboard />
    },
    //! ------- Finance Management -------
    {
      path: '/finance/salary-management',
      element: <SalaryManagement />
    },
    {
      path: '/finance/salary-slip',
      element: <SalarySlip />
    },
    {
      path: '/finance/hoursNcost',
      element: <HoursNcost />
    },
    {
      path: '/finance/financial-report',
      element: <FinancialReport />
    },
    //! ------- Setting Management -------
    {
      path: '/settings/general-settings',
      element: <Settings />
    },
    {
      path: '/settings/operational-data',
      element: <OperationalData />
    },
    {
      path: '/settings/department-config',
      element: <DepartmentConfig />
    },
    {
      path: '/settings/roles-permissions',
      element: <RolesPermissions />
    },
    //! ------- Hiring Management -------
    {
      path: '/hirings/jobs-management',
      element: <JobManagement />
    },
    {
      path: '/hirings/jobs-applicants',
      element: <JobApplicants />
    },
    //! ------- Help Management -------
    {
      path: '/help/faqs',
      element: <HelpFAQs />
    },
    {
      path: '/help/support-tickets',
      element: <SupportTickets />
    },
    {
      path: '/help/contact-developer',
      element: <ContactDeveloper />
    },
  ]
};

export default MainRoutes;
