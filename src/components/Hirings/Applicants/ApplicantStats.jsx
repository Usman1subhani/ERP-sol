import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';
import { applicantStats } from './data/applicantData';

const ApplicantStats = () => {
    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {applicantStats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid >
    );
};

export default ApplicantStats;
