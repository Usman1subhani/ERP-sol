import React from 'react';
import { useTheme, alpha } from '@mui/material/styles';
import { Box, Typography, Stack, Button } from '@mui/material';
import MainCard from 'components/cards/MainCard';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { Link } from 'lucide-react';

const FleetLiveMap = () => {
    const theme = useTheme();

    return (
        <MainCard sx={{ position: 'relative', overflow: 'hidden' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: theme.palette.success.main,
                            boxShadow: `0 0 10px ${theme.palette.success.main}`,
                            animation: 'pulse 2s infinite'
                        }}
                    />
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>Live Tracking Active</Typography>
                </Stack>
                <Button size="small" variant="text" sx={{ fontWeight: 700, textTransform: 'none' }}>Expand Map</Button>
            </Stack>

            <Box sx={{
                height: '100%',
                width: '100%',
                borderRadius: 2,
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid',
                borderColor: theme.palette.divider
            }}>
                <iframe
                    title="Fleet Live Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1736150000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                <style>
                    {`
                        @keyframes pulse {
                            0% { transform: scale(0.95); opacity: 1; }
                            70% { transform: scale(1.1); opacity: 0.7; }
                            100% { transform: scale(0.95); opacity: 1; }
                        }
                    `}
                </style>
            </Box>
        </MainCard>
    );
};

export default FleetLiveMap;
