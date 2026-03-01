import React from 'react';
import Chart from 'react-apexcharts';
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Paper, Stack, IconButton } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';

const PerformanceTrendsChart = ({ data }) => {
    const theme = useTheme();

    const chartOptions = {
        chart: {
            type: 'area',
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        dataLabels: { enabled: false },
        stroke: {
            curve: 'smooth',
            width: 3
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
        xaxis: {
            categories: data.categories,
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: {
                style: {
                    fontSize: '12px',
                    fontWeight: 600
                }
            }
        },
        yaxis: {
            show: true,
            labels: {
                style: {
                    fontSize: '12px',
                    fontWeight: 600
                }
            }
        },
        grid: {
            borderColor: '#f1f5f9',
            strokeDashArray: 4
        },
        colors: ['#3b82f6', '#f59e0b'],
        legend: {
            show: true,
            position: 'top',
            horizontalAlign: 'right',
            markers: {
                radius: 12
            },
            fontWeight: 600
        },
        tooltip: {
            theme: 'light',
            y: {
                formatter: (val) => `${val}`
            }
        }
    };

    return (
        <Paper sx={{ p: 3, borderRadius: 4, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>Performance Trends</Typography>
                    <Typography variant="caption" color="textSecondary">Weekly overview</Typography>
                </Box>
                <IconButton size="small">
                    <FilterListIcon fontSize="small" />
                </IconButton>
            </Stack>
            <Chart
                options={chartOptions}
                series={data.series}
                type="area"
                height={280}
            />
        </Paper>
    );
};

export default PerformanceTrendsChart;
