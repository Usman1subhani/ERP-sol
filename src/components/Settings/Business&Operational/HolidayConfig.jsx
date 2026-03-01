import React from 'react';
import { Box, Card, Typography, IconButton, Stack, Chip } from '@mui/material';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';

import { holidaysData } from './data';

const HolidayConfig = () => {
    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <CalendarTodayOutlinedIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold">Holiday Config</Typography>
                </Stack>
                <IconButton size="small">
                    <CalendarTodayOutlinedIcon color="action" />
                </IconButton>
            </Stack>

            <Stack spacing={2}>
                {holidaysData.map((holiday) => (
                    <Box key={holiday.id} sx={{ p: 2, bgcolor: '#fff', border: '1px solid #EEEEEE', borderRadius: 2 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box>
                                <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                                    <Typography variant="subtitle2" fontWeight="bold">{holiday.title}</Typography>
                                    <Chip
                                        label={holiday.type}
                                        size="small"
                                        sx={{
                                            borderRadius: 0.5,
                                            bgcolor: holiday.type === 'HIGH PRIORITY' ? '#FFEBEE' : holiday.type === 'MEDIUM' ? '#FFF3E0' : '#F5F5F5',
                                            color: holiday.type === 'HIGH PRIORITY' ? '#F44336' : holiday.type === 'MEDIUM' ? '#FF9800' : '#9E9E9E',
                                            fontSize: '0.6rem',
                                            height: 20,
                                            fontWeight: 'bold'
                                        }}
                                    />
                                </Stack>
                                <Typography variant="caption" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Box component="span" sx={{ fontSize: 16 }}>↻</Box> {holiday.recurrence}
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>
                ))}
            </Stack>
        </Card>
    );
};

export default HolidayConfig;
