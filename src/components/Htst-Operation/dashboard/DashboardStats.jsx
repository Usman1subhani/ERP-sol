import React from 'react';
import { Box, Paper, Typography, Stack, Grid } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RouteIcon from '@mui/icons-material/Route';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const DashboardStats = ({ stats }) => {
    const getIcon = (iconType) => {
        switch (iconType) {
            case 'routes': return <RouteIcon fontSize="small" />;
            case 'fleet': return <LocalShippingIcon fontSize="small" />;
            case 'compliance': return <CheckCircleIcon fontSize="small" />;
            case 'issues': return <WarningAmberIcon fontSize="small" />;
            default: return <RouteIcon fontSize="small" />;
        }
    };

    return (
        <Grid container spacing={3} sx={{ mb: 3 }}>
            {stats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <Paper
                        sx={{
                            p: 2.5,
                            borderRadius: 3,
                            border: '1px solid',
                            borderColor: 'divider',
                            bgcolor: 'white',
                            height: '100%'
                        }}
                    >
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1.5 }}>
                            <Box
                                sx={{
                                    p: 0.8,
                                    borderRadius: 2,
                                    bgcolor: stat.color + '15',
                                    color: stat.color,
                                    display: 'flex'
                                }}
                            >
                                {getIcon(stat.icon)}
                            </Box>
                            {stat.change && (
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                    <TrendingUpIcon sx={{ fontSize: '0.9rem', color: stat.change.startsWith('+') ? '#10b981' : '#ef4444' }} />
                                    <Typography variant="caption" sx={{ color: stat.change.startsWith('+') ? '#10b981' : '#ef4444', fontWeight: 800, fontSize: '0.7rem' }}>
                                        {stat.change}
                                    </Typography>
                                </Stack>
                            )}
                        </Stack>

                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'block', mb: 0.5, fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                            {stat.title}
                        </Typography>

                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                            {stat.value}
                        </Typography>

                        {stat.subtitle && (
                            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, fontSize: '0.7rem' }}>
                                {stat.subtitle}
                            </Typography>
                        )}
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default DashboardStats;
