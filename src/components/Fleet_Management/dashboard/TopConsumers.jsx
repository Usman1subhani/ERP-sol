import React from 'react';
import { Box, Typography, Stack, LinearProgress, Link } from '@mui/material';
import MainCard from 'components/cards/MainCard';

const TopConsumers = ({ data }) => {
    return (
        <MainCard title={
            <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h4">Top 5 Consumers</Typography>
                <Link href="#" underline="hover" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>View All</Link>
            </Stack>
        }>
            <Stack spacing={3}>
                {data.map((consumer, index) => (
                    <Box key={index}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                            <Typography variant="subtitle2" fontWeight={600}>{consumer.name}</Typography>
                            <Typography variant="subtitle2" fontWeight={700}>{consumer.value} L</Typography>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={(consumer.value / 420) * 100}
                            sx={{
                                height: 8,
                                borderRadius: 5,
                                bgcolor: 'grey.100',
                                '& .MuiLinearProgress-bar': {
                                    bgcolor: consumer.color,
                                    borderRadius: 5
                                }
                            }}
                        />
                    </Box>
                ))}
            </Stack>
        </MainCard>
    );
};

export default TopConsumers;
