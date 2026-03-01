import React from 'react';
import { Box, Card, Typography, Chip, Stack, Button } from '@mui/material';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import CircleIcon from '@mui/icons-material/Circle';

import { appEventsData } from './data';

const AppEvents = () => {
    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4, display: 'flex', flexDirection: 'column' }}>
            <Stack direction="row" spacing={2} mb={4}>
                <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: '#EDE7F6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#673AB7'
                }}>
                    <EventNoteOutlinedIcon />
                </Box>
                <Box>
                    <Typography variant="h5" fontWeight="bold">App Events</Typography>
                    <Typography variant="caption" color="textSecondary">SYSTEM-WIDE TRIGGERS</Typography>
                </Box>
            </Stack>

            <Stack spacing={2} sx={{ flexGrow: 1 }}>
                {appEventsData.map((event) => (
                    <Box key={event.id} sx={{ p: 2, bgcolor: '#F8F9FA', borderRadius: 2 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                                <CircleIcon sx={{ fontSize: 10, color: event.color === 'green' ? '#4CAF50' : event.color === 'blue' ? '#2196F3' : '#FF9800' }} />
                                <Typography variant="body2" fontWeight="500">{event.label}</Typography>
                            </Stack>
                            <Chip label={event.frequency} size="small" sx={{ borderRadius: 1, bgcolor: '#E0E0E0', fontSize: '0.7rem', fontWeight: 'bold' }} />
                        </Stack>
                    </Box>
                ))}
            </Stack>

            <Button variant="outlined" fullWidth sx={{ mt: 3, borderStyle: 'dashed', textTransform: 'none', color: 'text.secondary', borderColor: 'text.disabled' }}>
                + Add System Event Trigger
            </Button>
        </Card>
    );
};

export default AppEvents;
