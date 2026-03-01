import React from 'react';
import { Box, Paper, Typography, Stack, Grid } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RouteIcon from '@mui/icons-material/Route';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const OperationalStats = ({ stats }) => {
    const getIcon = (index) => {
        switch (index) {
            case 0: return <CheckCircleOutlineIcon fontSize="small" />;
            case 1: return <AccessTimeIcon fontSize="small" />;
            case 2: return <RouteIcon fontSize="small" />;
            case 3: return <WarningAmberIcon fontSize="small" />;
            default: return <CheckCircleOutlineIcon fontSize="small" />;
        }
    };

    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <Paper
                        sx={{
                            p: 2.5,
                            borderRadius: 4,
                            border: '1px solid',
                            borderColor: 'divider',
                            bgcolor: 'white',
                            height: '100%'
                        }}
                    >
                        <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box
                                    sx={{
                                        p: 0.8,
                                        borderRadius: 2,
                                        bgcolor: stat.color + '15',
                                        color: stat.color,
                                        display: 'flex'
                                    }}
                                >
                                    {getIcon(index)}
                                </Box>
                            </Stack>

                            <Box>
                                <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                                    {stat.value}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block' }}>
                                    {stat.title}
                                </Typography>
                            </Box>

                            <Stack direction="row" spacing={0.5} alignItems="center">
                                {stat.change.startsWith('+') ? (
                                    <TrendingUpIcon sx={{ fontSize: '1rem', color: '#10b981' }} />
                                ) : (
                                    <TrendingDownIcon sx={{ fontSize: '1rem', color: '#ef4444' }} />
                                )}
                                <Typography variant="caption" sx={{ color: stat.change.startsWith('+') ? '#10b981' : '#ef4444', fontWeight: 800 }}>
                                    {stat.change}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600 }}>
                                    {stat.subtitle}
                                </Typography>
                            </Stack>
                        </Stack>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default OperationalStats;
