import React from 'react';
import { Box, Typography, Paper, Stack, LinearProgress, Grid } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';

const FinanceStatusCards = () => {
    const statusItems = [
        {
            title: 'Processed',
            value: '142',
            subtitle: 'Employees paid',
            percentage: 92,
            color: '#10b981',
            bg: '#f0fdf4',
            icon: <CheckCircleOutlineIcon sx={{ fontSize: 32, color: '#10b981' }} />
        },
        {
            title: 'Pending',
            value: '18',
            subtitle: 'Awaiting approval',
            percentage: 45,
            color: '#3b82f6',
            bg: '#eff6ff',
            icon: <HourglassEmptyIcon sx={{ fontSize: 32, color: '#3b82f6' }} />
        },
        {
            title: 'On Hold',
            value: '5',
            subtitle: 'Issues flagged',
            percentage: 15,
            color: '#64748b',
            bg: '#f8fafc',
            icon: <PauseCircleOutlineIcon sx={{ fontSize: 32, color: '#64748b' }} />
        }
    ];

    return (
        <Grid container spacing={3} sx={{ height: '100%' }}>
            {statusItems.map((item, index) => (
                <Grid size={{ xs: 12, md: 4 }} key={index}>
                    <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                            <Box>
                                <Typography variant="h3" sx={{ fontWeight: 900 }}>{item.value}</Typography>
                                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                                <Typography variant="caption" color="textSecondary">{item.subtitle}</Typography>
                            </Box>
                            <Box sx={{ p: 1.5, borderRadius: '50%', bgcolor: item.bg, display: 'flex' }}>
                                {item.icon}
                            </Box>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={item.percentage}
                            sx={{
                                height: 6,
                                borderRadius: 3,
                                bgcolor: '#f1f5f9',
                                '& .MuiLinearProgress-bar': {
                                    bgcolor: item.color,
                                    borderRadius: 3
                                }
                            }}
                        />
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default FinanceStatusCards;
