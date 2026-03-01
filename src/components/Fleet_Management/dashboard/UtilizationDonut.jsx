import React from 'react';
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Stack, Grid } from '@mui/material';
import Chart from 'react-apexcharts';
import MainCard from 'components/cards/MainCard';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import IconButton from '@mui/material/IconButton';

const UtilizationDonut = ({ data }) => {
    const theme = useTheme();

    const chartOptions = {
        chart: {
            type: 'donut'
        },
        colors: data.map(item => item.color),
        labels: data.map(item => item.name),
        dataLabels: { enabled: false },
        legend: { show: false },
        plotOptions: {
            pie: {
                donut: {
                    size: '75%',
                    labels: {
                        show: true,
                        name: { show: true, fontSize: '14px', offsetY: -10 },
                        value: { show: true, fontSize: '24px', fontWeight: 700, offsetY: 10, formatter: (val) => `${val}%` },
                        total: {
                            show: true,
                            label: 'Active',
                            formatter: () => '83%'
                        }
                    }
                }
            }
        },
        stroke: { show: false }
    };

    return (
        <MainCard title={
            <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h4">Utilization</Typography>
                <IconButton size="small"><MoreHorizIcon /></IconButton>
            </Stack>
        }>
            <Box sx={{ height: 250, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                <Chart options={chartOptions} series={data.map(item => item.value)} type="donut" width="100%" />
            </Box>
            <Stack spacing={1.5} sx={{ mt: 3 }}>
                {data.map((item, index) => (
                    <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                            <Typography variant="body2" color="textSecondary">{item.name}</Typography>
                        </Stack>
                        <Typography variant="subtitle2" fontWeight={700}>{item.value}</Typography>
                    </Stack>
                ))}
            </Stack>
        </MainCard>
    );
};

export default UtilizationDonut;
