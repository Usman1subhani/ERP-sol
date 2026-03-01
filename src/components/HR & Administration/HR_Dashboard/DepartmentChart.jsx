import React from 'react';
import { Box, Typography, Grid, LinearProgress, Stack } from '@mui/material';

const DepartmentChart = () => {
    const departments = [
        { name: 'Engineering', value: 45, color: 'primary' },
        { name: 'Sales & Marketing', value: 25, color: 'info' },
        { name: 'Product', value: 15, color: 'secondary' },
        { name: 'HR & Admin', value: 10, color: 'warning' },
    ];

    return (
        <Box sx={{ width: '100%' }}>
            <Stack spacing={3}>
                {departments.map((dept, index) => (
                    <Box key={index}>
                        <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Grid item>
                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                    {dept.name}
                                </Typography>
                            </Grid>
                            <Grid item>
                                <Typography variant="body2" color="textSecondary">
                                    {dept.value}%
                                </Typography>
                            </Grid>
                        </Grid>
                        <LinearProgress
                            variant="determinate"
                            value={dept.value}
                            color={dept.color}
                            sx={{ height: 8, borderRadius: 5 }}
                        />
                    </Box>
                ))}
            </Stack>
        </Box>
    );
};

export default DepartmentChart;
