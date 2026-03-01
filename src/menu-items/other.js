// assets
import ContactSupportOutlinedIcon from '@mui/icons-material/ContactSupportOutlined';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';

// ==============================|| MENU ITEMS - SUPPORT ||============================== //

const other = {
  id: 'auth',
  title: 'Authentication',
  type: 'group',
  icon: ContactSupportOutlinedIcon,
  children: [
    {
      id: 'login-1',
      title: 'login',
      type: 'item',
      url: '/pages/auth/login',
      target: '_blank'
    },
    {
      id: 'register',
      title: 'register',
      type: 'item',
      url: '/pages/auth/register',
      target: '_blank'
    }
  ]
};

export default other;
