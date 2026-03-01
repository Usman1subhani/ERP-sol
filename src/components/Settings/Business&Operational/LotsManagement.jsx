import React from 'react';
import { Box, Card, Typography, IconButton, Stack } from '@mui/material';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import LocalParkingIcon from '@mui/icons-material/LocalParking';

import { lotsData } from './data';

const LotsManagement = () => {
    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <DirectionsCarFilledOutlinedIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold">Lots Management</Typography>
                </Stack>
                <IconButton size="small">
                    <AddCircleOutlineIcon color="action" />
                </IconButton>
            </Stack>

            <Stack spacing={2}>
                {lotsData.map((lot) => (
                    <Box key={lot.id} sx={{ p: 2, bgcolor: '#FAFAFA', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Box sx={{
                                width: 40,
                                height: 40,
                                borderRadius: 2,
                                border: '1px solid #E0E0E0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#9E9E9E'
                            }}>
                                <LocalParkingIcon />
                            </Box>
                            <Box>
                                <Typography variant="subtitle2" fontWeight="bold">{lot.title}</Typography>
                                <Typography variant="caption" color="textSecondary">{lot.slots} Assigned Slots</Typography>
                            </Box>
                        </Stack>
                        <IconButton size="small">
                            <EditOutlinedIcon fontSize="small" color="action" />
                        </IconButton>
                    </Box>
                ))}
            </Stack>
        </Card>
    );
};

export default LotsManagement;
