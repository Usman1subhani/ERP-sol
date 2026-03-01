import React from 'react';
import { Box, Paper, Typography, Stack, Grid } from '@mui/material';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import GroupIcon from '@mui/icons-material/Group';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const getIcon = (type, color) => {
    const iconStyle = { color, fontSize: '1.5rem' };
    switch (type) {
        case 'routes': return <DirectionsBusIcon sx={iconStyle} />;
        case 'drivers': return <GroupIcon sx={iconStyle} />;
        case 'time': return <AccessTimeIcon sx={iconStyle} />;
        case 'alerts': return <ErrorOutlineIcon sx={iconStyle} />;
        default: return <DirectionsBusIcon sx={iconStyle} />;
    }
};

const HubStats = ({ stats }) => {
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
                            height: '100%',
                            transition: 'transform 0.2s',
                            '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }
                        }}
                    >
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                            <Box sx={{ p: 1, borderRadius: 2, bgcolor: `${stat.color}10`, display: 'flex' }}>
                                {getIcon(stat.icon, stat.color)}
                            </Box>
                            <Stack direction="row" spacing={0.5} alignItems="center" sx={{ bgcolor: stat.title === 'CRITICAL ALERTS' ? '#fee2e2' : '#f0fdf4', px: 1, py: 0.25, borderRadius: 1.5 }}>
                                {stat.title !== 'CRITICAL ALERTS' && <TrendingUpIcon sx={{ fontSize: '0.8rem', color: '#166534' }} />}
                                <Typography variant="caption" sx={{ fontWeight: 700, color: stat.title === 'CRITICAL ALERTS' ? '#dc2626' : '#166534' }}>
                                    {stat.change}
                                </Typography>
                            </Stack>
                        </Stack>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase', display: 'block', mb: 0.5 }}>
                            {stat.title}
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>
                            {stat.value}
                        </Typography>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default HubStats;
