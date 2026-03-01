import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';

// assets
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PaymentsIcon from '@mui/icons-material/Payments';
import PriceCheckIcon from '@mui/icons-material/PriceCheck';

const HoursCostStats = () => {
    const stats = [
        {
            title: 'TOTAL HOURS (AUTO-CALC)',
            primaryValue: '12,450',
            secondaryValue: 'hrs',
            footerType: 'tag',
            tagLabel: '100% Synced',
            color: '#2196f3',
            iconPrimary: AccessTimeIcon
        },
        {
            title: 'TOTAL ACTUAL COST',
            primaryValue: '$452,100',
            secondaryValue: '+1.2% vs last month',
            footerType: 'tag',
            tagLabel: 'Trend: Up',
            color: '#4caf50',
            iconPrimary: PaymentsIcon
        },
        {
            title: 'AVG. HOURLY COST',
            primaryValue: '$36.31',
            secondaryValue: '-0.5% vs last month',
            footerType: 'tag',
            tagLabel: 'Optimizing',
            color: '#ff9800',
            iconPrimary: PriceCheckIcon
        }
    ];

    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid >
    );
};

export default HoursCostStats;
