import React, { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Button, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';
import Chart from 'react-apexcharts';
import MainCard from 'components/cards/MainCard';

const FuelConsumptionTrend = ({ data }) => {
    const theme = useTheme();
    const [filter, setFilter] = useState('weekly');

    const handleFilterChange = (event, newFilter) => {
        if (newFilter !== null) {
            setFilter(newFilter);
        }
    };

    const categories = {
        daily: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        weekly: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        monthly: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    };

    const chartOptions = {
        chart: {
            type: 'line',
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        colors: [theme.palette.primary.main],
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth', width: 3 },
        xaxis: {
            categories: categories[filter],
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: { show: false },
        grid: {
            borderColor: theme.palette.divider,
            strokeDashArray: 4
        },
        tooltip: {
            y: {
                formatter: (val) => `${val} L`
            }
        }
    };

    return (
        <MainCard>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box>
                    <Typography variant="h5" gutterBottom>Fuel Consumption Trend</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="h3" fontWeight={700}>15,400 L</Typography>
                        <Typography variant="caption" sx={{ bgcolor: 'success.light', color: 'success.dark', px: 1, py: 0.5, borderRadius: 1, fontWeight: 700 }}>
                            ↓ 2.4%
                        </Typography>
                    </Stack>
                </Box>
                <ToggleButtonGroup
                    value={filter}
                    exclusive
                    onChange={handleFilterChange}
                    size="small"
                    sx={{ bgcolor: 'grey.100', '& .MuiToggleButton-root': { border: 'none', borderRadius: 1, px: 2, py: 0.5, textTransform: 'none' } }}
                >
                    <ToggleButton value="daily">Daily</ToggleButton>
                    <ToggleButton value="weekly">Weekly</ToggleButton>
                    <ToggleButton value="monthly">Monthly</ToggleButton>
                </ToggleButtonGroup>
            </Stack>
            <Box height={300}>
                <Chart options={chartOptions} series={[{ name: 'Consumption', data: data[filter] }]} type="line" height="100%" />
            </Box>
        </MainCard>
    );
};

export default FuelConsumptionTrend;
