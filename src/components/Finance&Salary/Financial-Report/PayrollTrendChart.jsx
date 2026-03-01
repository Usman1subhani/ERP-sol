import React from 'react';
import Chart from 'react-apexcharts';
import { Box, Typography, Paper, Stack, IconButton } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useTheme } from '@mui/material/styles';

const PayrollTrendChart = () => {
    const theme = useTheme();

    const chartOptions = {
        chart: {
            type: 'area',
            toolbar: { show: false },
            sparkline: { enabled: false }
        },
        stroke: { curve: 'smooth', width: 3 },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.45,
                opacityTo: 0.05,
                stops: [20, 100]
            }
        },
        xaxis: {
            categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: { show: false },
        grid: { show: false },
        colors: [theme.palette.primary.main],
        dataLabels: { enabled: false },
        markers: {
            size: 5,
            colors: ['#fff'],
            strokeColors: theme.palette.primary.main,
            strokeWidth: 3,
            hover: { size: 7 }
        },
        tooltip: {
            theme: 'light',
            x: { show: false }
        }
    };

    const chartData = [
        {
            name: 'Fluctuation',
            data: [30, 45, 35, 65, 52]
        }
    ];

    return (
        <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>Payroll Trends</Typography>
                    <Typography variant="caption" color="textSecondary">Cost fluctuations over time</Typography>
                </Box>
                <IconButton size="small"><MoreHorizIcon /></IconButton>
            </Stack>
            <Chart
                options={chartOptions}
                series={chartData}
                type="area"
                height={200}
            />
        </Paper>
    );
};

export default PayrollTrendChart;
