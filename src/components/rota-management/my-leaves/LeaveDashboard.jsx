
import React from 'react';
import { Grid, Paper, Typography, Box, LinearProgress } from '@mui/material';
import { Calendar, AlertCircle, Briefcase } from 'lucide-react'; // Icons

const StatCard = ({ title, value, total, color, icon, subText }) => {
    const progress = Math.min((value / total) * 100, 100);

    return (
        <Grid size={{ xs: 12, md: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    borderRadius: 4,
                    height: '100%',
                    width: '345px',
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
                            days
                        </Typography>
                    </Box>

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
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                        {subText || `${Math.round(progress)}% utilized`}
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

const LeaveDashboard = () => {
    // User logic: Annual: 6, Sick: 6, Casual: 8. Total 20.
    // Assuming "value" is remaining or taken. 
    // Image says "Annual Leave Remaining 14 days" (implies remaining).
    // Image says "Sick Leave Taken 3 days" (implies taken).
    // Image says "Personal Days 2 available" (implies remaining).
    // Let's stick to user numbers.
    // Card 1: Annual Leave Remaining. Total 6. Let's say 4 remaining.
    // Card 2: Sick Leave Taken. Total 6. Let's say 2 taken.
    // Card 3: Casual/Personal Days. Total 8. Let's say 8 available.

    return (
        <Box sx={{ mb: 4 }}>
            <Grid container spacing={3}>
                <StatCard
                    title="ANNUAL LEAVE REMAINING"
                    value={4}
                    total={6}
                    color="primary"
                    icon={<Calendar />}
                    subText="66% of allowance remaining"
                />
                <StatCard
                    title="CASUAL LEAVE REMAINING"
                    value={6}
                    total={8}
                    color="warning"
                    icon={<Briefcase />}
                    subText="2 days taken this year"
                />
                <StatCard
                    title="SICK LEAVE TAKEN"
                    value={2}
                    total={6}
                    color="error"
                    icon={<AlertCircle />}
                    subText="Within acceptable limits"
                />
            </Grid>
        </Box>
    );
};

export default LeaveDashboard;
