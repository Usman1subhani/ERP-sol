import React from 'react';
import { Box, Typography, Paper, Stack, Chip, Divider } from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded';
import AssignmentLateIcon from '@mui/icons-material/AssignmentLate';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

const CriticalAlerts = () => {
    const alerts = [
        {
            icon: <ErrorRoundedIcon color="error" />,
            title: 'Budget Exceeded',
            desc: 'Marketing department is 15% over allocated OT budget.',
            color: '#fee2e2'
        },
        {
            icon: <AssignmentLateIcon color="warning" />,
            title: 'Payroll Pending Approval',
            desc: 'Final approval needed for Engineering cycle.',
            color: '#fef3c7'
        },
        {
            icon: <ReceiptLongIcon color="info" />,
            title: 'Slips Not Generated',
            desc: '5 employees missing slips for last run.',
            color: '#e0f2fe'
        }
    ];

    return (
        <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                    <WarningIcon sx={{ color: '#f59e0b' }} />
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>Critical Alerts</Typography>
                </Stack>
                <Chip label="3 New" size="small" sx={{ bgcolor: '#fff7ed', color: '#c2410c', fontWeight: 800 }} />
            </Stack>

            <Stack spacing={2.5}>
                {alerts.map((alert, index) => (
                    <Box key={index}>
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Box sx={{ p: 1, borderRadius: 1.5, bgcolor: alert.color, display: 'flex' }}>
                                {alert.icon}
                            </Box>
                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 0.5 }}>{alert.title}</Typography>
                                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 500, lineHeight: 1.4 }}>
                                    {alert.desc}
                                </Typography>
                            </Box>
                        </Stack>
                        {index < alerts.length - 1 && <Divider sx={{ mt: 2.5 }} />}
                    </Box>
                ))}
            </Stack>
        </Paper>
    );
};

export default CriticalAlerts;
