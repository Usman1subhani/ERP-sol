import React from 'react';
import { Box, Button, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Paper } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';

import { rolesData } from './data';

const getIcon = (iconName) => {
    switch (iconName) {
        case 'admin': return <AdminPanelSettingsOutlinedIcon />;
        case 'fleet': return <LocalShippingOutlinedIcon />;
        case 'logistics': return <Inventory2OutlinedIcon />;
        case 'hr': return <GroupOutlinedIcon />;
        case 'finance': return <AccountBalanceOutlinedIcon />;
        default: return <AdminPanelSettingsOutlinedIcon />;
    }
};

const RoleSidebar = ({ selectedRoleId, onSelectRole }) => {
    return (
        <Paper sx={{ width: '100%', height: '100%', borderRadius: 2, overflow: 'hidden' }} elevation={0} variant="outlined">
            <Box sx={{ p: 2 }}>
                <Button
                    variant="contained"
                    fullWidth
                    startIcon={<AddCircleOutlineIcon />}
                    sx={{ textTransform: 'none', bgcolor: 'primary.main', mb: 3 }}
                >
                    Create New Role
                </Button>
                <Typography variant="caption" fontWeight="bold" color="textSecondary" sx={{ px: 1, mb: 1, display: 'block' }}>
                    SYSTEM ROLES
                </Typography>
            </Box>

            <List sx={{ p: 0 }}>
                {rolesData.map((role) => (
                    <ListItem key={role.id} disablePadding>
                        <ListItemButton
                            selected={selectedRoleId === role.id}
                            onClick={() => onSelectRole(role.id)}
                            sx={{
                                borderLeft: selectedRoleId === role.id ? '4px solid' : '4px solid transparent',
                                borderColor: 'primary.main',
                                width: '100%', // Ensure button takes full width
                                boxSizing: 'border-box', // Include border in width calculation
                                '&.Mui-selected': {
                                    bgcolor: 'primary.lighter',
                                    '&:hover': {
                                        bgcolor: 'primary.lighter',
                                    }
                                }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40, color: selectedRoleId === role.id ? 'primary.main' : 'text.secondary' }}>
                                {getIcon(role.icon)}
                            </ListItemIcon>
                            <ListItemText
                                primary={role.name}
                                primaryTypographyProps={{
                                    fontWeight: selectedRoleId === role.id ? 'bold' : 'normal',
                                    color: selectedRoleId === role.id ? 'primary.main' : 'text.primary'
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
};

export default RoleSidebar;
