import React from 'react';
import Grid from '@mui/material/Grid';
import ReportCard from 'components/cards/ReportCard';

// assets
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

const FinanceStatsTop = () => {
    const stats = [
        {
            title: 'PAYROLL COST',
            primaryValue: '$452k',
            secondaryValue: '+2.5% vs last mo',
            footerType: 'tag',
            tagLabel: 'Trend: Up',
            color: '#10b981',
            iconPrimary: MonetizationOnIcon
        },
        {
            title: 'PAID SALARIES',
            primaryValue: '$380k',
            secondaryValue: '84% of total',
            footerType: 'tag',
            tagLabel: 'Standard',
            color: '#3b82f6',
            iconPrimary: CheckCircleOutlineIcon
        },
        {
            title: 'PENDING AMOUNT',
            primaryValue: '$72k',
            secondaryValue: 'Action Required',
            footerType: 'tag',
            tagLabel: 'Due Soon',
            color: '#f59e0b',
            iconPrimary: ErrorOutlineIcon
        },
        {
            title: 'WORKING HOURS',
            primaryValue: '12,450',
            secondaryValue: '+5.0% vs last mo',
            footerType: 'tag',
            tagLabel: 'Productive',
            color: '#8b5cf6',
            iconPrimary: AccessTimeIcon
        },
        {
            title: 'OVERTIME COST',
            primaryValue: '$15.2k',
            secondaryValue: '+12% vs last mo',
            footerType: 'tag',
            tagLabel: 'High',
            color: '#ef4444',
            iconPrimary: TrendingUpIcon
        },
        {
            title: 'TOTAL EXPENSES',
            primaryValue: '$28.4k',
            secondaryValue: '-2.1% vs last mo',
            footerType: 'tag',
            tagLabel: 'Decreasing',
            color: '#06b6d4',
            iconPrimary: AccountBalanceWalletIcon
        }
    ];

    return (
        <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <ReportCard {...stat} />
                </Grid>
            ))}
        </Grid>
    );
};

export default FinanceStatsTop;
