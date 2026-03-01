import React from 'react';
import { Grid, Typography, Box, Paper, Stack, Button } from '@mui/material';
import Chart from 'react-apexcharts';
import ReportCard from 'components/cards/ReportCard';
import { assignmentStats, weeklyVolumeData } from './data/assignmentData';

const AssignmentStats = () => {
    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {/* Stats Boxes - 8 Columns */}
            <Grid size={{ xs: 12, sm: 6, lg: 8 }}>
                <Grid container spacing={3}>
                    {assignmentStats.map((stat, index) => (
                        <Grid key={index} size={{ xs: 12, sm: 6, lg: 6 }}>
                            <ReportCard {...stat} sx={{ height: '100%', bgcolor: stat.bgcolor }} />
                        </Grid>
                    ))}
                </Grid>
            </Grid>

            {/* Weekly Volume Chart - 4 Columns */}
            <Grid size={{ xs: 12, sm: 6, lg: 4}}>
                <Paper
                    sx={{
                        p: 2,
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        boxShadow: 'none',
                        height: '100%'
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                            Weekly Assignment Volume
                        </Typography>
                        {/* <Button size="small" sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.75rem' }}>
                            View Report
                        </Button> */}
                    </Stack>
                    <Box sx={{ height: 160 }}>
                        <Chart {...weeklyVolumeData} />
                    </Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                            <Typography key={day} variant="caption" color="textSecondary" sx={{ fontSize: '0.65rem', fontWeight: 600 }}>
                                {day}
                            </Typography>
                        ))}
                    </Stack>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default AssignmentStats;
