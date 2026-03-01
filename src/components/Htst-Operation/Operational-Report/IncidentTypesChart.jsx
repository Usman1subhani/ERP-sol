import React from 'react';
import { Box, Typography, Paper, Stack } from '@mui/material';
import Chart from 'react-apexcharts';

const IncidentTypesChart = ({ data }) => {
    const chartOptions = {
        chart: {
            type: 'donut',
        },
        labels: data.map(item => item.name),
        colors: data.map(item => item.color),
        legend: {
            position: 'bottom',
            markers: {
                radius: 12,
            },
            fontWeight: 600,
            itemMargin: {
                horizontal: 10,
                vertical: 5
            }
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            show: true,
        },
        plotOptions: {
            pie: {
                donut: {
                    size: '80%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total',
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#64748b',
                            formatter: function (w) {
                                const total = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                                return total;
                            }
                        },
                        value: {
                            show: true,
                            fontSize: '28px',
                            fontWeight: 900,
                            color: '#1e293b',
                            offsetY: 5
                        }
                    }
                }
            }
        },
        tooltip: {
            theme: 'light'
        }
    };

    const chartSeries = data.map(item => item.value);

    return (
        <Paper sx={{ p: 3, borderRadius: 4, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ mb: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>Incident Types</Typography>
                <Typography variant="caption" color="textSecondary">Distribution breakdown</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', height: 320 }}>
                <Chart options={chartOptions} series={chartSeries} type="donut" width="100%" />
            </Box>
        </Paper>
    );
};

export default IncidentTypesChart;
