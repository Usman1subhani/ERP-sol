import React from 'react';
import { Box, Paper, Typography, Stack, IconButton } from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';

const OperationalMap = () => {
    const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115814.24434720937!2d67.04381816!3d24.848037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06602d4783%3A0xb974c5d82d43e506!2sKarachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2s!4v1698310000000!5m2!1sen!2s";

    return (
        <Paper sx={{ position: 'relative', borderRadius: 4, overflow: 'hidden', border: '1px solid', borderColor: 'divider', height: 400 }}>
            {/* <Box sx={{ position: 'absolute', top: 16, left: 16, zIndex: 1, bgcolor: 'white', p: 1.5, borderRadius: 2, boxShadow: 2 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', mb: 0.5 }}>LIVE FLEET TRACKING</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>Real-time operational map</Typography>
            </Box> */}

            <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <IconButton size="small" sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
                    <LayersIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
                    <GpsFixedIcon fontSize="small" />
                </IconButton>
            </Box>

            <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Operational Map"
            />
        </Paper>
    );
};

export default OperationalMap;
