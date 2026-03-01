import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';
import { passengerStats } from './data/passengerData';

const PassengerStats = () => {
    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {passengerStats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, md: 4 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid>
    );
};

export default PassengerStats;
