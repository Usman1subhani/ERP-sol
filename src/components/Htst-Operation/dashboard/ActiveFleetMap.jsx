import React, { useState } from 'react';
import { Box, Paper, Typography, Stack, Chip, IconButton } from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';

const ActiveFleetMap = ({ filters }) => {
    const [activeFilter, setActiveFilter] = useState('MOVING');

    // Get the map URL based on active filter
    const getMapUrl = () => {
        const filter = filters.find(f => f.label === activeFilter);
        if (filter && filter.location) {
            return `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d12345!2d${filter.location.lng}!3d${filter.location.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1698310000000!5m2!1sen!2s`;
        }
        return "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976373946234!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1698310000000!5m2!1sen!2s";
    };

    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: 'white' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Active Fleet Map</Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                        {filters.map((filter) => (
                            <Chip
                                key={filter.label}
                                label={filter.label}
                                onClick={() => setActiveFilter(filter.label)}
                                icon={<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: filter.color, ml: 1 }} />}
                                size="small"
                                sx={{
                                    bgcolor: activeFilter === filter.label ? filter.color + '20' : 'transparent',
                                    color: activeFilter === filter.label ? filter.color : 'text.secondary',
                                    fontWeight: 700,
                                    fontSize: '0.65rem',
                                    border: '1px solid',
                                    borderColor: activeFilter === filter.label ? filter.color : 'divider',
                                    '&:hover': { bgcolor: filter.color + '15' },
                                    cursor: 'pointer'
                                }}
                            />
                        ))}
                    </Stack>
                </Stack>
            </Box>

            <Box sx={{ position: 'relative', height: 400 }}>
                <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <IconButton size="small" sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
                        <LayersIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
                        <GpsFixedIcon fontSize="small" />
                    </IconButton>
                </Box>

                <iframe
                    src={getMapUrl()}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Active Fleet Map"
                    key={activeFilter}
                />
            </Box>
        </Paper>
    );
};

export default ActiveFleetMap;
