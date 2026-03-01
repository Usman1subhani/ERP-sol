import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useMemo } from 'react';

// project imports
import menuItems from 'menu-items';
import NavGroup from './NavGroup';

// ==============================|| DRAWER CONTENT - RESPONSIVE DRAWER ||============================== //

export default function NavigationDrawer() {
  const userModule = localStorage.getItem('userModule') || 'all';

  const filteredItems = useMemo(() => {
    if (userModule === 'all') return menuItems.items;

    const visibilityMap = {
      'emp-dashboard': ['emp-dashboard'],
      'hr-administration': ['hr-administration'],
      'htst-operations': ['htst-operations'],
      'rota': ['rota', 'hr-administration'],
      'fleet-management': ['fleet-management'],
      'vehicle-management': ['vehicle-management'],
      'finance-payroll': ['finance-payroll'],
      'hirings': ['hirings', 'hr-administration'],
      'Settings': ['Settings'],
      'help': ['help']
    };

    const visibleIds = visibilityMap[userModule] || [];

    return menuItems.items.map((group) => {
      if (group.id !== 'pages') return group;

      return {
        ...group,
        children: group.children.filter((child) => visibleIds.includes(child.id))
      };
    }).filter(group => {
      // If it's pages group, it must have children left
      if (group.id === 'pages') return group.children.length > 0;
      // For now, keep dashboard and other groups visible unless user said otherwise
      // The user said "further all the modules will not be showing", which might mean dashboard too.
      // But typically "modules" refers to the ones in 'pages'.
      // I'll keep it safe and show only 'pages' if it's a specific module, or adjust if user clarifies.
      // Actually, let's only show 'pages' (filtered) if a specific module is selected.
      return false;
    });
  }, [userModule]);

  const navGroups = filteredItems.map((item, index) => {
    switch (item.type) {
      case 'group':
        return <NavGroup key={index} item={item} />;
      default:
        return (
          <Typography key={index} variant="h6" color="error" align="center">
            Fix - Navigation Group
          </Typography>
        );
    }
  });

  return <Box sx={{ transition: 'all 0.3s ease-in-out' }}>{navGroups}</Box>;
}
