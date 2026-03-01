import React, { useState } from 'react';
import { Box, Typography, Paper, Stack, Chip, IconButton } from '@mui/material';
import Chart from 'react-apexcharts';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

const EfficiencyTrends = () => {
    // Mock Data for the chart
    const series = [{
        name: 'Efficiency',
        data: [9.2, 9.8, 9.1, 8.5, 9.4, 9.0, 9.2]
    }];

    const chartOptions = {
        chart: {
            type: 'area',
            toolbar: { show: false },
            zoom: { enabled: false },
            fontFamily: 'inherit'
        },
        colors: ['#2979FF'],
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.4,
                opacityTo: 0.1,
                stops: [0, 90, 100]
            }
        },
        dataLabels: { enabled: false },
        stroke: {
            curve: 'smooth',
            width: 3
        },
        xaxis: {
            categories: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: {
                style: {
                    colors: '#9e9e9e',
                    fontSize: '12px'
                }
            }
        },
        yaxis: {
            show: false
        },
        grid: {
            show: true,
            borderColor: '#f0f0f0',
            strokeDashArray: 4,
            padding: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 10
            }
        },
        tooltip: {
            y: {
                formatter: (val) => `${val} L/100km`
            }
        }
    };

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Stack direction="column" spacing={2} height="100%">
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Typography variant="h5" fontWeight={600}>
                        Efficiency Trends
                    </Typography>
                    <IconButton size="small">
                        <MoreHorizIcon />
                    </IconButton>
                </Stack>

                <Box sx={{ flexGrow: 1, minHeight: 200, mt: 2 }}>
                    <Chart
                        options={chartOptions}
                        series={series}
                        type="area"
                        height={250}
                    />
                </Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 'auto' }}>
                    <Typography variant="body2" color="text.secondary">Weekly Average</Typography>
                    <Typography variant="h4" fontWeight={700}>$315.20</Typography>
                </Stack>
            </Stack>
        </Paper>
    );
};

export default EfficiencyTrends;
