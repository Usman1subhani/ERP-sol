import React from 'react';
import { Box, Paper, Typography, List, ListItem, ListItemIcon, ListItemText, Button, Stack } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

const QuickNavigation = ({ items }) => {
    const getIcon = (iconType) => {
        switch (iconType) {
            case 'payroll': return <AccountBalanceWalletIcon />;
            case 'fleet': return <LocalShippingIcon />;
            case 'finance': return <AttachMoneyIcon />;
            case 'htst': return <SupportAgentIcon />;
            default: return <SupportAgentIcon />;
        }
    };

    return (
        <Paper sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: '#f8fafc' }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', display: 'block', mb: 2 }}>
                QUICK NAVIGATION
            </Typography>
            <List sx={{ p: 0 }}>
                {items.map((item) => (
                    <ListItem
                        key={item.id}
                        sx={{
                            px: 2,
                            py: 1.5,
                            mb: 1,
                            borderRadius: 2,
                            bgcolor: 'white',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'primary.lighter' }
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>
                            {getIcon(item.icon)}
                        </ListItemIcon>
                        <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{
                                fontWeight: 600,
                                fontSize: '0.85rem'
                            }}
                        />
                    </ListItem>
                ))}
            </List>

            <Box sx={{ mt: 3, p: 2, bgcolor: 'white', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>Still need help?</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                    Or support team is ready to help you with your specific ERP challenges.
                </Typography>
                <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<ConfirmationNumberIcon />}
                    sx={{
                        textTransform: 'none',
                        fontWeight: 700,
                        borderRadius: 2,
                        borderColor: 'primary.main',
                        color: 'primary.main'
                    }}
                >
                    OPEN A TICKET
                </Button>
            </Box>
        </Paper>
    );
};

export default QuickNavigation;
