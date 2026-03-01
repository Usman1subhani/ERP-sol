import React, { useState } from 'react';
import {
    Grid,
    Typography,
    Box,
    Stack,
    Breadcrumbs,
    Link as MuiLink,
    Button,
    Select,
    MenuItem
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

// project imports
import FinanceStatsTop from 'components/Finance&Salary/Financial-Report/FinanceStatsTop';
import CriticalAlerts from 'components/Finance&Salary/Financial-Report/CriticalAlerts';
import FinanceStatusCards from 'components/Finance&Salary/Financial-Report/FinanceStatusCards';
import MonthlyPayrollChart from 'components/Finance&Salary/Financial-Report/MonthlyPayrollChart';
import CostDistributionChart from 'components/Finance&Salary/Financial-Report/CostDistributionChart';
import PayrollTrendChart from 'components/Finance&Salary/Financial-Report/PayrollTrendChart';
import RecentBatches from 'components/Finance&Salary/Financial-Report/RecentBatches';
import { GRID_SPACING } from 'config';

const FinancialReport = () => {
    const [dateRange, setDateRange] = useState('This Month');

    return (
        <Box sx={{ p: 1 }}>
            {/* Breadcrumbs */}
            {/* <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                sx={{ mb: 2 }}
            >
                <MuiLink underline="hover" color="inherit" href="#">Home</MuiLink>
                <Typography color="text.primary">Finance & Payroll Dashboard</Typography>
            </Breadcrumbs> */}

            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Finance Overview</Typography>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        size="small"
                        sx={{ minWidth: 140, bgcolor: 'white', borderRadius: 2 }}
                        startAdornment={<CalendarMonthIcon sx={{ mr: 1, fontSize: 18, color: 'text.secondary' }} />}
                    >
                        <MenuItem value="This Month">This Month</MenuItem>
                        <MenuItem value="Last Month">Last Month</MenuItem>
                    </Select>
                    <Button variant="outlined" startIcon={<AssessmentOutlinedIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: 'white' }}>Reports</Button>
                    <Button variant="outlined" startIcon={<ReceiptLongIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, bgcolor: 'white' }}>Slips</Button>
                    <Button variant="contained" startIcon={<PlayCircleOutlineIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 800, px: 3 }}>Run Payroll</Button>
                </Stack>
            </Stack> */}

            {/* Row 1: Top Stats */}
            <FinanceStatsTop />

            <Grid container spacing={GRID_SPACING}>
                {/* Row 2: Alerts & Status */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <CriticalAlerts />
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <FinanceStatusCards />
                </Grid>

                {/* Row 3: Monthly Cost & Distribution */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <MonthlyPayrollChart />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <CostDistributionChart />
                </Grid>

                {/* Row 4: Trends & Batches */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <PayrollTrendChart />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <RecentBatches />
                </Grid>
            </Grid>
        </Box>
    );
};

export default FinancialReport;
