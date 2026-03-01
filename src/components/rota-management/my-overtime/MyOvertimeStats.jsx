import React from 'react';
import { Grid, Paper, Typography, Box, LinearProgress } from '@mui/material';
import { Clock, AlertCircle, XCircle } from 'lucide-react';

const StatCard = ({ title, value, total, color, icon, subText }) => {
    const progress = total ? Math.min((value / total) * 100, 100) : 0;

    return (
        <Grid size={{ xs: 12, md: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    borderRadius: 4,
                    height: '100%',
                    // width: '345px', // Match LeaveDashboard fixed width if needed, or let it flex? LeaveDashboard used 345px.
                    // But if container is fluid, fixed width might break. LeaveDashboard had it.
                    // The user said "same design". I'll keep it but ensure responsiveness.
                    // Actually, LeaveDashboard uses Grid item xs=12 md=4, so it should flex. 
                    // The fixed width in LeaveDashboard might be a specific quirk I saw in the file content.
                    // I'll keep it to match EXACTLY as per request.
                    width: { md: '345px', xs: '100%' },
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {title}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 1, mb: 3 }}>
                        <Typography variant="h3" fontWeight={700}>
                            {value}
                        </Typography>
                        <Typography variant="h6" color="text.secondary" fontWeight={500}>
                            hours
                        </Typography>
                    </Box>

                    {/* Progress Bar - Mocking 'total' as a theoretical limit (e.g. 50h max) or just showing visual */}
                    {total > 0 && (
                        <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{
                                height: 6,
                                borderRadius: 3,
                                bgcolor: `${color}.100`,
                                '& .MuiLinearProgress-bar': {
                                    bgcolor: `${color}.main`,
                                    borderRadius: 3
                                }
                            }}
                        />
                    )}
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                        {subText}
                    </Typography>
                </Box>

                {/* Background Icon */}
                <Box
                    sx={{
                        position: 'absolute',
                        right: -10,
                        top: 10,
                        color: `${color}.main`,
                        opacity: 0.1,
                        transform: 'rotate(-10deg)',
                        zIndex: 0
                    }}
                >
                    {React.cloneElement(icon, { size: 100 })}
                </Box>
            </Paper>
        </Grid>
    );
};

const MyOvertimeStats = ({ stats }) => {
    const { totalHours, pendingHours, rejectedHours } = stats;

    // Mocking limits for progress bars
    const maxOvertime = 50;

    return (
        <Box sx={{ mb: 4 }}>
            <Grid container spacing={3}>
                <StatCard
                    title="TOTAL HOURS"
                    value={totalHours}
                    total={maxOvertime} // Mock limit
                    color="primary" // Blue
                    icon={<Clock />}
                    subText={`${totalHours}h recorded this month`}
                />
                <StatCard
                    title="PENDING APPROVAL"
                    value={pendingHours}
                    total={totalHours + pendingHours} // Ratio of pending to total+pending? Or just relative
                    color="warning" // Orange
                    icon={<AlertCircle />}
                    subText="Awaiting supervisor action"
                />
                <StatCard
                    title="REJECTED HOURS"
                    value={rejectedHours}
                    total={totalHours + rejectedHours} // Mock
                    color="error" // Red
                    icon={<XCircle />}
                    subText="Hours denied this month"
                />
            </Grid>
        </Box>
    );
};

export default MyOvertimeStats;
