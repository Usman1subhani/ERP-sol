import React, { useState } from 'react';
import { Box, Typography, Paper, Stack, Chip, MenuItem, Select, IconButton } from '@mui/material';
import Chart from 'react-apexcharts';
import BarChartIcon from '@mui/icons-material/BarChart';

// ==============================|| OVERTIME TREND CARD ||============================== //

// ==============================|| OVERTIME TREND CARD ||============================== //

export const OvertimeTrendCard = ({ series }) => {
    const [timeRange, setTimeRange] = useState(7);

    const chartOptions = {
        chart: {
            type: 'area',
            toolbar: { show: false },
            zoom: { enabled: false },
            sparkline: { enabled: true } // Simplified chart
        },
        stroke: {
            curve: 'smooth',
            width: 3,
            colors: ['#2979FF']
        },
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
        tooltip: {
            fixed: { enabled: false },
            x: { show: false },
            y: {
                title: {
                    formatter: () => 'Hours: '
                }
            },
            marker: { show: false }
        }
    };

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Stack direction="column" spacing={2} height="100%">
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Stack spacing={0.5}>
                        <Typography variant="caption" color="text.secondary" fontWeight="bold" sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Overtime Hours This Week
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <Typography variant="h3" fontWeight="bold">42.5h</Typography>
                            <Chip
                                label="↑ 12%"
                                size="small"
                                sx={{
                                    bgcolor: '#FFEBEE',
                                    color: '#D32F2F',
                                    fontWeight: 'bold',
                                    borderRadius: 1,
                                    height: 24
                                }}
                            />
                        </Stack>
                    </Stack>
                </Stack>

                <Box sx={{ flexGrow: 1, minHeight: 150 }}>
                    <Chart
                        options={{
                            ...chartOptions,
                            chart: { ...chartOptions.chart, sparkline: { enabled: false } }, // Keeping original override logic
                            grid: {
                                borderColor: '#f1f1f1',
                                strokeDashArray: 4,
                                show: true,
                                xaxis: { lines: { show: false } },
                                yaxis: { lines: { show: true } },
                                padding: { top: 0, right: 0, bottom: 0, left: 10 }
                            },
                            xaxis: {
                                categories: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
                                labels: { style: { colors: '#9e9e9e', fontSize: '10px' } },
                                axisBorder: { show: false },
                                axisTicks: { show: false }
                            },
                            yaxis: { show: false }
                        }}
                        series={series || []} // Use passed series
                        type="area"
                        height="100%"
                    />
                </Box>
            </Stack>
        </Paper>
    );
};

// ==============================|| SHIFT FULFILLMENT CARD ||============================== //

export const FulfillmentCard = ({ series }) => {
    const chartOptions = {
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                columnWidth: '65%',
                borderRadius: 4,
                distributed: true // Allows individual colors
            }
        },
        dataLabels: { enabled: false },
        legend: { show: false },
        xaxis: {
            categories: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
            labels: { style: { colors: '#9e9e9e', fontSize: '10px' } },
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: { show: false },
        grid: { show: false },
        colors: ['#BBDEFB', '#90CAF9', '#64B5F6', '#42A5F5', '#2196F3', '#1976D2'], // Gradient from light to dark blue
        tooltip: {
            y: {
                formatter: (val) => `${val}%`
            }
        }
    };

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Stack direction="column" spacing={2} height="100%">
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Stack spacing={0.5}>
                        <Typography variant="caption" color="text.secondary" fontWeight="bold" sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Shift Fulfillment Rate
                        </Typography>
                        <Stack direction="row" alignItems="baseline" spacing={1}>
                            <Typography variant="h3" fontWeight="bold">98%</Typography>
                            <Typography variant="body2" color="text.secondary">Last 30 days</Typography>
                        </Stack>
                    </Stack>
                    <Box sx={{ p: 0.5, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                        <BarChartIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    </Box>
                </Stack>

                <Box sx={{ flexGrow: 1, minHeight: 150 }}>
                    <Chart options={chartOptions} series={series || []} type="bar" height="100%" />
                </Box>
            </Stack>
        </Paper>
    );
};
