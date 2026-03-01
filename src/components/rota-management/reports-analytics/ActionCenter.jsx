import React, { useState } from 'react';
import { Box, Typography, Stack, IconButton, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';
import { GRID_SPACING } from 'config';

import {
    Close as CloseIcon,
    NotificationsActive as AlertIcon,
    EventBusy as UnassignedIcon,
    DateRange as LeaveClashIcon,
    AccessTime as OvertimeIcon,
    Warning as LimitIcon
} from '@mui/icons-material';

const ActionItem = ({ icon: Icon, title, subtitle }) => (
    <Paper
        elevation={0}
        sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            bgcolor: '#fff',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            width: '100%'
        }}
    >
        <Box
            sx={{
                p: 1,
                borderRadius: 1,
                bgcolor: 'orange.50',
                color: 'orange.500',
                display: 'flex',
            }}
        >
            <Icon fontSize="medium" color="warning" />
        </Box>
        <Box>
            <Typography variant="subtitle2" fontWeight="bold">
                {title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                {subtitle}
            </Typography>
        </Box>
    </Paper>
);

const ActionCenter = ({ items }) => {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    return (
        <Box
            sx={{
                bgcolor: '#FFF5F5',
                p: 3,
                borderRadius: 3,
                mb: 3,
                border: '1px solid',
                borderColor: '#FED7D7'
            }}
        >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                        sx={{
                            p: 0.5,
                            bgcolor: 'error.main',
                            borderRadius: '50%',
                            color: 'white',
                            display: 'flex'
                        }}
                    >
                        <AlertIcon fontSize="small" />
                    </Box>
                    <Typography variant="h6" fontWeight="bold" color="text.primary">
                        Action Center
                    </Typography>
                    <Typography
                        variant="caption"
                        sx={{
                            bgcolor: '#FEB2B2',
                            color: '#9B2C2C',
                            px: 1,
                            py: 0.2,
                            borderRadius: 1,
                            fontWeight: 'bold'
                        }}
                    >
                        {items?.length || 0} Urgent Items
                    </Typography>
                </Stack>
                <IconButton size="small" onClick={() => setVisible(false)}>
                    {!visible && <CloseIcon fontSize="small" />} {/* Logic glitch in original or here? Original hid the whole box. */}
                    <CloseIcon fontSize="small" />
                </IconButton>
            </Stack>

            <Grid container spacing={GRID_SPACING}>
                {items?.map((item, index) => (
                    <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                        <ActionItem
                            icon={item.icon}
                            title={item.title}
                            subtitle={item.subtitle}
                        />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default ActionCenter;
