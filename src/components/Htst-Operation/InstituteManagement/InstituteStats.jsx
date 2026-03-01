import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';
import { instituteStats } from './data/instituteData';

const InstituteStats = () => {
    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {instituteStats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid >
    );
};

export default InstituteStats;
