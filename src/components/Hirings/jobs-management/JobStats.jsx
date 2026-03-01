import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';
import { jobStats } from './data/jobData';

const JobStats = () => {
    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {jobStats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid >
    );
};

export default JobStats;
