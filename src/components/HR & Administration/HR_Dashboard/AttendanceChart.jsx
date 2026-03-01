import React from 'react';
import { Box, Typography, Button, Paper, Stack } from '@mui/material';
import Chart from 'react-apexcharts';

const AttendanceChart = () => {
    const series = [120, 12, 4, 2]; // Present, Absent, Late, On Leave
    const chartOptions = {
        chart: {
            type: 'donut',
        },
        labels: ['Present', 'Absent', 'Late', 'On Leave'],
        colors: ['#00C853', '#D84315', '#FFC107', '#BDBDBD'],
        legend: {
            position: 'right', // Legend on right as per image
            offsetY: 0,
            height: 230,
        },
        dataLabels: {
            enabled: false
        },
        plotOptions: {
            pie: {
                donut: {
                    size: '75%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'TOTAL',
                            fontSize: '12px',
                            fontWeight: 400,
                            color: '#6c757d',
                            formatter: function (w) {
                                return w.globals.seriesTotals.reduce((a, b) => a + b, 0)
                            }
                        },
                        value: {
                            show: true,
                            fontSize: '24px',
                            fontWeight: 'bold',
                            offsetY: 5,
                        }
                    }
                }
            }
        }
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%' }}>
            <Chart options={chartOptions} series={series} type="donut" height={250} width="100%" />
        </Box>
    );
};

export default AttendanceChart;
