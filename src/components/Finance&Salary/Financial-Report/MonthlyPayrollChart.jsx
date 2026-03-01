import React from 'react';
import Chart from 'react-apexcharts';
import { Box, Typography, Paper, Stack, ButtonGroup, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const MonthlyPayrollChart = () => {
    const theme = useTheme();

    const chartOptions = {
        chart: {
            type: 'bar',
            toolbar: { show: false },
        },
        plotOptions: {
            bar: {
                borderRadius: 4,
                columnWidth: '45%',
            },
        },
        dataLabels: { enabled: false },
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: {
            labels: {
                formatter: (val) => `$${val}k`
            }
        },
        grid: {
            borderColor: '#f1f5f9',
            strokeDashArray: 4
        },
        colors: [theme.palette.primary.main, theme.palette.primary.light],
        tooltip: {
            theme: 'light',
            y: {
                formatter: (val) => `$${val}k`
            }
        }
    };

    const chartData = [
        {
            name: 'Actual Cost',
            data: [44, 55, 41, 64, 72, 85]
        },
        {
            name: 'Budget',
            data: [40, 50, 40, 60, 70, 80]
        }
    ];

    return (
        <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>Monthly Payroll Cost</Typography>
                    <Typography variant="caption" color="textSecondary">Automated breakdown by month</Typography>
                </Box>
                <ButtonGroup size="small">
                    <Button variant="outlined" sx={{ fontWeight: 700, px: 2, textTransform: 'none' }}>YTD</Button>
                    <Button variant="contained" sx={{ fontWeight: 700, px: 2, textTransform: 'none' }}>6M</Button>
                </ButtonGroup>
            </Stack>
            <Chart
                options={chartOptions}
                series={chartData}
                type="bar"
                height={300}
            />
        </Paper>
    );
};

export default MonthlyPayrollChart;
