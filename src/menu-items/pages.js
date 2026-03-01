// assets
import NavigationOutlinedIcon from '@mui/icons-material/NavigationOutlined';
import ChromeReaderModeOutlinedIcon from '@mui/icons-material/ChromeReaderModeOutlined';
import TranslateIcon from '@mui/icons-material/Translate';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import HourglassEmptyRoundedIcon from '@mui/icons-material/HourglassEmptyRounded';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import PermIdentityOutlinedIcon from '@mui/icons-material/PermIdentityOutlined';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import AltRouteOutlinedIcon from '@mui/icons-material/AltRouteOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';

import { breadcrumbs, chip } from '@material-tailwind/react';

const icons = {
  NavigationOutlinedIcon,
  ChromeReaderModeOutlinedIcon,
  TranslateIcon,
  SecurityOutlinedIcon,
  MonetizationOnOutlinedIcon,
  ErrorOutlineRoundedIcon,
  HourglassEmptyRoundedIcon,
  HelpOutlineOutlinedIcon,
  BuildOutlinedIcon,
  FactCheckOutlinedIcon,
  PermIdentityOutlinedIcon,
  ManageAccountsOutlinedIcon,
  AltRouteOutlinedIcon,
  EventAvailableOutlinedIcon,
  LocalShippingOutlinedIcon,
  DirectionsCarOutlinedIcon,
  SettingsOutlinedIcon,
  PersonAddOutlinedIcon
};

// ==============================|| MENU ITEMS - PAGES ||============================== //

const pages = {
  id: 'pages',
  title: 'All Modules',
  // caption: 'prebuild-pages',
  type: 'group',
  icon: icons.NavigationOutlinedIcon,
  children: [
    //! ------------- HR & Administration ------------- ?//
    {
      id: 'emp-dashboard',
      title: 'Employee Dashboard',
      type: 'collapse',
      url: '/dashboard/employee',
      icon: icons.PermIdentityOutlinedIcon,
      children: [
        {
          id: 'emp-dashboard',
          title: 'Dashboard',
          type: 'item',
          url: '/dashboard/employee',
          // icon: FontDownloadIcon
        },
        {
          id: 'emp-timesheet',
          title: 'Timesheet',
          type: 'item',
          url: '/dashboard/employee/timesheet',
          // icon: FontDownloadIcon
        },
      ]
    },
    //? ------------- HR & Administration ------------- ?//
    {
      id: 'hr-administration',
      title: 'HR & Administration',
      type: 'collapse',
      icon: icons.ManageAccountsOutlinedIcon,
      children: [
        {
          id: 'hr-dashboard',
          title: 'Dashboard',
          type: 'item',
          url: '/hr/dashboard', 
        },
        {
          id: 'emp-management',
          title: 'Employee Management',
          type: 'item',
          url: '/hr/employee-management',
        },
        {
          id: 'recuitment-schedule',
          title: 'Recuitment Schedule',
          type: 'item',
          url: '/hr/recuitment-schedule',
        },
        {
          id: 'attendence-system',
          title: 'Attendence System',
          type: 'item',
          url: '/hr/attendence-system',
        },
      ]
    },
    //! ------------- HTST Operations ------------- ?//
    {
      id: 'htst-operations',
      title: 'HTST Operations',
      type: 'collapse',
      icon: icons.AltRouteOutlinedIcon,
      children: [
        {
          id: 'htst-dashboard',
          title: 'Contractor Dashboard',
          type: 'item',
          url: '/htst/dashboard',
        },
        {
          id: 'routes-management',
          title: 'Routes Management',
          type: 'item',
          url: '/htst/routes-management',
        },
        {
          id: 'htst-hub',
          title: 'HTST Hub',
          type: 'item',
          url: '/htst/hub',
        },
        {
          id: 'route-logs',
          title: 'Route Logs',
          type: 'item',
          url: '/htst/route-logs',
        },
        {
          id: 'passenger-assistant',
          title: 'Passenger Assistant',
          type: 'item',
          url: '/htst/assistant-management',
        },
        {
          id: 'institue-management',
          title: 'Institute Management',
          type: 'item',
          url: '/htst/institute-management',
        },
        {
          id: 'passengers-database',
          title: 'Passengers Database',
          type: 'item',
          url: '/htst/passengers-database',
        },
        {
          id: 'assignment-tracking',
          title: 'Assignment Tracking',
          type: 'item',
          url: '/htst/assignment-tracking',
        },
        {
          id: 'operations',
          title: 'Operations Report',
          type: 'item',
          url: '/htst/operations-report',
        },
        {
          id: 'mi-report',
          title: 'Mi Report',
          type: 'item',
          url: '/htst/mi-report',
        },
      ]
    },
    //? ------------- Rota Management ------------- ?//
    {
      id: 'rota',
      title: 'Rota Management',
      type: 'collapse',
      icon: icons.EventAvailableOutlinedIcon,
      children: [
        {
          id: 'report-analysis',
          title: 'Report Analysis',
          type: 'item',
          url: '/rota/report-analysis',
          // icon: icons.SecurityOutlinedIcon
        },
        {
          id: 'crew-management',
          title: 'Crew Management',
          type: 'item',
          url: '/rota/crew-management',
          // breadcrumbs: false,
          // icon: icons.SecurityOutlinedIcon
        }
        ,
        {
          id: 'leave-management',
          title: 'Leave Management',
          type: 'item',
          url: '/rota/leave-management',
          // icon: icons.SecurityOutlinedIcon
        },
        {
          id: 'my-leave-management',
          title: 'My Leaves',
          type: 'item',
          url: '/rota/my-leaves',
          // icon: icons.SecurityOutlinedIcon
        },
        {
          id: 'overtime-requests',
          title: 'Overtime Requests',
          type: 'item',
          url: '/rota/overtime-requests',
          // icon: icons.SecurityOutlinedIcon
        },
        {
          id: 'my-overtime',
          title: 'My Overtime',
          type: 'item',
          url: '/rota/my-overtime',
          // icon: icons.SecurityOutlinedIcon
        },
        {
          id: 'shift-management',
          title: 'Shift Management',
          type: 'item',
          url: '/rota/shift-management',
          // icon: icons.SecurityOutlinedIcon
        },
      ]
    },
    //? ------------- Fleet Management ------------- ?//
    {
      id: 'fleet-management',
      title: 'Fleet Management',
      type: 'collapse',
      icon: icons.LocalShippingOutlinedIcon,
      children: [
        {
          id: 'fleet-dashboard',
          title: 'Dashboard',
          type: 'item',
          url: '/fleet/dashboard',
        },
        {
          id: 'fuel-cards',
          title: 'Fuel Cards',
          type: 'item',
          url: '/fleet/fuel-cards',
        },
        {
          id: 'fill-up',
          title: 'Fill Up',
          type: 'item',
          url: '/fleet/fill-up',
        },
      ]
    },
    //? ------------- Vehicle Management ------------- ?//
    {
      id: 'vehicle-management',
      title: 'Vehicle Management',
      type: 'collapse',
      icon: icons.DirectionsCarOutlinedIcon,
      children: [
        {
          id: 'vehicle-dashboard',
          title: 'Dashboard',
          type: 'item',
          url: '/vehicle/dashboard',
        },
        {
          id: 'vehicle-list',
          title: 'Vehicle List',
          type: 'item',
          url: '/vehicle/list',
        },
        {
          id: 'maintenance-tracking',
          title: 'Maintenance Tracking',
          type: 'item',
          url: '/vehicle/maintenance',
          // icon: icons.BuildOutlinedIcon
        },
        {
          id: 'inspection-management',
          title: 'Inspections',
          type: 'item',
          url: '/vehicle/inspections',
          // icon: icons.FactCheckOutlinedIcon
        },
        {
          id: 'vehicle-document',
          title: 'Vehicle Document',
          type: 'item',
          url: '/vehicle/document',
          // icon: icons.FactCheckOutlinedIcon
        },
        // {
        //   id: 'vehicle-history',
        //   title: 'Vehicle History',
        //   type: 'item',
        //   url: '/vehicle/history',
        //   // icon: icons.FactCheckOutlinedIcon
        // },
      ]
    },
    //? ------------- Finance & Payroll ------------- ?//
    {
      id: 'finance-payroll',
      title: 'Finance & Payroll',
      type: 'collapse',
      icon: icons.MonetizationOnOutlinedIcon,
      children: [
        {
          id: 'hours-n-cost',
          title: 'Hours & Cost',
          type: 'item',
          url: '/finance/hoursNcost',
        },
        {
          id: 'salary-management',
          title: 'Salary Management',
          type: 'item',
          url: '/finance/salary-management',
        },
        {
          id: 'salary-slip',
          title: 'Salary Slip',
          type: 'item',
          url: '/finance/salary-slip',
        },
        {
          id: 'financial-report',
          title: 'Financial Report',
          type: 'item',
          url: '/finance/financial-report',
        },
      ]
    },
    //! ------------- Setting ------------- ?//
    {
      id: 'Settings',
      title: 'Settings',
      type: 'collapse',
      icon: icons.SettingsOutlinedIcon,
      children: [
        {
          id: 'general-settings',
          title: 'General Settings',
          type: 'item',
          url: '/settings/general-settings',
        },
        {
          id: 'department-config',
          title: 'Department Config',
          type: 'item',
          url: '/settings/department-config',
        },
        {
          id: 'general-settings',
          title: 'HR & Payroll',
          type: 'item',
          url: '/settings/general-settings', 
        },
        {
          id: 'operational-data',
          title: 'Operational Data',
          type: 'item',
          url: '/settings/operational-data',
        },
        {
          id: 'roles-permissions',
          title: 'Access & Permissions',
          type: 'item',
          url: '/settings/roles-permissions',
        },
      ]
    },
    //? ------------- Hirings ------------- ?//
    {
      id: 'hirings',
      title: 'Hirings',
      type: 'collapse',
      icon: icons.PersonAddOutlinedIcon,
      children: [
        {
          id: 'Jobs-Management',
          title: 'Jobs Management',
          type: 'item',
          url: '/hirings/jobs-management',
        },
        {
          id: 'Job-applicants',
          title: 'Applicants',
          type: 'item',
          url: '/hirings/jobs-applicants',
        },
      ]
    },
    //? ------------- Help ------------- ?//
    {
      id: 'help',
      title: 'Help',
      type: 'collapse',
      icon: icons.HelpOutlineOutlinedIcon,
      children: [
        {
          id: 'contact-dev',
          title: 'Contact dev',
          type: 'item',
          url: '/help/contact-developer'
          // chip: {
          //   label: 'Soon!',
          //   color: 'error'
          // }
        },
        {
          id: 'faqs',
          title: 'FAQs',
          type: 'item',
          url: '/help/faqs'
        },
        {
          id: 'tickets',
          title: 'Tickets',
          type: 'item',
          url: '/help/support-tickets'
          // chip: {
          //   label: 'Soon!',
          //   color: 'error'
          // }
        }
      ]
    },
    //! ------------- Authentication ------------- ?//
    // {
    //   id: 'auth',
    //   title: 'Authentication',
    //   type: 'collapse',
    //   icon: icons.SecurityOutlinedIcon,
    //   children: [
    //     {
    //       id: 'login-1',
    //       title: 'login',
    //       type: 'item',
    //       url: '/pages/auth/login',
    //       target: '_blank'
    //     },
    //     {
    //       id: 'register',
    //       title: 'register',
    //       type: 'item',
    //       url: '/pages/auth/register',
    //       target: '_blank'
    //     }
    //   ]
    // },
  ]
};

export default pages;
