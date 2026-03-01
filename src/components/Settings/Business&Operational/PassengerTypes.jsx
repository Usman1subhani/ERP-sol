import React from 'react';
import { Box, Card, Typography, IconButton, Stack, Chip } from '@mui/material';
import SupervisedUserCircleOutlinedIcon from '@mui/icons-material/SupervisedUserCircleOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CircleIcon from '@mui/icons-material/Circle';

import { passengerTypesData } from './data';

const PassengerTypes = () => {
    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <SupervisedUserCircleOutlinedIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold">Passenger Types</Typography>
                </Stack>
                <IconButton size="small">
                    <SettingsOutlinedIcon color="action" />
                </IconButton>
            </Stack>

            <Stack spacing={2}>
                {passengerTypesData.map((type) => (
                    <Stack key={type.id} direction="row" justifyContent="space-between" alignItems="center" sx={{ py: 1 }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <CircleIcon sx={{ fontSize: 10, color: type.color === 'red' ? '#F44336' : type.color === 'blue' ? '#2196F3' : type.color === 'green' ? '#4CAF50' : '#9E9E9E' }} />
                            <Typography variant="body2" fontWeight="500">{type.label}</Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Chip
                                label={type.priority}
                                size="small"
                                sx={{
                                    borderRadius: 1,
                                    bgcolor: '#F5F5F5',
                                    color: '#757575',
                                    fontSize: '0.7rem'
                                }}
                            />
                            <MoreVertIcon fontSize="small" color="action" sx={{ cursor: 'pointer', opacity: 0.5 }} />
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        </Card>
    );
};

export default PassengerTypes;
