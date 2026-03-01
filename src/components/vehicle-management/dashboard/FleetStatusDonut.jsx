import React from 'react';
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Stack, Grid, IconButton } from '@mui/material';
import Chart from 'react-apexcharts';
import MainCard from 'components/cards/MainCard';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { FLEET_STATUS_DATA } from 'data/vehicles';

const FleetStatusDonut = () => {
    const theme = useTheme();

    const donutOptions = {
        chart: {
            type: 'donut'
        },
        colors: FLEET_STATUS_DATA.map(item => item.color),
        labels: FLEET_STATUS_DATA.map(item => item.name),
        dataLabels: { enabled: false },
        legend: { show: false },
        plotOptions: {
            pie: {
                donut: {
                    size: '75%',
                    labels: {
                        show: true,
                        name: {
                            show: true,
                            fontSize: '14px',
                            color: theme.palette.text.secondary,
                            offsetY: -10
                        },
                        value: {
                            show: true,
                            fontSize: '28px',
                            fontWeight: 800,
                            color: theme.palette.text.primary,
                            offsetY: 10,
                            formatter: (val) => val
                        },
                        total: {
                            show: true,
                            label: 'Total Vehicles',
                            color: theme.palette.text.secondary,
                            formatter: () => '142'
                        }
                    }
                }
            }
        },
        stroke: { show: false },
        tooltip: {
            theme: theme.palette.mode
        }
    };

    const trendOptions = {
        chart: {
            type: 'area',
            height: 100,
            sparkline: { enabled: true },
            toolbar: { show: false }
        },
        colors: [theme.palette.primary.main],
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.4,
                opacityTo: 0,
                stops: [0, 100]
            }
        },
        stroke: {
            curve: 'smooth',
            width: 3
        },
        tooltip: {
            fixed: { enabled: false },
            x: { show: false },
            y: { title: { formatter: () => '' } },
            marker: { show: false }
        }
    };

    const trendSeries = [{
        name: 'Availability',
        data: [80, 82, 78, 85, 83, 84, 83]
    }];

    return (
        <MainCard sx={{ height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>Fleet Status Distribution</Typography>
                    <Typography variant="caption" color="textSecondary">Current operational breakdown of all assets</Typography>
                </Box>
                <IconButton size="small"><MoreHorizIcon /></IconButton>
            </Stack>

            <Grid container spacing={2} alignItems="center">
                <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ height: 220, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Chart options={donutOptions} series={FLEET_STATUS_DATA.map(item => item.value)} type="donut" width="100%" />
                    </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Grid container spacing={2}>
                        {FLEET_STATUS_DATA.map((item, index) => (
                            <Grid size={{ xs: 6 }} key={index}>
                                <Box sx={{ p: 1.5,   bgcolor: theme.palette.grey[50],   }}>
                                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                                        <Box sx={{ width: 10, height: 8, borderRadius: '50%', bgcolor: item.color }} />
                                        <Typography variant="subtitle2" color="textSecondary" sx={{ fontSize: '0.70rem' }}>{item.name}</Typography>
                                    </Stack>
                                    <Typography variant="h6" sx={{ fontWeight: 900 }}>{item.count + ' (' + item.percentage + ')'}</Typography>
                                    {/* <Typography variant="caption" color="textSecondary">({item.percentage})</Typography> */}
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>

            <Box sx={{ mt: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Availability Trend (7 Days)</Typography>
                <Box sx={{ height: 100 }}>
                    <Chart options={trendOptions} series={trendSeries} type="area" height={100} />
                </Box>
            </Box>
        </MainCard>
    );
};

export default FleetStatusDonut;
