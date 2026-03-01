import React from 'react';
import { Box, Paper, Typography, Stack, Grid, LinearProgress } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AlarmIcon from '@mui/icons-material/Alarm';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import DescriptionIcon from '@mui/icons-material/Description';

const MiStats = ({ stats }) => {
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
                            bgcolor: stat.type === 'non-compliant' ? '#fef2f2' : 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            height: '100%'
                        }}
                    >
                        <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Box
                                        sx={{
                                            p: 0.8,
                                            borderRadius: 2,
                                            bgcolor: stat.color + '15',
                                            color: stat.color,
                                            display: 'flex'
                                        }}
                                    >
                                        {stat.type === 'compliance' && <CheckCircleOutlineIcon fontSize="small" />}
                                        {stat.type === 'expiring' && <AlarmIcon fontSize="small" />}
                                        {stat.type === 'non-compliant' && <ErrorOutlineIcon fontSize="small" />}
                                        {stat.type === 'missing' && <DescriptionIcon fontSize="small" />}
                                    </Box>
                                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                                        {stat.title}
                                    </Typography>
                                </Stack>
                                {stat.type === 'compliance' && (
                                    <Box sx={{ p: 1, borderRadius: '50%', border: '1px solid', borderColor: 'divider', display: 'flex' }}>
                                        <CheckCircleOutlineIcon sx={{ fontSize: '1rem', color: 'divider' }} />
                                    </Box>
                                )}
                            </Stack>

                            <Box>
                                <Typography variant="h3" sx={{ fontWeight: 800 }}>
                                    {stat.value}
                                </Typography>
                                {stat.change && (
                                    <Typography variant="caption" sx={{ color: '#059669', fontWeight: 800, ml: 0.5 }}>
                                        ↗ {stat.change}
                                    </Typography>
                                )}
                                {stat.label && (
                                    <Box
                                        component="span"
                                        sx={{
                                            ml: 1,
                                            px: 1,
                                            py: 0.25,
                                            borderRadius: 1,
                                            bgcolor: stat.type === 'expiring' ? '#fffbeb' : stat.type === 'non-compliant' ? '#fee2e2' : '#f5f3ff',
                                            color: stat.color,
                                            fontSize: '0.65rem',
                                            fontWeight: 800
                                        }}
                                    >
                                        {stat.label}
                                    </Box>
                                )}
                            </Box>

                            {stat.subtitle ? (
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                                    {stat.subtitle}
                                </Typography>
                            ) : (
                                <Box sx={{ pt: 1 }}>
                                    <LinearProgress
                                        variant="determinate"
                                        value={96.5}
                                        sx={{
                                            height: 4,
                                            borderRadius: 2,
                                            bgcolor: 'divider',
                                            '& .MuiLinearProgress-bar': { bgcolor: stat.color }
                                        }}
                                    />
                                </Box>
                            )}
                        </Stack>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default MiStats;
