import React from 'react';
import Chart from 'react-apexcharts';
import { Box, Typography, Paper, Stack } from '@mui/material';

const CostDistributionChart = () => {
    const data = [
        { name: 'Base Salary', value: 65, color: '#3b82f6' },
        { name: 'Overtime', value: 20, color: '#f59e0b' },
        { name: 'Bonuses/Exp', value: 15, color: '#ef4444' }
    ];

    const chartOptions = {
        chart: { type: 'donut' },
        labels: data.map(i => i.name),
        colors: data.map(i => i.color),
        legend: { show: false },
        dataLabels: { enabled: false },
        stroke: { show: false },
        plotOptions: {
            pie: {
                donut: {
                    size: '75%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total',
                            formatter: () => '100%'
                        }
                    }
                }
            }
        }
    };

    return (
        <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>Cost Distribution</Typography>
                <Typography variant="caption" color="textSecondary">Salary vs OT vs Bonus</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Chart
                    options={chartOptions}
                    series={data.map(i => i.value)}
                    type="donut"
                    width={220}
                />
            </Box>

            <Stack spacing={1.5}>
                {data.map((item, index) => (
                    <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: item.color }} />
                            <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 600 }}>{item.name}</Typography>
                        </Stack>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{item.value}%</Typography>
                    </Stack>
                ))}
            </Stack>
        </Paper>
    );
};

export default CostDistributionChart;
