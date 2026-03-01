import React from 'react';
import { Box, Typography, Paper, Stack } from '@mui/material';
import Chart from 'react-apexcharts';
import FilterListIcon from '@mui/icons-material/FilterList';

const CostByProject = () => {
    const projects = [
        { name: 'Alpha Redesign', cost: 124500, color: '#2563eb' },
        { name: 'Beta Launch', cost: 85200, color: '#3b82f6' },
        { name: 'Internal Ops', cost: 42300, color: '#10b981' },
        { name: 'Website Maint.', cost: 18100, color: '#64748b' }
    ];

    const chartOptions = {
        chart: {
            type: 'donut',
        },
        labels: projects.map(p => p.name),
        colors: projects.map(p => p.color),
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
            show: false
        },
        plotOptions: {
            pie: {
                donut: {
                    size: '75%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total Cost',
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#64748b',
                            formatter: function (w) {
                                const total = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                                return `$${total.toLocaleString()}`;
                            }
                        },
                        value: {
                            show: true,
                            fontSize: '24px',
                            fontWeight: 900,
                            color: '#1e293b',
                            offsetY: 5,
                            formatter: (val) => `$${parseInt(val).toLocaleString()}`
                        }
                    }
                }
            }
        },
        tooltip: {
            theme: 'light',
            y: {
                formatter: (val) => `$${val.toLocaleString()}`
            }
        }
    };

    const chartSeries = projects.map(p => p.cost);

    return (
        <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>Cost by Project</Typography>
                    <Typography variant="caption" color="textSecondary">Allocation across active projects</Typography>
                </Box>
                <FilterListIcon sx={{ color: 'text.secondary', cursor: 'pointer' }} />
            </Stack>

            <Box sx={{ display: 'flex', justifyContent: 'center', height: 320 }}>
                <Chart options={chartOptions} series={chartSeries} type="donut" width="100%" />
            </Box>
        </Paper>
    );
};

export default CostByProject;
