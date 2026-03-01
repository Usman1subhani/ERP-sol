import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';
import { salaryStats } from './salaryData';

const SalaryStats = () => {
    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {salaryStats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid >
    );
};

export default SalaryStats;
