
import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import { Clock, AlertCircle, XCircle } from 'lucide-react';

const StatCard = ({ title, value, subText, color, icon, subTextColor }) => {
    return (
        <Grid size={{ xs: 12, md: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    borderRadius: 4,
                    height: '100%',
                    width: '350px',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
                        {title}
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                        {value}
                    </Typography>
                    {subText && (
                        <Typography variant="caption" sx={{
                            bgcolor: `${subTextColor || 'success'}.50`,
                            color: `${subTextColor || 'success'}.main`,
                            px: 1,
                            py: 0.5,
                            borderRadius: 1,
                            fontWeight: 600,
                            display: 'inline-block'
                        }}>
                            {subText}
                        </Typography>
                    )}
                </Box>

                {/* Background Icon */}
                <Box
                    sx={{
                        position: 'absolute',
                        right: -10,
                        top: -10,
                        color: `${color}.main`,
                        opacity: 0.1,
                        transform: 'rotate(-20deg)',
                        zIndex: 0
                    }}
                >
                    {React.cloneElement(icon, { size: 120 })}
                </Box>
            </Paper>
        </Grid>
    );
};

const OvertimeStats = ({ stats }) => {
    const { totalHours, pendingHours, pendingCount, rejectedHours } = stats;

    return (
        <Grid container spacing={3}>
            <StatCard
                title="Total Hours"
                value={`${totalHours}h 30m`} // Mocking minutes for design match or calc if precise
                subText="+12% from last month"
                subTextColor="success"
                color="primary" // Blue
                icon={<Clock />}
            />
            <StatCard
                title="Pending Approval"
                value={`${pendingHours}h 15m`}
                subText={`${pendingCount} pending`}
                subTextColor="warning"
                color="warning" // Orange/Yellow
                icon={<AlertCircle />}
            />
            <StatCard
                title="Rejected Hours"
                value={`${rejectedHours}h`}
                subText="No change"
                subTextColor="text.secondary" // Greyish
                color="error" // Red
                icon={<XCircle />}
            />
        </Grid>
    );
};

export default OvertimeStats;
