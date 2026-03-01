import React from 'react';
import Chart from 'react-apexcharts';
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Paper } from '@mui/material';

const CostByDepartmentChart = () => {
    const theme = useTheme();

    const chartOptions = {
        chart: {
            type: 'bar',
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        plotOptions: {
            bar: {
                borderRadius: 4,
                columnWidth: '50%',
                distributed: true
            }
        },
        dataLabels: { enabled: false },
        legend: { show: false },
        xaxis: {
            categories: ['Eng', 'Sales', 'Mktg', 'Supp', 'HR'],
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: { show: false },
        grid: { show: false },
        colors: [
            theme.palette.primary.main,
            theme.palette.primary.light,
            theme.palette.secondary.main,
            theme.palette.secondary.light,
            theme.palette.error.main
        ],
        tooltip: {
            theme: 'light',
            y: {
                formatter: (val) => `$${val.toLocaleString()}`
            }
        }
    };

    const chartData = [
        {
            name: 'Cost',
            data: [125000, 85000, 45000, 32000, 18000]
        }
    ];

    return (
        <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>Cost by Department</Typography>
                <Typography variant="caption" color="textSecondary">Monthly breakdown</Typography>
            </Box>
            <Chart
                options={chartOptions}
                series={chartData}
                type="bar"
                height={250}
            />
        </Paper>
    );
};

export default CostByDepartmentChart;
