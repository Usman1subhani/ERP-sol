// assets
import HardwareOutlinedIcon from '@mui/icons-material/HardwareOutlined';
import AppsOutlinedIcon from '@mui/icons-material/AppsOutlined';
import FontDownloadIcon from '@mui/icons-material/FontDownload';

// ==============================|| MENU ITEMS - UI COMPONENT ||============================== //

const empModule = {
  id: 'emp-module',
  title: 'Employee Module',
  type: 'group',
  icon: HardwareOutlinedIcon,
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
    // {
    //   id: 'util-icons',
    //   title: 'Icons',
    //   type: 'item',
    //   url: 'https://mui.com/material-ui/material-icons/',
    //   icon: AppsOutlinedIcon,
    //   external: true,
    //   target: '_blank'
    // },
  ]
};

export default empModule;
