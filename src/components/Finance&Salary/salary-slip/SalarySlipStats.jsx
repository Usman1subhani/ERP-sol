import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';

// assets
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import AssignmentIcon from '@mui/icons-material/Assignment';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const SalarySlipStats = () => {
    const stats = [
        {
            title: 'TOTAL PAYOUT (OCT)',
            primaryValue: '$124,500.00',
            secondaryValue: '+2.5% vs last month',
            footerType: 'tag',
            tagLabel: 'Trend: Up',
            color: '#4caf50',
            iconPrimary: MonetizationOnIcon
        },
        {
            title: 'SLIPS GENERATED',
            primaryValue: '145',
            secondaryValue: '145 / 150 employees covered',
            footerType: 'tag',
            tagLabel: 'High Coverage',
            color: '#2196f3',
            iconPrimary: AssignmentIcon
        },
        {
            title: 'PENDING APPROVAL',
            primaryValue: '12',
            secondaryValue: 'Action Required',
            footerType: 'tag',
            tagLabel: 'Due Soon',
            color: '#ff9800',
            iconPrimary: WarningAmberIcon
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

export default SalarySlipStats;
